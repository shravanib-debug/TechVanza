const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const messageController = require('../controllers/message.controller');

router.use(auth());

router.get('/conversations', messageController.getConversations);
router.post('/conversations', messageController.getOrCreateConversation);
router.get('/conversations/:conversationId/messages', messageController.getMessages);
router.post('/conversations/:conversationId/messages', messageController.sendMessage);
router.post('/conversations/:conversationId/read', messageController.markAsRead);
router.get('/unread-count', messageController.getUnreadCount);
router.delete('/messages/:messageId', messageController.deleteMessage);

module.exports = router;
