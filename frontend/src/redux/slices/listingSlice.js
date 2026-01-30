import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    currentListing: null,
    favorites: [],
    myListings: [],
    filters: {
        category: null,
        quality: null,
        priceRange: [0, 100000],
        distance: 50,
        sortBy: 'createdAt',
        sortOrder: 'desc',
    },
    pagination: {
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 0,
    },
    isLoading: false,
    error: null,
};

const listingSlice = createSlice({
    name: 'listings',
    initialState,
    reducers: {
        fetchListingsStart: (state) => {
            state.isLoading = true;
        },
        fetchListingsSuccess: (state, action) => {
            state.isLoading = false;
            state.items = action.payload.listings;
            state.pagination = action.payload.pagination;
        },
        fetchListingsFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        setCurrentListing: (state, action) => {
            state.currentListing = action.payload;
        },
        addToFavorites: (state, action) => {
            if (!state.favorites.includes(action.payload)) {
                state.favorites.push(action.payload);
            }
        },
        removeFromFavorites: (state, action) => {
            state.favorites = state.favorites.filter((id) => id !== action.payload);
        },
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        resetFilters: (state) => {
            state.filters = initialState.filters;
        },
        setMyListings: (state, action) => {
            state.myListings = action.payload;
        },
        addListing: (state, action) => {
            state.items.unshift(action.payload);
            state.myListings.unshift(action.payload);
        },
        updateListing: (state, action) => {
            const index = state.items.findIndex((item) => item._id === action.payload._id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        deleteListing: (state, action) => {
            state.items = state.items.filter((item) => item._id !== action.payload);
            state.myListings = state.myListings.filter((item) => item._id !== action.payload);
        },
    },
});

export const {
    fetchListingsStart,
    fetchListingsSuccess,
    fetchListingsFailure,
    setCurrentListing,
    addToFavorites,
    removeFromFavorites,
    setFilters,
    resetFilters,
    setMyListings,
    addListing,
    updateListing,
    deleteListing,
} = listingSlice.actions;

export default listingSlice.reducer;
