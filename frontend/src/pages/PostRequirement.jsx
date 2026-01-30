import React, { useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    Chip,
    Autocomplete
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useCreateRequirementMutation } from '../../redux/api/requirementApi';

const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    description: Yup.string().required('Description is required'),
    materialCategory: Yup.string().required('Material category is required'),
    quantityRequired: Yup.number()
        .positive('Quantity must be positive')
        .required('Quantity is required'),
    qualityStandards: Yup.string().required('Quality standards are required'),
    maxBudget: Yup.number()
        .positive('Budget must be positive')
        .required('Budget is required'),
    urgency: Yup.string().required('Urgency level is required'),
    deliveryLocation: Yup.object({
        address: Yup.string().required('Address is required'),
        city: Yup.string().required('City is required'),
        state: Yup.string().required('State is required'),
        zipCode: Yup.string().required('Zip code is required'),
    }),
});

const materialCategories = [
    'Plastic',
    'Paper',
    'Metal',
    'Glass',
    'Electronic Waste',
    'Organic Waste',
    'Textiles',
    'Rubber',
    'Wood',
    'Other'
];

const PostRequirement = () => {
    const navigate = useNavigate();
    const [createRequirement, { isLoading, error }] = useCreateRequirementMutation();
    const [success, setSuccess] = useState(false);

    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
            materialCategory: '',
            quantityRequired: '',
            qualityStandards: '',
            maxBudget: '',
            urgency: 'medium',
            deliveryLocation: {
                address: '',
                city: '',
                state: '',
                zipCode: '',
            },
            tags: [],
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                await createRequirement(values).unwrap();
                setSuccess(true);
                setTimeout(() => {
                    navigate('/dashboard');
                }, 2000);
            } catch (err) {
                console.error('Failed to create requirement:', err);
            }
        },
    });

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
            <Typography variant="h4" sx={{ mb: 3, textAlign: 'center' }}>
                Post Material Requirement
            </Typography>
            
            {success && (
                <Alert severity="success" sx={{ mb: 3 }}>
                    Requirement posted successfully! Redirecting to dashboard...
                </Alert>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error.data?.message || 'Failed to post requirement'}
                </Alert>
            )}

            <Card>
                <CardContent>
                    <form onSubmit={formik.handleSubmit}>
                        <Grid container spacing={3}>
                            {/* Basic Information */}
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                                    Basic Information
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    id="title"
                                    name="title"
                                    label="Requirement Title"
                                    value={formik.values.title}
                                    onChange={formik.handleChange}
                                    error={formik.touched.title && Boolean(formik.errors.title)}
                                    helperText={formik.touched.title && formik.errors.title}
                                    placeholder="e.g., High-grade recycled plastic pellets for bottle manufacturing"
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    id="description"
                                    name="description"
                                    label="Detailed Description"
                                    multiline
                                    rows={4}
                                    value={formik.values.description}
                                    onChange={formik.handleChange}
                                    error={formik.touched.description && Boolean(formik.errors.description)}
                                    helperText={formik.touched.description && formik.errors.description}
                                    placeholder="Describe your material requirements, intended use, and any specific properties needed..."
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Autocomplete
                                    options={materialCategories}
                                    value={formik.values.materialCategory}
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue('materialCategory', newValue || '');
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Material Category"
                                            error={formik.touched.materialCategory && Boolean(formik.errors.materialCategory)}
                                            helperText={formik.touched.materialCategory && formik.errors.materialCategory}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    id="quantityRequired"
                                    name="quantityRequired"
                                    label="Quantity Required (kg)"
                                    type="number"
                                    value={formik.values.quantityRequired}
                                    onChange={formik.handleChange}
                                    error={formik.touched.quantityRequired && Boolean(formik.errors.quantityRequired)}
                                    helperText={formik.touched.quantityRequired && formik.errors.quantityRequired}
                                />
                            </Grid>

                            {/* Quality and Budget */}
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                                    Quality & Budget
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    id="qualityStandards"
                                    name="qualityStandards"
                                    label="Quality Standards & Specifications"
                                    multiline
                                    rows={3}
                                    value={formik.values.qualityStandards}
                                    onChange={formik.handleChange}
                                    error={formik.touched.qualityStandards && Boolean(formik.errors.qualityStandards)}
                                    helperText={formik.touched.qualityStandards && formik.errors.qualityStandards}
                                    placeholder="Specify quality standards, certifications, purity levels, etc."
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    id="maxBudget"
                                    name="maxBudget"
                                    label="Maximum Budget (₹)"
                                    type="number"
                                    value={formik.values.maxBudget}
                                    onChange={formik.handleChange}
                                    error={formik.touched.maxBudget && Boolean(formik.errors.maxBudget)}
                                    helperText={formik.touched.maxBudget && formik.errors.maxBudget}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth>
                                    <InputLabel>Urgency Level</InputLabel>
                                    <Select
                                        id="urgency"
                                        name="urgency"
                                        value={formik.values.urgency}
                                        onChange={formik.handleChange}
                                        error={formik.touched.urgency && Boolean(formik.errors.urgency)}
                                    >
                                        <MenuItem value="low">
                                            <Chip label="Low" color="default" size="small" sx={{ mr: 1 }} />
                                            Standard timeline (30+ days)
                                        </MenuItem>
                                        <MenuItem value="medium">
                                            <Chip label="Medium" color="warning" size="small" sx={{ mr: 1 }} />
                                            Moderate urgency (7-30 days)
                                        </MenuItem>
                                        <MenuItem value="high">
                                            <Chip label="High" color="error" size="small" sx={{ mr: 1 }} />
                                            Urgent (Within 7 days)
                                        </MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            {/* Delivery Location */}
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                                    Delivery Location
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    id="deliveryLocation.address"
                                    name="deliveryLocation.address"
                                    label="Address"
                                    value={formik.values.deliveryLocation.address}
                                    onChange={formik.handleChange}
                                    error={formik.touched.deliveryLocation?.address && Boolean(formik.errors.deliveryLocation?.address)}
                                    helperText={formik.touched.deliveryLocation?.address && formik.errors.deliveryLocation?.address}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    id="deliveryLocation.city"
                                    name="deliveryLocation.city"
                                    label="City"
                                    value={formik.values.deliveryLocation.city}
                                    onChange={formik.handleChange}
                                    error={formik.touched.deliveryLocation?.city && Boolean(formik.errors.deliveryLocation?.city)}
                                    helperText={formik.touched.deliveryLocation?.city && formik.errors.deliveryLocation?.city}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    id="deliveryLocation.state"
                                    name="deliveryLocation.state"
                                    label="State"
                                    value={formik.values.deliveryLocation.state}
                                    onChange={formik.handleChange}
                                    error={formik.touched.deliveryLocation?.state && Boolean(formik.errors.deliveryLocation?.state)}
                                    helperText={formik.touched.deliveryLocation?.state && formik.errors.deliveryLocation?.state}
                                />
                            </Grid>

                            <Grid item xs={12} sm={2}>
                                <TextField
                                    fullWidth
                                    id="deliveryLocation.zipCode"
                                    name="deliveryLocation.zipCode"
                                    label="Zip Code"
                                    value={formik.values.deliveryLocation.zipCode}
                                    onChange={formik.handleChange}
                                    error={formik.touched.deliveryLocation?.zipCode && Boolean(formik.errors.deliveryLocation?.zipCode)}
                                    helperText={formik.touched.deliveryLocation?.zipCode && formik.errors.deliveryLocation?.zipCode}
                                />
                            </Grid>

                            {/* Submit Button */}
                            <Grid item xs={12} sx={{ textAlign: 'center', mt: 3 }}>
                                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                                    <Button
                                        variant="outlined"
                                        onClick={() => navigate('/dashboard')}
                                        disabled={isLoading}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        disabled={isLoading}
                                        size="large"
                                    >
                                        {isLoading ? 'Posting Requirement...' : 'Post Requirement'}
                                    </Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
};

export default PostRequirement;