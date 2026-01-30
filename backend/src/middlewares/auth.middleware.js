const jwt = require('jsonwebtoken');
const httpStatus = require('http-status');
const config = require('../config/config');
const User = require('../models/User');

const auth = () => async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            const err = new Error('Please authenticate');
            err.statusCode = httpStatus.UNAUTHORIZED;
            throw err;
        }

        const decoded = jwt.verify(token, config.jwt.secret);
        const user = await User.findById(decoded.sub);

        if (!user) {
            const err = new Error('User not found');
            err.statusCode = httpStatus.UNAUTHORIZED;
            throw err;
        }

        req.user = user;
        next();
    } catch (error) {
        const err = new Error('Please authenticate');
        err.statusCode = httpStatus.UNAUTHORIZED;
        next(err);
    }
};

module.exports = auth;
