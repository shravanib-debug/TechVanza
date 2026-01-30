import React from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Grid,
    Chip,
    Button,
    Divider,
    Alert,
    CircularProgress,
    Avatar,
    Stack,
} from '@mui/material';
import {
    ShoppingBag,
    LocalShipping,
    CheckCircle,
    Pending,
    Cancel,
    Inventory,
    AccessTime,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useGetMyOrdersQuery } from '../redux/api/transactionApi';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    sapGreenSubtle: '#E8F0EA',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    sandLight: '#FAF7F2',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
    charcoalGreen: '#2C3830',
    warmWhite: '#FFFFFF',
};

const statusConfig = {
    pending: { color: 'warning', icon: <Pending />, label: 'Pending' },
    accepted: { color: 'info', icon: <CheckCircle />, label: 'Accepted' },
    shipped: { color: 'primary', icon: <LocalShipping />, label: 'Shipped' },
    delivered: { color: 'success', icon: <CheckCircle />, label: 'Delivered' },
    completed: { color: 'success', icon: <CheckCircle />, label: 'Completed' },
    cancelled: { color: 'error', icon: <Cancel />, label: 'Cancelled' },
    rejected: { color: 'error', icon: <Cancel />, label: 'Rejected' },
};

const paymentStatusConfig = {
    pending: { color: 'warning', label: 'Payment Pending' },
    paid: { color: 'success', label: 'Paid' },
    failed: { color: 'error', label: 'Payment Failed' },
    refunded: { color: 'info', label: 'Refunded' },
};

const OrderCard = ({ order, navigate }) => {
    const status = statusConfig[order.status] || statusConfig.pending;
    const paymentStatus = paymentStatusConfig[order.paymentStatus] || paymentStatusConfig.pending;

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 3,
                backgroundColor: colors.warmWhite,
                border: `1px solid ${colors.clay}`,
                '&:hover': {
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                },
            }}
        >
            <Grid container spacing={2} alignItems="center">
                {/* Image */}
                <Grid item xs={12} sm={2}>
                    <Box
                        sx={{
                            width: '100%',
                            height: 80,
                            borderRadius: 2,
                            backgroundColor: colors.sand,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden',
                        }}
                    >
                        {order.listing?.images?.[0] ? (
                            <img
                                src={order.listing.images[0]}
                                alt={order.listing.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        ) : (
                            <Inventory sx={{ fontSize: 32, color: colors.clayDark }} />
                        )}
                    </Box>
                </Grid>

                {/* Details */}
                <Grid item xs={12} sm={5}>
                    <Typography variant="h6" fontWeight={600} color={colors.forestGreen}>
                        {order.listing?.title || 'Deleted Listing'}
                    </Typography>
                    <Typography variant="body2" color={colors.taupe}>
                        Seller: {order.seller?.name || 'Unknown'}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Chip
                            size="small"
                            icon={status.icon}
                            label={status.label}
                            color={status.color}
                            variant="outlined"
                        />
                        <Chip
                            size="small"
                            label={paymentStatus.label}
                            color={paymentStatus.color}
                            variant="filled"
                        />
                    </Stack>
                </Grid>

                {/* Price & Date */}
                <Grid item xs={12} sm={3}>
                    <Typography variant="h5" fontWeight={700} color={colors.sapGreen}>
                        ₹{order.amount?.toLocaleString()}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.5 }}>
                        <AccessTime sx={{ fontSize: 14, color: colors.taupe }} />
                        <Typography variant="caption" color={colors.taupe}>
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                            })}
                        </Typography>
                    </Stack>
                </Grid>

                {/* Actions */}
                <Grid item xs={12} sm={2}>
                    <Button
                        variant="outlined"
                        size="small"
                        fullWidth
                        onClick={() => navigate(`/listings/${order.listing?._id}`)}
                        sx={{
                            borderColor: colors.sapGreen,
                            color: colors.sapGreen,
                            textTransform: 'none',
                            '&:hover': {
                                borderColor: colors.sapGreenLight,
                                backgroundColor: colors.sapGreenSubtle,
                            },
                        }}
                    >
                        View Listing
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    );
};

const MyOrders = () => {
    const navigate = useNavigate();
    const { data, isLoading, error } = useGetMyOrdersQuery();

    const orders = data?.data || [];

    if (isLoading) {
        return (
            <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
                <Container sx={{ textAlign: 'center' }}>
                    <CircularProgress sx={{ color: colors.sapGreen }} />
                    <Typography sx={{ mt: 2, color: colors.taupe }}>Loading your orders...</Typography>
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" fontWeight={700} color={colors.forestGreen}>
                        My Orders
                    </Typography>
                    <Typography color={colors.taupe}>
                        Track your purchases and order status
                    </Typography>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        Failed to load orders. Please try again.
                    </Alert>
                )}

                {orders.length === 0 ? (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            borderRadius: 3,
                            backgroundColor: colors.warmWhite,
                            border: `1px solid ${colors.clay}`,
                        }}
                    >
                        <ShoppingBag sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                        <Typography variant="h6" color={colors.forestGreen} gutterBottom>
                            No orders yet
                        </Typography>
                        <Typography color={colors.taupe} sx={{ mb: 3 }}>
                            Start exploring the marketplace to find sustainable materials
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => navigate('/marketplace')}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Browse Marketplace
                        </Button>
                    </Paper>
                ) : (
                    <Stack spacing={2}>
                        {orders.map((order) => (
                            <OrderCard key={order._id} order={order} navigate={navigate} />
                        ))}
                    </Stack>
                )}
            </Container>
        </Box>
    );
};

export default MyOrders;
