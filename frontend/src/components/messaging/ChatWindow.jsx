import React, { useState, useEffect, useRef } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    IconButton,
    Avatar,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Divider,
    CircularProgress,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { useSelector } from 'react-redux';
import { format, isToday, isYesterday } from 'date-fns';

const ChatWindow = ({
    conversation,
    messages = [],
    onSendMessage,
    isLoading,
    onLoadMore,
}) => {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);
    const { user } = useSelector((state) => state.auth);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (newMessage.trim()) {
            onSendMessage(newMessage.trim());
            setNewMessage('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const formatMessageTime = (date) => {
        const d = new Date(date);
        if (isToday(d)) {
            return format(d, 'HH:mm');
        } else if (isYesterday(d)) {
            return `Yesterday ${format(d, 'HH:mm')}`;
        }
        return format(d, 'dd MMM HH:mm');
    };

    const getOtherParticipant = () => {
        return conversation?.participants?.find(
            (p) => p._id !== user?._id
        );
    };

    const otherUser = getOtherParticipant();

    return (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar src={otherUser?.avatar} alt={otherUser?.name} sx={{ mr: 2 }} />
                    <Box>
                        <Typography variant="subtitle1" fontWeight="medium">
                            {otherUser?.name || 'Chat'}
                        </Typography>
                        {conversation?.listing && (
                            <Typography variant="caption" color="text.secondary">
                                Re: {conversation.listing.title}
                            </Typography>
                        )}
                    </Box>
                </Box>
            </Box>

            {/* Messages */}
            <Box
                sx={{
                    flexGrow: 1,
                    overflow: 'auto',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {isLoading && (
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                        <CircularProgress size={24} />
                    </Box>
                )}

                {messages.map((message, index) => {
                    const isOwn = message.sender?._id === user?._id;
                    return (
                        <Box
                            key={message._id || index}
                            sx={{
                                display: 'flex',
                                justifyContent: isOwn ? 'flex-end' : 'flex-start',
                                mb: 1,
                            }}
                        >
                            <Box
                                sx={{
                                    maxWidth: '70%',
                                    p: 1.5,
                                    borderRadius: 2,
                                    bgcolor: isOwn ? 'primary.main' : 'grey.100',
                                    color: isOwn ? 'white' : 'text.primary',
                                }}
                            >
                                <Typography variant="body2">
                                    {message.content}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        display: 'block',
                                        textAlign: 'right',
                                        mt: 0.5,
                                        opacity: 0.7,
                                    }}
                                >
                                    {formatMessageTime(message.createdAt)}
                                </Typography>
                            </Box>
                        </Box>
                    );
                })}
                <div ref={messagesEndRef} />
            </Box>

            {/* Input */}
            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton size="small">
                        <AttachFileIcon />
                    </IconButton>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        multiline
                        maxRows={4}
                    />
                    <IconButton
                        color="primary"
                        onClick={handleSend}
                        disabled={!newMessage.trim()}
                    >
                        <SendIcon />
                    </IconButton>
                </Box>
            </Box>
        </Paper>
    );
};

export default ChatWindow;
