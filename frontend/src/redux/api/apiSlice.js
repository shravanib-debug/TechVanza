import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';

/**
 * Base API Slice for RTK Query
 * Configures authentication headers and base URL
 */
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: API_URL,
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token;
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: [
        'User',
        'Listing',
        'Listings',
        'Recommendation',
        'Transaction',
        'Wallet',
        'Message',
        'Notification',
        'Review',
    ],
    endpoints: () => ({}),
});

export default apiSlice;
