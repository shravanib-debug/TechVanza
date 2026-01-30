const express = require('express');
const router = express.Router();

const authRoute = require('./auth.routes');
const userRoute = require('./user.routes');
const listingRoute = require('./listing.routes');
const transactionRoute = require('./transaction.routes');
const requirementRoute = require('./requirement.routes');
const walletRoute = require('./wallet.routes');
const messageRoute = require('./message.routes');
const notificationRoute = require('./notification.routes');
const reviewRoute = require('./review.routes');
const uploadRoute = require('./upload.routes');
const recommendationRoute = require('./recommendation.routes');
const adminRoute = require('./admin.routes');
const wasteDetectionRoute = require('./wasteDetection.routes');

router.use('/auth', authRoute);
router.use('/users', userRoute);
router.use('/listings', listingRoute);
router.use('/transactions', transactionRoute);
router.use('/requirements', requirementRoute);
router.use('/wallet', walletRoute);
router.use('/messages', messageRoute);
router.use('/notifications', notificationRoute);
router.use('/reviews', reviewRoute);
router.use('/upload', uploadRoute);
router.use('/recommendations', recommendationRoute);
router.use('/admin', adminRoute);
router.use('/waste', wasteDetectionRoute);

module.exports = router;
