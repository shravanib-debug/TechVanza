const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema(
    {
        reviewer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        reviewee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        transaction: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
            required: true,
        },
        listing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Listing',
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        qualityRating: {
            type: Number,
            min: 1,
            max: 5,
        },
        communicationRating: {
            type: Number,
            min: 1,
            max: 5,
        },
        deliveryRating: {
            type: Number,
            min: 1,
            max: 5,
        },
        comment: {
            type: String,
            maxlength: 1000,
        },
        images: [String],
        isVerified: {
            type: Boolean,
            default: true,
        },
        response: {
            content: String,
            respondedAt: Date,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate reviews
reviewSchema.index({ reviewer: 1, transaction: 1 }, { unique: true });

// Index for efficient queries
reviewSchema.index({ reviewee: 1, createdAt: -1 });

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;
