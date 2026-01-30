const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const User = require('../models/User');
const Listing = require('../models/Listing');
const Transaction = require('../models/Transaction');
const Order = require('../models/Order');

/**
 * Get all users (with pagination and filters)
 */
const getUsers = catchAsync(async (req, res) => {
    const { page = 1, limit = 20, role, status, search } = req.query;
    
    const query = {};
    if (role) query.role = role;
    if (status) query.status = status;
    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
        ];
    }
    
    const users = await User.find(query)
        .select('-password')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await User.countDocuments(query);
    
    res.send({
        users,
        page: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        total,
    });
});

/**
 * Get user by ID
 */
const getUser = catchAsync(async (req, res) => {
    const user = await User.findById(req.params.userId).select('-password');
    
    if (!user) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'User not found' });
    }
    
    res.send(user);
});

/**
 * Update user
 */
const updateUser = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const updateData = req.body;
    
    // Prevent updating sensitive fields
    delete updateData.password;
    delete updateData.email;
    
    const user = await User.findByIdAndUpdate(userId, updateData, { new: true }).select('-password');
    
    if (!user) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'User not found' });
    }
    
    res.send(user);
});

/**
 * Ban/Unban user
 */
const toggleUserStatus = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const { status } = req.body;
    
    const user = await User.findByIdAndUpdate(
        userId,
        { status },
        { new: true }
    ).select('-password');
    
    if (!user) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'User not found' });
    }
    
    res.send(user);
});

/**
 * Verify user KYC
 */
const verifyKYC = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const { approved, documentIndex, reason } = req.body;
    
    const user = await User.findById(userId);
    
    if (!user) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'User not found' });
    }
    
    if (documentIndex !== undefined && user.kycDocuments[documentIndex]) {
        user.kycDocuments[documentIndex].status = approved ? 'approved' : 'rejected';
    }
    
    // Check if all documents are approved
    const allApproved = user.kycDocuments.every(doc => doc.status === 'approved');
    if (allApproved) {
        user.isKYCVerified = true;
    }
    
    await user.save();
    
    res.send(user);
});

/**
 * Get all listings for moderation
 */
const getListingsForModeration = catchAsync(async (req, res) => {
    const { page = 1, limit = 20, status } = req.query;
    
    const query = {};
    if (status) query.status = status;
    
    const listings = await Listing.find(query)
        .populate('seller', 'name email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Listing.countDocuments(query);
    
    res.send({
        listings,
        page: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        total,
    });
});

/**
 * Moderate listing (approve/reject/remove)
 */
const moderateListing = catchAsync(async (req, res) => {
    const { listingId } = req.params;
    const { action, reason } = req.body;
    
    const listing = await Listing.findById(listingId);
    
    if (!listing) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'Listing not found' });
    }
    
    switch (action) {
        case 'approve':
            listing.status = 'active';
            break;
        case 'reject':
        case 'remove':
            listing.status = 'expired';
            break;
        default:
            return res.status(httpStatus.BAD_REQUEST).send({ message: 'Invalid action' });
    }
    
    await listing.save();
    
    res.send(listing);
});

/**
 * Get platform analytics
 */
const getAnalytics = catchAsync(async (req, res) => {
    const { period = '30d' } = req.query;
    
    // Calculate date range
    const days = parseInt(period) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    // Get counts
    const [
        totalUsers,
        newUsers,
        totalListings,
        activeListings,
        totalTransactions,
        totalOrders,
    ] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ createdAt: { $gte: startDate } }),
        Listing.countDocuments(),
        Listing.countDocuments({ status: 'active' }),
        Transaction.countDocuments(),
        Order.countDocuments(),
    ]);
    
    // Get revenue (sum of completed orders)
    const revenueResult = await Order.aggregate([
        { $match: { status: 'completed', createdAt: { $gte: startDate } } },
        { $group: { _id: null, total: { $sum: '$pricing.total' } } },
    ]);
    
    const revenue = revenueResult[0]?.total || 0;
    
    // Get user distribution by role
    const usersByRole = await User.aggregate([
        { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);
    
    // Get listings by category
    const listingsByCategory = await Listing.aggregate([
        { $match: { status: 'active' } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    
    res.send({
        overview: {
            totalUsers,
            newUsers,
            totalListings,
            activeListings,
            totalTransactions,
            totalOrders,
            revenue,
        },
        usersByRole: usersByRole.reduce((acc, item) => {
            acc[item._id] = item.count;
            return acc;
        }, {}),
        listingsByCategory: listingsByCategory.reduce((acc, item) => {
            acc[item._id] = item.count;
            return acc;
        }, {}),
        period,
    });
});

/**
 * Get system health
 */
const getSystemHealth = catchAsync(async (req, res) => {
    const mongoose = require('mongoose');
    
    const health = {
        status: 'healthy',
        timestamp: new Date(),
        services: {
            database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
            api: 'running',
        },
        uptime: process.uptime(),
        memory: process.memoryUsage(),
    };
    
    res.send(health);
});

module.exports = {
    getUsers,
    getUser,
    updateUser,
    toggleUserStatus,
    verifyKYC,
    getListingsForModeration,
    moderateListing,
    getAnalytics,
    getSystemHealth,
};
