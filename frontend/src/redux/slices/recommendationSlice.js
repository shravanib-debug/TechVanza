import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    isLoading: false,
    error: null,
    lastRefreshed: null,
};

const recommendationSlice = createSlice({
    name: 'recommendations',
    initialState,
    reducers: {
        fetchRecommendationsStart: (state) => {
            state.isLoading = true;
        },
        fetchRecommendationsSuccess: (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
            state.lastRefreshed = new Date().toISOString();
        },
        fetchRecommendationsFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        trackRecommendationClick: (state, action) => {
            // Track which recommendation was clicked for ML feedback
            const index = state.items.findIndex((item) => item._id === action.payload);
            if (index !== -1) {
                state.items[index].clicked = true;
            }
        },
        clearRecommendations: (state) => {
            state.items = [];
        },
    },
});

export const {
    fetchRecommendationsStart,
    fetchRecommendationsSuccess,
    fetchRecommendationsFailure,
    trackRecommendationClick,
    clearRecommendations,
} = recommendationSlice.actions;

export default recommendationSlice.reducer;
