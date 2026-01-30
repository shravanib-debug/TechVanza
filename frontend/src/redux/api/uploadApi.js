import { apiSlice } from './apiSlice';

export const uploadApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        uploadImage: builder.mutation({
            query: (formData) => ({
                url: '/upload/image',
                method: 'POST',
                body: formData,
                // Don't set Content-Type, let browser set it with boundary for FormData
                formData: true,
            }),
        }),
        uploadImages: builder.mutation({
            query: (formData) => ({
                url: '/upload/images',
                method: 'POST',
                body: formData,
                // Don't set Content-Type, let browser set it with boundary for FormData
                formData: true,
            }),
        }),
        deleteImage: builder.mutation({
            query: (imageUrl) => ({
                url: '/upload/image',
                method: 'DELETE',
                body: { imageUrl },
            }),
        }),
    }),
});

export const {
    useUploadImageMutation,
    useUploadImagesMutation,
    useDeleteImageMutation,
} = uploadApi;
