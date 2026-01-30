import { apiSlice } from './apiSlice';

export const listingApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getListings: builder.query({
            query: (params) => ({
                url: '/listings',
                params,
            }),
            providesTags: ['Listings'],
        }),
        getListing: builder.query({
            query: (id) => `/listings/${id}`,
            providesTags: (result, error, id) => [{ type: 'Listing', id }],
        }),
        getNearbyListings: builder.query({
            query: ({ lat, lng, radius }) => ({
                url: '/listings/nearby',
                params: { lat, lng, radius },
            }),
            providesTags: ['Listings'],
        }),
        getMyListings: builder.query({
            query: () => '/listings/my-listings',
            providesTags: ['Listings'],
        }),
        getAvailableMaterials: builder.query({
            query: (params = {}) => ({
                url: '/listings/available-materials',
                params,
            }),
            providesTags: ['Listings'],
        }),
        createListing: builder.mutation({
            query: (listing) => ({
                url: '/listings',
                method: 'POST',
                body: listing,
            }),
            invalidatesTags: ['Listings'],
        }),
        updateListing: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/listings/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Listing', id },
                'Listings',
            ],
        }),
        deleteListing: builder.mutation({
            query: (id) => ({
                url: `/listings/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Listings'],
        }),
        bulkUpload: builder.mutation({
            query: (formData) => ({
                url: '/listings/bulk-upload',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ['Listings'],
        }),
    }),
});

export const {
    useGetListingsQuery,
    useGetListingQuery,
    useGetNearbyListingsQuery,
    useGetMyListingsQuery,
    useGetAvailableMaterialsQuery,
    useCreateListingMutation,
    useUpdateListingMutation,
    useDeleteListingMutation,
    useBulkUploadMutation,
} = listingApi;
