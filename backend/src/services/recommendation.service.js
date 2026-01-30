const axios = require('axios');
const config = require('../config/config');
const User = require('../models/User');
const Listing = require('../models/Listing');

const ML_SERVICE_URL = config.mlService?.url || 'http://localhost:8000';

/**
 * Get recommendations for a buyer
 * @param {ObjectId} buyerId
 * @param {Object} location - { lat, lng }
 * @param {number} limit
 * @returns {Promise<Array>}
 */
const getRecommendationsForBuyer = async (buyerId, location, limit = 10) => {
    try {
        const user = await User.findById(buyerId);
        if (!user) {
            throw new Error('User not found');
        }

        // Try ML service first
        try {
            const response = await axios.post(`${ML_SERVICE_URL}/ml/recommend/listings`, {
                buyer_id: buyerId.toString(),
                location,
                preferences: user.preferences,
                limit,
            }, { timeout: 5000 });

            return response.data.recommendations;
        } catch (mlError) {
            console.log('ML service unavailable, using fallback:', mlError.message);
        }

        // Fallback: Simple location-based recommendations
        return getFallbackRecommendations(user, location, limit);
    } catch (error) {
        console.error('Recommendation error:', error);
        throw error;
    }
};

/**
 * Fallback recommendations when ML service is unavailable
 * @param {User} user
 * @param {Object} location
 * @param {number} limit
 * @returns {Promise<Array>}
 */
const getFallbackRecommendations = async (user, location, limit) => {
    const query = { status: 'active' };

    // Filter by user preferences if available
    if (user.preferences?.materials?.length > 0) {
        query.category = { $in: user.preferences.materials };
    }

    // Add location-based query if coordinates provided
    if (location?.lat && location?.lng) {
        const maxDistance = (user.preferences?.maxDistance || 50) * 1000; // Convert to meters
        query.location = {
            $near: {
                $geometry: {
                    type: 'Point',
                    coordinates: [location.lng, location.lat],
                },
                $maxDistance: maxDistance,
            },
        };
    }

    const listings = await Listing.find(query)
        .limit(limit)
        .populate('seller', 'name avatar trustScore');

    // Calculate simple match scores
    return listings.map((listing) => {
        let matchScore = 0.5; // Base score

        // Boost for matching category
        if (user.preferences?.materials?.includes(listing.category)) {
            matchScore += 0.2;
        }

        // Boost for matching quality
        if (user.preferences?.qualityGrades?.includes(listing.quality)) {
            matchScore += 0.1;
        }

        // Boost for price in range
        if (user.preferences?.priceRange) {
            const { min, max } = user.preferences.priceRange;
            if (listing.price >= (min || 0) && listing.price <= (max || Infinity)) {
                matchScore += 0.15;
            }
        }

        // Boost for seller trust score
        if (listing.seller?.trustScore > 70) {
            matchScore += 0.05;
        }

        return {
            listing: listing.toObject(),
            matchScore: Math.min(matchScore, 1),
            reason: getMatchReason(matchScore),
        };
    });
};

/**
 * Get match reason text
 * @param {number} score
 * @returns {string}
 */
const getMatchReason = (score) => {
    if (score >= 0.9) return 'Perfect match for your preferences';
    if (score >= 0.8) return 'Highly recommended for you';
    if (score >= 0.7) return 'Good match based on your history';
    if (score >= 0.6) return 'Matches your material preferences';
    return 'Nearby listing you might like';
};

/**
 * Get potential buyers for a new listing
 * @param {Object} listingData
 * @param {number} radius
 * @returns {Promise<Array>}
 */
const getPotentialBuyers = async (listingData, radius = 50) => {
    try {
        // Try ML service first
        try {
            const response = await axios.post(`${ML_SERVICE_URL}/ml/recommend/buyers`, {
                listing_data: listingData,
                radius_km: radius,
            }, { timeout: 5000 });

            return response.data.buyers;
        } catch (mlError) {
            console.log('ML service unavailable for buyer matching:', mlError.message);
        }

        // Fallback: Find buyers interested in this category/location
        const query = {
            role: { $in: ['recycler', 'manufacturer'] },
            status: 'active',
        };

        if (listingData.location?.coordinates) {
            query.location = {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: listingData.location.coordinates,
                    },
                    $maxDistance: radius * 1000,
                },
            };
        }

        const buyers = await User.find(query).limit(20);

        return buyers
            .filter((buyer) => {
                // Filter by preferences if set
                if (buyer.preferences?.materials?.length > 0) {
                    return buyer.preferences.materials.includes(listingData.category);
                }
                return true;
            })
            .map((buyer) => ({
                userId: buyer._id,
                name: buyer.name,
                matchScore: 0.7,
            }));
    } catch (error) {
        console.error('Buyer matching error:', error);
        return [];
    }
};

/**
 * Predict price for a listing
 * @param {Object} listingData
 * @returns {Promise<Object>}
 */
const predictPrice = async (listingData) => {
    try {
        const response = await axios.post(`${ML_SERVICE_URL}/ml/predict/price`, {
            material_type: listingData.category,
            quality_grade: listingData.quality,
            quantity: listingData.quantity,
            location: listingData.location,
        }, { timeout: 5000 });

        return response.data;
    } catch (error) {
        // Return default price range based on category
        const priceRanges = {
            plastic: { min: 10, max: 50, predicted: 25 },
            paper: { min: 5, max: 25, predicted: 12 },
            metal: { min: 30, max: 150, predicted: 80 },
            glass: { min: 3, max: 15, predicted: 8 },
            ewaste: { min: 50, max: 500, predicted: 200 },
            textile: { min: 8, max: 40, predicted: 20 },
        };

        return priceRanges[listingData.category] || { min: 10, max: 100, predicted: 50 };
    }
};

/**
 * Track recommendation interaction
 * @param {ObjectId} userId
 * @param {ObjectId} listingId
 * @param {string} action - 'view', 'click', 'contact', 'purchase'
 * @returns {Promise<void>}
 */
const trackInteraction = async (userId, listingId, action) => {
    try {
        await axios.post(`${ML_SERVICE_URL}/ml/track`, {
            user_id: userId.toString(),
            listing_id: listingId.toString(),
            action,
            timestamp: new Date().toISOString(),
        }, { timeout: 2000 });
    } catch (error) {
        // Silently fail for tracking
        console.log('Failed to track interaction:', error.message);
    }
};

module.exports = {
    getRecommendationsForBuyer,
    getPotentialBuyers,
    predictPrice,
    trackInteraction,
};
