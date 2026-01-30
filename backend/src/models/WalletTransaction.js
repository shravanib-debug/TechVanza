const mongoose = require('mongoose');

const walletTransactionSchema = mongoose.Schema(
    {
        wallet: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Wallet',
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        type: {
            type: String,
            enum: ['credit', 'debit'],
            required: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        category: {
            type: String,
            enum: ['deposit', 'withdrawal', 'payment', 'refund', 'earning', 'bonus'],
            required: true,
        },
        description: {
            type: String,
        },
        reference: {
            type: String,
        },
        relatedTransaction: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
        },
        paymentDetails: {
            paymentId: String,
            orderId: String,
            method: String,
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'reversed'],
            default: 'pending',
        },
        balanceAfter: {
            type: Number,
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient queries
walletTransactionSchema.index({ wallet: 1, createdAt: -1 });
walletTransactionSchema.index({ user: 1, createdAt: -1 });

const WalletTransaction = mongoose.model('WalletTransaction', walletTransactionSchema);

module.exports = WalletTransaction;
