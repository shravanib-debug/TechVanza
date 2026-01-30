const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { listingService } = require('../services');

const createListing = catchAsync(async (req, res) => {
    req.body.seller = req.user.id;
    const listing = await listingService.createListing(req.body);
    res.status(httpStatus.CREATED).send(listing);
});

const getListings = catchAsync(async (req, res) => {
    const listings = await listingService.queryListings(req.query);
    res.send(listings);
});

const getListing = catchAsync(async (req, res) => {
    const listing = await listingService.getListingById(req.params.listingId);
    if (!listing) {
        throw new Error('Listing not found');
    }
    res.send(listing);
});

module.exports = {
    createListing,
    getListings,
    getListing,
};
