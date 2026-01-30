const express = require('express');
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

router
    .route('/')
    .post(auth(), userController.createUser);

router
    .route('/profile')
    .patch(auth(), userController.updateProfile);

router
    .route('/preferences')
    .patch(auth(), userController.updatePreferences);

router
    .route('/change-password')
    .post(auth(), userController.changePassword);

router
    .route('/stats')
    .get(auth(), userController.getUserStats);

router
    .route('/account')
    .delete(auth(), userController.deleteAccount);

router
    .route('/:userId')
    .get(auth(), userController.getUser);

module.exports = router;
