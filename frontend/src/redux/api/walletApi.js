import { apiSlice } from './apiSlice';

export const walletApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getWalletBalance: builder.query({
            query: () => '/wallet/balance',
            providesTags: ['Wallet'],
        }),
        getWalletTransactions: builder.query({
            query: (params) => ({
                url: '/wallet/transactions',
                params,
            }),
            providesTags: ['Wallet'],
        }),
        addMoney: builder.mutation({
            query: (data) => ({
                url: '/wallet/add-money',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Wallet'],
        }),
        withdraw: builder.mutation({
            query: (data) => ({
                url: '/wallet/withdraw',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Wallet'],
        }),
        verifyPayment: builder.mutation({
            query: (data) => ({
                url: '/wallet/verify-payment',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Wallet'],
        }),
    }),
});

export const {
    useGetWalletBalanceQuery,
    useGetWalletTransactionsQuery,
    useAddMoneyMutation,
    useWithdrawMutation,
    useVerifyPaymentMutation,
} = walletApi;
