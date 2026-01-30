const User = require('../models/User');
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

module.exports = {
    createUser,
    getUserById,
    getUserByEmail,
    updateUserById,
};
