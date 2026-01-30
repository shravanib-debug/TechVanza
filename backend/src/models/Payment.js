const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order',
        },
        transaction: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
        },
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            default: 'INR',
        },
        method: {
            type: String,
            enum: ['razorpay', 'wallet', 'bank_transfer', 'upi', 'cash'],
            required: true,
        },
        type: {
            type: String,
            enum: ['payment', 'refund', 'payout'],
            default: 'payment',
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
            default: 'pending',
        },
        razorpay: {
            orderId: String,
            paymentId: String,
            signature: String,
        },
        bankDetails: {
            accountNumber: String,
            ifscCode: String,
            accountName: String,
            bankName: String,
        },
        upiId: {
            type: String,
        },
        failureReason: {
            type: String,
        },
        refundDetails: {
            refundId: String,
            refundAmount: Number,
            refundReason: String,
            refundedAt: Date,
        },
        metadata: {
            type: mongoose.Schema.Types.Mixed,
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient queries
paymentSchema.index({ user: 1, createdAt: -1 });
paymentSchema.index({ order: 1 });
paymentSchema.index({ 'razorpay.orderId': 1 });
paymentSchema.index({ 'razorpay.paymentId': 1 });

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;
