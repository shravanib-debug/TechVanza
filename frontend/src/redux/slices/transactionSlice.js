import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    currentTransaction: null,
    quotes: [],
    orders: [],
    isLoading: false,
    error: null,
};

const transactionSlice = createSlice({
    name: 'transactions',
    initialState,
    reducers: {
        fetchTransactionsStart: (state) => {
            state.isLoading = true;
        },
        fetchTransactionsSuccess: (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
        },
        fetchTransactionsFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        setCurrentTransaction: (state, action) => {
            state.currentTransaction = action.payload;
        },
        addQuote: (state, action) => {
            state.quotes.push(action.payload);
        },
        updateQuoteStatus: (state, action) => {
            const { id, status } = action.payload;
            const quote = state.quotes.find((q) => q._id === id);
            if (quote) {
                quote.status = status;
            }
        },
        addOrder: (state, action) => {
            state.orders.push(action.payload);
        },
        updateOrderStatus: (state, action) => {
            const { id, status } = action.payload;
            const order = state.orders.find((o) => o._id === id);
            if (order) {
                order.status = status;
            }
        },
    },
});

export const {
    fetchTransactionsStart,
    fetchTransactionsSuccess,
    fetchTransactionsFailure,
    setCurrentTransaction,
    addQuote,
    updateQuoteStatus,
    addOrder,
    updateOrderStatus,
} = transactionSlice.actions;

export default transactionSlice.reducer;
