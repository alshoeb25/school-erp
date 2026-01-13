const Razorpay = require('razorpay');
const crypto = require('crypto');
const logger = require('./logger');

// Initialize Razorpay instance only when credentials are present
const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;
let razorpay = null;

if (keyId && keySecret) {
  razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
} else {
  logger.warn('Razorpay credentials not set; payment features are disabled');
}

/**
 * Create payment order
 * @param {Number} amount - Amount in rupees
 * @param {String} receiptId - Unique receipt ID
 * @param {Object} notes - Additional notes
 * @returns {Object} - Razorpay order object
 */
exports.createPaymentOrder = async (amount, receiptId, notes = {}) => {
  try {
    if (!razorpay) {
      throw new Error('Razorpay not configured');
    }
    const options = {
      amount: amount * 100, // Amount in paise
      currency: 'INR',
      receipt: receiptId,
      notes: notes,
      payment_capture: 1 // Auto capture payment
    };

    const order = await razorpay.orders.create(options);
    logger.info(`Payment order created: ${order.id}`);
    
    return order;

  } catch (error) {
    logger.error(`Error creating payment order: ${error.message}`);
    throw new Error('Payment order creation failed');
  }
};

/**
 * Verify payment signature
 * @param {String} orderId - Razorpay order ID
 * @param {String} paymentId - Razorpay payment ID
 * @param {String} signature - Razorpay signature
 * @returns {Boolean} - True if signature is valid
 */
exports.verifyPaymentSignature = (orderId, paymentId, signature) => {
  try {
    const text = `${orderId}|${paymentId}`;
    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(text)
      .digest('hex');

    return generated_signature === signature;

  } catch (error) {
    logger.error(`Error verifying payment signature: ${error.message}`);
    return false;
  }
};

/**
 * Fetch payment details
 * @param {String} paymentId - Razorpay payment ID
 * @returns {Object} - Payment details
 */
exports.fetchPayment = async (paymentId) => {
  try {
    if (!razorpay) {
      throw new Error('Razorpay not configured');
    }
    const payment = await razorpay.payments.fetch(paymentId);
    return payment;

  } catch (error) {
    logger.error(`Error fetching payment: ${error.message}`);
    throw new Error('Payment fetch failed');
  }
};

/**
 * Create refund
 * @param {String} paymentId - Razorpay payment ID
 * @param {Number} amount - Amount to refund (optional, full refund if not provided)
 * @returns {Object} - Refund object
 */
exports.createRefund = async (paymentId, amount = null) => {
  try {
    if (!razorpay) {
      throw new Error('Razorpay not configured');
    }
    const options = amount ? { amount: amount * 100 } : {};
    const refund = await razorpay.payments.refund(paymentId, options);
    
    logger.info(`Refund created: ${refund.id}`);
    return refund;

  } catch (error) {
    logger.error(`Error creating refund: ${error.message}`);
    throw new Error('Refund creation failed');
  }
};

/**
 * Generate payment link
 * @param {Number} amount - Amount in rupees
 * @param {String} description - Payment description
 * @param {Object} customer - Customer details (name, email, contact)
 * @param {String} callbackUrl - Callback URL after payment
 * @returns {Object} - Payment link object
 */
exports.createPaymentLink = async (amount, description, customer, callbackUrl) => {
  try {
    if (!razorpay) {
      throw new Error('Razorpay not configured');
    }
    const options = {
      amount: amount * 100,
      currency: 'INR',
      description: description,
      customer: {
        name: customer.name,
        email: customer.email,
        contact: customer.contact
      },
      notify: {
        sms: true,
        email: true
      },
      callback_url: callbackUrl,
      callback_method: 'get'
    };

    const paymentLink = await razorpay.paymentLink.create(options);
    logger.info(`Payment link created: ${paymentLink.id}`);
    
    return paymentLink;

  } catch (error) {
    logger.error(`Error creating payment link: ${error.message}`);
    throw new Error('Payment link creation failed');
  }
};

/**
 * Verify webhook signature
 * @param {String} webhookBody - Webhook request body
 * @param {String} signature - Razorpay signature from header
 * @returns {Boolean} - True if signature is valid
 */
exports.verifyWebhookSignature = (webhookBody, signature) => {
  try {
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(webhookBody)
      .digest('hex');

    return expectedSignature === signature;

  } catch (error) {
    logger.error(`Error verifying webhook signature: ${error.message}`);
    return false;
  }
};
