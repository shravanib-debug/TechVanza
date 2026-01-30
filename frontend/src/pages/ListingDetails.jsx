import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Grid,
    Paper,
    Button,
    Chip,
    Divider,
    Stack,
    Avatar,
    Breadcrumbs,
    Link,
    Snackbar,
    Alert
} from '@mui/material';
import {
    LocationOn,
    Person,
    Category,
    Scale,
    AttachMoney,
    ArrowBack,
    VerifiedUser,
    ShoppingBag,
    LocalShipping
} from '@mui/icons-material';
import { useGetListingQuery } from '../redux/api/listingApi';
import { Loader, PlaceOrderDialog } from '../components/common';
import { useDispatch, useSelector } from 'react-redux';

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

const ListingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: listing, isLoading, error } = useGetListingQuery(id);
    const currentUser = useSelector((state) => state.auth.user);
    
    // Order dialog state
    const [orderDialogOpen, setOrderDialogOpen] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const handleBuy = () => {
        setOrderDialogOpen(true);
    };
    
    const handleOrderSuccess = () => {
        setSnackbar({
            open: true,
            message: 'Order placed successfully! Check your orders for updates.',
            severity: 'success'
        });
        // Navigate to orders after a brief delay
        setTimeout(() => {
            navigate('/my-orders');
        }, 2000);
    };

    if (isLoading) return <Loader fullScreen />;
    if (error) return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
            <Container sx={{ textAlign: 'center' }}>
                <Typography sx={{ color: '#8B4444' }}>Error loading listing</Typography>
            </Container>
        </Box>
    );
    if (!listing) return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
            <Container sx={{ textAlign: 'center' }}>
                <Typography sx={{ color: colors.forestGreen }}>Listing not found</Typography>
            </Container>
        </Box>
    );

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Breadcrumbs */}
                <Box sx={{ py: 2 }}>
                    <Breadcrumbs aria-label="breadcrumb">
                        <Link 
                            underline="hover" 
                            onClick={() => navigate('/listings')} 
                            sx={{ 
                                cursor: 'pointer', 
                                color: colors.taupe,
                                '&:hover': { color: colors.sapGreen },
                            }}
                        >
                            Marketplace
                        </Link>
                        <Typography sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                            {listing.title}
                        </Typography>
                    </Breadcrumbs>
                </Box>

                <Button 
                    startIcon={<ArrowBack />} 
                    onClick={() => navigate(-1)} 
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
                    Back
                </Button>

                <Grid container spacing={4}>
                    {/* Left: Image & Key Details */}
                    <Grid item xs={12} md={6}>
                        <Paper 
                            elevation={0} 
                            sx={{ 
                                overflow: 'hidden', 
                                borderRadius: 4, 
                                backgroundColor: colors.sandLight, 
                                border: `1px solid ${colors.clay}`,
                                height: 400, 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center' 
                            }}
                        >
                            {listing.images && listing.images.length > 0 ? (
                                <img 
                                    src={listing.images[0]} 
                                    alt={listing.title} 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                />
                            ) : (
                                <Category sx={{ fontSize: 100, color: colors.clayDark }} />
                            )}
                        </Paper>
                    </Grid>

                    {/* Right: Info & Actions */}
                    <Grid item xs={12} md={6}>
                        <Box>
                            <Chip 
                                label={listing.status} 
                                sx={{ 
                                    mb: 2,
                                    backgroundColor: listing.status === 'active' ? colors.sapGreenSubtle : colors.clay,
                                    color: listing.status === 'active' ? colors.sapGreen : colors.taupe,
                                    fontWeight: 600,
                                    textTransform: 'capitalize',
                                }} 
                            />
                            <Typography 
                                variant="h3" 
                                sx={{ 
                                    fontWeight: 700, 
                                    color: colors.forestGreen,
                                    mb: 1,
                                }}
                            >
                                {listing.title}
                            </Typography>
                            <Typography 
                                variant="h4" 
                                sx={{ color: colors.sapGreen, fontWeight: 700 }}
                            >
                                ₹{listing.price} 
                                <Typography 
                                    component="span" 
                                    variant="body1" 
                                    sx={{ color: colors.taupe, ml: 0.5 }}
                                >
                                    / {listing.unit}
                                </Typography>
                            </Typography>

                            <Stack direction="row" spacing={2} sx={{ my: 3 }}>
                                <Paper 
                                    elevation={0}
                                    sx={{ 
                                        p: 2.5, 
                                        flex: 1, 
                                        textAlign: 'center',
                                        borderRadius: 3,
                                        backgroundColor: colors.warmWhite,
                                        border: `1px solid ${colors.clay}`,
                                    }}
                                >
                                    <Scale sx={{ color: colors.sapGreen, mb: 1 }} />
                                    <Typography 
                                        variant="subtitle2" 
                                        sx={{ color: colors.taupe, fontSize: '0.75rem' }}
                                    >
                                        Quantity
                                    </Typography>
                                    <Typography 
                                        variant="h6" 
                                        sx={{ color: colors.forestGreen, fontWeight: 600 }}
                                    >
                                        {listing.quantity} {listing.unit}
                                    </Typography>
                                </Paper>
                                <Paper 
                                    elevation={0}
                                    sx={{ 
                                        p: 2.5, 
                                        flex: 1, 
                                        textAlign: 'center',
                                        borderRadius: 3,
                                        backgroundColor: colors.warmWhite,
                                        border: `1px solid ${colors.clay}`,
                                    }}
                                >
                                    <Category sx={{ color: colors.sapGreen, mb: 1 }} />
                                    <Typography 
                                        variant="subtitle2" 
                                        sx={{ color: colors.taupe, fontSize: '0.75rem' }}
                                    >
                                        Quality Grade
                                    </Typography>
                                    <Typography 
                                        variant="h6" 
                                        sx={{ color: colors.forestGreen, fontWeight: 600 }}
                                    >
                                        {listing.quality}
                                    </Typography>
                                </Paper>
                            </Stack>

                            <Divider sx={{ my: 3, borderColor: colors.clay }} />

                            <Typography 
                                variant="subtitle2" 
                                sx={{ 
                                    color: colors.forestGreen, 
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    fontSize: '0.75rem',
                                    mb: 1,
                                }}
                            >
                                Description
                            </Typography>
                            <Typography 
                                variant="body1" 
                                sx={{ color: colors.charcoalGreen, lineHeight: 1.7 }}
                            >
                                {listing.description}
                            </Typography>

                            {/* Seller Card */}
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    mt: 4, 
                                    p: 2.5, 
                                    borderRadius: 3,
                                    backgroundColor: colors.sapGreenSubtle,
                                    border: `1px solid ${colors.sapGreen}30`,
                                }}
                            >
                                <Stack direction="row" alignItems="center" spacing={2}>
                                    <Avatar 
                                        sx={{ 
                                            bgcolor: colors.warmWhite, 
                                            color: colors.sapGreen,
                                            width: 48,
                                            height: 48,
                                            border: `2px solid ${colors.sapGreen}`,
                                        }}
                                    >
                                        <Person />
                                    </Avatar>
                                    <Box>
                                        <Typography 
                                            variant="subtitle1" 
                                            sx={{ 
                                                fontWeight: 700, 
                                                color: colors.forestGreen 
                                            }}
                                        >
                                            Seller: {listing.seller?.name || 'Unknown'}
                                        </Typography>
                                        <Typography 
                                            variant="body2" 
                                            sx={{ 
                                                color: colors.sapGreen,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 0.5,
                                            }}
                                        >
                                            <LocationOn sx={{ fontSize: 16 }} />
                                            {listing.location?.address || 'Location Hidden'}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Paper>

                            {/* Action Buttons */}
                            <Box sx={{ mt: 4 }}>
                                {/* Show order button if:
                                    - User is not the seller
                                    - Listing is active
                                    - Role matches: recyclers buy waste, manufacturers buy recycled */}
                                {currentUser?._id !== listing.seller?._id && 
                                 listing.status === 'active' && 
                                 ((currentUser?.role === 'recycler' && listing.sourceType === 'waste') ||
                                  (currentUser?.role === 'manufacturer' && listing.sourceType === 'recycled')) && (
                                    <Button
                                        variant="contained"
                                        size="large"
                                        fullWidth
                                        startIcon={<ShoppingBag />}
                                        onClick={handleBuy}
                                        sx={{
                                            py: 1.5,
                                            borderRadius: 3,
                                            backgroundColor: colors.sapGreen,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            fontSize: '1rem',
                                            '&:hover': {
                                                backgroundColor: colors.sapGreenLight,
                                            },
                                        }}
                                    >
                                        Place Order
                                    </Button>
                                )}
                                {listing.status !== 'active' && (
                                    <Button 
                                        variant="contained" 
                                        disabled 
                                        fullWidth
                                        sx={{
                                            py: 1.5,
                                            borderRadius: 3,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                        }}
                                    >
                                        Item Sold
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
                
                {/* Place Order Dialog */}
                <PlaceOrderDialog
                    open={orderDialogOpen}
                    onClose={() => setOrderDialogOpen(false)}
                    listing={listing}
                    onSuccess={handleOrderSuccess}
                />
                
                {/* Success Snackbar */}
                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={4000}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert 
                        severity={snackbar.severity} 
                        onClose={() => setSnackbar({ ...snackbar, open: false })}
                        sx={{ borderRadius: 2 }}
                    >
                        {snackbar.message}
                    </Alert>
                </Snackbar>
            </Container>
        </Box>
    );
};

export default ListingDetails;
