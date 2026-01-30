import React, { useState, useRef } from 'react';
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
    Divider,
    CircularProgress,
    Chip,
    Tooltip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { Input, Button, Select } from '../components/common';
import { useCreateListingMutation } from '../redux/api/listingApi';
import { useDetectWasteMutation } from '../redux/api/wasteDetectionApi';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    sapGreenSubtle: '#E8F0EA',
    sageGreen: '#87A889',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    sandLight: '#FAF7F2',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
    charcoalGreen: '#2C3830',
    warmWhite: '#FFFFFF',
};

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
    const [detectWaste, { isLoading: isDetecting }] = useDetectWasteMutation();

    const fileInputRef = useRef(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [aiResult, setAiResult] = useState(null);
    const [aiError, setAiError] = useState(null);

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
                const payload = {
                    ...values,
                    location: {
                        type: 'Point',
                        coordinates: [77.2090, 28.6139],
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

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedImage(file);
            setImagePreview(URL.createObjectURL(file));
            setAiResult(null);
            setAiError(null);
        }
    };

    const handleAiDetect = async () => {
        if (!selectedImage) {
            setAiError('Please upload an image first.');
            return;
        }
        setAiError(null);
        try {
            const result = await detectWaste(selectedImage).unwrap();
            setAiResult(result);
            // Autofill form fields
            if (result.ai_prediction?.label) {
                const detectedCategory = result.ai_prediction.label.toLowerCase();
                const categoryMatch = categories.find(c => c.value === detectedCategory || c.label.toLowerCase().includes(detectedCategory));
                if (categoryMatch) {
                    formik.setFieldValue('category', categoryMatch.value);
                }
            }
            if (result.autofill?.handling) {
                formik.setFieldValue('description', `AI Detected: ${result.autofill.category}. ${result.autofill.handling}. ${result.autofill.environmentalNote || ''}`);
            }
        } catch (err) {
            setAiError(err?.data?.message || 'Failed to analyze image.');
        }
    };

    // Custom input style
    const inputSx = {
        '& .MuiOutlinedInput-root': {
            backgroundColor: colors.sandLight,
            borderRadius: 2.5,
            '& fieldset': {
                borderColor: colors.clayDark,
            },
            '&:hover fieldset': {
                borderColor: colors.sapGreen,
            },
            '&.Mui-focused fieldset': {
                borderColor: colors.sapGreen,
            },
        },
        '& .MuiInputLabel-root.Mui-focused': {
            color: colors.sapGreen,
        },
    };

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="md">
                {/* Back Button */}
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/listings')}
                    sx={{
                        mb: 3,
                        color: colors.taupe,
                        textTransform: 'none',
                        '&:hover': {
                            backgroundColor: 'rgba(74, 124, 89, 0.08)',
                            color: colors.sapGreen,
                        },
                    }}
                >
                    Back to Marketplace
                </Button>

                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    {/* Header */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <Box
                            sx={{
                                width: 48,
                                height: 48,
                                borderRadius: 2.5,
                                backgroundColor: colors.sapGreenSubtle,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <AddCircleOutlineIcon sx={{ color: colors.sapGreen, fontSize: 28 }} />
                        </Box>
                        <Box>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: colors.forestGreen,
                                    fontWeight: 700,
                                }}
                            >
                                Create New Listing
                            </Typography>
                            <Typography sx={{ color: colors.taupe, fontSize: '0.9rem' }}>
                                Share recyclable materials with the circular economy
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3, borderColor: colors.clay }} />

                    {error && (
                        <Alert
                            severity="error"
                            sx={{
                                mb: 3,
                                borderRadius: 2.5,
                                backgroundColor: '#FAECEC',
                                color: '#8B4444',
                            }}
                        >
                            {error?.data?.message || 'Failed to create listing.'}
                        </Alert>
                    )}

                    <form onSubmit={formik.handleSubmit}>
                        <Grid container spacing={3}>
                            {/* AI Image Detection Section */}
                            <Grid item xs={12}>
                                <Typography
                                    variant="subtitle2"
                                    sx={{
                                        color: colors.forestGreen,
                                        fontWeight: 600,
                                        mb: 2,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        fontSize: '0.75rem',
                                    }}
                                >
                                    <AutoAwesomeIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />
                                    AI-Powered Detection (Optional)
                                </Typography>
                                <Box
                                    sx={{
                                        p: 3,
                                        border: `2px dashed ${colors.clayDark}`,
                                        borderRadius: 3,
                                        backgroundColor: colors.sandLight,
                                        textAlign: 'center',
                                    }}
                                >
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png"
                                        ref={fileInputRef}
                                        onChange={handleImageChange}
                                        style={{ display: 'none' }}
                                    />
                                    {imagePreview ? (
                                        <Box>
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8, marginBottom: 16 }}
                                            />
                                            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                                                <Button
                                                    variant="outlined"
                                                    onClick={() => fileInputRef.current?.click()}
                                                    sx={{ borderColor: colors.clayDark, color: colors.taupe }}
                                                >
                                                    Change Image
                                                </Button>
                                                <Button
                                                    variant="contained"
                                                    onClick={handleAiDetect}
                                                    disabled={isDetecting}
                                                    startIcon={isDetecting ? <CircularProgress size={18} color="inherit" /> : <AutoAwesomeIcon />}
                                                    sx={{ backgroundColor: colors.sapGreen, '&:hover': { backgroundColor: colors.sapGreenLight } }}
                                                >
                                                    {isDetecting ? 'Analyzing...' : 'Detect Waste Type'}
                                                </Button>
                                            </Box>
                                        </Box>
                                    ) : (
                                        <Box>
                                            <CloudUploadIcon sx={{ fontSize: 48, color: colors.clayDark, mb: 1 }} />
                                            <Typography sx={{ color: colors.taupe, mb: 2 }}>
                                                Upload an image of the waste material for AI-powered auto-detection
                                            </Typography>
                                            <Button
                                                variant="outlined"
                                                onClick={() => fileInputRef.current?.click()}
                                                startIcon={<CloudUploadIcon />}
                                                sx={{ borderColor: colors.sapGreen, color: colors.sapGreen }}
                                            >
                                                Upload Image
                                            </Button>
                                        </Box>
                                    )}
                                    {aiError && (
                                        <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                                            {aiError}
                                        </Alert>
                                    )}
                                    {aiResult && (
                                        <Box sx={{ mt: 2, p: 2, backgroundColor: colors.sapGreenSubtle, borderRadius: 2 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
                                                <Tooltip title="AI-assisted detection">
                                                    <Chip
                                                        icon={<AutoAwesomeIcon />}
                                                        label={`Detected: ${aiResult.ai_prediction?.label}`}
                                                        color="success"
                                                        size="small"
                                                    />
                                                </Tooltip>
                                                <Chip
                                                    label={`Confidence: ${(aiResult.ai_prediction?.confidence * 100).toFixed(0)}%`}
                                                    color={aiResult.low_confidence ? 'warning' : 'default'}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </Box>
                                            {aiResult.low_confidence && (
                                                <Typography variant="caption" sx={{ color: colors.taupe, display: 'block', mt: 1 }}>
                                                    Low confidence. Please verify and adjust the fields below.
                                                </Typography>
                                            )}
                                        </Box>
                                    )}
                                </Box>
                            </Grid>

                            <Grid item xs={12}>
                                <Divider sx={{ borderColor: colors.clay }} />
                            </Grid>

                            {/* Material Information Section */}
                            <Grid item xs={12}>
                                <Typography
                                    variant="subtitle2"
                                    sx={{
                                        color: colors.forestGreen,
                                        fontWeight: 600,
                                        mb: 2,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        fontSize: '0.75rem',
                                    }}
                                >
                                    Material Information
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <Input
                                    name="title"
                                    label="Title"
                                    placeholder="e.g., High-quality PET bottles"
                                    value={formik.values.title}
                                    onChange={formik.handleChange}
                                    error={formik.touched.title && Boolean(formik.errors.title)}
                                    helperText={formik.touched.title && formik.errors.title}
                                    sx={inputSx}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Input
                                    name="description"
                                    label="Description"
                                    placeholder="Describe the material condition, origin, and any relevant details..."
                                    multiline
                                    rows={4}
                                    value={formik.values.description}
                                    onChange={formik.handleChange}
                                    error={formik.touched.description && Boolean(formik.errors.description)}
                                    helperText={formik.touched.description && formik.errors.description}
                                    sx={inputSx}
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
                                    sx={inputSx}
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
                                    sx={inputSx}
                                />
                            </Grid>

                            {/* Quantity & Pricing Section */}
                            <Grid item xs={12}>
                                <Divider sx={{ my: 1, borderColor: colors.clay }} />
                                <Typography
                                    variant="subtitle2"
                                    sx={{
                                        color: colors.forestGreen,
                                        fontWeight: 600,
                                        mt: 2,
                                        mb: 2,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        fontSize: '0.75rem',
                                    }}
                                >
                                    Quantity & Pricing
                                </Typography>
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
                                    sx={inputSx}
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
                                    sx={inputSx}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Input
                                    name="price"
                                    label="Price per unit (₹)"
                                    type="number"
                                    value={formik.values.price}
                                    onChange={formik.handleChange}
                                    error={formik.touched.price && Boolean(formik.errors.price)}
                                    helperText={formik.touched.price && formik.errors.price}
                                    sx={inputSx}
                                />
                            </Grid>

                            {/* Location Section */}
                            <Grid item xs={12}>
                                <Divider sx={{ my: 1, borderColor: colors.clay }} />
                                <Typography
                                    variant="subtitle2"
                                    sx={{
                                        color: colors.forestGreen,
                                        fontWeight: 600,
                                        mt: 2,
                                        mb: 2,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        fontSize: '0.75rem',
                                    }}
                                >
                                    Pickup Location
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <Input
                                    name="address"
                                    label="Pickup Address"
                                    placeholder="Enter the full address for material pickup"
                                    value={formik.values.address}
                                    onChange={formik.handleChange}
                                    error={formik.touched.address && Boolean(formik.errors.address)}
                                    helperText={formik.touched.address && formik.errors.address}
                                    sx={inputSx}
                                />
                            </Grid>

                            {/* Action Buttons */}
                            <Grid item xs={12}>
                                <Divider sx={{ my: 2, borderColor: colors.clay }} />
                                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                                    <Button
                                        variant="outlined"
                                        onClick={() => navigate('/listings')}
                                        sx={{
                                            borderColor: colors.clayDark,
                                            color: colors.taupe,
                                            borderRadius: 2.5,
                                            px: 3,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            '&:hover': {
                                                borderColor: colors.taupe,
                                                backgroundColor: 'rgba(138, 127, 113, 0.08)',
                                            },
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        loading={isLoading}
                                        sx={{
                                            backgroundColor: colors.sapGreen,
                                            borderRadius: 2.5,
                                            px: 4,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            '&:hover': {
                                                backgroundColor: colors.sapGreenLight,
                                            },
                                        }}
                                    >
                                        Publish Listing
                                    </Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
};

export default CreateListing;
