const Listing = require('../models/Listing');
const httpStatus = require('http-status');

/**
 * Create a listing with role-based validation
 * @param {Object} listingBody
 * @param {ObjectId} userId
 * @param {string} userRole
 * @returns {Promise<Listing>}
 */
const createListing = async (listingBody, userId, userRole) => {
    // Validate role permissions
    if (userRole === 'manufacturer') {
        throw new Error('Manufacturers cannot create listings. Use requirements instead.');
    }
    
    if (!['generator', 'recycler'].includes(userRole)) {
        throw new Error('Only generators and recyclers can create listings.');
    }
    
    // Set role-based properties
    const listingData = {
        ...listingBody,
        seller: userId,
        sellerRole: userRole,
        sourceType: userRole === 'generator' ? 'waste' : 'recycled',
    };
    
    // If recycler, set default originalSource if not provided
    if (userRole === 'recycler') {
        listingData.originalSource = listingBody.originalSource || {
            processedBy: userId,
            processedDate: new Date(),
        };
    }
    
    return Listing.create(listingData);
};

/**
 * Query for listings with role-based filtering
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} userRole - Role of the requesting user
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<Listing[]>}
 */
const queryListings = async (filter, options = {}, userRole) => {
    const roleBasedFilter = { ...filter };
    
    // Role-based viewing restrictions
    if (userRole === 'recycler') {
        // Recyclers can only see waste listings from generators
        roleBasedFilter.sourceType = 'waste';
    } else if (userRole === 'manufacturer') {
        // Manufacturers can only see recycled materials from recyclers
        roleBasedFilter.sourceType = 'recycled';
    } else if (userRole === 'generator') {
        // Generators cannot view listings (they only create)
        return [];
    }
    
    // Add default active status filter
    roleBasedFilter.status = roleBasedFilter.status || 'active';
    
    return Listing.find(roleBasedFilter).populate('seller', 'name email location contactNumber');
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
 * Get listings by nearby location with role-based filtering
 * @param {number} lat
 * @param {number} lng
 * @param {string} userRole - Role of the requesting user
 * @param {number} radius - in kilometers
 * @returns {Promise<Listing[]>}
 */
const getNearbyListings = async (lat, lng, userRole, radius = 50) => {
    const radiusInRadians = radius / 6378.1; // Earth radius in km
    const filter = {
        location: {
            $geoWithin: {
                $centerSphere: [[lng, lat], radiusInRadians]
            }
        },
        status: 'active'
    };
    
    // Apply role-based filtering
    if (userRole === 'recycler') {
        filter.sourceType = 'waste';
    } else if (userRole === 'manufacturer') {
        filter.sourceType = 'recycled';
    } else if (userRole === 'generator') {
        return []; // Generators cannot view listings
    }

    return Listing.find(filter).populate('seller', 'name email location contactNumber');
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

/**
 * Get listings by seller (user's own listings)
 * @param {ObjectId} sellerId
 * @returns {Promise<Listing[]>}
 */
const getListingsBySeller = async (sellerId) => {
    return Listing.find({ seller: sellerId }).populate('seller', 'name email');
};

/**
 * Get available materials for specific role
 * @param {string} userRole
 * @param {Object} filters
 * @returns {Promise<Listing[]>}
 */
const getAvailableMaterials = async (userRole, filters = {}) => {
    const baseFilter = { status: 'active', ...filters };
    
    if (userRole === 'recycler') {
        // Recyclers can buy waste materials from generators
        baseFilter.sourceType = 'waste';
    } else if (userRole === 'manufacturer') {
        // Manufacturers can buy recycled materials from recyclers
        baseFilter.sourceType = 'recycled';
    } else {
        return []; // Generators don't buy materials
    }
    
    return Listing.find(baseFilter)
        .populate('seller', 'name email location contactNumber trustScore')
        .sort({ createdAt: -1 });
};

module.exports = {
    createListing,
    queryListings,
    getListingById,
    getNearbyListings,
    updateListingById,
    getListingsBySeller,
    getAvailableMaterials
};
