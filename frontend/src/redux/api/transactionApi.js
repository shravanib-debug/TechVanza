import { apiSlice } from './apiSlice';

export const transactionApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Payment flow
        initiatePayment: builder.mutation({
            query: (data) => ({
                url: '/transactions/initiate',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Transaction'],
        }),
        verifyPayment: builder.mutation({
            query: (data) => ({
                url: '/transactions/verify',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Transaction', 'Listing'],
        }),

        // Order management
        getMyOrders: builder.query({
            query: () => '/transactions/my-orders',
            providesTags: ['Transaction'],
        }),
        getMySales: builder.query({
            query: () => '/transactions/my-sales',
            providesTags: ['Transaction'],
        }),
        getTransaction: builder.query({
            query: (id) => `/transactions/${id}`,
            providesTags: (result, error, id) => [{ type: 'Transaction', id }],
        }),
        updateOrderStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/transactions/${id}/status`,
                method: 'PATCH',
                body: { status },
            }),
            invalidatesTags: ['Transaction'],
        }),

        // Legacy
        getTransactions: builder.query({
            query: (params) => ({
                url: '/transactions',
                params,
            }),
            providesTags: ['Transaction'],
        }),
        requestQuote: builder.mutation({
            query: (data) => ({
                url: '/transactions/quote',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Transaction'],
        }),
        acceptQuote: builder.mutation({
            query: (data) => ({
                url: '/transactions/accept',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Transaction'],
        }),
        placeOrder: builder.mutation({
            query: (data) => ({
                url: '/transactions/order',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Transaction'],
        }),
        cancelTransaction: builder.mutation({
            query: (id) => ({
                url: `/transactions/${id}/cancel`,
                method: 'POST',
            }),
            invalidatesTags: ['Transaction'],
        }),
    }),
});

export const {
    useInitiatePaymentMutation,
    useVerifyPaymentMutation,
    useGetMyOrdersQuery,
    useGetMySalesQuery,
    useGetTransactionQuery,
    useUpdateOrderStatusMutation,
    useGetTransactionsQuery,
    useRequestQuoteMutation,
    useAcceptQuoteMutation,
    usePlaceOrderMutation,
    useCancelTransactionMutation,
} = transactionApi;
