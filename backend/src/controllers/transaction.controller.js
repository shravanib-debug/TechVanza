const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { transactionService } = require('../services');

const createTransaction = catchAsync(async (req, res) => {
    const transaction = await transactionService.createTransaction(req.body);
    res.status(httpStatus.CREATED).send(transaction);
});

const getTransactions = catchAsync(async (req, res) => {
    const transactions = await transactionService.queryTransactions(req.query);
    res.send(transactions);
});

const getMyOrders = catchAsync(async (req, res) => {
    const { role } = req.query;
    const userId = req.user._id;
    
    let filter = {};
    if (role === 'buyer') {
        filter.buyer = userId;
    } else if (role === 'seller') {
        filter.seller = userId;
    } else {
        // Return both buyer and seller orders
        filter = {
            $or: [{ buyer: userId }, { seller: userId }]
        };
    }
    
    const transactions = await transactionService.queryTransactions(filter);
    res.send(transactions);
});

const getTransactionById = catchAsync(async (req, res) => {
    const transaction = await transactionService.getTransactionById(req.params.id);
    if (!transaction) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'Transaction not found' });
    }
    res.send(transaction);
});

const placeOrder = catchAsync(async (req, res) => {
    const orderData = {
        ...req.body,
        buyer: req.user._id,
    };
    const transaction = await transactionService.placeOrder(orderData);
    res.status(httpStatus.CREATED).send(transaction);
});

const updateTransaction = catchAsync(async (req, res) => {
    const transaction = await transactionService.updateTransaction(req.params.id, req.body);
    res.send(transaction);
});

const cancelTransaction = catchAsync(async (req, res) => {
    const transaction = await transactionService.updateTransaction(req.params.id, {
        status: 'cancelled',
        cancelledBy: req.user._id,
        cancelledAt: new Date(),
    });
    res.send(transaction);
});

module.exports = {
    createTransaction,
    getTransactions,
    getMyOrders,
    getTransactionById,
    placeOrder,
    updateTransaction,
    cancelTransaction,
};
