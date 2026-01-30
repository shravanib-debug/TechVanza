import React, { useState, useRef, useEffect } from 'react';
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
    IconButton,
    CircularProgress,
    Autocomplete,
    TextField,
    Collapse,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { Input, Button, Select } from '../components/common';
import { useCreateListingMutation, useGetListingsQuery } from '../redux/api/listingApi';
import { useUploadImagesMutation } from '../redux/api/uploadApi';
import { useSelector } from 'react-redux';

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
    const { user } = useSelector((state) => state.auth);
    const isRecycler = user?.role === 'recycler';
    
    const [createListing, { isLoading, error }] = useCreateListingMutation();
    const [uploadImages, { isLoading: isUploading }] = useUploadImagesMutation();
    
    // Fetch waste listings for autofill (recyclers only)
    const { data: wasteListings = [] } = useGetListingsQuery(
        { sourceType: 'waste', status: 'active' },
        { skip: !isRecycler }
    );
    
    // Image upload state
    const [images, setImages] = useState([]);
    const [imageFiles, setImageFiles] = useState([]);
    const [uploadError, setUploadError] = useState('');
    const fileInputRef = useRef(null);
    
    // Autofill state
    const [selectedWaste, setSelectedWaste] = useState(null);
    const [showAutofill, setShowAutofill] = useState(false);
    
    // Location state
    const [coordinates, setCoordinates] = useState(null);
    const [locationLoading, setLocationLoading] = useState(false);
    const [locationError, setLocationError] = useState('');
    const [isDefaultLocation, setIsDefaultLocation] = useState(false);

    // Get user's current location
    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by your browser');
            // Use default Delhi coordinates
            setCoordinates({ lat: 28.6139, lng: 77.2090 });
            setIsDefaultLocation(true);
            return;
        }
        
        setLocationLoading(true);
        setLocationError('');
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setCoordinates({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setLocationLoading(false);
                setLocationError('');
                setIsDefaultLocation(false);
            },
            (error) => {
                setLocationLoading(false);
                // Set default coordinates (Delhi) so listing can still be created
                setCoordinates({ lat: 28.6139, lng: 77.2090 });
                setIsDefaultLocation(true);
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
        );
    };

    // Try to get location on component mount
    useEffect(() => {
        // Set default immediately, then try to get actual location
        setCoordinates({ lat: 28.6139, lng: 77.2090 });
        setIsDefaultLocation(true);
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setCoordinates({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                    setIsDefaultLocation(false);
                },
                () => {
                    // Keep default coordinates on error
                },
                { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
            );
        }
    }, []);

    // Handle autofill from selected waste listing
    const handleAutofill = (event, waste) => {
        setSelectedWaste(waste);
        if (waste) {
            formik.setValues({
                ...formik.values,
                title: `Recycled ${waste.category.charAt(0).toUpperCase() + waste.category.slice(1)}`,
                description: `Recycled material from: ${waste.title}. Original description: ${waste.description || 'N/A'}`,
                category: waste.category,
                quantity: waste.quantity,
                unit: waste.unit,
                quality: waste.quality || 'A',
                price: Math.round(waste.price * 1.2), // Suggest 20% higher price for recycled
                address: waste.location?.address || '',
            });
            
            // Set coordinates from source listing if available
            if (waste.location?.coordinates?.length === 2) {
                setCoordinates({
                    lng: waste.location.coordinates[0],
                    lat: waste.location.coordinates[1]
                });
                setIsDefaultLocation(false); // Source listing location is real
            }
        }
    };

    // Handle file selection
    const handleFileSelect = (event) => {
        const files = Array.from(event.target.files);
        const maxFiles = 5;
        const maxSize = 5 * 1024 * 1024; // 5MB
        
        setUploadError('');
        
        // Validate files
        const validFiles = files.filter(file => {
            if (!file.type.startsWith('image/')) {
                setUploadError('Only image files are allowed');
                return false;
            }
            if (file.size > maxSize) {
                setUploadError('Each image must be less than 5MB');
                return false;
            }
            return true;
        });
        
        // Check total count
        if (images.length + validFiles.length > maxFiles) {
            setUploadError(`Maximum ${maxFiles} images allowed`);
            return;
        }
        
        // Create preview URLs and add to state
        const newImages = validFiles.map(file => ({
            file,
            preview: URL.createObjectURL(file),
            id: Date.now() + Math.random(),
        }));
        
        setImages(prev => [...prev, ...newImages]);
        setImageFiles(prev => [...prev, ...validFiles]);
        
        // Clear input
        event.target.value = '';
    };

    // Remove an image
    const handleRemoveImage = (index) => {
        URL.revokeObjectURL(images[index].preview);
        setImages(prev => prev.filter((_, i) => i !== index));
        setImageFiles(prev => prev.filter((_, i) => i !== index));
    };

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
                let uploadedImageUrls = [];
                
                // Upload images first if any
                if (imageFiles.length > 0) {
                    const formData = new FormData();
                    imageFiles.forEach(file => {
                        formData.append('files', file);
                    });
                    formData.append('folder', 'listings');
                    
                    const uploadResult = await uploadImages(formData).unwrap();
                    uploadedImageUrls = uploadResult.urls || uploadResult.map(r => r.url) || [];
                }
                
                const payload = {
                    ...values,
                    images: uploadedImageUrls,
                    location: {
                        type: 'Point',
                        coordinates: coordinates 
                            ? [coordinates.lng, coordinates.lat] 
                            : [77.2090, 28.6139], // Default to Delhi if no location
                        address: values.address
                    }
                };
                
                // For recyclers, add originalSource if a waste listing was selected
                if (isRecycler && selectedWaste) {
                    payload.originalSource = {
                        originalListingId: selectedWaste._id,
                        generator: selectedWaste.seller?._id || selectedWaste.seller,
                        processedDate: new Date(),
                    };
                } else if (isRecycler) {
                    // Recycler without selecting a source - add empty originalSource
                    payload.originalSource = {
                        processedDate: new Date(),
                    };
                }
                
                await createListing(payload).unwrap();
                navigate('/my-listings');
            } catch (err) {
                console.error('Failed to create listing:', err);
            }
        },
    });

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

                    {/* Autofill Section for Recyclers */}
                    {isRecycler && wasteListings?.length > 0 && (
                        <Paper
                            sx={{
                                p: 2,
                                mb: 3,
                                borderRadius: 2.5,
                                backgroundColor: colors.sapGreenSubtle,
                                border: `1px solid ${colors.sapGreen}20`,
                            }}
                        >
                            <Box 
                                sx={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: 1, 
                                    mb: showAutofill ? 2 : 0,
                                    cursor: 'pointer',
                                }}
                                onClick={() => setShowAutofill(!showAutofill)}
                            >
                                <AutoAwesomeIcon sx={{ color: colors.sapGreen }} />
                                <Typography sx={{ color: colors.forestGreen, fontWeight: 600, flex: 1 }}>
                                    Quick Fill from Waste Listings
                                </Typography>
                                <Typography variant="caption" sx={{ color: colors.taupe }}>
                                    {showAutofill ? 'Hide' : 'Click to expand'}
                                </Typography>
                            </Box>
                            
                            <Collapse in={showAutofill}>
                                <Autocomplete
                                    options={wasteListings || []}
                                    getOptionLabel={(option) => 
                                        `${option.title} - ${option.category} (${option.quantity} ${option.unit})`
                                    }
                                    value={selectedWaste}
                                    onChange={handleAutofill}
                                    renderOption={(props, option) => (
                                        <Box component="li" {...props}>
                                            <Box>
                                                <Typography sx={{ fontWeight: 600, color: colors.forestGreen }}>
                                                    {option.title}
                                                </Typography>
                                                <Typography variant="caption" sx={{ color: colors.taupe }}>
                                                    {option.category} • {option.quantity} {option.unit} • ₹{option.price}/{option.unit}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            placeholder="Search waste listings to autofill..."
                                            size="small"
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    backgroundColor: colors.warmWhite,
                                                    borderRadius: 2,
                                                },
                                            }}
                                        />
                                    )}
                                />
                                <Typography variant="caption" sx={{ color: colors.taupe, mt: 1, display: 'block' }}>
                                    Select a waste listing to auto-fill form fields. You can modify values after.
                                </Typography>
                            </Collapse>
                        </Paper>
                    )}

                    <form onSubmit={formik.handleSubmit}>
                        <Grid container spacing={3}>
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

                            {/* Image Upload Section */}
                            <Grid item xs={12}>
                                <Typography 
                                    variant="subtitle2" 
                                    sx={{ 
                                        color: colors.forestGreen, 
                                        fontWeight: 600, 
                                        mb: 1.5,
                                    }}
                                >
                                    Material Images (Optional)
                                </Typography>
                                <Typography 
                                    variant="body2" 
                                    sx={{ color: colors.taupe, mb: 2, fontSize: '0.85rem' }}
                                >
                                    Add up to 5 images to showcase your material. Good photos increase buyer interest.
                                </Typography>
                                
                                {uploadError && (
                                    <Alert 
                                        severity="warning" 
                                        sx={{ mb: 2, borderRadius: 2 }}
                                        onClose={() => setUploadError('')}
                                    >
                                        {uploadError}
                                    </Alert>
                                )}
                                
                                {/* Image Upload Area */}
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                                    {/* Existing Images */}
                                    {images.map((image, index) => (
                                        <Box
                                            key={image.id}
                                            sx={{
                                                position: 'relative',
                                                width: 120,
                                                height: 120,
                                                borderRadius: 2.5,
                                                overflow: 'hidden',
                                                border: `2px solid ${colors.clay}`,
                                            }}
                                        >
                                            <img
                                                src={image.preview}
                                                alt={`Preview ${index + 1}`}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                }}
                                            />
                                            <IconButton
                                                size="small"
                                                onClick={() => handleRemoveImage(index)}
                                                sx={{
                                                    position: 'absolute',
                                                    top: 4,
                                                    right: 4,
                                                    backgroundColor: 'rgba(255,255,255,0.9)',
                                                    '&:hover': {
                                                        backgroundColor: '#FAECEC',
                                                        color: '#8B4444',
                                                    },
                                                }}
                                            >
                                                <DeleteIcon sx={{ fontSize: 18 }} />
                                            </IconButton>
                                        </Box>
                                    ))}
                                    
                                    {/* Add Image Button */}
                                    {images.length < 5 && (
                                        <Box
                                            onClick={() => fileInputRef.current?.click()}
                                            sx={{
                                                width: 120,
                                                height: 120,
                                                borderRadius: 2.5,
                                                border: `2px dashed ${colors.clayDark}`,
                                                backgroundColor: colors.sandLight,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease',
                                                '&:hover': {
                                                    borderColor: colors.sapGreen,
                                                    backgroundColor: colors.sapGreenSubtle,
                                                },
                                            }}
                                        >
                                            {isUploading ? (
                                                <CircularProgress size={24} sx={{ color: colors.sapGreen }} />
                                            ) : (
                                                <>
                                                    <AddPhotoAlternateIcon sx={{ fontSize: 32, color: colors.taupe, mb: 0.5 }} />
                                                    <Typography variant="caption" sx={{ color: colors.taupe, fontWeight: 500 }}>
                                                        Add Photo
                                                    </Typography>
                                                </>
                                            )}
                                        </Box>
                                    )}
                                </Box>
                                
                                {/* Hidden File Input */}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileSelect}
                                    style={{ display: 'none' }}
                                />
                                
                                <Typography 
                                    variant="caption" 
                                    sx={{ color: colors.taupe, mt: 1.5, display: 'block' }}
                                >
                                    {images.length}/5 images • JPG, PNG up to 5MB each
                                </Typography>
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
                            
                            <Grid item xs={12}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                                    <Button
                                        type="button"
                                        onClick={handleGetLocation}
                                        disabled={locationLoading}
                                        startIcon={locationLoading ? <CircularProgress size={18} /> : <MyLocationIcon />}
                                        sx={{
                                            backgroundColor: (coordinates && !isDefaultLocation) ? colors.sapGreen : colors.clayDark,
                                            color: colors.warmWhite,
                                            borderRadius: 2.5,
                                            px: 2,
                                            py: 1,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            '&:hover': {
                                                backgroundColor: (coordinates && !isDefaultLocation) ? colors.sapGreenLight : colors.taupe,
                                            },
                                        }}
                                    >
                                        {locationLoading ? 'Getting Location...' : 'Use My Location'}
                                    </Button>
                                    
                                    {coordinates && !isDefaultLocation && (
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <CheckCircleIcon sx={{ color: colors.sapGreen, fontSize: 20 }} />
                                            <Typography variant="body2" sx={{ color: colors.sapGreen, fontWeight: 500 }}>
                                                Your location captured
                                            </Typography>
                                        </Box>
                                    )}
                                    
                                    {coordinates && isDefaultLocation && (
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <CheckCircleIcon sx={{ color: colors.taupe, fontSize: 20 }} />
                                            <Typography variant="body2" sx={{ color: colors.taupe, fontWeight: 500 }}>
                                                Using default location (Delhi)
                                            </Typography>
                                        </Box>
                                    )}
                                </Box>
                                <Typography variant="caption" sx={{ color: colors.taupe, mt: 0.5, display: 'block' }}>
                                    {isDefaultLocation 
                                        ? 'Click the button to try capturing your actual GPS location' 
                                        : 'Your GPS coordinates will be used for map visibility'}
                                </Typography>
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
