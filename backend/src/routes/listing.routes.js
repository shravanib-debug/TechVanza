const express = require('express');
const listingController = require('../controllers/listing.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

router
    .route('/')
    .post(auth(), listingController.createListing)
    .get(listingController.getListings);

router
    .route('/:listingId')
    .get(listingController.getListing);

module.exports = router;
