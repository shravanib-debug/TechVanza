const Wallet = require('../models/Wallet');
const WalletTransaction = require('../models/WalletTransaction');
const httpStatus = require('http-status');

/**
 * Get or create wallet for user
 * @param {ObjectId} userId
 * @returns {Promise<Wallet>}
 */
const getOrCreateWallet = async (userId) => {
    let wallet = await Wallet.findOne({ user: userId });
    if (!wallet) {
        wallet = await Wallet.create({ user: userId, balance: 0 });
    }
    return wallet;
};

/**
 * Get wallet by user ID
 * @param {ObjectId} userId
 * @returns {Promise<Wallet>}
 */
const getWalletByUserId = async (userId) => {
    return getOrCreateWallet(userId);
};

/**
 * Get wallet balance
 * @param {ObjectId} userId
 * @returns {Promise<Object>}
 */
const getBalance = async (userId) => {
    const wallet = await getOrCreateWallet(userId);
    return {
        balance: wallet.balance,
        currency: wallet.currency,
    };
};

/**
 * Credit wallet (add money)
 * @param {ObjectId} userId
 * @param {number} amount
 * @param {string} category
 * @param {string} description
 * @param {Object} paymentDetails
 * @returns {Promise<WalletTransaction>}
 */
const creditWallet = async (userId, amount, category, description, paymentDetails = {}) => {
    const wallet = await getOrCreateWallet(userId);
    
    wallet.balance += amount;
    await wallet.save();

    const transaction = await WalletTransaction.create({
        wallet: wallet._id,
        user: userId,
        type: 'credit',
        amount,
        category,
        description,
        paymentDetails,
        status: 'completed',
        balanceAfter: wallet.balance,
    });

    return transaction;
};

/**
 * Debit wallet (remove money)
 * @param {ObjectId} userId
 * @param {number} amount
 * @param {string} category
 * @param {string} description
 * @returns {Promise<WalletTransaction>}
 */
const debitWallet = async (userId, amount, category, description) => {
    const wallet = await getOrCreateWallet(userId);
    
    if (wallet.balance < amount) {
        const error = new Error('Insufficient wallet balance');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }

    wallet.balance -= amount;
    await wallet.save();

    const transaction = await WalletTransaction.create({
        wallet: wallet._id,
        user: userId,
        type: 'debit',
        amount,
        category,
        description,
        status: 'completed',
        balanceAfter: wallet.balance,
    });

    return transaction;
};

/**
 * Get wallet transactions
 * @param {ObjectId} userId
 * @param {Object} options
 * @returns {Promise<WalletTransaction[]>}
 */
const getTransactions = async (userId, options = {}) => {
    const { limit = 20, page = 1, type } = options;
    const wallet = await getOrCreateWallet(userId);
    
    const query = { wallet: wallet._id };
    if (type) query.type = type;

    return WalletTransaction.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit);
};

/**
 * Transfer between wallets
 * @param {ObjectId} fromUserId
 * @param {ObjectId} toUserId
 * @param {number} amount
 * @param {string} description
 * @returns {Promise<Object>}
 */
const transfer = async (fromUserId, toUserId, amount, description) => {
    const debitTx = await debitWallet(fromUserId, amount, 'payment', description);
    const creditTx = await creditWallet(toUserId, amount, 'earning', description);
    
    return { debitTransaction: debitTx, creditTransaction: creditTx };
};

module.exports = {
    getOrCreateWallet,
    getWalletByUserId,
    getBalance,
    creditWallet,
    debitWallet,
    getTransactions,
    transfer,
};
