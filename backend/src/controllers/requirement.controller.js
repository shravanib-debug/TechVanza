const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { requirementService } = require('../services');

const createRequirement = catchAsync(async (req, res) => {
    // Only manufacturers can create requirements
    if (req.user.role !== 'manufacturer') {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'Only manufacturers can create requirements',
        });
    }

    const requirement = await requirementService.createRequirement(req.body, req.user.id);
    res.status(httpStatus.CREATED).send(requirement);
});

const getRequirements = catchAsync(async (req, res) => {
    const filter = {};
    const options = {
        sortBy: req.query.sortBy,
        limit: parseInt(req.query.limit) || 10,
        page: parseInt(req.query.page) || 1,
    };

    // Role-based filtering
    if (req.user.role === 'manufacturer') {
        filter.manufacturer = req.user.id;
    } else {
        // Generators and recyclers see active public requirements
        filter.status = 'active';
        filter.manufacturer = { $ne: req.user.id };
    }

    // Additional filters
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.urgency) filter.urgency = req.query.urgency;

    const result = await requirementService.getRequirements(filter, options);
    res.send(result);
});

const getRequirement = catchAsync(async (req, res) => {
    const requirement = await requirementService.getRequirementById(req.params.requirementId);
    if (!requirement) {
        return res.status(httpStatus.NOT_FOUND).json({
            message: 'Requirement not found',
        });
    }

    // Increment view count if not the owner
    if (requirement.manufacturer.toString() !== req.user.id.toString()) {
        requirement.viewCount += 1;
        await requirement.save();
    }

    res.send(requirement);
});

const updateRequirement = catchAsync(async (req, res) => {
    const requirement = await requirementService.getRequirementById(req.params.requirementId);
    if (!requirement) {
        return res.status(httpStatus.NOT_FOUND).json({
            message: 'Requirement not found',
        });
    }

    // Only owner can update
    if (requirement.manufacturer.toString() !== req.user.id.toString()) {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'You can only update your own requirements',
        });
    }

    const updatedRequirement = await requirementService.updateRequirementById(
        req.params.requirementId,
        req.body
    );
    res.send(updatedRequirement);
});

const deleteRequirement = catchAsync(async (req, res) => {
    const requirement = await requirementService.getRequirementById(req.params.requirementId);
    if (!requirement) {
        return res.status(httpStatus.NOT_FOUND).json({
            message: 'Requirement not found',
        });
    }

    // Only owner can delete
    if (requirement.manufacturer.toString() !== req.user.id.toString()) {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'You can only delete your own requirements',
        });
    }

    await requirementService.deleteRequirementById(req.params.requirementId);
    res.status(httpStatus.NO_CONTENT).send();
});

const respondToRequirement = catchAsync(async (req, res) => {
    // Only generators and recyclers can respond
    if (!['generator', 'recycler'].includes(req.user.role)) {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'Only generators and recyclers can respond to requirements',
        });
    }

    const requirement = await requirementService.addResponse(
        req.params.requirementId,
        req.user.id,
        req.body
    );
    res.send(requirement);
});

const updateResponse = catchAsync(async (req, res) => {
    const { status } = req.body;
    const requirement = await requirementService.getRequirementById(req.params.requirementId);
    
    if (!requirement) {
        return res.status(httpStatus.NOT_FOUND).json({
            message: 'Requirement not found',
        });
    }

    // Only owner can update response status
    if (requirement.manufacturer.toString() !== req.user.id.toString()) {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'Only the requirement owner can update response status',
        });
    }

    const updatedRequirement = await requirementService.updateResponseStatus(
        req.params.requirementId,
        req.params.responseId,
        status
    );
    res.send(updatedRequirement);
});

const searchRequirements = catchAsync(async (req, res) => {
    const results = await requirementService.searchRequirements(req.query);
    res.send(results);
});

const getMyRequirements = catchAsync(async (req, res) => {
    if (req.user.role !== 'manufacturer') {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'Only manufacturers can access their requirements',
        });
    }

    const filter = { manufacturer: req.user.id };
    const options = {
        sortBy: req.query.sortBy,
        limit: parseInt(req.query.limit) || 10,
        page: parseInt(req.query.page) || 1,
    };

    const result = await requirementService.getRequirements(filter, options);
    res.send(result);
});

const getAvailableRequirements = catchAsync(async (req, res) => {
    if (!['generator', 'recycler'].includes(req.user.role)) {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'Only generators and recyclers can view available requirements',
        });
    }

    const filter = { status: 'active' };
    const options = {
        sortBy: req.query.sortBy || 'createdAt:desc',
        limit: parseInt(req.query.limit) || 20,
        page: parseInt(req.query.page) || 1,
    };

    // Add optional filters
    if (req.query.category) filter.category = req.query.category.toLowerCase();
    if (req.query.urgency) filter.urgency = req.query.urgency;

    const result = await requirementService.getRequirements(filter, options);
    res.send(result);
});

const getNearbyRequirements = catchAsync(async (req, res) => {
    const { lat, lng, radius } = req.query;
    
    if (!lat || !lng) {
        return res.status(httpStatus.BAD_REQUEST).json({
            message: 'Latitude and longitude are required',
        });
    }

    const requirements = await requirementService.getNearbyRequirements(
        parseFloat(lat),
        parseFloat(lng),
        parseInt(radius) || 50
    );
    
    res.send(requirements);
});

const closeRequirement = catchAsync(async (req, res) => {
    const requirement = await requirementService.getRequirementById(req.params.requirementId);
    
    if (!requirement) {
        return res.status(httpStatus.NOT_FOUND).json({
            message: 'Requirement not found',
        });
    }

    if (requirement.manufacturer.toString() !== req.user.id) {
        return res.status(httpStatus.FORBIDDEN).json({
            message: 'You can only close your own requirements',
        });
    }

    const updatedRequirement = await requirementService.updateRequirementById(
        req.params.requirementId,
        { status: 'closed' }
    );
    
    res.send(updatedRequirement);
});

module.exports = {
    createRequirement,
    getRequirements,
    getRequirement,
    getMyRequirements,
    getAvailableRequirements,
    getNearbyRequirements,
    updateRequirement,
    deleteRequirement,
    respondToRequirement,
    updateResponse,
    searchRequirements,
    closeRequirement,
};