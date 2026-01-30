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
    Paper,
    IconButton,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewListIcon from '@mui/icons-material/ViewList';
import RecyclingIcon from '@mui/icons-material/Recycling';
import { Card, Loader, Button } from '../components/common';
import { useGetListingsQuery } from '../redux/api/listingApi';
import { useNavigate } from 'react-router-dom';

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

const Listings = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('all');
    const [viewMode, setViewMode] = useState('grid');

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
            <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
                <Container sx={{ textAlign: 'center' }}>
                    <RecyclingIcon sx={{ fontSize: 80, color: colors.clayDark, mb: 3 }} />
                    <Typography variant="h5" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 2 }}>
                        Error loading listings
                    </Typography>
                    <Typography sx={{ color: colors.taupe, mb: 3 }}>
                        Something went wrong while fetching the marketplace data.
                    </Typography>
                    <Button
                        onClick={() => window.location.reload()}
                        sx={{
                            backgroundColor: colors.sapGreen,
                            color: colors.warmWhite,
                            '&:hover': { backgroundColor: colors.sapGreenLight },
                        }}
                    >
                        Try Again
                    </Button>
                </Container>
            </Box>
        );
    }

    const filteredListings = listings?.filter((listing) => {
        const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === 'all' || listing.category === category;
        return matchesSearch && matchesCategory;
    }) || [];

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Page Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography 
                        variant="h4" 
                        sx={{ 
                            color: colors.forestGreen, 
                            fontWeight: 700,
                            mb: 1,
                        }}
                    >
                        Marketplace
                    </Typography>
                    <Typography sx={{ color: colors.taupe }}>
                        Discover and trade recyclable materials in the circular economy
                    </Typography>
                </Box>

                {/* Search and Filters Bar */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        mb: 4,
                        borderRadius: 3,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                        <TextField
                            placeholder="Search materials..."
                            variant="outlined"
                            size="small"
                            sx={{
                                flexGrow: 1,
                                minWidth: 200,
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.sandLight,
                                    borderRadius: 2.5,
                                    '& fieldset': {
                                        borderColor: colors.clayDark,
                                    },
                                    '&:hover fieldset': {
                                        borderColor: colors.sapGreen,
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: colors.sapGreen,
                                    },
                                },
                            }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon sx={{ color: colors.taupe }} />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            variant="outlined"
                            size="small"
                            sx={{
                                minWidth: 180,
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.sandLight,
                                    borderRadius: 2.5,
                                    '& fieldset': {
                                        borderColor: colors.clayDark,
                                    },
                                    '&:hover fieldset': {
                                        borderColor: colors.sapGreen,
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: colors.sapGreen,
                                    },
                                },
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <FilterListIcon sx={{ color: colors.taupe }} />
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
                        
                        {/* View Toggle */}
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <IconButton
                                onClick={() => setViewMode('grid')}
                                sx={{
                                    backgroundColor: viewMode === 'grid' ? colors.sapGreenSubtle : 'transparent',
                                    color: viewMode === 'grid' ? colors.sapGreen : colors.taupe,
                                    borderRadius: 2,
                                    '&:hover': {
                                        backgroundColor: colors.sapGreenSubtle,
                                    },
                                }}
                            >
                                <ViewModuleIcon />
                            </IconButton>
                            <IconButton
                                onClick={() => setViewMode('list')}
                                sx={{
                                    backgroundColor: viewMode === 'list' ? colors.sapGreenSubtle : 'transparent',
                                    color: viewMode === 'list' ? colors.sapGreen : colors.taupe,
                                    borderRadius: 2,
                                    '&:hover': {
                                        backgroundColor: colors.sapGreenSubtle,
                                    },
                                }}
                            >
                                <ViewListIcon />
                            </IconButton>
                        </Box>
                    </Box>
                </Paper>

                {/* Results Count */}
                <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ color: colors.taupe, fontSize: '0.9rem' }}>
                        {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'} found
                    </Typography>
                </Box>

                {/* Listings Grid */}
                {filteredListings.length === 0 ? (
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
                        <Typography 
                            variant="h6" 
                            sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                        >
                            No listings found
                        </Typography>
                        <Typography sx={{ color: colors.taupe }}>
                            No listings match your search criteria. Try adjusting your filters.
                        </Typography>
                    </Paper>
                ) : (
                    <Grid container spacing={3}>
                        {filteredListings.map((listing) => (
                            <Grid item key={listing._id} xs={12} sm={6} md={4}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        borderRadius: 4,
                                        backgroundColor: colors.warmWhite,
                                        border: `1px solid ${colors.clay}`,
                                        overflow: 'hidden',
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            boxShadow: '0 8px 24px rgba(44, 56, 48, 0.10)',
                                            transform: 'translateY(-4px)',
                                        },
                                    }}
                                >
                                    {/* Image */}
                                    <Box
                                        sx={{
                                            height: 180,
                                            backgroundColor: colors.sandLight,
                                            backgroundImage: `url(${listing.images?.[0] || 'https://via.placeholder.com/300?text=No+Image'})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    />
                                    
                                    {/* Content */}
                                    <Box sx={{ p: 2.5 }}>
                                        <Typography 
                                            variant="h6" 
                                            sx={{ 
                                                color: colors.forestGreen, 
                                                fontWeight: 600,
                                                mb: 0.5,
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            {listing.title}
                                        </Typography>
                                        <Typography 
                                            variant="body2" 
                                            sx={{ color: colors.taupe, mb: 2 }}
                                        >
                                            {listing.category}
                                        </Typography>
                                        
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                            <Typography 
                                                variant="h6" 
                                                sx={{ color: colors.sapGreen, fontWeight: 700 }}
                                            >
                                                ₹{listing.price}/{listing.unit}
                                            </Typography>
                                            <Chip
                                                label={listing.quality || 'Standard'}
                                                size="small"
                                                sx={{
                                                    backgroundColor: listing.quality === 'A' ? colors.sapGreenSubtle : colors.sandLight,
                                                    color: listing.quality === 'A' ? colors.sapGreen : colors.taupe,
                                                    fontWeight: 600,
                                                    fontSize: '0.75rem',
                                                }}
                                            />
                                        </Box>
                                        
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                            <Typography variant="body2" sx={{ color: colors.taupe }}>
                                                Qty: {listing.quantity} {listing.unit}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: colors.taupe }}>
                                                📍 {listing.location?.address || 'Unknown'}
                                            </Typography>
                                        </Box>
                                        
                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            onClick={() => navigate(`/listings/${listing._id}`)}
                                            sx={{
                                                borderColor: colors.sapGreen,
                                                color: colors.sapGreen,
                                                borderRadius: 2.5,
                                                textTransform: 'none',
                                                fontWeight: 600,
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
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Container>
        </Box>
    );
};

export default Listings;
