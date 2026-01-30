const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { walletService, paymentService } = require('../services');

/**
 * Get wallet balance
 */
const getBalance = catchAsync(async (req, res) => {
    const balance = await walletService.getBalance(req.user.id);
    res.send(balance);
});

/**
 * Get wallet transactions
 */
const getTransactions = catchAsync(async (req, res) => {
    const { limit, page, type } = req.query;
    const transactions = await walletService.getTransactions(req.user.id, { limit, page, type });
    res.send(transactions);
});

/**
 * Add money to wallet (initiate payment)
 */
const addMoney = catchAsync(async (req, res) => {
    const { amount } = req.body;
    
    // Create Razorpay order
    const razorpayOrder = await paymentService.createRazorpayOrder(amount, 'INR', {
        userId: req.user.id.toString(),
        type: 'wallet_recharge',
    });

    // Create payment record
    const payment = await paymentService.createPayment({
        user: req.user.id,
        amount,
        method: 'razorpay',
        type: 'payment',
        status: 'pending',
        razorpay: {
            orderId: razorpayOrder.id,
        },
    });

    res.send({
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        paymentId: payment._id,
        key: process.env.RAZORPAY_KEY_ID,
    });
});

/**
 * Verify payment and credit wallet
 */
const verifyPayment = catchAsync(async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Process and verify payment
    const payment = await paymentService.processPayment(
        req.user.id,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    );

    // Credit wallet
    await walletService.creditWallet(
        req.user.id,
        payment.amount,
        'deposit',
        'Wallet recharge via Razorpay',
        { paymentId: razorpay_payment_id }
    );

    const balance = await walletService.getBalance(req.user.id);

    res.send({
        success: true,
        message: 'Payment successful',
        balance,
    });
});

/**
 * Withdraw from wallet
 */
const withdraw = catchAsync(async (req, res) => {
    const { amount, bankDetails } = req.body;

    // Check balance
    const wallet = await walletService.getBalance(req.user.id);
    if (wallet.balance < amount) {
        return res.status(httpStatus.BAD_REQUEST).send({
            message: 'Insufficient balance',
        });
    }

    // Debit wallet
    const transaction = await walletService.debitWallet(
        req.user.id,
        amount,
        'withdrawal',
        `Withdrawal to bank account ending ${bankDetails.accountNumber.slice(-4)}`
    );

    // In production: Initiate bank transfer via payment gateway
    // For now, just create the transaction record

    res.send({
        success: true,
        message: 'Withdrawal initiated',
        transaction,
        newBalance: wallet.balance - amount,
    });
});

module.exports = {
    getBalance,
    getTransactions,
    addMoney,
    verifyPayment,
    withdraw,
};
