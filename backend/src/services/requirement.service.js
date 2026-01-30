const Requirement = require('../models/Requirement');
const User = require('../models/User');
const httpStatus = require('http-status');

/**
 * Create a new requirement (manufacturers only)
 * @param {Object} reqBody
 * @param {ObjectId} manufacturerId
 * @returns {Promise<Requirement>}
 */
const createRequirement = async (reqBody, manufacturerId) => {
    const requirement = new Requirement({
        ...reqBody,
        manufacturer: manufacturerId,
    });
    await requirement.save();
    return requirement;
};

/**
 * Get requirements with filters
 * @param {Object} filter
 * @param {Object} options
 * @returns {Promise<QueryResult>}
 */
const getRequirements = async (filter = {}, options = {}) => {
    const {
        sortBy = 'createdAt:desc',
        limit = 10,
        page = 1,
        ...queryFilter
    } = options;

    // Parse sorting
    const sortOptions = {};
    if (sortBy) {
        const [field, order] = sortBy.split(':');
        sortOptions[field] = order === 'desc' ? -1 : 1;
    }

    const requirements = await Requirement
        .find({ ...filter, ...queryFilter })
        .populate('manufacturer', 'name email avatar company trustScore')
        .populate('responses.supplier', 'name email avatar company trustScore')
        .sort(sortOptions)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .lean();

    const total = await Requirement.countDocuments({ ...filter, ...queryFilter });

    return {
        results: requirements,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        totalResults: total,
    };
};

/**
 * Get requirement by id
 * @param {ObjectId} id
 * @returns {Promise<Requirement>}
 */
const getRequirementById = async (id) => {
    return Requirement.findById(id)
        .populate('manufacturer', 'name email avatar trustScore location')
        .populate('responses.supplier', 'name email avatar trustScore');
};

/**
 * Update requirement by id
 * @param {ObjectId} requirementId
 * @param {Object} updateBody
 * @returns {Promise<Requirement>}
 */
const updateRequirementById = async (requirementId, updateBody) => {
    const requirement = await getRequirementById(requirementId);
    if (!requirement) {
        throw new Error('Requirement not found');
    }
    Object.assign(requirement, updateBody);
    await requirement.save();
    return requirement;
};

/**
 * Delete requirement by id
 * @param {ObjectId} requirementId
 * @returns {Promise<Requirement>}
 */
const deleteRequirementById = async (requirementId) => {
    const requirement = await getRequirementById(requirementId);
    if (!requirement) {
        throw new Error('Requirement not found');
    }
    await requirement.deleteOne();
    return requirement;
};

/**
 * Add response to requirement
 * @param {ObjectId} requirementId
 * @param {ObjectId} supplierId
 * @param {Object} responseData
 * @returns {Promise<Requirement>}
 */
const addResponse = async (requirementId, supplierId, responseData) => {
    const requirement = await Requirement.findById(requirementId);
    if (!requirement) {
        throw new Error('Requirement not found');
    }

    // Check if supplier already responded
    const existingResponse = requirement.responses.find(
        r => r.supplier.toString() === supplierId.toString()
    );
    if (existingResponse) {
        throw new Error('You have already responded to this requirement');
    }

    requirement.responses.push({
        supplier: supplierId,
        ...responseData,
    });

    await requirement.save();
    return requirement;
};

/**
 * Update response status (accept/reject)
 * @param {ObjectId} requirementId
 * @param {ObjectId} responseId
 * @param {string} status
 * @returns {Promise<Requirement>}
 */
const updateResponseStatus = async (requirementId, responseId, status) => {
    const requirement = await Requirement.findById(requirementId);
    if (!requirement) {
        throw new Error('Requirement not found');
    }

    const response = requirement.responses.id(responseId);
    if (!response) {
        throw new Error('Response not found');
    }

    response.status = status;
    
    // If accepted, mark requirement as fulfilled
    if (status === 'accepted') {
        requirement.status = 'fulfilled';
    }

    await requirement.save();
    return requirement;
};

/**
 * Get requirements for a specific user based on role
 * @param {ObjectId} userId
 * @param {string} userRole
 * @returns {Promise<Array>}
 */
const getRequirementsForUser = async (userId, userRole) => {
    let filter = { status: 'active' };

    if (userRole === 'manufacturer') {
        filter.manufacturer = userId;
    } else if (['generator', 'recycler'].includes(userRole)) {
        // Show public requirements they can respond to
        filter.manufacturer = { $ne: userId };
    }

    return getRequirements(filter);
};

/**
 * Search requirements by location and category
 * @param {Object} searchParams
 * @returns {Promise<Array>}
 */
const searchRequirements = async (searchParams) => {
    const { lat, lng, radius = 50, category, materialType, maxPrice } = searchParams;
    
    const filter = { status: 'active' };
    
    if (lat && lng) {
        filter.location = {
            $near: {
                $geometry: {
                    type: 'Point',
                    coordinates: [lng, lat],
                },
                $maxDistance: radius * 1000, // Convert km to meters
            },
        };
    }

    if (category) filter.category = category;
    if (materialType) filter.materialType = new RegExp(materialType, 'i');
    if (maxPrice) filter.maxPrice = { $lte: maxPrice };

    return getRequirements(filter);
};

/**
 * Get nearby requirements
 * @param {number} lat
 * @param {number} lng
 * @param {number} radius - in kilometers
 * @returns {Promise<Requirement[]>}
 */
const getNearbyRequirements = async (lat, lng, radius = 50) => {
    const radiusInRadians = radius / 6378.1; // Earth radius in km

    return Requirement.find({
        deliveryLocation: {
            $geoWithin: {
                $centerSphere: [[lng, lat], radiusInRadians]
            }
        },
        status: 'active'
    })
    .populate('manufacturer', 'name email avatar trustScore location')
    .populate('responses.supplier', 'name email avatar trustScore');
};

module.exports = {
    createRequirement,
    getRequirements,
    getRequirementById,
    updateRequirementById,
    deleteRequirementById,
    addResponse,
    updateResponseStatus,
    getRequirementsForUser,
    searchRequirements,
    getNearbyRequirements,
};