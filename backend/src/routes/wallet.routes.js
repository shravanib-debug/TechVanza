const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const walletController = require('../controllers/wallet.controller');

router.use(auth());

router.get('/balance', walletController.getBalance);
router.get('/transactions', walletController.getTransactions);
router.post('/add-money', walletController.addMoney);
router.post('/verify-payment', walletController.verifyPayment);
router.post('/withdraw', walletController.withdraw);

module.exports = router;
