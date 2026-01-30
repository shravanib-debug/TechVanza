/**
 * Create a listing
 * @param {Object} listingBody
 * @returns {Promise<Listing>}
 */
const createListing = async (listingBody) => {
    return {};
};

/**
 * Query for listings
 * @param {Object} filter - Mongo filter
 * @returns {Promise<Listing[]>}
 */
const queryListings = async (filter) => {
    return [];
};

/**
 * Get listing by id
 * @param {ObjectId} id
 * @returns {Promise<Listing>}
 */
const getListingById = async (id) => {
    return {};
};

module.exports = {
    createListing,
    queryListings,
    getListingById
};
