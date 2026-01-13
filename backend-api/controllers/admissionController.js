const Application = require('../models/Application');
const { uploadToS3 } = require('../utils/s3Upload');
const { sendEmail } = require('../utils/email');
const { sendSMS } = require('../utils/sms');
const { generateApplicationId } = require('../utils/helpers');
const { createPaymentOrder, verifyPaymentSignature } = require('../utils/payment');
const logger = require('../utils/logger');

/**
 * @desc    Submit admission application
 * @route   POST /api/admission/apply
 * @access  Public
 */
exports.submitApplication = async (req, res, next) => {
  try {
    const applicationData = req.body;
    const files = req.files;

    // Generate unique application ID
    const applicationId = await generateApplicationId(applicationData.classGrade, applicationData.academicYear);

    // Upload files to S3
    const fileUrls = {};
    for (const [fieldName, fileArray] of Object.entries(files)) {
      if (fileArray && fileArray.length > 0) {
        const file = fileArray[0];
        const s3Key = `admissions/${applicationData.academicYear}/${applicationId}/${fieldName}_${Date.now()}_${file.originalname}`;
        const fileUrl = await uploadToS3(file.buffer, s3Key, file.mimetype);
        fileUrls[fieldName] = fileUrl;
      }
    }

    // Create application record
    const application = await Application.create({
      applicationId,
      ...applicationData,
      documents: fileUrls,
      status: 'pending_payment',
      appliedDate: new Date(),
    });

    // Create payment order
    const applicationFee = 500; // ₹500 - This should be configurable
    const paymentOrder = await createPaymentOrder(applicationFee, applicationId);

    // Send confirmation email with payment link
    const emailData = {
      to: applicationData.fatherEmail,
      cc: applicationData.motherEmail,
      subject: 'Admission Application Received - Excellence Academy',
      template: 'admission-application-received',
      data: {
        applicationId,
        childName: `${applicationData.childFirstName} ${applicationData.childSurname}`,
        classGrade: applicationData.classGrade,
        paymentLink: paymentOrder.short_url,
        amount: applicationFee,
      },
    };
    
    await sendEmail(emailData);

    // Send SMS to both parents
    await sendSMS(
      applicationData.fatherMobile,
      `Your admission application (ID: ${applicationId}) has been received. Complete payment: ${paymentOrder.short_url}`
    );

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: {
        applicationId,
        paymentOrder: {
          id: paymentOrder.id,
          amount: paymentOrder.amount,
          currency: paymentOrder.currency,
          short_url: paymentOrder.short_url,
        },
      },
    });

  } catch (error) {
    logger.error(`Error in submitApplication: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Verify payment after successful payment
 * @route   POST /api/admission/payment/verify
 * @access  Public
 */
exports.verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Verify payment signature
    const isValid = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed',
      });
    }

    // Update application status
    const application = await Application.findOne({ 'paymentDetails.orderId': razorpay_order_id });
    
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    application.status = 'payment_completed';
    application.paymentDetails = {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
      amount: 500,
      status: 'paid',
      paidAt: new Date(),
    };
    
    await application.save();

    // Send payment confirmation email with brochure
    const emailData = {
      to: application.fatherEmail,
      cc: application.motherEmail,
      subject: 'Payment Successful - Admission Application',
      template: 'payment-confirmation',
      data: {
        applicationId: application.applicationId,
        childName: `${application.childFirstName} ${application.childSurname}`,
        paymentId: razorpay_payment_id,
        amount: 500,
        evaluationDate: application.evaluationSlot?.date,
        evaluationTime: application.timeSlot,
      },
      attachments: [
        {
          filename: 'School-Brochure.pdf',
          path: process.env.BROCHURE_URL,
        },
      ],
    };
    
    await sendEmail(emailData);

    // Send SMS
    await sendSMS(
      application.fatherMobile,
      `Payment successful! Your application ${application.applicationId} is being processed. Evaluation scheduled on ${application.evaluationSlot?.date || 'TBD'}.`
    );

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      data: {
        applicationId: application.applicationId,
        status: application.status,
      },
    });

  } catch (error) {
    logger.error(`Error in verifyPayment: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get all applications with filters
 * @route   GET /api/admission/applications
 * @access  Private (Admin)
 */
exports.getAllApplications = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      classGrade,
      status,
      academicYear,
      branch,
      category,
      fromDate,
      toDate,
    } = req.query;

    const query = {};

    if (classGrade) query.classGrade = classGrade;
    if (status) query.status = status;
    if (academicYear) query.academicYear = academicYear;
    if (branch) query.preferredBranch = branch;
    if (category) query.category = category;
    if (fromDate && toDate) {
      query.appliedDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const applications = await Application.find(query)
      .sort({ classGrade: 1, appliedDate: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const count = await Application.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        applications,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count,
      },
    });

  } catch (error) {
    logger.error(`Error in getAllApplications: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get single application by ID
 * @route   GET /api/admission/application/:id
 * @access  Private (Admin)
 */
exports.getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });

  } catch (error) {
    logger.error(`Error in getApplicationById: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Update application
 * @route   PUT /api/admission/application/:id
 * @access  Private (Admin)
 */
exports.updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });

  } catch (error) {
    logger.error(`Error in updateApplication: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Evaluate application (score and rank)
 * @route   POST /api/admission/evaluate/:id
 * @access  Private (Admin)
 */
exports.evaluateApplication = async (req, res, next) => {
  try {
    const { round, score, feedback, recommendation } = req.body;
    
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    // Add evaluation round
    if (!application.evaluation) {
      application.evaluation = {
        rounds: [],
        totalScore: 0,
        overallRecommendation: '',
      };
    }

    application.evaluation.rounds.push({
      roundNumber: round,
      roundName: getRoundName(round),
      score,
      feedback,
      recommendation,
      evaluatedBy: req.user.id,
      evaluatedAt: new Date(),
    });

    // Calculate composite score
    const weights = {
      1: 0.30, // Interview
      2: 0.40, // Subject Test
      3: 0.20, // Psychometric
      4: 0.10, // Discussion
    };

    let compositeScore = 0;
    application.evaluation.rounds.forEach(r => {
      compositeScore += r.score * (weights[r.roundNumber] || 0);
    });

    application.evaluation.totalScore = compositeScore;
    application.status = 'under_evaluation';
    
    await application.save();

    res.status(200).json({
      success: true,
      message: 'Evaluation recorded successfully',
      data: {
        applicationId: application.applicationId,
        compositeScore,
        evaluation: application.evaluation,
      },
    });

  } catch (error) {
    logger.error(`Error in evaluateApplication: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Confirm admission and send confirmation email
 * @route   POST /api/admission/confirm/:id
 * @access  Private (Admin)
 */
exports.confirmAdmission = async (req, res, next) => {
  try {
    const { studentId, section, feeStructure, paymentDeadline } = req.body;
    
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    // Update application
    application.status = 'selected';
    application.admissionDetails = {
      studentId,
      section,
      confirmedDate: new Date(),
      paymentDeadline: new Date(paymentDeadline),
      feeStructure,
    };
    
    await application.save();

    // Send admission confirmation email
    const emailData = {
      to: application.fatherEmail,
      cc: application.motherEmail,
      subject: 'Congratulations! Admission Confirmed - Excellence Academy',
      template: 'admission-confirmed',
      data: {
        applicationId: application.applicationId,
        childName: `${application.childFirstName} ${application.childSurname}`,
        studentId,
        classGrade: application.classGrade,
        section,
        paymentDeadline,
        feeStructure,
        firstDay: '1st April 2025', // Should be dynamic
      },
      attachments: [
        {
          filename: 'Admission-Letter.pdf',
          // Generate PDF admission letter
        },
        {
          filename: 'Fee-Structure.pdf',
          // Generate PDF fee structure
        },
      ],
    };
    
    await sendEmail(emailData);

    // Send SMS
    await sendSMS(
      application.fatherMobile,
      `Congratulations! ${application.childFirstName} has been selected for admission. Student ID: ${studentId}. Complete fee payment by ${paymentDeadline}.`
    );

    res.status(200).json({
      success: true,
      message: 'Admission confirmed successfully',
      data: {
        applicationId: application.applicationId,
        studentId,
      },
    });

  } catch (error) {
    logger.error(`Error in confirmAdmission: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/admission/dashboard-stats
 * @access  Private (Admin)
 */
exports.getDashboardStats = async (req, res, next) => {
  try {
    const { academicYear } = req.query;

    const stats = await Application.aggregate([
      { $match: { academicYear: academicYear || '2025-26' } },
      {
        $facet: {
          byStatus: [
            { $group: { _id: '$status', count: { $sum: 1 } } },
          ],
          byClass: [
            { $group: { _id: '$classGrade', count: { $sum: 1 } } },
          ],
          byCategory: [
            { $group: { _id: '$category', count: { $sum: 1 } } },
          ],
          totalApplications: [
            { $count: 'total' },
          ],
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: stats[0],
    });

  } catch (error) {
    logger.error(`Error in getDashboardStats: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Generate merit list for a class
 * @route   GET /api/admission/merit-list/:classGrade
 * @access  Private (Admin)
 */
exports.generateMeritList = async (req, res, next) => {
  try {
    const { classGrade } = req.params;
    const { academicYear } = req.query;

    const applications = await Application.find({
      classGrade,
      academicYear: academicYear || '2025-26',
      'evaluation.totalScore': { $exists: true, $gt: 0 },
    })
      .sort({ 'evaluation.totalScore': -1 })
      .select('applicationId childFirstName childSurname category evaluation')
      .lean();

    res.status(200).json({
      success: true,
      data: {
        classGrade,
        academicYear,
        meritList: applications.map((app, index) => ({
          rank: index + 1,
          applicationId: app.applicationId,
          name: `${app.childFirstName} ${app.childSurname}`,
          category: app.category,
          totalScore: app.evaluation.totalScore,
        })),
      },
    });

  } catch (error) {
    logger.error(`Error in generateMeritList: ${error.message}`);
    next(error);
  }
};

// Helper function
function getRoundName(roundNumber) {
  const names = {
    1: 'Student Interview',
    2: 'Subject Knowledge Test',
    3: 'Psychometric Assessment',
    4: 'Parent-Student Discussion',
  };
  return names[roundNumber] || 'Unknown Round';
}
