const twilio = require('twilio');
const logger = require('./logger');

// Initialize Twilio client only when valid credentials exist
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
let client = null;

// Only initialize if credentials are valid (not placeholder values)
if (
  accountSid && 
  authToken && 
  accountSid.startsWith('AC') && 
  accountSid.length > 2 &&
  authToken.length > 10
) {
  try {
    client = twilio(accountSid, authToken);
    logger.info('Twilio client initialized');
  } catch (error) {
    logger.warn(`Failed to initialize Twilio: ${error.message}`);
  }
} else {
  logger.warn('Twilio credentials not properly configured; SMS features are disabled');
}

/**
 * Send SMS
 */
exports.sendSMS = async (to, message) => {
  try {
    if (!client) {
      return { success: false, error: 'Twilio not configured' };
    }
    // Format phone number (add country code if not present)
    const formattedNumber = to.startsWith('+') ? to : `+91${to}`;

    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: formattedNumber,
    });

    logger.info(`SMS sent to ${to}: ${result.sid}`);

    return {
      success: true,
      sid: result.sid,
      status: result.status,
    };

  } catch (error) {
    logger.error(`Error sending SMS to ${to}: ${error.message}`);
    
    // Don't throw error, just log it to prevent breaking the main flow
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Send bulk SMS
 */
exports.sendBulkSMS = async (recipients) => {
  try {
    if (!client) {
      return { success: false, error: 'Twilio not configured', total: recipients.length, successful: 0, failed: recipients.length };
    }
    const promises = recipients.map(recipient =>
      exports.sendSMS(recipient.mobile, recipient.message)
    );

    const results = await Promise.allSettled(promises);

    const successful = results.filter(r => r.status === 'fulfilled' && r.value.success).length;
    const failed = results.filter(r => r.status === 'rejected' || !r.value.success).length;

    logger.info(`Bulk SMS sent: ${successful} successful, ${failed} failed`);

    return {
      success: true,
      successful,
      failed,
      total: recipients.length,
    };

  } catch (error) {
    logger.error(`Error sending bulk SMS: ${error.message}`);
    throw error;
  }
};

/**
 * Send OTP
 */
exports.sendOTP = async (mobile, otp) => {
  const message = `Your OTP for Excellence Academy ERP is: ${otp}. Valid for 10 minutes. Do not share this OTP with anyone.`;
  return await exports.sendSMS(mobile, message);
};

/**
 * Predefined SMS templates
 */
const smsTemplates = {
  admission_received: (data) =>
    `Dear Parent, Application ${data.applicationId} received for ${data.childName}. Complete payment at ${data.paymentLink}. Excellence Academy`,

  payment_success: (data) =>
    `Payment successful! Application ${data.applicationId}. Evaluation on ${data.date}. Excellence Academy`,

  admission_confirmed: (data) =>
    `Congratulations! ${data.childName} admitted to ${data.classGrade}. Student ID: ${data.studentId}. Pay fees by ${data.deadline}. Excellence Academy`,

  fee_reminder: (data) =>
    `Fee payment reminder for ${data.studentName} (${data.studentId}). Amount: ₹${data.amount}. Due: ${data.dueDate}. Pay at ${data.link}. Excellence Academy`,

  attendance_alert: (data) =>
    `${data.studentName} was absent today (${data.date}). For queries, contact class teacher. Excellence Academy`,

  assignment_posted: (data) =>
    `New ${data.subject} assignment posted. Topic: ${data.topic}. Deadline: ${data.deadline}. Check portal. Excellence Academy`,

  exam_notification: (data) =>
    `${data.examName} scheduled on ${data.date} for ${data.studentName}. Subjects: ${data.subjects}. Excellence Academy`,

  result_published: (data) =>
    `${data.examName} results published for ${data.studentName}. Check portal for details. Excellence Academy`,

  leave_approved: (data) =>
    `Leave approved for ${data.studentName} from ${data.fromDate} to ${data.toDate}. Excellence Academy`,

  leave_rejected: (data) =>
    `Leave request for ${data.studentName} has been declined. Reason: ${data.reason}. Excellence Academy`,

  transport_alert: (data) =>
    `Bus ${data.busNumber} running ${data.delayMinutes} mins late. ETA: ${data.eta}. Route: ${data.route}. Excellence Academy`,

  emergency_alert: (data) =>
    `URGENT: ${data.message}. Contact school immediately at +91-124-1234567. Excellence Academy`,
};

/**
 * Send template SMS
 */
exports.sendTemplateSMS = async (mobile, templateName, data) => {
  try {
    const template = smsTemplates[templateName];
    if (!template) {
      throw new Error(`SMS template ${templateName} not found`);
    }

    const message = template(data);
    return await exports.sendSMS(mobile, message);

  } catch (error) {
    logger.error(`Error sending template SMS: ${error.message}`);
    throw error;
  }
};

/**
 * Verify Twilio configuration
 */
exports.verifyConfiguration = async () => {
  try {
    if (!client) {
      logger.warn('Twilio not configured; skipping verification');
      return false;
    }
    const account = await client.api.accounts(process.env.TWILIO_ACCOUNT_SID).fetch();
    logger.info(`Twilio configuration verified: ${account.friendlyName}`);
    return true;
  } catch (error) {
    logger.error(`Twilio configuration error: ${error.message}`);
    return false;
  }
};
