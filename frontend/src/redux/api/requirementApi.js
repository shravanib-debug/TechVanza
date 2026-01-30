import { apiSlice } from './apiSlice';

export const requirementApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Create a new requirement (Manufacturer only)
        createRequirement: builder.mutation({
            query: (requirementData) => ({
                url: '/requirements',
                method: 'POST',
                body: requirementData,
            }),
            invalidatesTags: ['Requirement'],
        }),

        // Get requirements (with role-based filtering)
        getRequirements: builder.query({
            query: (params = {}) => ({
                url: '/requirements',
                params,
            }),
            providesTags: ['Requirement'],
        }),

        // Get requirement by ID
        getRequirementById: builder.query({
            query: (id) => `/requirements/${id}`,
            providesTags: (result, error, id) => [{ type: 'Requirement', id }],
        }),

        // Get my requirements (for the logged-in manufacturer)
        getMyRequirements: builder.query({
            query: (params = {}) => ({
                url: '/requirements/my-requirements',
                params,
            }),
            providesTags: ['Requirement'],
        }),

        // Get requirements for suppliers (recyclers/generators)
        getAvailableRequirements: builder.query({
            query: (params = {}) => ({
                url: '/requirements/available',
                params,
            }),
            providesTags: ['Requirement'],
        }),

        // Get requirements by location
        getNearbyRequirements: builder.query({
            query: ({ lat, lng, radius = 50 }) => ({
                url: '/requirements/nearby',
                params: { lat, lng, radius },
            }),
            providesTags: ['Requirement'],
        }),

        // Respond to a requirement (Recycler/Generator only)
        respondToRequirement: builder.mutation({
            query: ({ requirementId, responseData }) => ({
                url: `/requirements/${requirementId}/respond`,
                method: 'POST',
                body: responseData,
            }),
            invalidatesTags: (result, error, { requirementId }) => [
                { type: 'Requirement', id: requirementId },
                'Requirement'
            ],
        }),

        // Update response status (Accept/Reject)
        updateResponseStatus: builder.mutation({
            query: ({ requirementId, responseId, status }) => ({
                url: `/requirements/${requirementId}/responses/${responseId}`,
                method: 'PUT',
                body: { status },
            }),
            invalidatesTags: (result, error, { requirementId }) => [
                { type: 'Requirement', id: requirementId },
                'Requirement'
            ],
        }),

        // Update requirement
        updateRequirement: builder.mutation({
            query: ({ id, ...updateData }) => ({
                url: `/requirements/${id}`,
                method: 'PUT',
                body: updateData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Requirement', id },
                'Requirement'
            ],
        }),

        // Delete requirement
        deleteRequirement: builder.mutation({
            query: (id) => ({
                url: `/requirements/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Requirement'],
        }),

        // Close/Expire requirement
        closeRequirement: builder.mutation({
            query: (id) => ({
                url: `/requirements/${id}/close`,
                method: 'POST',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Requirement', id },
                'Requirement'
            ],
        }),
    }),
});

export const {
    useCreateRequirementMutation,
    useGetRequirementsQuery,
    useGetRequirementByIdQuery,
    useGetMyRequirementsQuery,
    useGetAvailableRequirementsQuery,
    useGetNearbyRequirementsQuery,
    useRespondToRequirementMutation,
    useUpdateResponseStatusMutation,
    useUpdateRequirementMutation,
    useDeleteRequirementMutation,
    useCloseRequirementMutation,
} = requirementApi;