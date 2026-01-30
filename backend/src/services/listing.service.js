const Listing = require('../models/Listing');
const httpStatus = require('http-status');

/**
 * Create a listing
 * @param {Object} listingBody
 * @returns {Promise<Listing>}
 */
const createListing = async (listingBody) => {
    return Listing.create(listingBody);
};

/**
 * Query for listings
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<Listing[]>}
 */
const queryListings = async (filter, options = {}) => {
    // Simple implementation without advanced pagination/sorting library initially
    return Listing.find(filter).populate('seller', 'name email');
};

/**
 * Get listing by id
 * @param {ObjectId} id
 * @returns {Promise<Listing>}
 */
const getListingById = async (id) => {
    return Listing.findById(id).populate('seller', 'name email');
};

/**
 * Get listings by nearby location
 * @param {number} lat
 * @param {number} lng
 * @param {number} radius - in kilometers
 * @returns {Promise<Listing[]>}
 */
const getNearbyListings = async (lat, lng, radius = 50) => {
    const radiusInRadians = radius / 6378.1; // Earth radius in km

    return Listing.find({
        location: {
            $geoWithin: {
                $centerSphere: [[lng, lat], radiusInRadians]
            }
        },
        status: 'active'
    }).populate('seller', 'name email');
};

/**
 * Update listing by id
 * @param {ObjectId} listingId
 * @param {Object} updateBody
 * @returns {Promise<Listing>}
 */
const updateListingById = async (listingId, updateBody) => {
    const listing = await getListingById(listingId);
    if (!listing) {
        const error = new Error('Listing not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    Object.assign(listing, updateBody);
    await listing.save();
    return listing;
};

module.exports = {
    createListing,
    queryListings,
    getListingById,
    getNearbyListings,
    updateListingById
};
