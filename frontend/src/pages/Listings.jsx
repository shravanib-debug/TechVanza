import React, { useState, useMemo, lazy, Suspense } from 'react';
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
    Slider,
    FormControl,
    InputLabel,
    Select,
    Collapse,
    Tooltip,
    ToggleButton,
    ToggleButtonGroup,
    CircularProgress,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewListIcon from '@mui/icons-material/ViewList';
import RecyclingIcon from '@mui/icons-material/Recycling';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import TuneIcon from '@mui/icons-material/Tune';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import SortIcon from '@mui/icons-material/Sort';
import MapIcon from '@mui/icons-material/Map';
import { Card, Loader, Button } from '../components/common';
import { useGetListingsQuery } from '../redux/api/listingApi';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Lazy load the map component for better performance
const WasteMap = lazy(() => import('../components/common/WasteMap'));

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
    const { user } = useSelector(state => state.auth);
    
    // Basic filters
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('all');
    const [viewMode, setViewMode] = useState('grid');
    
    // Advanced filters
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [sortBy, setSortBy] = useState('newest');
    const [qualityFilter, setQualityFilter] = useState('all');
    
    // Location-based filters
    const [useLocation, setUseLocation] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [distance, setDistance] = useState(50);
    const [locationError, setLocationError] = useState('');

    const { data: listings, isLoading, isError } = useGetListingsQuery({});

    const categories = [
        { value: 'all', label: 'All Categories' },
        { value: 'plastic', label: 'Plastic' },
        { value: 'paper', label: 'Paper' },
        { value: 'metal', label: 'Metal' },
        { value: 'glass', label: 'Glass' },
        { value: 'ewaste', label: 'E-Waste' },
    ];
    
    const qualities = [
        { value: 'all', label: 'All Qualities' },
        { value: 'A', label: 'Grade A (Premium)' },
        { value: 'B', label: 'Grade B (Standard)' },
        { value: 'C', label: 'Grade C (Basic)' },
    ];
    
    const sortOptions = [
        { value: 'newest', label: 'Newest First' },
        { value: 'oldest', label: 'Oldest First' },
        { value: 'price_low', label: 'Price: Low to High' },
        { value: 'price_high', label: 'Price: High to Low' },
        { value: 'quantity', label: 'Quantity Available' },
    ];
    
    // Get user's location
    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by your browser');
            return;
        }
        
        setLocationError('');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUserLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setUseLocation(true);
            },
            (error) => {
                setLocationError('Unable to get your location. Please enable location services.');
                setUseLocation(false);
            }
        );
    };
    
    // Calculate distance between two coordinates using Haversine formula
    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371; // Radius of Earth in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    };

    // Filter and sort listings - MUST be before any early returns
    const filteredListings = useMemo(() => {
        if (!listings) return [];
        
        let result = listings.filter((listing) => {
            // Text search
            const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  listing.description?.toLowerCase().includes(searchTerm.toLowerCase());
            
            // Category filter
            const matchesCategory = category === 'all' || listing.category === category;
            
            // Quality filter
            const matchesQuality = qualityFilter === 'all' || listing.quality === qualityFilter;
            
            // Price range filter
            const matchesPrice = listing.price >= priceRange[0] && listing.price <= priceRange[1];
            
            // Location/distance filter
            let matchesLocation = true;
            if (useLocation && userLocation && listing.location?.coordinates?.length === 2) {
                const [lng, lat] = listing.location.coordinates;
                const dist = calculateDistance(userLocation.lat, userLocation.lng, lat, lng);
                matchesLocation = dist <= distance;
            }
            
            return matchesSearch && matchesCategory && matchesQuality && matchesPrice && matchesLocation;
        });
        
        // Sort results
        switch (sortBy) {
            case 'newest':
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'oldest':
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'price_low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price_high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'quantity':
                result.sort((a, b) => b.quantity - a.quantity);
                break;
            default:
                break;
        }
        
        return result;
    }, [listings, searchTerm, category, qualityFilter, priceRange, sortBy, useLocation, userLocation, distance]);

    // Early returns AFTER all hooks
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
                            <Tooltip title="Map View">
                                <IconButton
                                    onClick={() => setViewMode('map')}
                                    sx={{
                                        backgroundColor: viewMode === 'map' ? colors.sapGreenSubtle : 'transparent',
                                        color: viewMode === 'map' ? colors.sapGreen : colors.taupe,
                                        borderRadius: 2,
                                        '&:hover': {
                                            backgroundColor: colors.sapGreenSubtle,
                                        },
                                    }}
                                >
                                    <MapIcon />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Advanced Filters">
                                <IconButton
                                    onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                                    sx={{
                                        backgroundColor: showAdvancedFilters ? colors.sapGreenSubtle : 'transparent',
                                        color: showAdvancedFilters ? colors.sapGreen : colors.taupe,
                                        borderRadius: 2,
                                        '&:hover': {
                                            backgroundColor: colors.sapGreenSubtle,
                                        },
                                    }}
                                >
                                    <TuneIcon />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Box>
                    
                    {/* Advanced Filters Panel */}
                    <Collapse in={showAdvancedFilters}>
                        <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${colors.clay}` }}>
                            <Grid container spacing={3}>
                                {/* Sort By */}
                                <Grid item xs={12} sm={6} md={3}>
                                    <FormControl fullWidth size="small">
                                        <InputLabel sx={{ '&.Mui-focused': { color: colors.sapGreen } }}>Sort By</InputLabel>
                                        <Select
                                            value={sortBy}
                                            onChange={(e) => setSortBy(e.target.value)}
                                            label="Sort By"
                                            startAdornment={
                                                <InputAdornment position="start">
                                                    <SortIcon sx={{ color: colors.taupe }} />
                                                </InputAdornment>
                                            }
                                            sx={{
                                                backgroundColor: colors.sandLight,
                                                borderRadius: 2.5,
                                                '& .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: colors.clayDark,
                                                },
                                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: colors.sapGreen,
                                                },
                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: colors.sapGreen,
                                                },
                                            }}
                                        >
                                            {sortOptions.map((option) => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                
                                {/* Quality Filter */}
                                <Grid item xs={12} sm={6} md={3}>
                                    <FormControl fullWidth size="small">
                                        <InputLabel sx={{ '&.Mui-focused': { color: colors.sapGreen } }}>Quality</InputLabel>
                                        <Select
                                            value={qualityFilter}
                                            onChange={(e) => setQualityFilter(e.target.value)}
                                            label="Quality"
                                            sx={{
                                                backgroundColor: colors.sandLight,
                                                borderRadius: 2.5,
                                                '& .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: colors.clayDark,
                                                },
                                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: colors.sapGreen,
                                                },
                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: colors.sapGreen,
                                                },
                                            }}
                                        >
                                            {qualities.map((option) => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                
                                {/* Price Range */}
                                <Grid item xs={12} sm={6} md={3}>
                                    <Typography variant="body2" sx={{ color: colors.taupe, mb: 1 }}>
                                        Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                                    </Typography>
                                    <Slider
                                        value={priceRange}
                                        onChange={(e, newValue) => setPriceRange(newValue)}
                                        valueLabelDisplay="auto"
                                        min={0}
                                        max={10000}
                                        sx={{
                                            color: colors.sapGreen,
                                            '& .MuiSlider-thumb': {
                                                backgroundColor: colors.sapGreen,
                                            },
                                            '& .MuiSlider-track': {
                                                backgroundColor: colors.sapGreen,
                                            },
                                            '& .MuiSlider-rail': {
                                                backgroundColor: colors.clayDark,
                                            },
                                        }}
                                    />
                                </Grid>
                                
                                {/* Location Filter */}
                                <Grid item xs={12} sm={6} md={3}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                        <Tooltip title={useLocation ? 'Location enabled' : 'Click to enable location filter'}>
                                            <IconButton
                                                onClick={handleGetLocation}
                                                size="small"
                                                sx={{
                                                    backgroundColor: useLocation ? colors.sapGreenSubtle : 'transparent',
                                                    color: useLocation ? colors.sapGreen : colors.taupe,
                                                    border: `1px solid ${useLocation ? colors.sapGreen : colors.clayDark}`,
                                                }}
                                            >
                                                <LocationOnIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                                            Distance: {distance} km
                                        </Typography>
                                    </Box>
                                    <Slider
                                        value={distance}
                                        onChange={(e, newValue) => setDistance(newValue)}
                                        valueLabelDisplay="auto"
                                        min={5}
                                        max={200}
                                        disabled={!useLocation}
                                        sx={{
                                            color: useLocation ? colors.sapGreen : colors.clayDark,
                                            '& .MuiSlider-thumb': {
                                                backgroundColor: useLocation ? colors.sapGreen : colors.clayDark,
                                            },
                                        }}
                                    />
                                    {locationError && (
                                        <Typography variant="caption" sx={{ color: 'error.main' }}>
                                            {locationError}
                                        </Typography>
                                    )}
                                </Grid>
                            </Grid>
                            
                            {/* Active Filters */}
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                                {category !== 'all' && (
                                    <Chip
                                        label={`Category: ${category}`}
                                        onDelete={() => setCategory('all')}
                                        size="small"
                                        sx={{
                                            backgroundColor: colors.sapGreenSubtle,
                                            color: colors.sapGreen,
                                        }}
                                    />
                                )}
                                {qualityFilter !== 'all' && (
                                    <Chip
                                        label={`Quality: ${qualityFilter}`}
                                        onDelete={() => setQualityFilter('all')}
                                        size="small"
                                        sx={{
                                            backgroundColor: colors.sapGreenSubtle,
                                            color: colors.sapGreen,
                                        }}
                                    />
                                )}
                                {useLocation && (
                                    <Chip
                                        label={`Within ${distance}km`}
                                        onDelete={() => setUseLocation(false)}
                                        size="small"
                                        sx={{
                                            backgroundColor: colors.sapGreenSubtle,
                                            color: colors.sapGreen,
                                        }}
                                    />
                                )}
                                {(priceRange[0] > 0 || priceRange[1] < 10000) && (
                                    <Chip
                                        label={`₹${priceRange[0]} - ₹${priceRange[1]}`}
                                        onDelete={() => setPriceRange([0, 10000])}
                                        size="small"
                                        sx={{
                                            backgroundColor: colors.sapGreenSubtle,
                                            color: colors.sapGreen,
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    </Collapse>
                </Paper>

                {/* Results Count */}
                <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ color: colors.taupe, fontSize: '0.9rem' }}>
                        {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'} found
                    </Typography>
                    {viewMode === 'map' && (
                        <Chip 
                            icon={<MapIcon />}
                            label="Live Map View" 
                            size="small" 
                            sx={{ 
                                bgcolor: colors.sapGreenSubtle, 
                                color: colors.sapGreen,
                                fontWeight: 600,
                            }} 
                        />
                    )}
                </Box>

                {/* Map View */}
                {viewMode === 'map' && (
                    <Suspense fallback={
                        <Paper
                            elevation={0}
                            sx={{
                                height: 600,
                                borderRadius: 4,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Box sx={{ textAlign: 'center' }}>
                                <CircularProgress sx={{ color: colors.sapGreen, mb: 2 }} />
                                <Typography sx={{ color: colors.taupe }}>Loading map...</Typography>
                            </Box>
                        </Paper>
                    }>
                        <Paper
                            elevation={0}
                            sx={{
                                borderRadius: 4,
                                overflow: 'hidden',
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <WasteMap 
                                listings={filteredListings} 
                                height="600px"
                                showUserLocation={true}
                                userRadius={distance}
                            />
                        </Paper>
                    </Suspense>
                )}

                {/* Listings Grid */}
                {viewMode !== 'map' && filteredListings.length === 0 && (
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
                )}
                
                {viewMode !== 'map' && filteredListings.length > 0 && (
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
