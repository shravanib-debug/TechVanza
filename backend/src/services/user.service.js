const User = require('../models/User');
const Listing = require('../models/Listing');
const Transaction = require('../models/Transaction');
const Review = require('../models/Review');
const httpStatus = require('http-status');

/**
 * Create a user
 * @param {Object} userBody
 * @returns {Promise<User>}
 */
const createUser = async (userBody) => {
    if (await User.isEmailTaken(userBody.email)) {
        const error = new Error('Email already taken');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }
    return User.create(userBody);
};

/**
 * Get user by id
 * @param {ObjectId} id
 * @returns {Promise<User>}
 */
const getUserById = async (id) => {
    return User.findById(id);
};

/**
 * Get user by email
 * @param {string} email
 * @returns {Promise<User>}
 */
const getUserByEmail = async (email) => {
    return User.findOne({ email });
};

/**
 * Update user by id
 * @param {ObjectId} userId
 * @param {Object} updateBody
 * @returns {Promise<User>}
 */
const updateUserById = async (userId, updateBody) => {
    const user = await getUserById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
        const error = new Error('Email already taken');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }
    Object.assign(user, updateBody);
    await user.save();
    return user;
};

/**
 * Change user password
 * @param {ObjectId} userId
 * @param {string} currentPassword
 * @param {string} newPassword
 * @returns {Promise<void>}
 */
const changePassword = async (userId, currentPassword, newPassword) => {
    const user = await getUserById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    
    const isMatch = await user.isPasswordMatch(currentPassword);
    if (!isMatch) {
        const error = new Error('Current password is incorrect');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }
    
    user.password = newPassword;
    await user.save();
};

/**
 * Get user statistics
 * @param {ObjectId} userId
 * @returns {Promise<Object>}
 */
const getUserStats = async (userId) => {
    const [listingsCount, salesCount, purchasesCount, totalReviews, avgRating] = await Promise.all([
        Listing.countDocuments({ seller: userId }),
        Transaction.countDocuments({ seller: userId, status: 'completed' }),
        Transaction.countDocuments({ buyer: userId, status: 'completed' }),
        Review.countDocuments({ reviewee: userId }),
        Review.aggregate([
            { $match: { reviewee: userId } },
            { $group: { _id: null, avgRating: { $avg: '$rating' } } },
        ]),
    ]);
    
    return {
        listingsCount,
        salesCount,
        purchasesCount,
        totalReviews,
        avgRating: avgRating[0]?.avgRating || 0,
    };
};

/**
 * Delete user by id
 * @param {ObjectId} userId
 * @returns {Promise<User>}
 */
const deleteUserById = async (userId) => {
    const user = await getUserById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    await user.deleteOne();
    return user;
};

module.exports = {
    createUser,
    getUserById,
    getUserByEmail,
    updateUserById,
    changePassword,
    getUserStats,
    deleteUserById,
};
