const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { messageService } = require('../services');

/**
 * Get user's conversations
 */
const getConversations = catchAsync(async (req, res) => {
    const { limit, page } = req.query;
    const conversations = await messageService.getConversations(req.user.id, { limit, page });
    res.send(conversations);
});

/**
 * Get or create conversation
 */
const getOrCreateConversation = catchAsync(async (req, res) => {
    const { userId, listingId } = req.body;
    const conversation = await messageService.getOrCreateConversation(req.user.id, userId, listingId);
    res.send(conversation);
});

/**
 * Get messages in a conversation
 */
const getMessages = catchAsync(async (req, res) => {
    const { conversationId } = req.params;
    const { limit, before } = req.query;
    const messages = await messageService.getMessages(conversationId, { limit, before });
    res.send(messages);
});

/**
 * Send a message
 */
const sendMessage = catchAsync(async (req, res) => {
    const { conversationId } = req.params;
    const { content, messageType, attachments } = req.body;
    
    const message = await messageService.sendMessage(
        req.user.id,
        conversationId,
        content,
        messageType,
        attachments
    );
    
    res.status(httpStatus.CREATED).send(message);
});

/**
 * Mark messages as read
 */
const markAsRead = catchAsync(async (req, res) => {
    const { conversationId } = req.params;
    await messageService.markAsRead(conversationId, req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

/**
 * Get unread message count
 */
const getUnreadCount = catchAsync(async (req, res) => {
    const count = await messageService.getUnreadCount(req.user.id);
    res.send({ unreadCount: count });
});

/**
 * Delete a message
 */
const deleteMessage = catchAsync(async (req, res) => {
    const { messageId } = req.params;
    await messageService.deleteMessage(messageId, req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
    getConversations,
    getOrCreateConversation,
    getMessages,
    sendMessage,
    markAsRead,
    getUnreadCount,
    deleteMessage,
};
