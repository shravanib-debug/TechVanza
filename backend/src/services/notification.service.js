const Notification = require('../models/Notification');
const { getIO } = require('../config/socket');

/**
 * Create and send notification
 * @param {ObjectId} userId
 * @param {string} type
 * @param {string} title
 * @param {string} message
 * @param {Object} data
 * @param {string} link
 * @returns {Promise<Notification>}
 */
const createNotification = async (userId, type, title, message, data = {}, link = null) => {
    const notification = await Notification.create({
        user: userId,
        type,
        title,
        message,
        data,
        link,
    });

    // Send real-time notification via Socket.io
    try {
        const io = getIO();
        io.to(`user:${userId}`).emit('notification', {
            id: notification._id,
            type,
            title,
            message,
            link,
            createdAt: notification.createdAt,
        });
    } catch (error) {
        console.error('Socket notification failed:', error.message);
    }

    return notification;
};

/**
 * Get notifications for user
 * @param {ObjectId} userId
 * @param {Object} options
 * @returns {Promise<Notification[]>}
 */
const getNotifications = async (userId, options = {}) => {
    const { limit = 20, page = 1, unreadOnly = false } = options;

    const query = { user: userId };
    if (unreadOnly) {
        query.isRead = false;
    }

    return Notification.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit);
};

/**
 * Get unread notification count
 * @param {ObjectId} userId
 * @returns {Promise<number>}
 */
const getUnreadCount = async (userId) => {
    return Notification.countDocuments({ user: userId, isRead: false });
};

/**
 * Mark notification as read
 * @param {ObjectId} notificationId
 * @param {ObjectId} userId
 * @returns {Promise<Notification>}
 */
const markAsRead = async (notificationId, userId) => {
    return Notification.findOneAndUpdate(
        { _id: notificationId, user: userId },
        { isRead: true, readAt: new Date() },
        { new: true }
    );
};

/**
 * Mark all notifications as read
 * @param {ObjectId} userId
 * @returns {Promise<void>}
 */
const markAllAsRead = async (userId) => {
    await Notification.updateMany(
        { user: userId, isRead: false },
        { isRead: true, readAt: new Date() }
    );
};

/**
 * Delete notification
 * @param {ObjectId} notificationId
 * @param {ObjectId} userId
 * @returns {Promise<void>}
 */
const deleteNotification = async (notificationId, userId) => {
    await Notification.findOneAndDelete({ _id: notificationId, user: userId });
};

/**
 * Send notification to multiple users
 * @param {Array<ObjectId>} userIds
 * @param {string} type
 * @param {string} title
 * @param {string} message
 * @param {Object} data
 * @returns {Promise<void>}
 */
const sendBulkNotification = async (userIds, type, title, message, data = {}) => {
    const notifications = userIds.map((userId) => ({
        user: userId,
        type,
        title,
        message,
        data,
    }));

    await Notification.insertMany(notifications);

    // Send real-time notifications
    try {
        const io = getIO();
        userIds.forEach((userId) => {
            io.to(`user:${userId}`).emit('notification', { type, title, message });
        });
    } catch (error) {
        console.error('Bulk socket notification failed:', error.message);
    }
};

// Notification helper functions
const notifyNewListing = async (buyerIds, listingData) => {
    return sendBulkNotification(
        buyerIds,
        'new_listing',
        'New Listing Available',
        `New ${listingData.category} listing: ${listingData.title}`,
        { listingId: listingData._id }
    );
};

const notifyQuoteRequest = async (sellerId, buyerName, listingTitle) => {
    return createNotification(
        sellerId,
        'quote_request',
        'New Quote Request',
        `${buyerName} requested a quote for "${listingTitle}"`,
        {},
        '/transactions'
    );
};

const notifyPaymentReceived = async (userId, amount) => {
    return createNotification(
        userId,
        'payment_received',
        'Payment Received',
        `You received a payment of ₹${amount}`,
        { amount },
        '/wallet'
    );
};

const notifyOrderUpdate = async (userId, orderNumber, status) => {
    return createNotification(
        userId,
        `order_${status}`,
        'Order Update',
        `Your order ${orderNumber} is now ${status.replace('_', ' ')}`,
        { orderNumber, status },
        '/orders'
    );
};

module.exports = {
    createNotification,
    getNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    sendBulkNotification,
    notifyNewListing,
    notifyQuoteRequest,
    notifyPaymentReceived,
    notifyOrderUpdate,
};
