const express = require('express');
const transactionController = require('../controllers/transaction.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

// Payment flow
router.post('/initiate', auth(), transactionController.initiatePayment);
router.post('/verify', auth(), transactionController.verifyPayment);

// Order management
router.get('/my-orders', auth(), transactionController.getMyOrders);
router.get('/my-sales', auth(), transactionController.getMySales);
router.get('/:id', auth(), transactionController.getTransaction);
router.patch('/:id/status', auth(), transactionController.updateTransactionStatus);

// Legacy routes
router
    .route('/')
    .post(auth(), transactionController.createTransaction)
    .get(auth(), transactionController.getTransactions);

module.exports = router;
