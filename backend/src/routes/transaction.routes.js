const express = require('express');
const transactionController = require('../controllers/transaction.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

router
    .route('/')
    .post(auth(), transactionController.createTransaction)
    .get(auth(), transactionController.getTransactions);

router.get('/my-orders', auth(), transactionController.getMyOrders);

router.post('/order', auth(), transactionController.placeOrder);

router
    .route('/:id')
    .get(auth(), transactionController.getTransactionById)
    .patch(auth(), transactionController.updateTransaction);

router.post('/:id/cancel', auth(), transactionController.cancelTransaction);

module.exports = router;
