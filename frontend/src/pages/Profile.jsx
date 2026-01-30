import React, { useState } from 'react';
import {
    Container,
    Grid,
    Paper,
    Box,
    Typography,
    Avatar,
    Button,
    TextField,
    Divider,
    Chip,
    Rating,
    Alert,
    Tabs,
    Tab,
    IconButton,
    CircularProgress,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import VerifiedIcon from '@mui/icons-material/Verified';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useSelector, useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useUpdateProfileMutation, useGetUserStatsQuery } from '../redux/api/authApi';
import { setCredentials } from '../redux/slices/authSlice';

const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    phone: Yup.string().matches(/^[6-9]\d{9}$/, 'Invalid phone number'),
    address: Yup.string(),
    bio: Yup.string().max(500, 'Bio cannot exceed 500 characters'),
});

const Profile = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
    const { data: stats } = useGetUserStatsQuery();
    const [tabValue, setTabValue] = useState(0);
    const [isEditing, setIsEditing] = useState(false);
    const [updateError, setUpdateError] = useState(null);
    const [updateSuccess, setUpdateSuccess] = useState(false);

    const formik = useFormik({
        initialValues: {
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || '',
            address: user?.address || '',
            bio: user?.bio || '',
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                setUpdateError(null);
                const result = await updateProfile(values).unwrap();
                dispatch(setCredentials({ user: result.user }));
                setUpdateSuccess(true);
                setIsEditing(false);
                setTimeout(() => setUpdateSuccess(false), 3000);
            } catch (error) {
                setUpdateError(error?.data?.message || 'Failed to update profile');
            }
        },
    });

    const trustScore = user?.trustScore || 0;
    const getTrustColor = (score) => {
        if (score >= 80) return 'success';
        if (score >= 50) return 'warning';
        return 'error';
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Grid container spacing={3}>
                {/* Profile Card */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Box sx={{ position: 'relative', display: 'inline-block' }}>
                            <Avatar
                                src={user?.avatar}
                                alt={user?.name}
                                sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
                            />
                            <IconButton
                                size="small"
                                sx={{
                                    position: 'absolute',
                                    bottom: 16,
                                    right: 0,
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    '&:hover': { bgcolor: 'primary.dark' },
                                }}
                            >
                                <CameraAltIcon fontSize="small" />
                            </IconButton>
                        </Box>

                        <Typography variant="h5" gutterBottom>
                            {user?.name}
                            {user?.isVerified && (
                                <VerifiedIcon color="primary" sx={{ ml: 1, verticalAlign: 'middle' }} />
                            )}
                        </Typography>

                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            {user?.email}
                        </Typography>

                        <Box sx={{ my: 2 }}>
                            <Chip
                                label={`Trust Score: ${trustScore}%`}
                                color={getTrustColor(trustScore)}
                                sx={{ fontWeight: 'bold' }}
                            />
                        </Box>

                        <Rating value={user?.rating || 0} readOnly precision={0.5} />
                        <Typography variant="caption" display="block" color="text.secondary">
                            ({stats?.totalReviews || 0} reviews)
                        </Typography>

                        <Divider sx={{ my: 2 }} />

                        {/* Stats */}
                        <Grid container spacing={2}>
                            <Grid item xs={4}>
                                <Typography variant="h6">{stats?.listingsCount || 0}</Typography>
                                <Typography variant="caption" color="text.secondary">Listings</Typography>
                            </Grid>
                            <Grid item xs={4}>
                                <Typography variant="h6">{stats?.salesCount || 0}</Typography>
                                <Typography variant="caption" color="text.secondary">Sales</Typography>
                            </Grid>
                            <Grid item xs={4}>
                                <Typography variant="h6">{stats?.purchasesCount || 0}</Typography>
                                <Typography variant="caption" color="text.secondary">Purchases</Typography>
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>

                {/* Profile Details */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                            <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
                                <Tab label="Profile" />
                                <Tab label="KYC Verification" />
                                <Tab label="Preferences" />
                            </Tabs>
                        </Box>

                        {updateSuccess && (
                            <Alert severity="success" sx={{ mb: 2 }}>
                                Profile updated successfully!
                            </Alert>
                        )}

                        {updateError && (
                            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setUpdateError(null)}>
                                {updateError}
                            </Alert>
                        )}

                        {tabValue === 0 && (
                            <Box component="form" onSubmit={formik.handleSubmit}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                    <Typography variant="h6">Personal Information</Typography>
                                    {!isEditing && (
                                        <Button
                                            startIcon={<EditIcon />}
                                            onClick={() => setIsEditing(true)}
                                        >
                                            Edit
                                        </Button>
                                    )}
                                </Box>

                                <Grid container spacing={3}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Full Name"
                                            name="name"
                                            disabled={!isEditing}
                                            value={formik.values.name}
                                            onChange={formik.handleChange}
                                            error={formik.touched.name && Boolean(formik.errors.name)}
                                            helperText={formik.touched.name && formik.errors.name}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Email"
                                            name="email"
                                            disabled={!isEditing}
                                            value={formik.values.email}
                                            onChange={formik.handleChange}
                                            error={formik.touched.email && Boolean(formik.errors.email)}
                                            helperText={formik.touched.email && formik.errors.email}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Phone Number"
                                            name="phone"
                                            disabled={!isEditing}
                                            value={formik.values.phone}
                                            onChange={formik.handleChange}
                                            error={formik.touched.phone && Boolean(formik.errors.phone)}
                                            helperText={formik.touched.phone && formik.errors.phone}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Address"
                                            name="address"
                                            disabled={!isEditing}
                                            value={formik.values.address}
                                            onChange={formik.handleChange}
                                            InputProps={{
                                                startAdornment: <LocationOnIcon color="action" sx={{ mr: 1 }} />,
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={4}
                                            label="Bio"
                                            name="bio"
                                            disabled={!isEditing}
                                            value={formik.values.bio}
                                            onChange={formik.handleChange}
                                            error={formik.touched.bio && Boolean(formik.errors.bio)}
                                            helperText={formik.touched.bio && formik.errors.bio}
                                        />
                                    </Grid>
                                </Grid>

                                {isEditing && (
                                    <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                                        <Button
                                            variant="contained"
                                            type="submit"
                                            disabled={isUpdating}
                                        >
                                            {isUpdating ? <CircularProgress size={24} /> : 'Save Changes'}
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            onClick={() => {
                                                setIsEditing(false);
                                                formik.resetForm();
                                            }}
                                        >
                                            Cancel
                                        </Button>
                                    </Box>
                                )}
                            </Box>
                        )}

                        {tabValue === 1 && (
                            <Box>
                                <Typography variant="h6" gutterBottom>KYC Verification</Typography>
                                <Alert severity={user?.kyc?.verified ? 'success' : 'warning'} sx={{ mb: 2 }}>
                                    {user?.kyc?.verified
                                        ? 'Your KYC is verified!'
                                        : 'Complete KYC verification to unlock all features'}
                                </Alert>
                                {/* KYC form would go here */}
                                <Typography variant="body2" color="text.secondary">
                                    KYC verification helps build trust in the marketplace and is required for transactions above ₹10,000.
                                </Typography>
                            </Box>
                        )}

                        {tabValue === 2 && (
                            <Box>
                                <Typography variant="h6" gutterBottom>Preferences</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Manage your notification preferences, category interests, and location settings.
                                </Typography>
                                {/* Preferences form would go here */}
                            </Box>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Profile;
