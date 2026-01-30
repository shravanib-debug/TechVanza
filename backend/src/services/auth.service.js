const httpStatus = require('http-status');
const userService = require('./user.service');
const User = require('../models/User');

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
 * Login with email and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<User>}
 */
const loginUserWithEmailAndPassword = async (email, password) => {
    const user = await userService.getUserByEmail(email);
    if (!user || !(await user.isPasswordMatch(password))) {
        const error = new Error('Incorrect email or password');
        error.statusCode = httpStatus.UNAUTHORIZED;
        throw error;
    }
    return user;
};

/**
 * Logout
 * @param {string} refreshToken
 * @returns {Promise<void>}
 */
const logout = async (refreshToken) => {
    // In production: invalidate refresh token in Redis/DB
    return;
};

/**
 * Reset password
 * @param {string} resetPasswordToken
 * @param {string} newPassword
 * @returns {Promise}
 */
const resetPassword = async (userId, newPassword) => {
    const user = await User.findById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    user.password = newPassword;
    await user.save();
};

/**
 * Verify email
 * @param {string} userId
 * @returns {Promise}
 */
const verifyEmail = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    user.isEmailVerified = true;
    await user.save();
};

module.exports = {
    createUser,
    loginUserWithEmailAndPassword,
    logout,
    resetPassword,
    verifyEmail,
};
