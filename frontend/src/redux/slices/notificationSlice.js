import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    unreadCount: 0,
    isLoading: false,
    error: null,
};

const notificationSlice = createSlice({
    name: 'notifications',
    initialState,
    reducers: {
        fetchNotificationsStart: (state) => {
            state.isLoading = true;
        },
        fetchNotificationsSuccess: (state, action) => {
            state.isLoading = false;
            state.items = action.payload.notifications;
            state.unreadCount = action.payload.unreadCount;
        },
        fetchNotificationsFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        addNotification: (state, action) => {
            state.items.unshift(action.payload);
            state.unreadCount += 1;
        },
        markAsRead: (state, action) => {
            const notification = state.items.find((n) => n._id === action.payload);
            if (notification && !notification.read) {
                notification.read = true;
                state.unreadCount -= 1;
            }
        },
        markAllAsRead: (state) => {
            state.items.forEach((notification) => {
                notification.read = true;
            });
            state.unreadCount = 0;
        },
        clearNotifications: (state) => {
            state.items = [];
            state.unreadCount = 0;
        },
    },
});

export const {
    fetchNotificationsStart,
    fetchNotificationsSuccess,
    fetchNotificationsFailure,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
