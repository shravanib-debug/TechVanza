const httpStatus = require('http-status');
const userService = require('./user.service');
const Token = require('../models/User'); // We don't have a specific Token model yet, usually handled via JWT verification or Redis
const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');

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
    if (!user || user.password !== password) { // Note: In production, use bcrypt.compare(password, user.password)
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
    // In a real implementation with Refresh Tokens:
    // 1. Verify the refresh token
    // 2. Remove it from the database (or Redis) blacklist/allowlist
    // For now with stateless JWT, we can't "invalidate" it server-side without a blacklist mechanism.
    // We'll just return successfully.
    return;
};

module.exports = {
    createUser,
    loginUserWithEmailAndPassword,
    logout
};
