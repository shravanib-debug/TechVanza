const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { listingService } = require('../services');

const createListing = catchAsync(async (req, res) => {
    const listing = await listingService.createListing(req.body, req.user.id, req.user.role);
    res.status(httpStatus.CREATED).send(listing);
});

const getListings = catchAsync(async (req, res) => {
    const listings = await listingService.queryListings(req.query, {}, req.user.role);
    res.send(listings);
});

const getListing = catchAsync(async (req, res) => {
    const listing = await listingService.getListingById(req.params.listingId);
    if (!listing) {
        throw new Error('Listing not found');
    }
    
    // Role-based access check
    const userRole = req.user.role;
    if (userRole === 'generator' && listing.seller.toString() !== req.user.id) {
        throw new Error('Generators can only view their own listings');
    }
    
    res.send(listing);
});

const getNearbyListings = catchAsync(async (req, res) => {
    const { lat, lng, radius } = req.query;
    const listings = await listingService.getNearbyListings(
        parseFloat(lat), 
        parseFloat(lng), 
        req.user.role,
        radius ? parseInt(radius) : undefined
    );
    res.send(listings);
});

const getMyListings = catchAsync(async (req, res) => {
    const listings = await listingService.getListingsBySeller(req.user.id);
    res.send(listings);
});

const getAvailableMaterials = catchAsync(async (req, res) => {
    const materials = await listingService.getAvailableMaterials(req.user.role, req.query);
    res.send(materials);
});

const updateListing = catchAsync(async (req, res) => {
    const listing = await listingService.getListingById(req.params.listingId);
    if (!listing) {
        throw new Error('Listing not found');
    }
    
    // Only seller can update their listing
    if (listing.seller.toString() !== req.user.id) {
        throw new Error('You can only update your own listings');
    }
    
    const updatedListing = await listingService.updateListingById(req.params.listingId, req.body);
    res.send(updatedListing);
});

module.exports = {
    createListing,
    getListings,
    getListing,
    getNearbyListings,
    getMyListings,
    getAvailableMaterials,
    updateListing
};
