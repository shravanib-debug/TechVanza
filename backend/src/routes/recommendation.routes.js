const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const recommendationController = require('../controllers/recommendation.controller');

router.use(auth());

router.get('/', recommendationController.getRecommendations);
router.get('/buyers/:listingId', recommendationController.getPotentialBuyers);
router.post('/predict-price', recommendationController.predictPrice);
router.post('/track', recommendationController.trackInteraction);
router.post('/refresh', recommendationController.refreshRecommendations);

module.exports = router;
