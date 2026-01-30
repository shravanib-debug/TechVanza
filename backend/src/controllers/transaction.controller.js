const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { transactionService, paymentService } = require('../services');
const Transaction = require('../models/Transaction');
const Listing = require('../models/Listing');
const Payment = require('../models/Payment');
const logger = require('../config/logger');

/**
 * @desc    Initiate a purchase - creates Razorpay order and transaction record
 * @route   POST /api/v1/transactions/initiate
 * @access  Private
 */
const initiatePayment = catchAsync(async (req, res) => {
    const { listingId, quantity } = req.body;
    const buyerId = req.user.id;

    // Get listing details
    const listing = await Listing.findById(listingId).populate('seller', 'name email');
    if (!listing) {
        return res.status(httpStatus.NOT_FOUND).json({
            status: 'error',
            message: 'Listing not found',
        });
    }

    if (listing.status !== 'active') {
        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'error',
            message: 'Listing is not available for purchase',
        });
    }

    if (listing.seller._id.toString() === buyerId) {
        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'error',
            message: 'You cannot purchase your own listing',
        });
    }

    const requestedQty = quantity || listing.quantity;
    const amount = listing.price * requestedQty;

    // Create Razorpay order
    const razorpayOrder = await paymentService.createRazorpayOrder(amount, 'INR', {
        listingId: listing._id.toString(),
        buyerId,
        sellerId: listing.seller._id.toString(),
    });

    // Create transaction record
    const transaction = await Transaction.create({
        buyer: buyerId,
        seller: listing.seller._id,
        listing: listing._id,
        amount,
        quantity: requestedQty,
        status: 'pending',
        paymentStatus: 'pending',
    });

    // Create payment record
    const payment = await Payment.create({
        user: buyerId,
        transaction: transaction._id,
        amount,
        method: 'razorpay',
        status: 'pending',
        razorpay: {
            orderId: razorpayOrder.id,
        },
    });

    logger.info(`Payment initiated: Order ${razorpayOrder.id} for Transaction ${transaction._id}`);

    res.status(httpStatus.OK).json({
        status: 'success',
        data: {
            orderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            transactionId: transaction._id,
            paymentId: payment._id,
            listing: {
                title: listing.title,
                price: listing.price,
                quantity: requestedQty,
            },
            seller: {
                name: listing.seller.name,
            },
            keyId: process.env.RAZORPAY_KEY_ID,
        },
    });
});

/**
 * @desc    Verify payment after Razorpay callback
 * @route   POST /api/v1/transactions/verify
 * @access  Private
 */
const verifyPayment = catchAsync(async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, transactionId } = req.body;

    // Verify signature
    const isValid = paymentService.verifyPaymentSignature(
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    );

    if (!isValid) {
        // Update payment as failed
        await Payment.findOneAndUpdate(
            { 'razorpay.orderId': razorpay_order_id },
            { status: 'failed', failureReason: 'Invalid signature' }
        );

        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'error',
            message: 'Payment verification failed',
        });
    }

    // Update payment record
    const payment = await Payment.findOneAndUpdate(
        { 'razorpay.orderId': razorpay_order_id },
        {
            status: 'completed',
            'razorpay.paymentId': razorpay_payment_id,
            'razorpay.signature': razorpay_signature,
        },
        { new: true }
    );

    // Update transaction
    const transaction = await Transaction.findByIdAndUpdate(
        transactionId,
        {
            paymentId: razorpay_payment_id,
            paymentStatus: 'paid',
            status: 'accepted',
        },
        { new: true }
    ).populate('listing buyer seller');

    // Update listing quantity or status
    const listing = await Listing.findById(transaction.listing._id);
    if (listing) {
        listing.quantity -= transaction.quantity || 1;
        if (listing.quantity <= 0) {
            listing.status = 'sold';
        }
        await listing.save();
    }

    logger.info(`Payment verified: ${razorpay_payment_id} for Transaction ${transactionId}`);

    res.status(httpStatus.OK).json({
        status: 'success',
        message: 'Payment successful',
        data: {
            transaction,
            payment,
        },
    });
});

/**
 * @desc    Get user's orders (as buyer)
 * @route   GET /api/v1/transactions/my-orders
 * @access  Private
 */
const getMyOrders = catchAsync(async (req, res) => {
    const transactions = await Transaction.find({ buyer: req.user.id })
        .populate('listing', 'title category images price')
        .populate('seller', 'name email')
        .sort({ createdAt: -1 });

    res.status(httpStatus.OK).json({
        status: 'success',
        results: transactions.length,
        data: transactions,
    });
});

/**
 * @desc    Get user's sales (as seller)
 * @route   GET /api/v1/transactions/my-sales
 * @access  Private
 */
const getMySales = catchAsync(async (req, res) => {
    const transactions = await Transaction.find({ seller: req.user.id })
        .populate('listing', 'title category images price')
        .populate('buyer', 'name email')
        .sort({ createdAt: -1 });

    res.status(httpStatus.OK).json({
        status: 'success',
        results: transactions.length,
        data: transactions,
    });
});

/**
 * @desc    Get single transaction
 * @route   GET /api/v1/transactions/:id
 * @access  Private
 */
const getTransaction = catchAsync(async (req, res) => {
    const transaction = await Transaction.findById(req.params.id)
        .populate('listing')
        .populate('buyer', 'name email phone')
        .populate('seller', 'name email phone');

    if (!transaction) {
        return res.status(httpStatus.NOT_FOUND).json({
            status: 'error',
            message: 'Transaction not found',
        });
    }

    // Check if user is buyer or seller
    const userId = req.user.id;
    if (transaction.buyer._id.toString() !== userId &&
        transaction.seller._id.toString() !== userId) {
        return res.status(httpStatus.FORBIDDEN).json({
            status: 'error',
            message: 'Not authorized to view this transaction',
        });
    }

    res.status(httpStatus.OK).json({
        status: 'success',
        data: transaction,
    });
});

/**
 * @desc    Update transaction status (for order tracking)
 * @route   PATCH /api/v1/transactions/:id/status
 * @access  Private (Seller only)
 */
const updateTransactionStatus = catchAsync(async (req, res) => {
    const { status } = req.body;
    const validStatuses = ['accepted', 'shipped', 'delivered', 'completed', 'cancelled'];

    if (!validStatuses.includes(status)) {
        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'error',
            message: `Invalid status. Valid values: ${validStatuses.join(', ')}`,
        });
    }

    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
        return res.status(httpStatus.NOT_FOUND).json({
            status: 'error',
            message: 'Transaction not found',
        });
    }

    // Only seller can update status
    if (transaction.seller.toString() !== req.user.id) {
        return res.status(httpStatus.FORBIDDEN).json({
            status: 'error',
            message: 'Only the seller can update order status',
        });
    }

    transaction.status = status;
    await transaction.save();

    logger.info(`Transaction ${transaction._id} status updated to: ${status}`);

    res.status(httpStatus.OK).json({
        status: 'success',
        data: transaction,
    });
});

/**
 * @desc    Create a transaction (legacy)
 */
const createTransaction = catchAsync(async (req, res) => {
    const transaction = await transactionService.createTransaction(req.body);
    res.status(httpStatus.CREATED).send(transaction);
});

/**
 * @desc    Get all transactions with filters
 */
const getTransactions = catchAsync(async (req, res) => {
    const transactions = await transactionService.queryTransactions(req.query);
    res.send(transactions);
});

module.exports = {
    initiatePayment,
    verifyPayment,
    getMyOrders,
    getMySales,
    getTransaction,
    updateTransactionStatus,
    createTransaction,
    getTransactions,
};
