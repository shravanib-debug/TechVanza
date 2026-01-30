import { apiSlice } from './apiSlice';

export const transactionApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getTransactions: builder.query({
            query: (params) => ({
                url: '/transactions',
                params,
            }),
            providesTags: ['Transaction'],
        }),
        getTransaction: builder.query({
            query: (id) => `/transactions/${id}`,
            providesTags: (result, error, id) => [{ type: 'Transaction', id }],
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
    useGetTransactionsQuery,
    useGetTransactionQuery,
    useRequestQuoteMutation,
    useAcceptQuoteMutation,
    usePlaceOrderMutation,
    useCancelTransactionMutation,
} = transactionApi;
