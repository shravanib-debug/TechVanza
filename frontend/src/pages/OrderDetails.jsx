import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    Grid,
    Chip,
    Avatar,
    Divider,
    Stepper,
    Step,
    StepLabel,
    StepConnector,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
    ArrowBack,
    ShoppingBag,
    LocalShipping,
    CheckCircle,
    Cancel,
    AccessTime,
    Person,
    LocationOn,
    Receipt,
    Category,
} from '@mui/icons-material';
import { useGetTransactionQuery } from '../redux/api/transactionApi';
import { Loader, Button } from '../components/common';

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

const statusSteps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

const statusConfig = {
    pending: { color: '#F59E0B', bg: '#FEF3C7', label: 'Pending', step: 0 },
    confirmed: { color: '#3B82F6', bg: '#DBEAFE', label: 'Confirmed', step: 1 },
    processing: { color: '#8B5CF6', bg: '#EDE9FE', label: 'Processing', step: 2 },
    shipped: { color: '#6366F1', bg: '#E0E7FF', label: 'Shipped', step: 3 },
    delivered: { color: colors.sapGreen, bg: colors.sapGreenSubtle, label: 'Delivered', step: 4 },
    completed: { color: colors.sapGreen, bg: colors.sapGreenSubtle, label: 'Completed', step: 4 },
    cancelled: { color: '#EF4444', bg: '#FEE2E2', label: 'Cancelled', step: -1 },
};

const CustomConnector = styled(StepConnector)(({ theme }) => ({
    '& .MuiStepConnector-line': {
        borderColor: colors.clay,
        borderTopWidth: 3,
    },
    '&.Mui-active .MuiStepConnector-line': {
        borderColor: colors.sapGreen,
    },
    '&.Mui-completed .MuiStepConnector-line': {
        borderColor: colors.sapGreen,
    },
}));

const InfoCard = ({ icon, title, value }) => (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Avatar
            sx={{
                width: 40,
                height: 40,
                backgroundColor: colors.sapGreenSubtle,
                color: colors.sapGreen,
            }}
        >
            {icon}
        </Avatar>
        <Box>
            <Typography variant="body2" sx={{ color: colors.taupe, mb: 0.5 }}>
                {title}
            </Typography>
            <Typography variant="body1" sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                {value || 'N/A'}
            </Typography>
        </Box>
    </Box>
);

const OrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: order, isLoading, error } = useGetTransactionQuery(id);

    if (isLoading) return <Loader fullScreen />;

    if (error || !order) {
        return (
            <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
                <Container sx={{ textAlign: 'center' }}>
                    <Typography sx={{ color: '#8B4444', mb: 3 }}>
                        {error ? 'Error loading order details' : 'Order not found'}
                    </Typography>
                    <Button onClick={() => navigate('/my-orders')}>Back to Orders</Button>
                </Container>
            </Box>
        );
    }

    const status = statusConfig[order.status] || statusConfig.pending;
    const isCancelled = order.status === 'cancelled';

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Back Button */}
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate('/my-orders')}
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
                    Back to Orders
                </Button>

                {/* Order Header */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        mb: 3,
                        borderRadius: 4,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar
                                sx={{
                                    width: 56,
                                    height: 56,
                                    backgroundColor: colors.sapGreenSubtle,
                                    color: colors.sapGreen,
                                }}
                            >
                                <ShoppingBag sx={{ fontSize: 28 }} />
                            </Avatar>
                            <Box>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                                    Order #{order._id?.slice(-8).toUpperCase()}
                                </Typography>
                                <Typography variant="body2" sx={{ color: colors.taupe }}>
                                    Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                </Typography>
                            </Box>
                        </Box>
                        <Chip
                            label={status.label}
                            sx={{
                                backgroundColor: status.bg,
                                color: status.color,
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                px: 1,
                            }}
                        />
                    </Box>
                </Paper>

                {/* Order Progress */}
                {!isCancelled && (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 4,
                            mb: 3,
                            borderRadius: 4,
                            backgroundColor: colors.warmWhite,
                            border: `1px solid ${colors.clay}`,
                        }}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen, mb: 3 }}>
                            Order Progress
                        </Typography>
                        <Stepper
                            activeStep={status.step}
                            alternativeLabel
                            connector={<CustomConnector />}
                        >
                            {['Order Placed', 'Confirmed', 'Processing', 'Shipped', 'Delivered'].map((label, index) => (
                                <Step key={label} completed={status.step > index}>
                                    <StepLabel
                                        sx={{
                                            '& .MuiStepLabel-label': {
                                                color: status.step >= index ? colors.forestGreen : colors.taupe,
                                                fontWeight: status.step === index ? 600 : 400,
                                            },
                                            '& .MuiStepIcon-root': {
                                                color: status.step >= index ? colors.sapGreen : colors.clay,
                                                '&.Mui-active': { color: colors.sapGreen },
                                                '&.Mui-completed': { color: colors.sapGreen },
                                            },
                                        }}
                                    >
                                        {label}
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Paper>
                )}

                <Grid container spacing={3}>
                    {/* Order Details */}
                    <Grid item xs={12} md={8}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 4,
                                borderRadius: 4,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen, mb: 3 }}>
                                Order Information
                            </Typography>

                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                    <InfoCard
                                        icon={<Category />}
                                        title="Material"
                                        value={order.listing?.title || 'Material Order'}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <InfoCard
                                        icon={<Receipt />}
                                        title="Quantity"
                                        value={`${order.quantity} ${order.listing?.unit || 'units'}`}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <InfoCard
                                        icon={<Person />}
                                        title="Seller"
                                        value={order.seller?.name}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <InfoCard
                                        icon={<LocationOn />}
                                        title="Pickup Location"
                                        value={order.listing?.location?.address}
                                    />
                                </Grid>
                            </Grid>

                            <Divider sx={{ my: 3, borderColor: colors.clay }} />

                            <Typography variant="subtitle2" sx={{ color: colors.taupe, mb: 1 }}>
                                Description
                            </Typography>
                            <Typography sx={{ color: colors.charcoalGreen }}>
                                {order.listing?.description || 'No description available'}
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* Payment Summary */}
                    <Grid item xs={12} md={4}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 4,
                                borderRadius: 4,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen, mb: 3 }}>
                                Payment Summary
                            </Typography>

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography sx={{ color: colors.taupe }}>Subtotal</Typography>
                                <Typography sx={{ color: colors.charcoalGreen }}>
                                    ₹{(order.price || 0).toLocaleString()}
                                </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography sx={{ color: colors.taupe }}>Quantity</Typography>
                                <Typography sx={{ color: colors.charcoalGreen }}>
                                    × {order.quantity}
                                </Typography>
                            </Box>

                            <Divider sx={{ my: 2, borderColor: colors.clay }} />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                                    Total
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 700, color: colors.sapGreen }}>
                                    ₹{(order.totalAmount || order.price * order.quantity || 0).toLocaleString()}
                                </Typography>
                            </Box>

                            <Divider sx={{ my: 3, borderColor: colors.clay }} />

                            <Typography variant="body2" sx={{ color: colors.taupe, mb: 1 }}>
                                Payment Method
                            </Typography>
                            <Typography sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                                {order.paymentMethod || 'Wallet'}
                            </Typography>

                            <Typography variant="body2" sx={{ color: colors.taupe, mt: 2, mb: 1 }}>
                                Payment Status
                            </Typography>
                            <Chip
                                label={order.paymentStatus || 'Pending'}
                                size="small"
                                sx={{
                                    backgroundColor: order.paymentStatus === 'completed'
                                        ? colors.sapGreenSubtle
                                        : '#FEF3C7',
                                    color: order.paymentStatus === 'completed'
                                        ? colors.sapGreen
                                        : '#F59E0B',
                                    fontWeight: 600,
                                }}
                            />
                        </Paper>

                        {/* Actions */}
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                mt: 3,
                                borderRadius: 4,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => navigate(`/messages`)}
                                sx={{
                                    mb: 2,
                                    borderColor: colors.sapGreen,
                                    color: colors.sapGreen,
                                    '&:hover': {
                                        borderColor: colors.sapGreenLight,
                                        backgroundColor: colors.sapGreenSubtle,
                                    },
                                }}
                            >
                                Contact Seller
                            </Button>
                            {order.status === 'pending' && (
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    sx={{
                                        borderColor: '#EF4444',
                                        color: '#EF4444',
                                        '&:hover': {
                                            borderColor: '#DC2626',
                                            backgroundColor: '#FEE2E2',
                                        },
                                    }}
                                >
                                    Cancel Order
                                </Button>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default OrderDetails;
