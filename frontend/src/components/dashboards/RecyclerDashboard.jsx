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
    Divider
} from '@mui/material';
import {
    ShoppingCart as ShoppingCartIcon,
    Add as AddIcon,
    RecyclingOutlined as RecyclingIcon,
    TrendingUp as TrendingUpIcon,
    LocalShipping as LocalShippingIcon,
    Visibility as VisibilityIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useGetMyListingsQuery, useGetAvailableMaterialsQuery } from '../../redux/api/listingApi';

const RecyclerDashboard = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const { data: myListings = [] } = useGetMyListingsQuery();
    const { data: availableWaste = [] } = useGetAvailableMaterialsQuery();

    const activeRecycledListings = myListings.filter(listing => 
        listing.status === 'active' && listing.sourceType === 'recycled'
    );
    const totalProcessed = myListings.reduce((total, listing) => total + (listing.quantity || 0), 0);
    const nearbyWaste = availableWaste.slice(0, 5); // Show top 5 nearby waste

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    return (
        <Box>
            {/* Welcome Banner */}
            <Card sx={{ mb: 3, bgcolor: 'primary.main', color: 'white' }}>
                <CardContent>
                    <Typography variant="h5" sx={{ mb: 1 }}>
                        Recycler Operations Center
                    </Typography>
                    <Typography variant="body1">
                        Source waste materials and convert them into valuable recycled products for manufacturers.
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: 'white', color: 'primary.main' }}
                            startIcon={<ShoppingCartIcon />}
                            onClick={() => navigate('/marketplace')}
                        >
                            Browse Waste Materials
                        </Button>
                        <Button
                            variant="outlined"
                            sx={{ borderColor: 'white', color: 'white' }}
                            startIcon={<AddIcon />}
                            onClick={() => navigate('/create-listing')}
                        >
                            List Recycled Product
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <RecyclingIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                            <Typography variant="h4" color="success.main">
                                {activeRecycledListings.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Active Recycled Products
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <TrendingUpIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                            <Typography variant="h4" color="primary.main">
                                {totalProcessed.toFixed(1)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                kg Total Processed
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <LocalShippingIcon sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                            <Typography variant="h4" color="info.main">
                                {availableWaste.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Available Waste Sources
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" color="warning.main">
                                85%
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Processing Efficiency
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
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                Materials in Processing
                            </Typography>
                            <Box sx={{ textAlign: 'center', py: 4 }}>
                                <RecyclingIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                                <Typography variant="body1" color="text.secondary">
                                    No materials currently in processing queue.
                                </Typography>
                            </Box>
                        </Box>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
};

export default RecyclerDashboard;