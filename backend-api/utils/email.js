const nodemailer = require('nodemailer');
const handlebars = require('handlebars');
const fs = require('fs');
const path = require('path');
const logger = require('./logger');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// Email templates
const templates = {
  'admission-application-received': `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1e3a8a, #1e40af); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; background: #f9fafb; }
        .info-box { background: white; padding: 20px; margin: 20px 0; border-left: 4px solid #f59e0b; }
        .button { display: inline-block; padding: 12px 30px; background: #f59e0b; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 Excellence Academy</h1>
          <h2>Admission Application Received</h2>
        </div>
        <div class="content">
          <p>Dear Parent/Guardian,</p>
          <p>Thank you for showing interest in Excellence Academy. We have received your admission application.</p>
          
          <div class="info-box">
            <h3>Application Details:</h3>
            <p><strong>Application ID:</strong> {{applicationId}}</p>
            <p><strong>Student Name:</strong> {{childName}}</p>
            <p><strong>Class/Grade:</strong> {{classGrade}}</p>
            <p><strong>Application Fee:</strong> ₹{{amount}}</p>
          </div>

          <p>To complete your application process, please make the payment using the link below:</p>
          
          <a href="{{paymentLink}}" class="button">Pay Application Fee</a>
          
          <p>After successful payment, your application will be forwarded to our admission department for evaluation.</p>
          
          <p><strong>Next Steps:</strong></p>
          <ul>
            <li>Complete the payment within 48 hours</li>
            <li>You will receive evaluation schedule via email</li>
            <li>Keep your application ID handy for future reference</li>
          </ul>

          <p>For any queries, please contact our admission office at <a href="mailto:admissions@excellenceacademy.edu">admissions@excellenceacademy.edu</a> or call +91-124-1234567.</p>
          
          <p>Best regards,<br>
          Admissions Department<br>
          Excellence Academy</p>
        </div>
        <div class="footer">
          <p>Excellence Academy | Gurugram, Haryana, India</p>
          <p>This is an automated email. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `,

  'payment-confirmation': `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; background: #f9fafb; }
        .success-box { background: #d1fae5; padding: 20px; margin: 20px 0; border-left: 4px solid #10b981; border-radius: 5px; }
        .info-box { background: white; padding: 20px; margin: 20px 0; border-left: 4px solid #3b82f6; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✓ Payment Successful!</h1>
        </div>
        <div class="content">
          <p>Dear Parent/Guardian,</p>
          
          <div class="success-box">
            <h3>Payment Confirmed</h3>
            <p>We have received your payment for the admission application.</p>
            <p><strong>Payment ID:</strong> {{paymentId}}</p>
            <p><strong>Amount Paid:</strong> ₹{{amount}}</p>
          </div>

          <div class="info-box">
            <h3>Application Details:</h3>
            <p><strong>Application ID:</strong> {{applicationId}}</p>
            <p><strong>Student Name:</strong> {{childName}}</p>
            <p><strong>Evaluation Date:</strong> {{evaluationDate}}</p>
            <p><strong>Time Slot:</strong> {{evaluationTime}}</p>
          </div>

          <p><strong>Evaluation Process:</strong></p>
          <ul>
            <li>Your child's evaluation has been scheduled</li>
            <li>You will receive a detailed email with evaluation instructions</li>
            <li>Please find attached our school brochure for your reference</li>
          </ul>

          <p><strong>What to bring on evaluation day:</strong></p>
          <ul>
            <li>Original documents for verification</li>
            <li>Child's recent passport size photographs</li>
            <li>This email (printed or digital)</li>
          </ul>

          <p>We look forward to meeting you and your child!</p>
          
          <p>Best regards,<br>
          Admissions Department<br>
          Excellence Academy</p>
        </div>
        <div class="footer">
          <p>Excellence Academy | Nurturing Future Leaders</p>
          <p>📧 admissions@excellenceacademy.edu | 📞 +91-124-1234567</p>
        </div>
      </div>
    </body>
    </html>
  `,

  'admission-confirmed': `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; background: #f9fafb; }
        .congratulations { background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 25px; margin: 20px 0; border-radius: 10px; text-align: center; font-size: 18px; font-weight: bold; }
        .info-box { background: white; padding: 20px; margin: 20px 0; border-left: 4px solid #f59e0b; }
        .fee-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .fee-table th, .fee-table td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        .fee-table th { background: #1e3a8a; color: white; }
        .total-row { font-weight: bold; background: #f3f4f6; }
        .button { display: inline-block; padding: 12px 30px; background: #f59e0b; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Congratulations!</h1>
        </div>
        <div class="content">
          <p>Dear Parent/Guardian,</p>
          
          <div class="congratulations">
            🌟 {{childName}} has been selected for admission! 🌟
          </div>

          <p>We are delighted to inform you that your child has been selected for admission to Excellence Academy.</p>

          <div class="info-box">
            <h3>Admission Details:</h3>
            <p><strong>Student ID:</strong> {{studentId}}</p>
            <p><strong>Class/Grade:</strong> {{classGrade}}</p>
            <p><strong>Section:</strong> {{section}}</p>
            <p><strong>First Day of School:</strong> {{firstDay}}</p>
          </div>

          <h3>Fee Structure:</h3>
          <table class="fee-table">
            <thead>
              <tr>
                <th>Fee Head</th>
                <th>Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {{#each feeStructure}}
              <tr>
                <td>{{this.head}}</td>
                <td>{{this.amount}}</td>
              </tr>
              {{/each}}
              <tr class="total-row">
                <td>Total Amount</td>
                <td>₹ {{totalAmount}}</td>
              </tr>
            </tbody>
          </table>

          <p><strong>Payment Deadline:</strong> {{paymentDeadline}}</p>
          
          <a href="{{paymentLink}}" class="button">Pay Fees Now</a>

          <p><strong>Important Instructions:</strong></p>
          <ul>
            <li>Complete the fee payment by the deadline to confirm your admission</li>
            <li>Download and sign the attached documents:
              <ul>
                <li>School Policy Document</li>
                <li>Anti-Bullying Consent Form</li>
              </ul>
            </li>
            <li>Submit signed documents to the admission office before the first day</li>
            <li>Failure to complete payment by the deadline will result in seat cancellation</li>
          </ul>

          <p><strong>Onboarding Kit:</strong></p>
          <p>Your onboarding kit will be dispatched within 3-5 working days after fee payment. It includes:</p>
          <ul>
            <li>Student ID Card</li>
            <li>School Uniform Details</li>
            <li>Books List</li>
            <li>School Calendar</li>
            <li>Transport Route Information (if applicable)</li>
          </ul>

          <p>We are excited to welcome {{childName}} to the Excellence Academy family!</p>
          
          <p>Warm regards,<br>
          Principal<br>
          Excellence Academy</p>
        </div>
        <div class="footer">
          <p>Excellence Academy | Where Dreams Take Flight</p>
          <p>📧 info@excellenceacademy.edu | 📞 +91-124-1234567</p>
        </div>
      </div>
    </body>
    </html>
  `,

  'fee-reminder': `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; background: #f9fafb; }
        .warning-box { background: #fee2e2; padding: 20px; margin: 20px 0; border-left: 4px solid #ef4444; border-radius: 5px; }
        .info-box { background: white; padding: 20px; margin: 20px 0; border-left: 4px solid #3b82f6; }
        .button { display: inline-block; padding: 12px 30px; background: #ef4444; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⚠️ Fee Payment Reminder</h1>
        </div>
        <div class="content">
          <p>Dear Parent/Guardian,</p>
          
          <div class="warning-box">
            <h3>Payment Due</h3>
            <p>This is a reminder that your fee payment is due.</p>
          </div>

          <div class="info-box">
            <h3>Payment Details:</h3>
            <p><strong>Student Name:</strong> {{studentName}}</p>
            <p><strong>Student ID:</strong> {{studentId}}</p>
            <p><strong>Class:</strong> {{classGrade}} - {{section}}</p>
            <p><strong>Due Amount:</strong> ₹{{dueAmount}}</p>
            <p><strong>Due Date:</strong> {{dueDate}}</p>
            <p><strong>Days Remaining:</strong> {{daysRemaining}}</p>
          </div>

          <p>Please make the payment at your earliest convenience to avoid any late fees or disruption in services.</p>
          
          <a href="{{paymentLink}}" class="button">Pay Now</a>

          <p><strong>Late Fee Policy:</strong></p>
          <ul>
            <li>Late fee of ₹{{lateFeeAmount}} will be charged after the due date</li>
            <li>Continued non-payment may result in suspension of services</li>
          </ul>

          <p>If you have already made the payment, please ignore this reminder.</p>
          
          <p>For any queries, contact: accounts@excellenceacademy.edu</p>
          
          <p>Best regards,<br>
          Accounts Department<br>
          Excellence Academy</p>
        </div>
        <div class="footer">
          <p>Excellence Academy</p>
        </div>
      </div>
    </body>
    </html>
  `,

  'assignment-notification': `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #2563eb); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; background: #f9fafb; }
        .info-box { background: white; padding: 20px; margin: 20px 0; border-left: 4px solid #3b82f6; }
        .button { display: inline-block; padding: 12px 30px; background: #3b82f6; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📝 New Assignment</h1>
        </div>
        <div class="content">
          <p>Dear {{studentName}},</p>
          
          <p>A new assignment has been posted by your teacher.</p>

          <div class="info-box">
            <h3>Assignment Details:</h3>
            <p><strong>Subject:</strong> {{subject}}</p>
            <p><strong>Topic:</strong> {{topic}}</p>
            <p><strong>Title:</strong> {{assignmentTitle}}</p>
            <p><strong>Maximum Marks:</strong> {{maxMarks}}</p>
            <p><strong>Submission Deadline:</strong> {{deadline}}</p>
          </div>

          <p><strong>Description:</strong></p>
          <p>{{description}}</p>

          <a href="{{portalLink}}" class="button">View & Submit Assignment</a>

          <p>Please complete and submit your assignment before the deadline.</p>
          
          <p>Best of luck!<br>
          {{teacherName}}<br>
          {{subject}} Teacher</p>
        </div>
        <div class="footer">
          <p>Excellence Academy - Student Portal</p>
        </div>
      </div>
    </body>
    </html>
  `,
};

/**
 * Send email using template
 */
exports.sendEmail = async (options) => {
  try {
    const { to, cc, subject, template, data, attachments } = options;

    // Get template
    const templateHtml = templates[template];
    if (!templateHtml) {
      throw new Error(`Template ${template} not found`);
    }

    // Compile template with data
    const compiledTemplate = handlebars.compile(templateHtml);
    const html = compiledTemplate(data);

    // Email options
    const mailOptions = {
      from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
      to,
      cc,
      subject,
      html,
      attachments,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    
    logger.info(`Email sent: ${info.messageId}`);
    
    return {
      success: true,
      messageId: info.messageId,
    };

  } catch (error) {
    logger.error(`Error sending email: ${error.message}`);
    throw error;
  }
};

/**
 * Send bulk emails
 */
exports.sendBulkEmail = async (recipients, subject, template, data) => {
  try {
    const promises = recipients.map(recipient => 
      exports.sendEmail({
        to: recipient.email,
        subject,
        template,
        data: { ...data, ...recipient },
      })
    );

    const results = await Promise.allSettled(promises);
    
    const successful = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.filter(r => r.status === 'rejected').length;

    logger.info(`Bulk email sent: ${successful} successful, ${failed} failed`);

    return {
      success: true,
      successful,
      failed,
    };

  } catch (error) {
    logger.error(`Error sending bulk email: ${error.message}`);
    throw error;
  }
};

/**
 * Verify SMTP connection
 */
exports.verifyConnection = async () => {
  try {
    await transporter.verify();
    logger.info('SMTP connection verified');
    return true;
  } catch (error) {
    logger.error(`SMTP connection failed: ${error.message}`);
    return false;
  }
};
