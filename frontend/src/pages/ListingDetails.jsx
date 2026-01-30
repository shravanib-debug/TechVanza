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
    Link
} from '@mui/material';
import {
    LocationOn,
    Person,
    Category,
    Scale,
    AttachMoney,
    ArrowBack,
    VerifiedUser,
    ShoppingBag
} from '@mui/icons-material';
import { useGetListingQuery } from '../redux/api/listingApi';
import { useCreateTransactionMutation } from '../redux/api/transactionApi';
import { Loader } from '../components/common';
import { useDispatch, useSelector } from 'react-redux';

const ListingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: listing, isLoading, error } = useGetListingQuery(id);
    const [createTransaction, { isLoading: isBuying }] = useCreateTransactionMutation();
    const currentUser = useSelector((state) => state.auth.user);

    const handleBuy = async () => {
        try {
            await createTransaction({
                listingId: id,
                sellerId: listing.seller._id,
                quantity: listing.quantity,
                price: listing.price * listing.quantity // Total price
            }).unwrap();
            navigate('/dashboard');
        } catch (err) {
            console.error('Failed to buy:', err);
        }
    };

    if (isLoading) return <Loader fullScreen />;
    if (error) return <Typography color="error">Error loading listing</Typography>;
    if (!listing) return <Typography>Listing not found</Typography>;

    return (
        <Container maxWidth="lg">
            {/* Breadcrumbs */}
            <Box sx={{ py: 2 }}>
                <Breadcrumbs aria-label="breadcrumb">
                    <Link underline="hover" color="inherit" onClick={() => navigate('/listings')} sx={{ cursor: 'pointer' }}>
                        Listings
                    </Link>
                    <Typography color="text.primary">{listing.title}</Typography>
                </Breadcrumbs>
            </Box>

            <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
                Back
            </Button>

            <Grid container spacing={4}>
                {/* Left: Image & Key Details */}
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ overflow: 'hidden', borderRadius: 2, bgcolor: '#f5f5f5', height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {listing.images && listing.images.length > 0 ? (
                            <img src={listing.images[0]} alt={listing.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <Category sx={{ fontSize: 100, color: 'text.secondary' }} />
                        )}
                    </Paper>
                </Grid>

                {/* Right: Info & Actions */}
                <Grid item xs={12} md={6}>
                    <Box>
                        <Chip label={listing.status} color={listing.status === 'active' ? 'success' : 'default'} sx={{ mb: 2 }} />
                        <Typography variant="h3" fontWeight="bold" gutterBottom>
                            {listing.title}
                        </Typography>
                        <Typography variant="h4" color="primary" gutterBottom>
                            ₹{listing.price} <Typography component="span" variant="body1" color="text.secondary">/ {listing.unit}</Typography>
                        </Typography>

                        <Stack direction="row" spacing={2} sx={{ my: 3 }}>
                            <Paper variant="outlined" sx={{ p: 2, flex: 1, textAlign: 'center' }}>
                                <Scale color="action" />
                                <Typography variant="subtitle2" color="text.secondary">Quantity</Typography>
                                <Typography variant="h6">{listing.quantity} {listing.unit}</Typography>
                            </Paper>
                            <Paper variant="outlined" sx={{ p: 2, flex: 1, textAlign: 'center' }}>
                                <Category color="action" />
                                <Typography variant="subtitle2" color="text.secondary">Quality</Typography>
                                <Typography variant="h6">{listing.quality}</Typography>
                            </Paper>
                        </Stack>

                        <Divider sx={{ my: 3 }} />

                        <Typography variant="h6" gutterBottom>Description</Typography>
                        <Typography variant="body1" color="text.secondary" paragraph>
                            {listing.description}
                        </Typography>

                        <Box sx={{ mt: 4, p: 2, bgcolor: 'primary.light', borderRadius: 2, color: 'primary.contrastText' }}>
                            <Stack direction="row" alignItems="center" spacing={2}>
                                <Avatar sx={{ bgcolor: 'white', color: 'primary.main' }}>
                                    <Person />
                                </Avatar>
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">Seller: {listing.seller?.name || 'Unknown'}</Typography>
                                    <Typography variant="body2">{listing.location?.address || 'Location Hidden'}</Typography>
                                </Box>
                            </Stack>
                        </Box>

                        <Box sx={{ mt: 4 }}>
                            {currentUser?._id !== listing.seller?._id && listing.status === 'active' && (
                                <Button
                                    variant="contained"
                                    size="large"
                                    fullWidth
                                    startIcon={<ShoppingBag />}
                                    onClick={handleBuy}
                                    disabled={isBuying}
                                >
                                    {isBuying ? 'Processing...' : 'Buy Now'}
                                </Button>
                            )}
                            {listing.status !== 'active' && (
                                <Button variant="contained" disabled fullWidth>Item Sold</Button>
                            )}
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
};

export default ListingDetails;
