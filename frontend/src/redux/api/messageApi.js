import { apiSlice } from './apiSlice';

export const messageApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getConversations: builder.query({
            query: () => '/messages/conversations',
            providesTags: ['Message'],
        }),
        getMessages: builder.query({
            query: (conversationId) => `/messages/${conversationId}`,
            providesTags: ['Message'],
        }),
        sendMessage: builder.mutation({
            query: (data) => ({
                url: '/messages',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Message'],
        }),
        markAsRead: builder.mutation({
            query: (conversationId) => ({
                url: `/messages/${conversationId}/read`,
                method: 'PUT',
            }),
            invalidatesTags: ['Message'],
        }),
        createConversation: builder.mutation({
            query: (data) => ({
                url: '/messages/conversations',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Message'],
        }),
    }),
});

export const {
    useGetConversationsQuery,
    useGetMessagesQuery,
    useSendMessageMutation,
    useMarkAsReadMutation,
    useCreateConversationMutation,
} = messageApi;
