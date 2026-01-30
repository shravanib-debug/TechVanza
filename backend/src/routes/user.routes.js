const express = require('express');
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

router
    .route('/')
    .post(auth(), userController.createUser);

router
    .route('/:userId')
    .get(auth(), userController.getUser);

module.exports = router;
