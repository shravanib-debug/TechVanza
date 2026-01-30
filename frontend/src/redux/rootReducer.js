import { combineReducers } from '@reduxjs/toolkit';
import { apiSlice } from './api/apiSlice';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import listingReducer from './slices/listingSlice';
import recommendationReducer from './slices/recommendationSlice';
import transactionReducer from './slices/transactionSlice';
import walletReducer from './slices/walletSlice';
import messageReducer from './slices/messageSlice';
import notificationReducer from './slices/notificationSlice';
import uiReducer from './slices/uiSlice';

/**
 * Root Reducer combining all slice reducers
 */
const rootReducer = combineReducers({
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    user: userReducer,
    listings: listingReducer,
    recommendations: recommendationReducer,
    transactions: transactionReducer,
    wallet: walletReducer,
    messages: messageReducer,
    notifications: notificationReducer,
    ui: uiReducer,
});

export default rootReducer;
