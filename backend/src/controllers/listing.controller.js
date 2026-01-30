const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { listingService } = require('../services');

// Helper to create ApiError
class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
    }
}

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
        throw new ApiError(httpStatus.NOT_FOUND, 'Listing not found');
    }
    
    // Role-based access check - generators can view their own listings
    const userRole = req.user.role;
    const sellerId = listing.seller._id ? listing.seller._id.toString() : listing.seller.toString();
    
    // Allow all roles to view listings (remove generator restriction for better UX)
    // Generators can only create, but should be able to view their own
    if (userRole === 'generator' && sellerId !== req.user.id) {
        throw new ApiError(httpStatus.FORBIDDEN, 'You can only view your own listings');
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
        throw new ApiError(httpStatus.NOT_FOUND, 'Listing not found');
    }
    
    // Only seller can update their listing
    const sellerId = listing.seller._id ? listing.seller._id.toString() : listing.seller.toString();
    if (sellerId !== req.user.id) {
        throw new ApiError(httpStatus.FORBIDDEN, 'You can only update your own listings');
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
