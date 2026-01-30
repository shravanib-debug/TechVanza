import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    conversations: [],
    currentConversation: null,
    messages: [],
    unreadCount: 0,
    isLoading: false,
    error: null,
};

const messageSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        fetchConversationsStart: (state) => {
            state.isLoading = true;
        },
        fetchConversationsSuccess: (state, action) => {
            state.isLoading = false;
            state.conversations = action.payload;
        },
        fetchConversationsFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        setCurrentConversation: (state, action) => {
            state.currentConversation = action.payload;
        },
        setMessages: (state, action) => {
            state.messages = action.payload;
        },
        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },
        setUnreadCount: (state, action) => {
            state.unreadCount = action.payload;
        },
        decrementUnreadCount: (state) => {
            if (state.unreadCount > 0) {
                state.unreadCount -= 1;
            }
        },
        markConversationAsRead: (state, action) => {
            const conversation = state.conversations.find(
                (c) => c._id === action.payload
            );
            if (conversation) {
                conversation.unreadCount = 0;
            }
        },
    },
});

export const {
    fetchConversationsStart,
    fetchConversationsSuccess,
    fetchConversationsFailure,
    setCurrentConversation,
    setMessages,
    addMessage,
    setUnreadCount,
    decrementUnreadCount,
    markConversationAsRead,
} = messageSlice.actions;

export default messageSlice.reducer;
