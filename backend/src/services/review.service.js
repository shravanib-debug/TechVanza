const Review = require('../models/Review');
const User = require('../models/User');
const httpStatus = require('http-status');

/**
 * Create a review
 * @param {Object} reviewData
 * @returns {Promise<Review>}
 */
const createReview = async (reviewData) => {
    // Check if review already exists
    const existingReview = await Review.findOne({
        reviewer: reviewData.reviewer,
        transaction: reviewData.transaction,
    });

    if (existingReview) {
        const error = new Error('You have already reviewed this transaction');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }

    const review = await Review.create(reviewData);

    // Update reviewee's trust score
    await updateUserTrustScore(reviewData.reviewee);

    return review.populate(['reviewer', 'reviewee', 'listing']);
};

/**
 * Get reviews for a user
 * @param {ObjectId} userId
 * @param {Object} options
 * @returns {Promise<Object>}
 */
const getReviewsForUser = async (userId, options = {}) => {
    const { limit = 10, page = 1, sortBy = 'createdAt:desc' } = options;
    const [field, order] = sortBy.split(':');

    const reviews = await Review.find({ reviewee: userId })
        .sort({ [field]: order === 'desc' ? -1 : 1 })
        .limit(limit)
        .skip((page - 1) * limit)
        .populate('reviewer', 'name avatar')
        .populate('listing', 'title');

    const totalReviews = await Review.countDocuments({ reviewee: userId });
    const stats = await getReviewStats(userId);

    return {
        reviews,
        totalReviews,
        stats,
        page,
        totalPages: Math.ceil(totalReviews / limit),
    };
};

/**
 * Get review statistics for a user
 * @param {ObjectId} userId
 * @returns {Promise<Object>}
 */
const getReviewStats = async (userId) => {
    const stats = await Review.aggregate([
        { $match: { reviewee: userId } },
        {
            $group: {
                _id: null,
                averageRating: { $avg: '$rating' },
                totalReviews: { $sum: 1 },
                averageQuality: { $avg: '$qualityRating' },
                averageCommunication: { $avg: '$communicationRating' },
                averageDelivery: { $avg: '$deliveryRating' },
                ratingDistribution: {
                    $push: '$rating',
                },
            },
        },
    ]);

    if (stats.length === 0) {
        return {
            averageRating: 0,
            totalReviews: 0,
            ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        };
    }

    // Calculate rating distribution
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    stats[0].ratingDistribution.forEach((rating) => {
        distribution[rating] = (distribution[rating] || 0) + 1;
    });

    return {
        averageRating: Math.round(stats[0].averageRating * 10) / 10,
        totalReviews: stats[0].totalReviews,
        averageQuality: stats[0].averageQuality ? Math.round(stats[0].averageQuality * 10) / 10 : null,
        averageCommunication: stats[0].averageCommunication ? Math.round(stats[0].averageCommunication * 10) / 10 : null,
        averageDelivery: stats[0].averageDelivery ? Math.round(stats[0].averageDelivery * 10) / 10 : null,
        ratingDistribution: distribution,
    };
};

/**
 * Update user's trust score based on reviews
 * @param {ObjectId} userId
 * @returns {Promise<void>}
 */
const updateUserTrustScore = async (userId) => {
    const stats = await getReviewStats(userId);
    
    // Calculate trust score (0-100)
    let trustScore = 0;
    if (stats.totalReviews > 0) {
        // Base score from average rating (60% weight)
        trustScore += (stats.averageRating / 5) * 60;
        
        // Bonus for number of reviews (20% weight, max at 50 reviews)
        const reviewBonus = Math.min(stats.totalReviews / 50, 1) * 20;
        trustScore += reviewBonus;
        
        // Consistency bonus (20% weight)
        const highRatings = (stats.ratingDistribution[4] || 0) + (stats.ratingDistribution[5] || 0);
        const consistencyRatio = highRatings / stats.totalReviews;
        trustScore += consistencyRatio * 20;
    }

    await User.findByIdAndUpdate(userId, {
        trustScore: Math.round(trustScore),
        totalTransactions: stats.totalReviews,
    });
};

/**
 * Get review by ID
 * @param {ObjectId} reviewId
 * @returns {Promise<Review>}
 */
const getReviewById = async (reviewId) => {
    return Review.findById(reviewId)
        .populate('reviewer', 'name avatar')
        .populate('reviewee', 'name avatar')
        .populate('listing', 'title images');
};

/**
 * Add response to review
 * @param {ObjectId} reviewId
 * @param {ObjectId} userId
 * @param {string} content
 * @returns {Promise<Review>}
 */
const addResponse = async (reviewId, userId, content) => {
    const review = await Review.findById(reviewId);
    
    if (!review) {
        const error = new Error('Review not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }

    if (review.reviewee.toString() !== userId.toString()) {
        const error = new Error('Only the reviewed user can respond');
        error.statusCode = httpStatus.FORBIDDEN;
        throw error;
    }

    review.response = {
        content,
        respondedAt: new Date(),
    };
    await review.save();

    return review;
};

/**
 * Delete review
 * @param {ObjectId} reviewId
 * @param {ObjectId} userId
 * @returns {Promise<void>}
 */
const deleteReview = async (reviewId, userId) => {
    const review = await Review.findById(reviewId);
    
    if (!review) {
        const error = new Error('Review not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }

    if (review.reviewer.toString() !== userId.toString()) {
        const error = new Error('Cannot delete this review');
        error.statusCode = httpStatus.FORBIDDEN;
        throw error;
    }

    await review.deleteOne();
    await updateUserTrustScore(review.reviewee);
};

module.exports = {
    createReview,
    getReviewsForUser,
    getReviewStats,
    updateUserTrustScore,
    getReviewById,
    addResponse,
    deleteReview,
};
