import { apiSlice } from './apiSlice';

export const notificationApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Get all notifications for the user
        getNotifications: builder.query({
            query: (params = {}) => ({
                url: '/notifications',
                params,
            }),
            providesTags: ['Notification'],
        }),

        // Get unread notification count
        getUnreadCount: builder.query({
            query: () => '/notifications/unread-count',
            providesTags: ['Notification'],
        }),

        // Mark a notification as read
        markAsRead: builder.mutation({
            query: (id) => ({
                url: `/notifications/${id}/read`,
                method: 'PUT',
            }),
            invalidatesTags: ['Notification'],
        }),

        // Mark all notifications as read
        markAllAsRead: builder.mutation({
            query: () => ({
                url: '/notifications/mark-all-read',
                method: 'PUT',
            }),
            invalidatesTags: ['Notification'],
        }),

        // Delete a notification
        deleteNotification: builder.mutation({
            query: (id) => ({
                url: `/notifications/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Notification'],
        }),
    }),
});

export const {
    useGetNotificationsQuery,
    useGetUnreadCountQuery,
    useMarkAsReadMutation,
    useMarkAllAsReadMutation,
    useDeleteNotificationMutation,
} = notificationApi;
