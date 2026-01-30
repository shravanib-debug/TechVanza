const Message = require('../models/Message');
const Conversation = require('../models/Conversation');
const httpStatus = require('http-status');

/**
 * Get or create conversation between two users
 * @param {ObjectId} userId1
 * @param {ObjectId} userId2
 * @param {ObjectId} listingId
 * @returns {Promise<Conversation>}
 */
const getOrCreateConversation = async (userId1, userId2, listingId = null) => {
    const participants = [userId1, userId2].sort();
    
    let conversation = await Conversation.findOne({
        participants: { $all: participants, $size: 2 },
        ...(listingId && { listing: listingId }),
    });

    if (!conversation) {
        conversation = await Conversation.create({
            participants,
            listing: listingId,
            unreadCount: new Map([[userId1.toString(), 0], [userId2.toString(), 0]]),
        });
    }

    return conversation;
};

/**
 * Send a message
 * @param {ObjectId} senderId
 * @param {ObjectId} conversationId
 * @param {string} content
 * @param {string} messageType
 * @param {Array} attachments
 * @returns {Promise<Message>}
 */
const sendMessage = async (senderId, conversationId, content, messageType = 'text', attachments = []) => {
    const conversation = await Conversation.findById(conversationId);
    
    if (!conversation) {
        const error = new Error('Conversation not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }

    // Check if sender is participant
    if (!conversation.participants.includes(senderId)) {
        const error = new Error('Not a participant of this conversation');
        error.statusCode = httpStatus.FORBIDDEN;
        throw error;
    }

    const message = await Message.create({
        conversation: conversationId,
        sender: senderId,
        content,
        messageType,
        attachments,
        readBy: [{ user: senderId }],
    });

    // Update conversation
    conversation.lastMessage = message._id;
    conversation.lastMessageAt = new Date();
    
    // Increment unread count for other participants
    conversation.participants.forEach((participantId) => {
        if (participantId.toString() !== senderId.toString()) {
            const currentCount = conversation.unreadCount.get(participantId.toString()) || 0;
            conversation.unreadCount.set(participantId.toString(), currentCount + 1);
        }
    });
    
    await conversation.save();

    return message.populate('sender', 'name avatar');
};

/**
 * Get messages in a conversation
 * @param {ObjectId} conversationId
 * @param {Object} options
 * @returns {Promise<Message[]>}
 */
const getMessages = async (conversationId, options = {}) => {
    const { limit = 50, before } = options;
    
    const query = { conversation: conversationId, isDeleted: false };
    if (before) {
        query.createdAt = { $lt: new Date(before) };
    }

    return Message.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .populate('sender', 'name avatar');
};

/**
 * Get user's conversations
 * @param {ObjectId} userId
 * @param {Object} options
 * @returns {Promise<Conversation[]>}
 */
const getConversations = async (userId, options = {}) => {
    const { limit = 20, page = 1 } = options;

    return Conversation.find({
        participants: userId,
        isActive: true,
    })
        .sort({ lastMessageAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit)
        .populate('participants', 'name avatar')
        .populate('lastMessage')
        .populate('listing', 'title images');
};

/**
 * Mark messages as read
 * @param {ObjectId} conversationId
 * @param {ObjectId} userId
 * @returns {Promise<void>}
 */
const markAsRead = async (conversationId, userId) => {
    // Mark all messages as read
    await Message.updateMany(
        {
            conversation: conversationId,
            'readBy.user': { $ne: userId },
        },
        {
            $push: { readBy: { user: userId, readAt: new Date() } },
        }
    );

    // Reset unread count
    await Conversation.findByIdAndUpdate(conversationId, {
        $set: { [`unreadCount.${userId}`]: 0 },
    });
};

/**
 * Get unread count for user
 * @param {ObjectId} userId
 * @returns {Promise<number>}
 */
const getUnreadCount = async (userId) => {
    const conversations = await Conversation.find({
        participants: userId,
        isActive: true,
    });

    let totalUnread = 0;
    conversations.forEach((conv) => {
        totalUnread += conv.unreadCount.get(userId.toString()) || 0;
    });

    return totalUnread;
};

/**
 * Delete message (soft delete)
 * @param {ObjectId} messageId
 * @param {ObjectId} userId
 * @returns {Promise<Message>}
 */
const deleteMessage = async (messageId, userId) => {
    const message = await Message.findById(messageId);
    
    if (!message) {
        const error = new Error('Message not found');
        error.statusCode = httpStatus.NOT_FOUND;
        throw error;
    }

    if (message.sender.toString() !== userId.toString()) {
        const error = new Error('Cannot delete this message');
        error.statusCode = httpStatus.FORBIDDEN;
        throw error;
    }

    message.isDeleted = true;
    message.content = 'This message was deleted';
    await message.save();

    return message;
};

module.exports = {
    getOrCreateConversation,
    sendMessage,
    getMessages,
    getConversations,
    markAsRead,
    getUnreadCount,
    deleteMessage,
};
