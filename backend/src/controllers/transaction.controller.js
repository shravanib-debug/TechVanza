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

module.exports = {
    createTransaction,
    getTransactions,
};
