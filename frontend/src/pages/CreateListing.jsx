import React from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    Alert,
    Grid,
} from '@mui/material';
import { Input, Button, Select } from '../components/common';
import { useCreateListingMutation } from '../redux/api/listingApi';

const validationSchema = yup.object({
    title: yup.string().required('Title is required'),
    description: yup.string().required('Description is required'),
    category: yup.string().required('Category is required'),
    quantity: yup.number().positive('Must be positive').required('Quantity is required'),
    unit: yup.string().required('Unit is required'),
    quality: yup.string().required('Quality Grade is required'),
    price: yup.number().positive('Must be positive').required('Price is required'),
    address: yup.string().required('Address is required'),
});

const categories = [
    { value: 'plastic', label: 'Plastic' },
    { value: 'paper', label: 'Paper' },
    { value: 'metal', label: 'Metal' },
    { value: 'glass', label: 'Glass' },
    { value: 'ewaste', label: 'E-Waste' },
    { value: 'textile', label: 'Textile' },
];

const units = [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'ton', label: 'Tons' },
    { value: 'pcs', label: 'Pieces' },
];

const qualities = [
    { value: 'A', label: 'Grade A (High Quality)' },
    { value: 'B', label: 'Grade B (Medium Quality)' },
    { value: 'C', label: 'Grade C (Low Quality)' },
];

const CreateListing = () => {
    const navigate = useNavigate();
    const [createListing, { isLoading, error }] = useCreateListingMutation();

    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
            category: '',
            quantity: '',
            unit: 'kg',
            quality: '',
            price: '',
            address: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                // In a real app we would geocode the address to get coordinates here
                // For now sending dummy coordinates
                const payload = {
                    ...values,
                    location: {
                        type: 'Point',
                        coordinates: [77.2090, 28.6139], // Default to New Delhi
                        address: values.address
                    }
                };
                await createListing(payload).unwrap();
                navigate('/listings');
            } catch (err) {
                console.error('Failed to create listing:', err);
            }
        },
    });

    return (
        <Container maxWidth="md">
            <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom>
                    Create New Listing
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                    Provide details about the recyclable material you want to sell.
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error?.data?.message || 'Failed to create listing.'}
                    </Alert>
                )}

                <form onSubmit={formik.handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <Input
                                name="title"
                                label="Title"
                                value={formik.values.title}
                                onChange={formik.handleChange}
                                error={formik.touched.title && Boolean(formik.errors.title)}
                                helperText={formik.touched.title && formik.errors.title}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Input
                                name="description"
                                label="Description"
                                multiline
                                rows={4}
                                value={formik.values.description}
                                onChange={formik.handleChange}
                                error={formik.touched.description && Boolean(formik.errors.description)}
                                helperText={formik.touched.description && formik.errors.description}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Select
                                name="category"
                                label="Category"
                                options={categories}
                                value={formik.values.category}
                                onChange={formik.handleChange}
                                error={formik.touched.category && Boolean(formik.errors.category)}
                                helperText={formik.touched.category && formik.errors.category}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Select
                                name="quality"
                                label="Quality Grade"
                                options={qualities}
                                value={formik.values.quality}
                                onChange={formik.handleChange}
                                error={formik.touched.quality && Boolean(formik.errors.quality)}
                                helperText={formik.touched.quality && formik.errors.quality}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Input
                                name="quantity"
                                label="Quantity"
                                type="number"
                                value={formik.values.quantity}
                                onChange={formik.handleChange}
                                error={formik.touched.quantity && Boolean(formik.errors.quantity)}
                                helperText={formik.touched.quantity && formik.errors.quantity}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Select
                                name="unit"
                                label="Unit"
                                options={units}
                                value={formik.values.unit}
                                onChange={formik.handleChange}
                                error={formik.touched.unit && Boolean(formik.errors.unit)}
                                helperText={formik.touched.unit && formik.errors.unit}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Input
                                name="price"
                                label="Price (per unit)"
                                type="number"
                                value={formik.values.price}
                                onChange={formik.handleChange}
                                error={formik.touched.price && Boolean(formik.errors.price)}
                                helperText={formik.touched.price && formik.errors.price}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Input
                                name="address"
                                label="Pickup Address"
                                value={formik.values.address}
                                onChange={formik.handleChange}
                                error={formik.touched.address && Boolean(formik.errors.address)}
                                helperText={formik.touched.address && formik.errors.address}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                                <Button variant="outlined" color="inherit" onClick={() => navigate('/listings')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="contained" loading={isLoading}>
                                    Publish Listing
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Container>
    );
};

export default CreateListing;
