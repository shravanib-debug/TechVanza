const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { reviewService } = require('../services');

/**
 * Create a review
 */
const createReview = catchAsync(async (req, res) => {
    const reviewData = {
        ...req.body,
        reviewer: req.user.id,
    };
    
    const review = await reviewService.createReview(reviewData);
    res.status(httpStatus.CREATED).send(review);
});

/**
 * Get reviews for a user
 */
const getReviewsForUser = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const { limit, page, sortBy } = req.query;
    
    const result = await reviewService.getReviewsForUser(userId, { limit, page, sortBy });
    res.send(result);
});

/**
 * Get review by ID
 */
const getReview = catchAsync(async (req, res) => {
    const { reviewId } = req.params;
    const review = await reviewService.getReviewById(reviewId);
    
    if (!review) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'Review not found' });
    }
    
    res.send(review);
});

/**
 * Add response to a review
 */
const addResponse = catchAsync(async (req, res) => {
    const { reviewId } = req.params;
    const { content } = req.body;
    
    const review = await reviewService.addResponse(reviewId, req.user.id, content);
    res.send(review);
});

/**
 * Delete a review
 */
const deleteReview = catchAsync(async (req, res) => {
    const { reviewId } = req.params;
    await reviewService.deleteReview(reviewId, req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

/**
 * Get review stats for a user
 */
const getReviewStats = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const stats = await reviewService.getReviewStats(userId);
    res.send(stats);
});

module.exports = {
    createReview,
    getReviewsForUser,
    getReview,
    addResponse,
    deleteReview,
    getReviewStats,
};
