const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const reviewController = require('../controllers/review.controller');

router.get('/user/:userId', reviewController.getReviewsForUser);
router.get('/user/:userId/stats', reviewController.getReviewStats);
router.get('/:reviewId', reviewController.getReview);

// Protected routes
router.post('/', auth(), reviewController.createReview);
router.post('/:reviewId/response', auth(), reviewController.addResponse);
router.delete('/:reviewId', auth(), reviewController.deleteReview);

module.exports = router;
