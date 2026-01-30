const express = require('express');
const listingController = require('../controllers/listing.controller');
const auth = require('../middlewares/auth.middleware');
const { supplierOnly, validateManufacturerAccess, anyRole } = require('../middlewares/roleAuth.middleware');
const router = express.Router();

router
    .route('/')
    .post(auth(), supplierOnly, validateManufacturerAccess, listingController.createListing)
    .get(auth(), anyRole, listingController.getListings);

router
    .route('/nearby')
    .get(auth(), anyRole, listingController.getNearbyListings);

router
    .route('/my-listings')
    .get(auth(), supplierOnly, listingController.getMyListings);

router
    .route('/available-materials')
    .get(auth(), anyRole, listingController.getAvailableMaterials);

router
    .route('/:listingId')
    .get(auth(), anyRole, listingController.getListing)
    .put(auth(), supplierOnly, listingController.updateListing);

module.exports = router;
