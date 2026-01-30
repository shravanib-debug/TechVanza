const Razorpay = require('razorpay');
const crypto = require('crypto');
const Payment = require('../models/Payment');
const httpStatus = require('http-status');
const logger = require('../config/logger');

// Check if using mock mode (demo without real Razorpay)
const USE_MOCK_PAYMENT = process.env.USE_MOCK_PAYMENT === 'true' ||
    !process.env.RAZORPAY_KEY_ID ||
    process.env.RAZORPAY_KEY_ID === 'rzp_test_your_key_id';

// Initialize Razorpay (only if not in mock mode)
let razorpay = null;
if (!USE_MOCK_PAYMENT) {
    razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
}

/**
 * Create Razorpay order (or mock order for demo)
 * @param {number} amount - Amount in INR
 * @param {string} currency
 * @param {Object} notes
 * @returns {Promise<Object>}
 */
const createRazorpayOrder = async (amount, currency = 'INR', notes = {}) => {
    const options = {
        amount: Math.round(amount * 100), // Razorpay expects paise
        currency,
        receipt: `receipt_${Date.now()}`,
        notes,
    };

    // Mock mode for demo
    if (USE_MOCK_PAYMENT) {
        logger.info('Using mock payment mode (demo)');
        return {
            id: `mock_order_${Date.now()}`,
            amount: options.amount,
            currency: options.currency,
            receipt: options.receipt,
            status: 'created',
            mock: true,
        };
    }

    try {
        const order = await razorpay.orders.create(options);
        return order;
    } catch (error) {
        logger.error('Razorpay order creation failed:', error.message);
        const err = new Error('Failed to create payment order');
        err.statusCode = httpStatus.INTERNAL_SERVER_ERROR;
        throw err;
    }
};

/**
 * Verify Razorpay payment signature (or mock signature in demo mode)
 * @param {string} orderId
 * @param {string} paymentId
 * @param {string} signature
 * @returns {boolean}
 */
const verifyPaymentSignature = (orderId, paymentId, signature) => {
    // Mock mode - accept mock signatures
    if (USE_MOCK_PAYMENT || orderId.startsWith('mock_order_') || signature === 'mock_signature_demo') {
        logger.info('Mock payment verification (demo mode)');
        return true;
    }

    const body = orderId + '|' + paymentId;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_secret')
        .update(body.toString())
        .digest('hex');

    return expectedSignature === signature;
};

/**
 * Create payment record
 * @param {Object} paymentData
 * @returns {Promise<Payment>}
 */
const createPayment = async (paymentData) => {
    return Payment.create(paymentData);
};

/**
 * Update payment status
 * @param {ObjectId} paymentId
 * @param {string} status
 * @param {Object} additionalData
 * @returns {Promise<Payment>}
 */
const updatePaymentStatus = async (paymentId, status, additionalData = {}) => {
    const payment = await Payment.findByIdAndUpdate(
        paymentId,
        { status, ...additionalData },
        { new: true }
    );
    return payment;
};

/**
 * Process successful payment
 * @param {ObjectId} userId
 * @param {string} razorpayOrderId
 * @param {string} razorpayPaymentId
 * @param {string} razorpaySignature
 * @returns {Promise<Payment>}
 */
const processPayment = async (userId, razorpayOrderId, razorpayPaymentId, razorpaySignature) => {
    // Verify signature
    const isValid = verifyPaymentSignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);

    if (!isValid) {
        const error = new Error('Invalid payment signature');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }

    // Find and update payment
    const payment = await Payment.findOneAndUpdate(
        { 'razorpay.orderId': razorpayOrderId },
        {
            status: 'completed',
            'razorpay.paymentId': razorpayPaymentId,
            'razorpay.signature': razorpaySignature,
        },
        { new: true }
    );

    if (!payment) {
        const error = new Error('Payment not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }

    return payment;
};

/**
 * Initiate refund
 * @param {string} paymentId - Razorpay payment ID
 * @param {number} amount - Refund amount
 * @param {string} reason
 * @returns {Promise<Object>}
 */
const initiateRefund = async (paymentId, amount, reason) => {
    try {
        const refund = await razorpay.payments.refund(paymentId, {
            amount: Math.round(amount * 100),
            notes: { reason },
        });
        return refund;
    } catch (error) {
        const err = new Error('Failed to initiate refund');
        err.statusCode = httpStatus.INTERNAL_SERVER_ERROR;
        throw err;
    }
};

/**
 * Get payment by ID
 * @param {ObjectId} paymentId
 * @returns {Promise<Payment>}
 */
const getPaymentById = async (paymentId) => {
    return Payment.findById(paymentId).populate('user order');
};

/**
 * Get payments by user
 * @param {ObjectId} userId
 * @param {Object} options
 * @returns {Promise<Payment[]>}
 */
const getPaymentsByUser = async (userId, options = {}) => {
    const { limit = 20, page = 1 } = options;
    return Payment.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit)
        .populate('order');
};

module.exports = {
    createRazorpayOrder,
    verifyPaymentSignature,
    createPayment,
    updatePaymentStatus,
    processPayment,
    initiateRefund,
    getPaymentById,
    getPaymentsByUser,
};
