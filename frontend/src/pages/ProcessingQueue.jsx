import React, { useState } from 'react';
import {
    Container,
    Grid,
    Typography,
    Box,
    Paper,
    Chip,
    LinearProgress,
    IconButton,
    Menu,
    MenuItem,
    Tabs,
    Tab,
    TextField,
    InputAdornment,
    Divider,
    Avatar,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    InputLabel,
    Select,
    Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RecyclingIcon from '@mui/icons-material/Recycling';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InventoryIcon from '@mui/icons-material/Inventory';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import DoneIcon from '@mui/icons-material/Done';
import WarningIcon from '@mui/icons-material/Warning';
import AddIcon from '@mui/icons-material/Add';
import { Button, Loader } from '../components/common';
import { useGetMyOrdersQuery, useUpdateOrderMutation } from '../redux/api/transactionApi';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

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

const statusConfig = {
    pending: { label: 'Pending Pickup', color: '#FFA726', icon: <PendingIcon /> },
    confirmed: { label: 'Confirmed', color: '#42A5F5', icon: <CheckCircleIcon /> },
    in_transit: { label: 'In Transit', color: '#AB47BC', icon: <LocalShippingIcon /> },
    delivered: { label: 'Received', color: '#66BB6A', icon: <InventoryIcon /> },
    processing: { label: 'Processing', color: colors.sapGreen, icon: <RecyclingIcon /> },
    completed: { label: 'Completed', color: '#4CAF50', icon: <DoneIcon /> },
    cancelled: { label: 'Cancelled', color: '#EF5350', icon: <WarningIcon /> },
};

const ProcessingQueue = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [menuAnchor, setMenuAnchor] = useState(null);
    const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
    const [newStatus, setNewStatus] = useState('');
    const [processingNotes, setProcessingNotes] = useState('');
    
    const { data: orders = [], isLoading, refetch } = useGetMyOrdersQuery({ role: 'buyer' });
    const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation();

    // Filter orders based on tab
    const filterOrders = (status) => {
        let filtered = orders;
        
        if (searchTerm) {
            filtered = filtered.filter(order => 
                order.listing?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order._id?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        switch (status) {
            case 'queue':
                // Orders in queue for processing (delivered or confirmed)
                return filtered.filter(o => ['delivered', 'confirmed'].includes(o.status));
            case 'processing':
                return filtered.filter(o => o.status === 'processing');
            case 'completed':
                return filtered.filter(o => o.status === 'completed');
            default:
                return filtered.filter(o => !['cancelled'].includes(o.status));
        }
    };

    const tabs = [
        { label: 'All Orders', value: 'all', count: orders.filter(o => o.status !== 'cancelled').length },
        { label: 'In Queue', value: 'queue', count: filterOrders('queue').length },
        { label: 'Processing', value: 'processing', count: filterOrders('processing').length },
        { label: 'Completed', value: 'completed', count: filterOrders('completed').length },
    ];

    const tabStatuses = ['all', 'queue', 'processing', 'completed'];
    const currentOrders = filterOrders(tabStatuses[tabValue]);
    
    // Calculate progress
    const getOrderProgress = (status) => {
        const progressMap = {
            pending: 10,
            confirmed: 25,
            in_transit: 40,
            delivered: 60,
            processing: 80,
            completed: 100,
        };
        return progressMap[status] || 0;
    };

    const handleMenuClick = (event, order) => {
        setMenuAnchor(event.currentTarget);
        setSelectedOrder(order);
    };

    const handleMenuClose = () => {
        setMenuAnchor(null);
    };

    const handleStartProcessing = async (order) => {
        try {
            await updateOrder({
                id: order._id,
                status: 'processing',
            }).unwrap();
            refetch();
        } catch (error) {
            console.error('Failed to update order:', error);
        }
        handleMenuClose();
    };

    const handleMarkCompleted = async (order) => {
        try {
            await updateOrder({
                id: order._id,
                status: 'completed',
            }).unwrap();
            refetch();
        } catch (error) {
            console.error('Failed to update order:', error);
        }
        handleMenuClose();
    };

    const handleUpdateStatus = async () => {
        if (!selectedOrder || !newStatus) return;
        
        try {
            await updateOrder({
                id: selectedOrder._id,
                status: newStatus,
                notes: processingNotes,
            }).unwrap();
            refetch();
            setUpdateDialogOpen(false);
            setNewStatus('');
            setProcessingNotes('');
        } catch (error) {
            console.error('Failed to update order:', error);
        }
    };

    if (isLoading) return <Loader fullScreen />;

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Page Header */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Box>
                            <Typography 
                                variant="h4" 
                                sx={{ 
                                    color: colors.forestGreen, 
                                    fontWeight: 700,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.5,
                                }}
                            >
                                <RecyclingIcon sx={{ fontSize: 36 }} />
                                Processing Queue
                            </Typography>
                            <Typography sx={{ color: colors.taupe, mt: 0.5 }}>
                                Track and manage materials through the recycling process
                            </Typography>
                        </Box>
                        <Button
                            startIcon={<AddIcon />}
                            onClick={() => navigate('/listings')}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                color: colors.warmWhite,
                                borderRadius: 2.5,
                                px: 3,
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Browse Materials
                        </Button>
                    </Box>
                </Box>

                {/* Stats Cards */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: colors.sapGreenSubtle, color: colors.sapGreen }}>
                                    <PendingIcon />
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                                        {filterOrders('queue').length}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                                        In Queue
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: '#E3F2FD', color: '#1976D2' }}>
                                    <RecyclingIcon />
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                                        {filterOrders('processing').length}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                                        Processing
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: '#E8F5E9', color: '#388E3C' }}>
                                    <CheckCircleIcon />
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                                        {filterOrders('completed').length}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                                        Completed
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: '#FFF3E0', color: '#F57C00' }}>
                                    <InventoryIcon />
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                                        {orders.reduce((sum, o) => sum + (o.quantity || 0), 0)} kg
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                                        Total Volume
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Filters and Tabs */}
                <Paper
                    elevation={0}
                    sx={{
                        mb: 4,
                        borderRadius: 3,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                        overflow: 'hidden',
                    }}
                >
                    <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <TextField
                            placeholder="Search orders..."
                            size="small"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            sx={{
                                width: 300,
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.sandLight,
                                    borderRadius: 2.5,
                                },
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon sx={{ color: colors.taupe }} />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>
                    <Divider />
                    <Tabs
                        value={tabValue}
                        onChange={(e, val) => setTabValue(val)}
                        sx={{
                            px: 2,
                            '& .MuiTab-root': {
                                textTransform: 'none',
                                fontWeight: 600,
                            },
                            '& .Mui-selected': {
                                color: colors.sapGreen,
                            },
                            '& .MuiTabs-indicator': {
                                backgroundColor: colors.sapGreen,
                            },
                        }}
                    >
                        {tabs.map((tab) => (
                            <Tab
                                key={tab.value}
                                label={
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {tab.label}
                                        <Chip
                                            label={tab.count}
                                            size="small"
                                            sx={{
                                                height: 20,
                                                fontSize: '0.75rem',
                                                backgroundColor: colors.sapGreenSubtle,
                                                color: colors.sapGreen,
                                            }}
                                        />
                                    </Box>
                                }
                            />
                        ))}
                    </Tabs>
                </Paper>

                {/* Orders List */}
                {currentOrders.length === 0 ? (
                    <Paper
                        elevation={0}
                        sx={{
                            textAlign: 'center',
                            py: 8,
                            borderRadius: 4,
                            backgroundColor: colors.warmWhite,
                            border: `1px solid ${colors.clay}`,
                        }}
                    >
                        <RecyclingIcon sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                        <Typography variant="h6" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}>
                            No orders in this category
                        </Typography>
                        <Typography sx={{ color: colors.taupe, mb: 3 }}>
                            Browse the marketplace to find materials for recycling
                        </Typography>
                        <Button
                            onClick={() => navigate('/listings')}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                color: colors.warmWhite,
                                borderRadius: 2.5,
                                px: 4,
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Browse Materials
                        </Button>
                    </Paper>
                ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {currentOrders.map((order) => (
                            <Paper
                                key={order._id}
                                elevation={0}
                                sx={{
                                    borderRadius: 3,
                                    backgroundColor: colors.warmWhite,
                                    border: `1px solid ${colors.clay}`,
                                    overflow: 'hidden',
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                        boxShadow: '0 4px 16px rgba(44, 56, 48, 0.08)',
                                    },
                                }}
                            >
                                <Box sx={{ p: 3 }}>
                                    <Grid container spacing={3} alignItems="center">
                                        {/* Image */}
                                        <Grid item xs={12} sm={2}>
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    height: 80,
                                                    borderRadius: 2,
                                                    backgroundColor: colors.sandLight,
                                                    backgroundImage: `url(${order.listing?.images?.[0] || 'https://via.placeholder.com/100'})`,
                                                    backgroundSize: 'cover',
                                                    backgroundPosition: 'center',
                                                }}
                                            />
                                        </Grid>
                                        
                                        {/* Details */}
                                        <Grid item xs={12} sm={4}>
                                            <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen, mb: 0.5 }}>
                                                {order.listing?.title || 'Material'}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: colors.taupe, mb: 1 }}>
                                                Order #{order._id?.slice(-8)}
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                                <Chip
                                                    label={order.listing?.category}
                                                    size="small"
                                                    sx={{ backgroundColor: colors.clay, color: colors.taupe }}
                                                />
                                                <Chip
                                                    label={`${order.quantity} ${order.listing?.unit || 'kg'}`}
                                                    size="small"
                                                    sx={{ backgroundColor: colors.sapGreenSubtle, color: colors.sapGreen }}
                                                />
                                            </Box>
                                        </Grid>
                                        
                                        {/* Progress */}
                                        <Grid item xs={12} sm={3}>
                                            <Box sx={{ mb: 1 }}>
                                                <Chip
                                                    icon={statusConfig[order.status]?.icon}
                                                    label={statusConfig[order.status]?.label || order.status}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: `${statusConfig[order.status]?.color}20`,
                                                        color: statusConfig[order.status]?.color,
                                                        fontWeight: 600,
                                                        '& .MuiChip-icon': {
                                                            color: statusConfig[order.status]?.color,
                                                        },
                                                    }}
                                                />
                                            </Box>
                                            <LinearProgress
                                                variant="determinate"
                                                value={getOrderProgress(order.status)}
                                                sx={{
                                                    height: 6,
                                                    borderRadius: 3,
                                                    backgroundColor: colors.clay,
                                                    '& .MuiLinearProgress-bar': {
                                                        backgroundColor: statusConfig[order.status]?.color || colors.sapGreen,
                                                        borderRadius: 3,
                                                    },
                                                }}
                                            />
                                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                                {getOrderProgress(order.status)}% complete
                                            </Typography>
                                        </Grid>
                                        
                                        {/* Actions */}
                                        <Grid item xs={12} sm={3}>
                                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
                                                {order.status === 'delivered' && (
                                                    <Tooltip title="Start Processing">
                                                        <IconButton
                                                            onClick={() => handleStartProcessing(order)}
                                                            sx={{
                                                                backgroundColor: colors.sapGreenSubtle,
                                                                color: colors.sapGreen,
                                                                '&:hover': { backgroundColor: colors.sapGreen, color: colors.warmWhite },
                                                            }}
                                                        >
                                                            <PlayArrowIcon />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}
                                                {order.status === 'processing' && (
                                                    <Tooltip title="Mark Completed">
                                                        <IconButton
                                                            onClick={() => handleMarkCompleted(order)}
                                                            sx={{
                                                                backgroundColor: '#E8F5E9',
                                                                color: '#388E3C',
                                                                '&:hover': { backgroundColor: '#388E3C', color: colors.warmWhite },
                                                            }}
                                                        >
                                                            <DoneIcon />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}
                                                <IconButton
                                                    onClick={(e) => handleMenuClick(e, order)}
                                                    sx={{ color: colors.taupe }}
                                                >
                                                    <MoreVertIcon />
                                                </IconButton>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Box>
                                
                                {/* Order date footer */}
                                <Box
                                    sx={{
                                        px: 3,
                                        py: 1.5,
                                        backgroundColor: colors.sandLight,
                                        borderTop: `1px solid ${colors.clay}`,
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                                        Ordered: {format(new Date(order.createdAt), 'MMM dd, yyyy')}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: colors.sapGreen, fontWeight: 600 }}>
                                        ₹{order.totalAmount?.toFixed(2) || order.price}
                                    </Typography>
                                </Box>
                            </Paper>
                        ))}
                    </Box>
                )}

                {/* Context Menu */}
                <Menu
                    anchorEl={menuAnchor}
                    open={Boolean(menuAnchor)}
                    onClose={handleMenuClose}
                >
                    <MenuItem onClick={() => {
                        navigate(`/orders/${selectedOrder?._id}`);
                        handleMenuClose();
                    }}>
                        View Details
                    </MenuItem>
                    <MenuItem onClick={() => {
                        setUpdateDialogOpen(true);
                        handleMenuClose();
                    }}>
                        Update Status
                    </MenuItem>
                    {selectedOrder?.status === 'completed' && (
                        <MenuItem onClick={() => {
                            navigate('/create-listing', { state: { sourceOrder: selectedOrder } });
                            handleMenuClose();
                        }}>
                            Create Recycled Product
                        </MenuItem>
                    )}
                </Menu>

                {/* Update Status Dialog */}
                <Dialog
                    open={updateDialogOpen}
                    onClose={() => setUpdateDialogOpen(false)}
                    maxWidth="sm"
                    fullWidth
                    PaperProps={{ sx: { borderRadius: 3 } }}
                >
                    <DialogTitle sx={{ fontWeight: 600, color: colors.forestGreen }}>
                        Update Order Status
                    </DialogTitle>
                    <DialogContent>
                        <Box sx={{ mt: 2 }}>
                            <FormControl fullWidth sx={{ mb: 3 }}>
                                <InputLabel>New Status</InputLabel>
                                <Select
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                    label="New Status"
                                >
                                    <MenuItem value="confirmed">Confirmed</MenuItem>
                                    <MenuItem value="in_transit">In Transit</MenuItem>
                                    <MenuItem value="delivered">Delivered</MenuItem>
                                    <MenuItem value="processing">Processing</MenuItem>
                                    <MenuItem value="completed">Completed</MenuItem>
                                </Select>
                            </FormControl>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Processing Notes"
                                placeholder="Add any notes about the processing..."
                                value={processingNotes}
                                onChange={(e) => setProcessingNotes(e.target.value)}
                            />
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ p: 3 }}>
                        <Button
                            variant="outlined"
                            onClick={() => setUpdateDialogOpen(false)}
                            sx={{ borderColor: colors.clayDark, color: colors.taupe }}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleUpdateStatus}
                            disabled={!newStatus || isUpdating}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                color: colors.warmWhite,
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Update Status
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </Box>
    );
};

export default ProcessingQueue;
