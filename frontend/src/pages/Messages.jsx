import React, { useState, useEffect, useCallback } from 'react';
import {
    Container,
    Grid,
    Box,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ChatWindow, ConversationList } from '../components/messaging';
import {
    useGetConversationsQuery,
    useGetMessagesQuery,
    useSendMessageMutation,
    useCreateConversationMutation,
} from '../redux/api/messageApi';
import { io } from 'socket.io-client';

const Messages = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { conversationId } = useParams();
    const navigate = useNavigate();
    const { user, token } = useSelector((state) => state.auth);
    
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [socket, setSocket] = useState(null);

    const { data: conversations, isLoading: conversationsLoading } = useGetConversationsQuery();
    const { data: conversationMessages, isLoading: messagesLoading } = useGetMessagesQuery(
        selectedConversation?._id,
        { skip: !selectedConversation }
    );
    const [sendMessage] = useSendMessageMutation();

    // Initialize socket connection
    useEffect(() => {
        if (token) {
            const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
                auth: { token },
            });

            newSocket.on('connect', () => {
                console.log('Socket connected');
            });

            newSocket.on('newMessage', (message) => {
                if (message.conversation === selectedConversation?._id) {
                    setMessages((prev) => [...prev, message]);
                }
            });

            setSocket(newSocket);

            return () => {
                newSocket.disconnect();
            };
        }
    }, [token, selectedConversation?._id]);

    // Update messages when conversation changes
    useEffect(() => {
        if (conversationMessages) {
            setMessages(conversationMessages);
        }
    }, [conversationMessages]);

    // Select conversation from URL
    useEffect(() => {
        if (conversationId && conversations) {
            const conv = conversations.find(c => c._id === conversationId);
            if (conv) {
                setSelectedConversation(conv);
            }
        }
    }, [conversationId, conversations]);

    const handleSelectConversation = useCallback((conversation) => {
        setSelectedConversation(conversation);
        navigate(`/messages/${conversation._id}`);
        
        // Join socket room
        if (socket) {
            socket.emit('joinConversation', conversation._id);
        }
    }, [navigate, socket]);

    const handleSendMessage = async (content) => {
        if (!selectedConversation || !content.trim()) return;

        try {
            const result = await sendMessage({
                conversationId: selectedConversation._id,
                content: content.trim(),
            }).unwrap();

            // Emit through socket
            if (socket) {
                socket.emit('sendMessage', {
                    conversationId: selectedConversation._id,
                    message: result,
                });
            }

            setMessages((prev) => [...prev, result]);
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4, height: 'calc(100vh - 200px)' }}>
            <Typography variant="h4" gutterBottom>
                Messages
            </Typography>

            <Grid container spacing={2} sx={{ height: '100%' }}>
                {/* Conversation List */}
                {(!isMobile || !selectedConversation) && (
                    <Grid item xs={12} md={4} sx={{ height: isMobile ? '100%' : '100%' }}>
                        <ConversationList
                            conversations={conversations || []}
                            selectedId={selectedConversation?._id}
                            onSelect={handleSelectConversation}
                            loading={conversationsLoading}
                        />
                    </Grid>
                )}

                {/* Chat Window */}
                {(!isMobile || selectedConversation) && (
                    <Grid item xs={12} md={8} sx={{ height: '100%' }}>
                        {selectedConversation ? (
                            <ChatWindow
                                conversation={selectedConversation}
                                messages={messages}
                                onSendMessage={handleSendMessage}
                                isLoading={messagesLoading}
                            />
                        ) : (
                            <Box
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: 'grey.50',
                                    borderRadius: 1,
                                }}
                            >
                                <Typography color="text.secondary">
                                    Select a conversation to start messaging
                                </Typography>
                            </Box>
                        )}
                    </Grid>
                )}
            </Grid>
        </Container>
    );
};

export default Messages;
