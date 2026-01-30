import { apiSlice } from './apiSlice';

export const recommendationApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getRecommendations: builder.query({
            query: ({ lat, lng, limit = 10 }) => ({
                url: '/recommendations',
                params: { lat, lng, limit },
            }),
            providesTags: ['Recommendation'],
        }),
        trackRecommendationClick: builder.mutation({
            query: (data) => ({
                url: '/recommendations/track',
                method: 'POST',
                body: data,
            }),
        }),
        refreshRecommendations: builder.mutation({
            query: () => ({
                url: '/recommendations/refresh',
                method: 'POST',
            }),
            invalidatesTags: ['Recommendation'],
        }),
    }),
});

export const {
    useGetRecommendationsQuery,
    useTrackRecommendationClickMutation,
    useRefreshRecommendationsMutation,
} = recommendationApi;
