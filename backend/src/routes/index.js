const express = require('express');
const router = express.Router();

const authRoute = require('./auth.routes');
const userRoute = require('./user.routes');
const listingRoute = require('./listing.routes');
const transactionRoute = require('./transaction.routes');

router.use('/auth', authRoute);
router.use('/users', userRoute);
router.use('/listings', listingRoute);
router.use('/transactions', transactionRoute);

module.exports = router;
