const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { userService } = require('../services');

const createUser = catchAsync(async (req, res) => {
    const user = await userService.createUser(req.body);
    res.status(httpStatus.CREATED).send(user);
});

const getUser = catchAsync(async (req, res) => {
    const user = await userService.getUserById(req.params.userId);
    if (!user) {
        throw new Error('User not found');
    }
    res.send(user);
});

const updateProfile = catchAsync(async (req, res) => {
    const user = await userService.updateUserById(req.user.id, req.body);
    res.send({ user });
});

const updatePreferences = catchAsync(async (req, res) => {
    const user = await userService.updateUserById(req.user.id, {
        preferences: req.body,
    });
    res.send({ user });
});

const changePassword = catchAsync(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    await userService.changePassword(req.user.id, currentPassword, newPassword);
    res.send({ message: 'Password changed successfully' });
});

const getUserStats = catchAsync(async (req, res) => {
    const stats = await userService.getUserStats(req.user.id);
    res.send(stats);
});

const deleteAccount = catchAsync(async (req, res) => {
    await userService.deleteUserById(req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
    createUser,
    getUser,
    updateProfile,
    updatePreferences,
    changePassword,
    getUserStats,
    deleteAccount,
};
