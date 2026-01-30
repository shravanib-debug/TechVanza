import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    balance: 0,
    currency: 'INR',
    transactions: [],
    isLoading: false,
    error: null,
};

const walletSlice = createSlice({
    name: 'wallet',
    initialState,
    reducers: {
        fetchWalletStart: (state) => {
            state.isLoading = true;
        },
        fetchWalletSuccess: (state, action) => {
            state.isLoading = false;
            state.balance = action.payload.balance;
            state.currency = action.payload.currency;
        },
        fetchWalletFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        setWalletTransactions: (state, action) => {
            state.transactions = action.payload;
        },
        addWalletTransaction: (state, action) => {
            state.transactions.unshift(action.payload);
        },
        updateBalance: (state, action) => {
            state.balance = action.payload;
        },
    },
});

export const {
    fetchWalletStart,
    fetchWalletSuccess,
    fetchWalletFailure,
    setWalletTransactions,
    addWalletTransaction,
    updateBalance,
} = walletSlice.actions;

export default walletSlice.reducer;
