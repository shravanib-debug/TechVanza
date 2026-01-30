import React, { useState } from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Chip,
    Tab,
    Tabs,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    IconButton,
    Divider,
    LinearProgress,
    Avatar,
} from '@mui/material';
import {
    ShoppingCart as ShoppingCartIcon,
    Add as AddIcon,
    RecyclingOutlined as RecyclingIcon,
    TrendingUp as TrendingUpIcon,
    LocalShipping as LocalShippingIcon,
    Visibility as VisibilityIcon,
    PlayArrow as PlayArrowIcon,
    Done as DoneIcon,
    Assignment as AssignmentIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useGetMyListingsQuery, useGetAvailableMaterialsQuery } from '../../redux/api/listingApi';
import { useGetMyOrdersQuery } from '../../redux/api/transactionApi';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    sapGreenSubtle: '#E8F0EA',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    clay: '#E6DDD0',
    taupe: '#8A7F71',
    warmWhite: '#FFFFFF',
};

const RecyclerDashboard = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const { data: myListings = [] } = useGetMyListingsQuery();
    const { data: availableWaste = [] } = useGetAvailableMaterialsQuery();
    const { data: myOrders = [] } = useGetMyOrdersQuery({ role: 'buyer' });

    const activeRecycledListings = myListings.filter(listing => 
        listing.status === 'active' && listing.sourceType === 'recycled'
    );
    const totalProcessed = myListings.reduce((total, listing) => total + (listing.quantity || 0), 0);
    const nearbyWaste = availableWaste.slice(0, 5); // Show top 5 nearby waste
    
    // Processing queue stats
    const ordersInQueue = myOrders.filter(o => ['delivered', 'confirmed'].includes(o.status));
    const ordersProcessing = myOrders.filter(o => o.status === 'processing');
    const ordersCompleted = myOrders.filter(o => o.status === 'completed');
    const processingQueuePreview = [...ordersInQueue, ...ordersProcessing].slice(0, 5);

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };
    
    const getStatusColor = (status) => {
        const statusColors = {
            pending: '#FFA726',
            confirmed: '#42A5F5',
            in_transit: '#AB47BC',
            delivered: '#66BB6A',
            processing: colors.sapGreen,
            completed: '#4CAF50',
        };
        return statusColors[status] || colors.taupe;
    };
    
    const getProgress = (status) => {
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

    return (
        <Box>
            {/* Welcome Banner */}
            <Card sx={{ mb: 3, bgcolor: colors.forestGreen, color: 'white' }}>
                <CardContent>
                    <Typography variant="h5" sx={{ mb: 1, fontWeight: 600 }}>
                        Recycler Operations Center
                    </Typography>
                    <Typography variant="body1">
                        Source waste materials and convert them into valuable recycled products for manufacturers.
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: colors.warmWhite, color: colors.forestGreen, '&:hover': { bgcolor: colors.sand } }}
                            startIcon={<ShoppingCartIcon />}
                            onClick={() => navigate('/marketplace')}
                        >
                            Browse Waste Materials
                        </Button>
                        <Button
                            variant="outlined"
                            sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: colors.sand, bgcolor: 'rgba(255,255,255,0.1)' } }}
                            startIcon={<AddIcon />}
                            onClick={() => navigate('/create-listing')}
                        >
                            List Recycled Product
                        </Button>
                        <Button
                            variant="outlined"
                            sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: colors.sand, bgcolor: 'rgba(255,255,255,0.1)' } }}
                            startIcon={<AssignmentIcon />}
                            onClick={() => navigate('/available-requirements')}
                        >
                            View Requirements
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ bgcolor: colors.warmWhite, border: `1px solid ${colors.clay}` }}>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <RecyclingIcon sx={{ fontSize: 40, color: colors.sapGreen, mb: 1 }} />
                            <Typography variant="h4" sx={{ color: colors.forestGreen, fontWeight: 700 }}>
                                {activeRecycledListings.length}
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.taupe }}>
                                Active Recycled Products
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ bgcolor: colors.warmWhite, border: `1px solid ${colors.clay}` }}>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <LocalShippingIcon sx={{ fontSize: 40, color: '#F57C00', mb: 1 }} />
                            <Typography variant="h4" sx={{ color: colors.forestGreen, fontWeight: 700 }}>
                                {ordersInQueue.length + ordersProcessing.length}
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.taupe }}>
                                In Processing Queue
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ bgcolor: colors.warmWhite, border: `1px solid ${colors.clay}` }}>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <TrendingUpIcon sx={{ fontSize: 40, color: '#388E3C', mb: 1 }} />
                            <Typography variant="h4" sx={{ color: colors.forestGreen, fontWeight: 700 }}>
                                {ordersCompleted.length}
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.taupe }}>
                                Orders Completed
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ bgcolor: colors.warmWhite, border: `1px solid ${colors.clay}` }}>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <ShoppingCartIcon sx={{ fontSize: 40, color: '#1976D2', mb: 1 }} />
                            <Typography variant="h4" sx={{ color: colors.forestGreen, fontWeight: 700 }}>
                                {availableWaste.length}
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.taupe }}>
                                Available Waste Sources
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Tabs for different views */}
            <Card>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabValue} onChange={handleTabChange}>
                        <Tab label="Available Waste Materials" />
                        <Tab label="My Recycled Products" />
                        <Tab label="Processing Queue" />
                    </Tabs>
                </Box>

                <CardContent>
                    {/* Available Waste Materials Tab */}
                    {tabValue === 0 && (
                        <Box>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Waste Materials Ready for Processing
                            </Typography>
                            {nearbyWaste.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <ShoppingCartIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                    <Typography variant="body1" color="text.secondary">
                                        No waste materials available in your area.
                                    </Typography>
                                </Box>
                            ) : (
                                <List>
                                    {nearbyWaste.map((waste, index) => (
                                        <React.Fragment key={waste._id}>
                                            <ListItem>
                                                <ListItemText
                                                    primary={waste.title}
                                                    secondary={
                                                        <Box>
                                                            <Typography variant="body2" component="span">
                                                                {waste.quantity} kg • {waste.category} • ₹{waste.pricePerKg}/kg
                                                            </Typography>
                                                            <br />
                                                            <Typography variant="caption" color="text.secondary">
                                                                By: {waste.seller?.name} • {waste.seller?.location?.city}
                                                            </Typography>
                                                        </Box>
                                                    }
                                                />
                                                <ListItemSecondaryAction>
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        startIcon={<VisibilityIcon />}
                                                        onClick={() => navigate(`/listings/${waste._id}`)}
                                                    >
                                                        View Details
                                                    </Button>
                                                </ListItemSecondaryAction>
                                            </ListItem>
                                            {index < nearbyWaste.length - 1 && <Divider />}
                                        </React.Fragment>
                                    ))}
                                </List>
                            )}
                            <Box sx={{ mt: 2, textAlign: 'center' }}>
                                <Button
                                    variant="contained"
                                    onClick={() => navigate('/marketplace')}
                                >
                                    View All Available Materials
                                </Button>
                            </Box>
                        </Box>
                    )}

                    {/* My Recycled Products Tab */}
                    {tabValue === 1 && (
                        <Box>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Your Recycled Product Listings
                            </Typography>
                            {activeRecycledListings.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <RecyclingIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                        You haven't listed any recycled products yet.
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        startIcon={<AddIcon />}
                                        onClick={() => navigate('/create-listing')}
                                    >
                                        Create Your First Product Listing
                                    </Button>
                                </Box>
                            ) : (
                                <Grid container spacing={2}>
                                    {activeRecycledListings.map((listing) => (
                                        <Grid item xs={12} sm={6} md={4} key={listing._id}>
                                            <Card variant="outlined">
                                                <CardContent>
                                                    <Typography variant="h6" noWrap>
                                                        {listing.title}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {listing.category}
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ my: 1 }}>
                                                        {listing.quantity} kg available
                                                    </Typography>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                        <Chip
                                                            label={`${listing.sourceType} material`}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                        <Typography variant="body2" color="text.secondary">
                                                            ₹{listing.pricePerKg}/kg
                                                        </Typography>
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    ))}
                                </Grid>
                            )}
                        </Box>
                    )}

                    {/* Processing Queue Tab */}
                    {tabValue === 2 && (
                        <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6">
                                    Materials in Processing
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <Chip 
                                        label={`${ordersInQueue.length} in Queue`} 
                                        size="small" 
                                        sx={{ bgcolor: '#FFF3E0', color: '#F57C00' }} 
                                    />
                                    <Chip 
                                        label={`${ordersProcessing.length} Processing`} 
                                        size="small" 
                                        sx={{ bgcolor: colors.sapGreenSubtle, color: colors.sapGreen }} 
                                    />
                                    <Chip 
                                        label={`${ordersCompleted.length} Done`} 
                                        size="small" 
                                        sx={{ bgcolor: '#E8F5E9', color: '#388E3C' }} 
                                    />
                                </Box>
                            </Box>
                            
                            {processingQueuePreview.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <RecyclingIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                        No materials currently in processing queue.
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        startIcon={<ShoppingCartIcon />}
                                        onClick={() => navigate('/marketplace')}
                                    >
                                        Browse Materials to Source
                                    </Button>
                                </Box>
                            ) : (
                                <Box>
                                    {processingQueuePreview.map((order, index) => (
                                        <Box
                                            key={order._id}
                                            sx={{
                                                p: 2,
                                                mb: 2,
                                                borderRadius: 2,
                                                border: `1px solid ${colors.clay}`,
                                                bgcolor: colors.warmWhite,
                                            }}
                                        >
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Avatar 
                                                        sx={{ 
                                                            bgcolor: colors.sapGreenSubtle, 
                                                            color: colors.sapGreen,
                                                            width: 40,
                                                            height: 40,
                                                        }}
                                                    >
                                                        <RecyclingIcon />
                                                    </Avatar>
                                                    <Box>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                                            {order.listing?.title || 'Material'}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {order.quantity} {order.listing?.unit || 'kg'} • Order #{order._id?.slice(-6)}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                                <Chip
                                                    label={order.status === 'processing' ? 'Processing' : 'In Queue'}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: `${getStatusColor(order.status)}20`,
                                                        color: getStatusColor(order.status),
                                                        fontWeight: 600,
                                                    }}
                                                />
                                            </Box>
                                            <Box sx={{ mt: 1 }}>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={getProgress(order.status)}
                                                    sx={{
                                                        height: 6,
                                                        borderRadius: 3,
                                                        bgcolor: colors.clay,
                                                        '& .MuiLinearProgress-bar': {
                                                            bgcolor: getStatusColor(order.status),
                                                            borderRadius: 3,
                                                        },
                                                    }}
                                                />
                                                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                                                    {getProgress(order.status)}% complete
                                                </Typography>
                                            </Box>
                                        </Box>
                                    ))}
                                    
                                    <Box sx={{ mt: 2, textAlign: 'center' }}>
                                        <Button
                                            variant="contained"
                                            onClick={() => navigate('/processing-queue')}
                                            sx={{ 
                                                bgcolor: colors.sapGreen,
                                                '&:hover': { bgcolor: colors.sapGreenLight }
                                            }}
                                        >
                                            View Full Processing Queue
                                        </Button>
                                    </Box>
                                </Box>
                            )}
                        </Box>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
};

export default RecyclerDashboard;