import React, { useState } from 'react';
import {
    Container,
    Grid,
    Typography,
    Box,
    TextField,
    InputAdornment,
    MenuItem,
    Chip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import { Card, Loader, Button } from '../components/common';
import { useGetListingsQuery } from '../redux/api/listingApi';
import { useNavigate } from 'react-router-dom';

const Listings = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('all');

    // Use RTK Query to fetch listings
    // In a real app, pass searchTerm and category as params
    const { data: listings, isLoading, isError } = useGetListingsQuery({});

    const categories = [
        { value: 'all', label: 'All Categories' },
        { value: 'plastic', label: 'Plastic' },
        { value: 'paper', label: 'Paper' },
        { value: 'metal', label: 'Metal' },
        { value: 'glass', label: 'Glass' },
        { value: 'ewaste', label: 'E-Waste' },
    ];

    if (isLoading) return <Loader fullScreen />;

    if (isError) {
        return (
            <Container sx={{ py: 4, textAlign: 'center' }}>
                <Typography variant="h5" color="error">
                    Error loading listings
                </Typography>
                <Button onClick={() => window.location.reload()} sx={{ mt: 2 }}>
                    Retry
                </Button>
            </Container>
        );
    }

    // Client-side filtering for demo (ideally server-side)
    const filteredListings = listings?.filter((listing) => {
        const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === 'all' || listing.category === category;
        return matchesSearch && matchesCategory;
    }) || [];

    return (
        <Container maxWidth="lg">
            <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
                Marketplace
            </Typography>

            {/* Filters and Search */}
            <Box sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <TextField
                    placeholder="Search materials..."
                    variant="outlined"
                    sx={{ flexGrow: 1 }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" />
                            </InputAdornment>
                        ),
                    }}
                />
                <TextField
                    select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    variant="outlined"
                    sx={{ minWidth: 200 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <FilterListIcon color="action" />
                            </InputAdornment>
                        ),
                    }}
                >
                    {categories.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
            </Box>

            {/* Listings Grid */}
            {filteredListings.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        No listings found matching your criteria.
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {filteredListings.map((listing) => (
                        <Grid item key={listing._id} xs={12} sm={6} md={4}>
                            <Card
                                title={listing.title}
                                subtitle={`Category: ${listing.category}`}
                                image={listing.images?.[0] || 'https://via.placeholder.com/300?text=No+Image'}
                                imageAlt={listing.title}
                                actions={
                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        onClick={() => navigate(`/listings/${listing._id}`)}
                                    >
                                        View Details
                                    </Button>
                                }
                            >
                                <Box sx={{ mt: 1 }}>
                                    <Typography variant="h6" color="primary">
                                        ₹{listing.price} / {listing.unit}
                                    </Typography>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Qty: {listing.quantity} {listing.unit}
                                        </Typography>
                                        <Chip
                                            label={listing.quality}
                                            size="small"
                                            color={listing.quality === 'A' ? 'success' : 'default'}
                                        />
                                    </Box>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                        Location: {listing.location?.address || 'Unknown'}
                                    </Typography>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    );
};

export default Listings;
