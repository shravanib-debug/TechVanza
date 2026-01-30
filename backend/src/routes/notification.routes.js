const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const notificationController = require('../controllers/notification.controller');

router.use(auth());

router.get('/', notificationController.getNotifications);
router.get('/unread-count', notificationController.getUnreadCount);
router.post('/mark-all-read', notificationController.markAllAsRead);
router.patch('/:notificationId/read', notificationController.markAsRead);
router.delete('/:notificationId', notificationController.deleteNotification);

module.exports = router;
