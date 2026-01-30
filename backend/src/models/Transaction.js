const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema(
    {
        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        listing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Listing',
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        price: {
            type: Number,
            required: true,
        },
        totalAmount: {
            type: Number,
            required: true,
        },
        // Legacy field for backwards compatibility
        amount: {
            type: Number,
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'in_transit', 'delivered', 'processing', 'completed', 'cancelled', 'accepted', 'rejected'],
            default: 'pending',
        },
        deliveryOption: {
            type: String,
            enum: ['pickup', 'delivery'],
            default: 'pickup',
        },
        deliveryAddress: {
            type: String,
        },
        notes: {
            type: String,
        },
        paymentMethod: {
            type: String,
            enum: ['wallet', 'bank', 'cod'],
            default: 'wallet',
        },
        paymentId: {
            type: String,
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'failed', 'refunded'],
            default: 'pending',
        },
        cancelledBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        cancelledAt: {
            type: Date,
        },
        // For tracking provenance in recycled products
        sourceTransaction: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
        },
    },
    {
        timestamps: true,
    }
);

// Pre-save to set amount for backwards compatibility
transactionSchema.pre('save', function(next) {
    if (!this.amount && this.totalAmount) {
        this.amount = this.totalAmount;
    }
    next();
});

const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;
