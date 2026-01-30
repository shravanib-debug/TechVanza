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
    Fab,
    Avatar,
    LinearProgress,
} from '@mui/material';
import {
    ShoppingCart as ShoppingCartIcon,
    Add as AddIcon,
    Business as BusinessIcon,
    TrendingUp as TrendingUpIcon,
    Inventory as InventoryIcon,
    Assignment as AssignmentIcon,
    Visibility as VisibilityIcon,
    LocalShipping as LocalShippingIcon,
    CheckCircle as CheckCircleIcon,
    AccessTime as AccessTimeIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useGetAvailableMaterialsQuery } from '../../redux/api/listingApi';
import { useGetMyRequirementsQuery } from '../../redux/api/requirementApi';
import { useGetTransactionsQuery } from '../../redux/api/transactionApi';

const ManufacturerDashboard = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const { data: materialsData } = useGetAvailableMaterialsQuery();
    const { data: requirementsData } = useGetMyRequirementsQuery();
    const { data: transactionsData } = useGetTransactionsQuery({});

    // Safely extract arrays from API responses
    const availableRecycledMaterials = Array.isArray(materialsData) ? materialsData : (materialsData?.listings || materialsData?.data || []);
    const myRequirements = Array.isArray(requirementsData) ? requirementsData : (requirementsData?.requirements || requirementsData?.data || []);
    const transactions = Array.isArray(transactionsData) ? transactionsData : (transactionsData?.transactions || transactionsData?.data || []);

    const activeRequirements = myRequirements.filter(req => req.status === 'open');
    const totalMaterialsSourced = availableRecycledMaterials.reduce((total, material) => 
        total + (material.quantity || 0), 0
    );
    
    // Order stats
    const myOrders = transactions.filter(t => t.type === 'purchase' || t.buyer);
    const pendingOrders = myOrders.filter(o => ['pending', 'confirmed', 'processing', 'shipped'].includes(o.status));
    const completedOrders = myOrders.filter(o => ['completed', 'delivered'].includes(o.status));

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    return (
        <Box>
            {/* Welcome Banner */}
            <Card sx={{ mb: 3, bgcolor: 'secondary.main', color: 'white' }}>
                <CardContent>
                    <Typography variant="h5" sx={{ mb: 1 }}>
                        Manufacturing Command Center
                    </Typography>
                    <Typography variant="body1">
                        Source high-quality recycled materials and post requirements to build sustainable products.
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: 'white', color: 'secondary.main' }}
                            startIcon={<ShoppingCartIcon />}
                            onClick={() => navigate('/marketplace')}
                        >
                            Browse Recycled Materials
                        </Button>
                        <Button
                            variant="outlined"
                            sx={{ borderColor: 'white', color: 'white' }}
                            startIcon={<AssignmentIcon />}
                            onClick={() => navigate('/post-requirement')}
                        >
                            Post Material Requirement
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <AssignmentIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                            <Typography variant="h4" color="success.main">
                                {activeRequirements.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Active Requirements
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <InventoryIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                            <Typography variant="h4" color="primary.main">
                                {availableRecycledMaterials.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Available Materials
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/my-orders')}>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <LocalShippingIcon sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                            <Typography variant="h4" color="info.main">
                                {pendingOrders.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Orders In Progress
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/sourcing-analytics')}>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <TrendingUpIcon sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                            <Typography variant="h4" color="warning.main">
                                {completedOrders.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Orders Completed
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Tabs for different views */}
            <Card>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabValue} onChange={handleTabChange}>
                        <Tab label="Available Materials" />
                        <Tab label="My Requirements" />
                        <Tab label="Recent Orders" />
                    </Tabs>
                </Box>

                <CardContent>
                    {/* Available Recycled Materials Tab */}
                    {tabValue === 0 && (
                        <Box>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Quality Recycled Materials for Manufacturing
                            </Typography>
                            {availableRecycledMaterials.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <InventoryIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                    <Typography variant="body1" color="text.secondary">
                                        No recycled materials available at the moment.
                                    </Typography>
                                </Box>
                            ) : (
                                <List>
                                    {availableRecycledMaterials.slice(0, 5).map((material, index) => (
                                        <React.Fragment key={material._id}>
                                            <ListItem>
                                                <ListItemText
                                                    primary={material.title}
                                                    secondary={
                                                        <Box>
                                                            <Typography variant="body2" component="span">
                                                                {material.quantity} kg • {material.category} • ₹{material.pricePerKg}/kg
                                                            </Typography>
                                                            <br />
                                                            <Chip
                                                                label={`${material.sourceType} material`}
                                                                color="primary"
                                                                size="small"
                                                                sx={{ mt: 0.5, mr: 1 }}
                                                            />
                                                            <Typography variant="caption" color="text.secondary">
                                                                By: {material.seller?.name} • {material.seller?.location?.city}
                                                            </Typography>
                                                        </Box>
                                                    }
                                                />
                                                <ListItemSecondaryAction>
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        startIcon={<VisibilityIcon />}
                                                        onClick={() => navigate(`/listings/${material._id}`)}
                                                    >
                                                        View Details
                                                    </Button>
                                                </ListItemSecondaryAction>
                                            </ListItem>
                                            {index < Math.min(availableRecycledMaterials.length, 5) - 1 && <Divider />}
                                        </React.Fragment>
                                    ))}
                                </List>
                            )}
                            <Box sx={{ mt: 2, textAlign: 'center' }}>
                                <Button
                                    variant="contained"
                                    onClick={() => navigate('/marketplace')}
                                >
                                    Explore All Materials
                                </Button>
                            </Box>
                        </Box>
                    )}

                    {/* My Requirements Tab */}
                    {tabValue === 1 && (
                        <Box>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Your Material Requirements
                            </Typography>
                            {myRequirements.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <AssignmentIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                        You haven't posted any material requirements yet.
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        startIcon={<AddIcon />}
                                        onClick={() => navigate('/post-requirement')}
                                    >
                                        Post Your First Requirement
                                    </Button>
                                </Box>
                            ) : (
                                <List>
                                    {myRequirements.map((requirement, index) => (
                                        <React.Fragment key={requirement._id}>
                                            <ListItem>
                                                <ListItemText
                                                    primary={requirement.title}
                                                    secondary={
                                                        <Box>
                                                            <Typography variant="body2" component="span">
                                                                Need: {requirement.quantityRequired} kg • Budget: ₹{requirement.maxBudget}
                                                            </Typography>
                                                            <br />
                                                            <Chip
                                                                label={requirement.status}
                                                                color={requirement.status === 'open' ? 'success' : 'default'}
                                                                size="small"
                                                                sx={{ mt: 0.5, mr: 1 }}
                                                            />
                                                            <Chip
                                                                label={requirement.urgency}
                                                                color={requirement.urgency === 'high' ? 'error' : 
                                                                       requirement.urgency === 'medium' ? 'warning' : 'default'}
                                                                size="small"
                                                                sx={{ mt: 0.5 }}
                                                            />
                                                        </Box>
                                                    }
                                                />
                                                <ListItemSecondaryAction>
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        startIcon={<VisibilityIcon />}
                                                        onClick={() => navigate(`/requirements/${requirement._id}`)}
                                                    >
                                                        View Responses
                                                    </Button>
                                                </ListItemSecondaryAction>
                                            </ListItem>
                                            {index < myRequirements.length - 1 && <Divider />}
                                        </React.Fragment>
                                    ))}
                                </List>
                            )}
                        </Box>
                    )}

                    {/* Recent Orders Tab */}
                    {tabValue === 2 && (
                        <Box>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Recent Orders
                            </Typography>
                            {myOrders.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <LocalShippingIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                        You haven't placed any orders yet.
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        startIcon={<ShoppingCartIcon />}
                                        onClick={() => navigate('/marketplace')}
                                    >
                                        Browse Materials
                                    </Button>
                                </Box>
                            ) : (
                                <List>
                                    {myOrders.slice(0, 5).map((order, index) => {
                                        const statusColors = {
                                            pending: 'warning',
                                            confirmed: 'info',
                                            processing: 'info',
                                            shipped: 'primary',
                                            delivered: 'success',
                                            completed: 'success',
                                            cancelled: 'error',
                                        };
                                        return (
                                            <React.Fragment key={order._id}>
                                                <ListItem>
                                                    <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                                                        <LocalShippingIcon />
                                                    </Avatar>
                                                    <ListItemText
                                                        primary={order.listing?.title || 'Material Order'}
                                                        secondary={
                                                            <Box>
                                                                <Typography variant="body2" component="span">
                                                                    {order.quantity} {order.listing?.unit || 'units'} • ₹{order.totalAmount || order.amount}
                                                                </Typography>
                                                                <br />
                                                                <Chip
                                                                    label={order.status}
                                                                    color={statusColors[order.status] || 'default'}
                                                                    size="small"
                                                                    sx={{ mt: 0.5 }}
                                                                />
                                                            </Box>
                                                        }
                                                    />
                                                    <ListItemSecondaryAction>
                                                        <Button
                                                            size="small"
                                                            variant="outlined"
                                                            onClick={() => navigate(`/orders/${order._id}`)}
                                                        >
                                                            Track
                                                        </Button>
                                                    </ListItemSecondaryAction>
                                                </ListItem>
                                                {index < Math.min(myOrders.length, 5) - 1 && <Divider />}
                                            </React.Fragment>
                                        );
                                    })}
                                </List>
                            )}
                            {myOrders.length > 0 && (
                                <Box sx={{ mt: 2, textAlign: 'center' }}>
                                    <Button
                                        variant="outlined"
                                        onClick={() => navigate('/my-orders')}
                                    >
                                        View All Orders
                                    </Button>
                                </Box>
                            )}
                        </Box>
                    )}
                </CardContent>
            </Card>

            {/* Floating Action Button for posting requirements */}
            <Fab
                color="primary"
                aria-label="post requirement"
                sx={{ position: 'fixed', bottom: 16, right: 16 }}
                onClick={() => navigate('/post-requirement')}
            >
                <AddIcon />
            </Fab>
        </Box>
    );
};

export default ManufacturerDashboard;