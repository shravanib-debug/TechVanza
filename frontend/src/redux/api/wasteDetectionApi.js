import { apiSlice } from './apiSlice';

export const wasteDetectionApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        detectWaste: builder.mutation({
            query: (imageFile) => {
                const formData = new FormData();
                formData.append('image', imageFile);
                return {
                    url: '/waste/detect',
                    method: 'POST',
                    body: formData,
                };
            },
        }),
    }),
});

export const { useDetectWasteMutation } = wasteDetectionApi;
