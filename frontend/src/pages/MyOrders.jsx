import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    Tabs,
    Tab,
    Chip,
    Avatar,
    IconButton,
    Divider,
    Skeleton,
} from '@mui/material';
import {
    ShoppingBag,
    LocalShipping,
    CheckCircle,
    Cancel,
    Visibility,
    AccessTime,
    ArrowForward,
} from '@mui/icons-material';
import { useGetTransactionsQuery } from '../redux/api/transactionApi';
import { useSelector } from 'react-redux';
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

const statusConfig = {
    pending: { color: '#F59E0B', bg: '#FEF3C7', icon: AccessTime, label: 'Pending' },
    confirmed: { color: '#3B82F6', bg: '#DBEAFE', icon: CheckCircle, label: 'Confirmed' },
    processing: { color: '#8B5CF6', bg: '#EDE9FE', icon: LocalShipping, label: 'Processing' },
    shipped: { color: '#6366F1', bg: '#E0E7FF', icon: LocalShipping, label: 'Shipped' },
    delivered: { color: colors.sapGreen, bg: colors.sapGreenSubtle, icon: CheckCircle, label: 'Delivered' },
    completed: { color: colors.sapGreen, bg: colors.sapGreenSubtle, icon: CheckCircle, label: 'Completed' },
    cancelled: { color: '#EF4444', bg: '#FEE2E2', icon: Cancel, label: 'Cancelled' },
};

const OrderCard = ({ order, onViewDetails }) => {
    const status = statusConfig[order.status] || statusConfig.pending;
    const StatusIcon = status.icon;

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 3,
                backgroundColor: colors.warmWhite,
                border: `1px solid ${colors.clay}`,
                transition: 'all 0.2s ease',
                '&:hover': {
                    boxShadow: '0 4px 12px rgba(44, 56, 48, 0.08)',
                },
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                        sx={{
                            width: 48,
                            height: 48,
                            backgroundColor: colors.sapGreenSubtle,
                            color: colors.sapGreen,
                        }}
                    >
                        <ShoppingBag />
                    </Avatar>
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            Order #{order._id?.slice(-8).toUpperCase() || 'N/A'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                            })}
                        </Typography>
                    </Box>
                </Box>
                <Chip
                    icon={<StatusIcon sx={{ fontSize: 16 }} />}
                    label={status.label}
                    size="small"
                    sx={{
                        backgroundColor: status.bg,
                        color: status.color,
                        fontWeight: 600,
                        '& .MuiChip-icon': { color: status.color },
                    }}
                />
            </Box>

            <Divider sx={{ my: 2, borderColor: colors.clay }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                    <Typography variant="body2" sx={{ color: colors.taupe, mb: 0.5 }}>
                        {order.listing?.title || 'Material Order'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                        Qty: {order.quantity} {order.listing?.unit || 'units'}
                    </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: colors.sapGreen }}>
                    ₹{order.totalAmount?.toLocaleString() || order.price?.toLocaleString() || '0'}
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: colors.taupe }}>
                    {order.type === 'buy' ? 'Seller' : 'Buyer'}: {order.seller?.name || order.buyer?.name || 'Unknown'}
                </Typography>
                <Button
                    variant="outlined"
                    size="small"
                    endIcon={<ArrowForward />}
                    onClick={() => onViewDetails(order._id)}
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
                    View Details
                </Button>
            </Box>
        </Paper>
    );
};

const MyOrders = () => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const [tabValue, setTabValue] = useState(0);

    const { data: transactions, isLoading, error } = useGetTransactionsQuery({});

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const filterOrders = (orders, filter) => {
        if (!orders) return [];
        switch (filter) {
            case 1: // Active
                return orders.filter(o => ['pending', 'confirmed', 'processing', 'shipped'].includes(o.status));
            case 2: // Completed
                return orders.filter(o => ['delivered', 'completed'].includes(o.status));
            case 3: // Cancelled
                return orders.filter(o => o.status === 'cancelled');
            default:
                return orders;
        }
    };

    const filteredOrders = filterOrders(transactions, tabValue);

    if (isLoading) return <Loader fullScreen />;

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            color: colors.forestGreen,
                            fontWeight: 700,
                            mb: 1,
                        }}
                    >
                        My Orders
                    </Typography>
                    <Typography sx={{ color: colors.taupe }}>
                        Track and manage your orders
                    </Typography>
                </Box>

                {/* Tabs */}
                <Paper
                    elevation={0}
                    sx={{
                        mb: 3,
                        borderRadius: 3,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    <Tabs
                        value={tabValue}
                        onChange={handleTabChange}
                        sx={{
                            '& .MuiTab-root': {
                                textTransform: 'none',
                                fontWeight: 600,
                                color: colors.taupe,
                                '&.Mui-selected': { color: colors.sapGreen },
                            },
                            '& .MuiTabs-indicator': {
                                backgroundColor: colors.sapGreen,
                            },
                        }}
                    >
                        <Tab label={`All Orders (${transactions?.length || 0})`} />
                        <Tab label="Active" />
                        <Tab label="Completed" />
                        <Tab label="Cancelled" />
                    </Tabs>
                </Paper>

                {/* Orders List */}
                {error ? (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            borderRadius: 4,
                            backgroundColor: colors.warmWhite,
                            border: `1px solid ${colors.clay}`,
                        }}
                    >
                        <Typography sx={{ color: '#8B4444' }}>
                            Error loading orders. Please try again.
                        </Typography>
                    </Paper>
                ) : filteredOrders.length === 0 ? (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            borderRadius: 4,
                            backgroundColor: colors.warmWhite,
                            border: `1px solid ${colors.clay}`,
                        }}
                    >
                        <ShoppingBag sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                        <Typography
                            variant="h6"
                            sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                        >
                            No orders found
                        </Typography>
                        <Typography sx={{ color: colors.taupe, mb: 3 }}>
                            {tabValue === 0
                                ? "You haven't placed any orders yet."
                                : "No orders in this category."}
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
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {filteredOrders.map((order) => (
                            <OrderCard
                                key={order._id}
                                order={order}
                                onViewDetails={(id) => navigate(`/orders/${id}`)}
                            />
                        ))}
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default MyOrders;
