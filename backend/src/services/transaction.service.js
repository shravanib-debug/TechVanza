const Transaction = require('../models/Transaction');
const Listing = require('../models/Listing');
const httpStatus = require('http-status');

/**
 * Create a transaction
 * @param {Object} transactionBody
 * @returns {Promise<Transaction>}
 */
const createTransaction = async (transactionBody) => {
    const listing = await Listing.findById(transactionBody.listing);
    if (!listing) {
        const error = new Error('Listing not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }

    if (listing.status !== 'active') {
        const error = new Error('Listing is not available');
        error.statusCode = httpStatus.BAD_REQUEST;
        throw error;
    }

    // Create transaction
    const transaction = await Transaction.create({
        ...transactionBody,
        amount: listing.price * transactionBody.quantity // Assuming quantity is in body if flexible
    });

    return transaction;
};

/**
 * Query for transactions
 * @param {Object} filter
 * @returns {Promise<Transaction[]>}
 */
const queryTransactions = async (filter) => {
    return Transaction.find(filter)
        .populate('buyer', 'name email')
        .populate('seller', 'name email')
        .populate('listing');
};

/**
 * Get transaction by id
 * @param {ObjectId} id
 * @returns {Promise<Transaction>}
 */
const getTransactionById = async (id) => {
    return Transaction.findById(id)
        .populate('buyer', 'name email')
        .populate('seller', 'name email')
        .populate('listing');
};

/**
 * Update transaction status
 * @param {ObjectId} transactionId
 * @param {string} status
 * @returns {Promise<Transaction>}
 */
const updateTransactionStatus = async (transactionId, status) => {
    const transaction = await getTransactionById(transactionId);
    if (!transaction) {
        const error = new Error('Transaction not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }
    transaction.status = status;
    await transaction.save();

    // If completed, update listing status
    if (status === 'completed') {
        const listing = await Listing.findById(transaction.listing);
        if (listing) {
            listing.status = 'sold';
            await listing.save();
        }
    }

    return transaction;
};

module.exports = {
    createTransaction,
    queryTransactions,
    getTransactionById,
    updateTransactionStatus
};
