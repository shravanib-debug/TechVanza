const express = require('express');
const transactionController = require('../controllers/transaction.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

router
    .route('/')
    .post(auth(), transactionController.createTransaction)
    .get(auth(), transactionController.getTransactions);

module.exports = router;
