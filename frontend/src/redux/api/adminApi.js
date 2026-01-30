import { apiSlice } from './apiSlice';

export const adminApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Users
        getUsers: builder.query({
            query: (params) => ({
                url: '/admin/users',
                params,
            }),
            providesTags: ['User'],
        }),
        banUser: builder.mutation({
            query: (userId) => ({
                url: `/admin/users/${userId}/ban`,
                method: 'POST',
            }),
            invalidatesTags: ['User'],
        }),
        verifyUser: builder.mutation({
            query: (userId) => ({
                url: `/admin/users/${userId}/verify`,
                method: 'POST',
            }),
            invalidatesTags: ['User'],
        }),
        deleteUser: builder.mutation({
            query: (userId) => ({
                url: `/admin/users/${userId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['User'],
        }),

        // Listings
        getListingsAdmin: builder.query({
            query: (params) => ({
                url: '/admin/listings',
                params,
            }),
            providesTags: ['Listing'],
        }),
        deleteListing: builder.mutation({
            query: (listingId) => ({
                url: `/admin/listings/${listingId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Listing'],
        }),
        approveListing: builder.mutation({
            query: (listingId) => ({
                url: `/admin/listings/${listingId}/approve`,
                method: 'POST',
            }),
            invalidatesTags: ['Listing'],
        }),

        // Analytics
        getAnalytics: builder.query({
            query: () => '/admin/analytics',
        }),
        getRevenueStats: builder.query({
            query: (params) => ({
                url: '/admin/analytics/revenue',
                params,
            }),
        }),
        getUserStats: builder.query({
            query: () => '/admin/analytics/users',
        }),

        // Reports
        getReports: builder.query({
            query: (params) => ({
                url: '/admin/reports',
                params,
            }),
        }),
        resolveReport: builder.mutation({
            query: ({ reportId, action }) => ({
                url: `/admin/reports/${reportId}`,
                method: 'PATCH',
                body: { action },
            }),
        }),

        // System
        getSystemHealth: builder.query({
            query: () => '/admin/health',
        }),
    }),
});

export const {
    useGetUsersQuery,
    useBanUserMutation,
    useVerifyUserMutation,
    useDeleteUserMutation,
    useGetListingsAdminQuery,
    useDeleteListingMutation,
    useApproveListingMutation,
    useGetAnalyticsQuery,
    useGetRevenueStatsQuery,
    useGetUserStatsQuery,
    useGetReportsQuery,
    useResolveReportMutation,
    useGetSystemHealthQuery,
} = adminApi;
