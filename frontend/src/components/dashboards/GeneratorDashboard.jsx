import React, { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Chip,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    List,
    ListItem,
    ListItemText,
    Divider
} from '@mui/material';
import {
    Add as AddIcon,
    RecyclingOutlined as RecyclingIcon,
    TrendingUp as TrendingUpIcon,
    Visibility as VisibilityIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useGetMyListingsQuery } from '../../redux/api/listingApi';

const GeneratorDashboard = () => {
    const navigate = useNavigate();
    const { data: myListings = [], isLoading } = useGetMyListingsQuery();
    const [statsDialog, setStatsDialog] = useState(false);

    const activeListings = myListings.filter(listing => listing.status === 'active');
    const soldListings = myListings.filter(listing => listing.status === 'sold');
    const totalWasteAdded = myListings.reduce((total, listing) => total + (listing.quantity || 0), 0);

    const wasteCategories = myListings.reduce((acc, listing) => {
        acc[listing.category] = (acc[listing.category] || 0) + (listing.quantity || 0);
        return acc;
    }, {});

    return (
        <Box>
            {/* Welcome Banner */}
            <Card sx={{ mb: 3, bgcolor: 'success.main', color: 'white' }}>
                <CardContent>
                    <Typography variant="h5" sx={{ mb: 1 }}>
                        Welcome to Your Waste Management Hub!
                    </Typography>
                    <Typography variant="body1">
                        Turn your waste into valuable resources. List your recyclable materials and contribute to the circular economy.
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{ mt: 2, bgcolor: 'white', color: 'success.main' }}
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/create-listing')}
                    >
                        Add New Waste Listing
                    </Button>
                </CardContent>
            </Card>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <RecyclingIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                            <Typography variant="h4" color="success.main">
                                {activeListings.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Active Listings
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <TrendingUpIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                            <Typography variant="h4" color="primary.main">
                                {soldListings.length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Materials Sold
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" color="info.main">
                                {totalWasteAdded.toFixed(1)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                kg Total Waste Added
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" color="warning.main">
                                {Object.keys(wasteCategories).length}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Waste Categories
                            </Typography>
                            <Button
                                size="small"
                                startIcon={<VisibilityIcon />}
                                onClick={() => setStatsDialog(true)}
                                sx={{ mt: 1 }}
                            >
                                View Details
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Recent Listings */}
            <Card>
                <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Your Recent Waste Listings
                    </Typography>
                    {isLoading ? (
                        <Typography>Loading...</Typography>
                    ) : myListings.length === 0 ? (
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <RecyclingIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                You haven't added any waste listings yet.
                            </Typography>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={() => navigate('/create-listing')}
                            >
                                Create Your First Listing
                            </Button>
                        </Box>
                    ) : (
                        <Grid container spacing={2}>
                            {myListings.slice(0, 6).map((listing) => (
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
                                                {listing.quantity} kg
                                            </Typography>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Chip
                                                    label={listing.status}
                                                    color={listing.status === 'active' ? 'success' : 
                                                           listing.status === 'sold' ? 'primary' : 'default'}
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
                </CardContent>
            </Card>

            {/* Waste Categories Dialog */}
            <Dialog open={statsDialog} onClose={() => setStatsDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Waste Categories Breakdown</DialogTitle>
                <DialogContent>
                    <List>
                        {Object.entries(wasteCategories).map(([category, quantity], index) => (
                            <React.Fragment key={category}>
                                <ListItem>
                                    <ListItemText
                                        primary={category}
                                        secondary={`${quantity} kg total`}
                                    />
                                </ListItem>
                                {index < Object.entries(wasteCategories).length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default GeneratorDashboard;