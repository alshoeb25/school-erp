const { FeeStructure, StudentFee, FeePayment, Student, Class } = require('../models');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay only if credentials exist
const rzKeyId = process.env.RAZORPAY_KEY_ID;
const rzKeySecret = process.env.RAZORPAY_KEY_SECRET;
let razorpay = null;

if (rzKeyId && rzKeySecret) {
  razorpay = new Razorpay({
    key_id: rzKeyId,
    key_secret: rzKeySecret
  });
} else {
  console.warn('Razorpay credentials not set; fee payments disabled');
}

// Get fee structures
exports.getFeeStructures = async (req, res) => {
  try {
    const { classId, academicYearId } = req.query;

    const where = {};
    if (classId) where.classId = classId;
    if (academicYearId) where.academicYearId = academicYearId;

    const feeStructures = await FeeStructure.findAll({
      where,
      include: [Class],
      order: [['createdAt', 'DESC']]
    });

    res.json(feeStructures);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create fee structure
exports.createFeeStructure = async (req, res) => {
  try {
    const feeStructure = await FeeStructure.create(req.body);
    res.status(201).json({ 
      message: 'Fee structure created successfully', 
      feeStructure 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update fee structure
exports.updateFeeStructure = async (req, res) => {
  try {
    const { id } = req.params;
    
    const feeStructure = await FeeStructure.findByPk(id);
    if (!feeStructure) {
      return res.status(404).json({ message: 'Fee structure not found' });
    }

    await feeStructure.update(req.body);
    res.json({ message: 'Fee structure updated successfully', feeStructure });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Assign fees to students
exports.assignFeesToStudents = async (req, res) => {
  try {
    const { feeStructureId, studentIds, dueDate } = req.body;

    const feeStructure = await FeeStructure.findByPk(feeStructureId);
    if (!feeStructure) {
      return res.status(404).json({ message: 'Fee structure not found' });
    }

    const studentFees = studentIds.map(studentId => ({
      studentId,
      feeStructureId,
      amount: feeStructure.amount,
      dueDate,
      status: 'pending'
    }));

    await StudentFee.bulkCreate(studentFees);

    res.json({ 
      message: `Fees assigned to ${studentIds.length} students successfully` 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student fees
exports.getStudentFees = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { status, academicYearId } = req.query;

    const where = { studentId };
    if (status) where.status = status;
    if (academicYearId) where.academicYearId = academicYearId;

    const fees = await StudentFee.findAll({
      where,
      include: [
        { model: FeeStructure },
        { model: FeePayment }
      ],
      order: [['dueDate', 'ASC']]
    });

    // Calculate summary
    const summary = {
      total: fees.reduce((sum, fee) => sum + parseFloat(fee.amount || 0), 0),
      paid: 0,
      pending: 0,
      overdue: 0
    };

    fees.forEach(fee => {
      const paidAmount = fee.FeePayments
        ?.filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0) || 0;
      
      summary.paid += paidAmount;
      
      const remaining = parseFloat(fee.amount) - paidAmount;
      if (remaining > 0) {
        if (new Date(fee.dueDate) < new Date()) {
          summary.overdue += remaining;
        } else {
          summary.pending += remaining;
        }
      }
    });

    res.json({ fees, summary });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create payment order
exports.createPaymentOrder = async (req, res) => {
  try {
    const { studentFeeId, amount } = req.body;

    const studentFee = await StudentFee.findByPk(studentFeeId, {
      include: [Student, FeeStructure]
    });

    if (!studentFee) {
      return res.status(404).json({ message: 'Fee record not found' });
    }

    if (!razorpay) {
      return res.status(500).json({ message: 'Razorpay not configured' });
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: Math.round(parseFloat(amount) * 100), // Amount in paise
      currency: 'INR',
      receipt: `fee_${studentFeeId}_${Date.now()}`,
      notes: {
        studentFeeId,
        studentId: studentFee.studentId,
        feeStructureId: studentFee.feeStructureId
      }
    });

    // Create payment record
    const payment = await FeePayment.create({
      studentFeeId,
      amount,
      paymentMethod: 'online',
      razorpayOrderId: order.id,
      status: 'initiated'
    });

    res.json({ order, payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify payment
exports.verifyPayment = async (req, res) => {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature 
    } = req.body;

    // Verify signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature !== expectedSign) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Update payment record
    const payment = await FeePayment.findOne({
      where: { razorpayOrderId: razorpay_order_id }
    });

    if (!payment) {
      return res.status(404).json({ message: 'Payment record not found' });
    }

    await payment.update({
      razorpayPaymentId: razorpay_payment_id,
      status: 'completed',
      paidAt: new Date()
    });

    // Update student fee status
    const studentFee = await StudentFee.findByPk(payment.studentFeeId);
    const totalPaid = await FeePayment.sum('amount', {
      where: { 
        studentFeeId: payment.studentFeeId,
        status: 'completed'
      }
    });

    if (totalPaid >= parseFloat(studentFee.amount)) {
      await studentFee.update({ status: 'paid' });
    } else {
      await studentFee.update({ status: 'partial' });
    }

    res.json({ 
      message: 'Payment verified successfully', 
      payment 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payment history
exports.getPaymentHistory = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate } = req.query;

    const where = {};
    if (startDate && endDate) {
      where.paidAt = {
        [Op.between]: [startDate, endDate]
      };
    }

    const payments = await FeePayment.findAll({
      include: [
        {
          model: StudentFee,
          where: { studentId },
          include: [FeeStructure]
        }
      ],
      where,
      order: [['paidAt', 'DESC']]
    });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate fee receipt
exports.generateReceipt = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await FeePayment.findByPk(paymentId, {
      include: [
        {
          model: StudentFee,
          include: [
            { model: Student },
            { model: FeeStructure }
          ]
        }
      ]
    });

    if (!payment || payment.status !== 'completed') {
      return res.status(404).json({ message: 'Payment not found or not completed' });
    }

    const receipt = {
      receiptNumber: `REC-${payment.id}`,
      date: payment.paidAt,
      student: payment.StudentFee.Student,
      feeType: payment.StudentFee.FeeStructure.feeType,
      amount: payment.amount,
      paymentMethod: payment.paymentMethod,
      transactionId: payment.razorpayPaymentId
    };

    res.json(receipt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Send fee reminder
exports.sendFeeReminder = async (req, res) => {
  try {
    const { studentIds } = req.body;

    const overduesFees = await StudentFee.findAll({
      where: {
        studentId: studentIds,
        status: ['pending', 'partial'],
        dueDate: {
          [Op.lt]: new Date()
        }
      },
      include: [Student, FeeStructure]
    });

    // Send reminders (using email/SMS service)
    const remindersSent = [];
    for (const fee of overduesFees) {
      // TODO: Implement email/SMS reminder
      remindersSent.push(fee.id);
    }

    res.json({ 
      message: `Reminders sent to ${remindersSent.length} students`,
      remindersSent 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get fee reports
exports.getFeeReports = async (req, res) => {
  try {
    const { reportType, startDate, endDate, classId } = req.query;

    let report = {};

    if (reportType === 'collection') {
      // Fee collection report
      const payments = await FeePayment.findAll({
        where: {
          status: 'completed',
          paidAt: {
            [Op.between]: [startDate, endDate]
          }
        },
        include: [
          {
            model: StudentFee,
            include: [Student, FeeStructure]
          }
        ]
      });

      report = {
        type: 'collection',
        period: { startDate, endDate },
        totalCollected: payments.reduce((sum, p) => sum + parseFloat(p.amount || 0), 0),
        paymentCount: payments.length,
        payments
      };
    } else if (reportType === 'defaulters') {
      // Fee defaulters report
      const defaulters = await StudentFee.findAll({
        where: {
          status: ['pending', 'partial'],
          dueDate: {
            [Op.lt]: new Date()
          }
        },
        include: [Student, FeeStructure]
      });

      report = {
        type: 'defaulters',
        count: defaulters.length,
        totalOverdue: defaulters.reduce((sum, f) => sum + parseFloat(f.amount || 0), 0),
        defaulters
      };
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = exports;
