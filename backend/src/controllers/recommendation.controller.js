const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { recommendationService } = require('../services');

/**
 * Get personalized recommendations for buyer
 */
const getRecommendations = catchAsync(async (req, res) => {
    const { lat, lng, limit } = req.query;
    
    const location = lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : null;
    
    const recommendations = await recommendationService.getRecommendationsForBuyer(
        req.user.id,
        location,
        parseInt(limit) || 10
    );
    
    res.send(recommendations);
});

/**
 * Get potential buyers for a listing (for sellers)
 */
const getPotentialBuyers = catchAsync(async (req, res) => {
    const { listingId } = req.params;
    const { radius } = req.query;
    
    // Get listing data
    const Listing = require('../models/Listing');
    const listing = await Listing.findById(listingId);
    
    if (!listing) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'Listing not found' });
    }
    
    const buyers = await recommendationService.getPotentialBuyers(
        listing.toObject(),
        parseInt(radius) || 50
    );
    
    res.send(buyers);
});

/**
 * Get price prediction for listing
 */
const predictPrice = catchAsync(async (req, res) => {
    const { category, quality, quantity, location } = req.body;
    
    const prediction = await recommendationService.predictPrice({
        category,
        quality,
        quantity,
        location,
    });
    
    res.send(prediction);
});

/**
 * Track recommendation interaction
 */
const trackInteraction = catchAsync(async (req, res) => {
    const { listingId, action } = req.body;
    
    await recommendationService.trackInteraction(req.user.id, listingId, action);
    
    res.status(httpStatus.NO_CONTENT).send();
});

/**
 * Refresh recommendations (force recalculation)
 */
const refreshRecommendations = catchAsync(async (req, res) => {
    const { lat, lng } = req.body;
    
    const location = lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : null;
    
    const recommendations = await recommendationService.getRecommendationsForBuyer(
        req.user.id,
        location,
        10
    );
    
    res.send(recommendations);
});

module.exports = {
    getRecommendations,
    getPotentialBuyers,
    predictPrice,
    trackInteraction,
    refreshRecommendations,
};
