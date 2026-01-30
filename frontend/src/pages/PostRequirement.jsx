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
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useCreateRequirementMutation } from '../redux/api/requirementApi';

const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    description: Yup.string().required('Description is required'),
    category: Yup.string().required('Category is required'),
    materialType: Yup.string().required('Material type is required'),
    quantity: Yup.number()
        .positive('Quantity must be positive')
        .required('Quantity is required'),
    unit: Yup.string().required('Unit is required'),
    maxPrice: Yup.number()
        .positive('Price must be positive')
        .required('Maximum price is required'),
    requiredBy: Yup.date().required('Required by date is required'),
    urgency: Yup.string().required('Urgency level is required'),
});

const categories = [
    { value: 'plastic', label: 'Plastic' },
    { value: 'paper', label: 'Paper' },
    { value: 'metal', label: 'Metal' },
    { value: 'glass', label: 'Glass' },
    { value: 'textile', label: 'Textile' },
    { value: 'electronics', label: 'Electronic Waste' },
    { value: 'organic', label: 'Organic Waste' },
    { value: 'construction', label: 'Construction' },
    { value: 'automotive', label: 'Automotive' },
    { value: 'other', label: 'Other' },
];

const units = [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'ton', label: 'Tons' },
    { value: 'piece', label: 'Pieces' },
    { value: 'liter', label: 'Liters' },
    { value: 'cubic_meter', label: 'Cubic Meters' },
];

const qualityGrades = [
    { value: 'A', label: 'Grade A - Premium Quality' },
    { value: 'B', label: 'Grade B - Standard Quality' },
    { value: 'C', label: 'Grade C - Basic Quality' },
    { value: 'any', label: 'Any Grade' },
];

const PostRequirement = () => {
    const navigate = useNavigate();
    const [createRequirement, { isLoading, error }] = useCreateRequirementMutation();
    const [success, setSuccess] = useState(false);

    // Calculate default date (30 days from now)
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 30);
    const defaultDateStr = defaultDate.toISOString().split('T')[0];

    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
            category: '',
            materialType: '',
            quantity: '',
            unit: 'kg',
            qualityGrade: 'any',
            maxPrice: '',
            urgency: 'medium',
            requiredBy: defaultDateStr,
            address: '',
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                // Format data for backend
                const requirementData = {
                    title: values.title,
                    description: values.description,
                    category: values.category,
                    materialType: values.materialType,
                    quantity: Number(values.quantity),
                    unit: values.unit,
                    qualityGrade: values.qualityGrade,
                    maxPrice: Number(values.maxPrice),
                    urgency: values.urgency,
                    requiredBy: new Date(values.requiredBy).toISOString(),
                    location: {
                        address: values.address || 'Not specified',
                        coordinates: [77.2090, 28.6139],
                    },
                };
                
                await createRequirement(requirementData).unwrap();
                setSuccess(true);
                setTimeout(() => {
                    navigate('/my-requirements');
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
                                <FormControl fullWidth error={formik.touched.category && Boolean(formik.errors.category)}>
                                    <InputLabel>Material Category</InputLabel>
                                    <Select
                                        id="category"
                                        name="category"
                                        value={formik.values.category}
                                        onChange={formik.handleChange}
                                        label="Material Category"
                                    >
                                        {categories.map((cat) => (
                                            <MenuItem key={cat.value} value={cat.value}>
                                                {cat.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    id="materialType"
                                    name="materialType"
                                    label="Specific Material Type"
                                    value={formik.values.materialType}
                                    onChange={formik.handleChange}
                                    error={formik.touched.materialType && Boolean(formik.errors.materialType)}
                                    helperText={formik.touched.materialType && formik.errors.materialType}
                                    placeholder="e.g., PET, HDPE, Aluminum scrap"
                                />
                            </Grid>

                            {/* Quantity and Unit */}
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                                    Quantity & Quality
                                </Typography>
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    id="quantity"
                                    name="quantity"
                                    label="Quantity Required"
                                    type="number"
                                    value={formik.values.quantity}
                                    onChange={formik.handleChange}
                                    error={formik.touched.quantity && Boolean(formik.errors.quantity)}
                                    helperText={formik.touched.quantity && formik.errors.quantity}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <FormControl fullWidth>
                                    <InputLabel>Unit</InputLabel>
                                    <Select
                                        id="unit"
                                        name="unit"
                                        value={formik.values.unit}
                                        onChange={formik.handleChange}
                                        label="Unit"
                                    >
                                        {units.map((u) => (
                                            <MenuItem key={u.value} value={u.value}>
                                                {u.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <FormControl fullWidth>
                                    <InputLabel>Quality Grade</InputLabel>
                                    <Select
                                        id="qualityGrade"
                                        name="qualityGrade"
                                        value={formik.values.qualityGrade}
                                        onChange={formik.handleChange}
                                        label="Quality Grade"
                                    >
                                        {qualityGrades.map((g) => (
                                            <MenuItem key={g.value} value={g.value}>
                                                {g.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            {/* Budget and Timeline */}
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                                    Budget & Timeline
                                </Typography>
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    id="maxPrice"
                                    name="maxPrice"
                                    label="Maximum Price (₹ per unit)"
                                    type="number"
                                    value={formik.values.maxPrice}
                                    onChange={formik.handleChange}
                                    error={formik.touched.maxPrice && Boolean(formik.errors.maxPrice)}
                                    helperText={formik.touched.maxPrice && formik.errors.maxPrice}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    id="requiredBy"
                                    name="requiredBy"
                                    label="Required By Date"
                                    type="date"
                                    value={formik.values.requiredBy}
                                    onChange={formik.handleChange}
                                    error={formik.touched.requiredBy && Boolean(formik.errors.requiredBy)}
                                    helperText={formik.touched.requiredBy && formik.errors.requiredBy}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4}>
                                <FormControl fullWidth>
                                    <InputLabel>Urgency Level</InputLabel>
                                    <Select
                                        id="urgency"
                                        name="urgency"
                                        value={formik.values.urgency}
                                        onChange={formik.handleChange}
                                        label="Urgency Level"
                                    >
                                        <MenuItem value="low">
                                            <Chip label="Low" size="small" sx={{ mr: 1, bgcolor: '#e0e0e0' }} />
                                            Standard
                                        </MenuItem>
                                        <MenuItem value="medium">
                                            <Chip label="Medium" size="small" color="warning" sx={{ mr: 1 }} />
                                            Moderate
                                        </MenuItem>
                                        <MenuItem value="high">
                                            <Chip label="High" size="small" color="error" sx={{ mr: 1 }} />
                                            Urgent
                                        </MenuItem>
                                        <MenuItem value="urgent">
                                            <Chip label="Critical" size="small" color="error" sx={{ mr: 1 }} />
                                            ASAP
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
                                    id="address"
                                    name="address"
                                    label="Delivery Address"
                                    value={formik.values.address}
                                    onChange={formik.handleChange}
                                    placeholder="Enter full delivery address (city, state, country)"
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