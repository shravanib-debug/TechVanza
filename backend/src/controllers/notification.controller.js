const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { notificationService } = require('../services');

/**
 * Get notifications for user
 */
const getNotifications = catchAsync(async (req, res) => {
    const { limit, page, unreadOnly } = req.query;
    const notifications = await notificationService.getNotifications(req.user.id, {
        limit: parseInt(limit) || 20,
        page: parseInt(page) || 1,
        unreadOnly: unreadOnly === 'true',
    });
    res.send(notifications);
});

/**
 * Get unread notification count
 */
const getUnreadCount = catchAsync(async (req, res) => {
    const count = await notificationService.getUnreadCount(req.user.id);
    res.send({ unreadCount: count });
});

/**
 * Mark notification as read
 */
const markAsRead = catchAsync(async (req, res) => {
    const { notificationId } = req.params;
    const notification = await notificationService.markAsRead(notificationId, req.user.id);
    
    if (!notification) {
        return res.status(httpStatus.NOT_FOUND).send({ message: 'Notification not found' });
    }
    
    res.send(notification);
});

/**
 * Mark all notifications as read
 */
const markAllAsRead = catchAsync(async (req, res) => {
    await notificationService.markAllAsRead(req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

/**
 * Delete notification
 */
const deleteNotification = catchAsync(async (req, res) => {
    const { notificationId } = req.params;
    await notificationService.deleteNotification(notificationId, req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
    getNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
};
