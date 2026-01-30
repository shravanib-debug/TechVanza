import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import {
    Box,
    Typography,
    Chip,
    Button,
    Paper,
    IconButton,
    Tooltip,
    CircularProgress,
} from '@mui/material';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import RecyclingIcon from '@mui/icons-material/Recycling';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';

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
    warmWhite: '#FFFFFF',
};

// Fix for default marker icons in Leaflet with webpack/vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom marker icons by category
const categoryIcons = {
    plastic: L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: #2196F3; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-size: 14px;">♻️</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    }),
    paper: L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: #8D6E63; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-size: 14px;">📄</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    }),
    metal: L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: #607D8B; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-size: 14px;">🔧</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    }),
    glass: L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: #00BCD4; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-size: 14px;">🫙</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    }),
    ewaste: L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: #FF9800; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-size: 14px;">💻</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    }),
    default: L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${colors.sapGreen}; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="transform: rotate(45deg); color: white; font-size: 14px;">♻️</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    }),
};

// User location icon
const userLocationIcon = L.divIcon({
    className: 'user-location-marker',
    html: `<div style="background-color: #4285F4; width: 20px; height: 20px; border-radius: 50%; border: 4px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.4);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});

// Component to recenter map
const RecenterMap = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, map.getZoom());
        }
    }, [center, map]);
    return null;
};

// Component to fit bounds
const FitBounds = ({ listings }) => {
    const map = useMap();
    useEffect(() => {
        if (listings && listings.length > 0) {
            const validListings = listings.filter(
                l => l.location?.coordinates?.length === 2
            );
            if (validListings.length > 0) {
                const bounds = L.latLngBounds(
                    validListings.map(l => [
                        l.location.coordinates[1], // lat
                        l.location.coordinates[0], // lng
                    ])
                );
                map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
            }
        }
    }, [listings, map]);
    return null;
};

const WasteMap = ({ listings = [], height = '500px', showUserLocation = true, userRadius = 50 }) => {
    const navigate = useNavigate();
    const [userLocation, setUserLocation] = useState(null);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [selectedListing, setSelectedListing] = useState(null);

    // Default center (India)
    const defaultCenter = [20.5937, 78.9629];

    // Get user's current location
    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            console.error('Geolocation not supported');
            return;
        }

        setLoadingLocation(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUserLocation([position.coords.latitude, position.coords.longitude]);
                setLoadingLocation(false);
            },
            (error) => {
                console.error('Location error:', error);
                setLoadingLocation(false);
            }
        );
    };

    // Filter listings with valid coordinates
    const validListings = useMemo(() => {
        return listings.filter(
            listing => 
                listing.location?.coordinates?.length === 2 &&
                listing.status === 'active'
        );
    }, [listings]);

    // Calculate map center
    const mapCenter = useMemo(() => {
        if (userLocation) return userLocation;
        if (validListings.length > 0) {
            const firstListing = validListings[0];
            return [
                firstListing.location.coordinates[1], // lat
                firstListing.location.coordinates[0], // lng
            ];
        }
        return defaultCenter;
    }, [userLocation, validListings]);

    const getCategoryColor = (category) => {
        const colorMap = {
            plastic: '#2196F3',
            paper: '#8D6E63',
            metal: '#607D8B',
            glass: '#00BCD4',
            ewaste: '#FF9800',
        };
        return colorMap[category] || colors.sapGreen;
    };

    return (
        <Box sx={{ position: 'relative', height, borderRadius: 3, overflow: 'hidden' }}>
            {/* Map Controls */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    zIndex: 1000,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                }}
            >
                <Tooltip title="Show my location" placement="left">
                    <IconButton
                        onClick={handleGetLocation}
                        disabled={loadingLocation}
                        sx={{
                            bgcolor: colors.warmWhite,
                            boxShadow: 2,
                            '&:hover': { bgcolor: colors.sandLight },
                        }}
                    >
                        {loadingLocation ? (
                            <CircularProgress size={24} sx={{ color: colors.sapGreen }} />
                        ) : (
                            <MyLocationIcon sx={{ color: colors.sapGreen }} />
                        )}
                    </IconButton>
                </Tooltip>
            </Box>

            {/* Legend */}
            <Paper
                sx={{
                    position: 'absolute',
                    bottom: 10,
                    left: 10,
                    zIndex: 1000,
                    p: 1.5,
                    borderRadius: 2,
                    maxWidth: 200,
                }}
            >
                <Typography variant="caption" sx={{ fontWeight: 600, color: colors.forestGreen, mb: 1, display: 'block' }}>
                    Material Types
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {['plastic', 'paper', 'metal', 'glass', 'ewaste'].map((cat) => (
                        <Chip
                            key={cat}
                            label={cat}
                            size="small"
                            sx={{
                                bgcolor: `${getCategoryColor(cat)}20`,
                                color: getCategoryColor(cat),
                                fontSize: '0.7rem',
                                height: 22,
                                textTransform: 'capitalize',
                            }}
                        />
                    ))}
                </Box>
                <Typography variant="caption" sx={{ color: colors.taupe, mt: 1, display: 'block' }}>
                    {validListings.length} listings on map
                </Typography>
            </Paper>

            {/* Stats Badge */}
            <Paper
                sx={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    zIndex: 1000,
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                }}
            >
                <RecyclingIcon sx={{ color: colors.sapGreen }} />
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: colors.forestGreen, lineHeight: 1 }}>
                        {validListings.length}
                    </Typography>
                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                        Available
                    </Typography>
                </Box>
            </Paper>

            <MapContainer
                center={mapCenter}
                zoom={5}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Recenter and fit bounds */}
                {userLocation && <RecenterMap center={userLocation} />}
                {!userLocation && validListings.length > 0 && <FitBounds listings={validListings} />}

                {/* User location marker and radius */}
                {userLocation && showUserLocation && (
                    <>
                        <Marker position={userLocation} icon={userLocationIcon}>
                            <Popup>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                    Your Location
                                </Typography>
                            </Popup>
                        </Marker>
                        <Circle
                            center={userLocation}
                            radius={userRadius * 1000}
                            pathOptions={{
                                color: colors.sapGreen,
                                fillColor: colors.sapGreen,
                                fillOpacity: 0.1,
                                weight: 2,
                                dashArray: '5, 5',
                            }}
                        />
                    </>
                )}

                {/* Listing markers */}
                {validListings.map((listing) => {
                    const coords = listing.location?.coordinates;
                    if (!coords || coords.length !== 2) return null;
                    
                    const [lng, lat] = coords;
                    const icon = categoryIcons[listing.category] || categoryIcons.default;

                    return (
                        <Marker
                            key={listing._id}
                            position={[lat, lng]}
                            icon={icon}
                            eventHandlers={{
                                click: () => setSelectedListing(listing),
                            }}
                        >
                            <Popup maxWidth={300}>
                                <Box sx={{ minWidth: 220 }}>
                                    {/* Image */}
                                    {listing.images?.[0] && (
                                        <Box
                                            sx={{
                                                height: 100,
                                                width: '100%',
                                                borderRadius: 1,
                                                overflow: 'hidden',
                                                mb: 1,
                                            }}
                                        >
                                            <img
                                                src={listing.images[0]}
                                                alt={listing.title}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                }}
                                            />
                                        </Box>
                                    )}

                                    {/* Title */}
                                    <Typography
                                        variant="subtitle1"
                                        sx={{ fontWeight: 600, color: colors.forestGreen, mb: 0.5 }}
                                    >
                                        {listing.title}
                                    </Typography>

                                    {/* Category & Quality */}
                                    <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                                        <Chip
                                            label={listing.category}
                                            size="small"
                                            sx={{
                                                bgcolor: `${getCategoryColor(listing.category)}20`,
                                                color: getCategoryColor(listing.category),
                                                fontSize: '0.7rem',
                                                height: 22,
                                                textTransform: 'capitalize',
                                            }}
                                        />
                                        {listing.quality && (
                                            <Chip
                                                label={`Grade ${listing.quality}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: colors.clay,
                                                    color: colors.taupe,
                                                    fontSize: '0.7rem',
                                                    height: 22,
                                                }}
                                            />
                                        )}
                                    </Box>

                                    {/* Price & Quantity */}
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="body2" sx={{ color: colors.sapGreen, fontWeight: 700 }}>
                                            ₹{listing.price}/{listing.unit}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                                            {listing.quantity} {listing.unit} available
                                        </Typography>
                                    </Box>

                                    {/* Location */}
                                    <Typography variant="caption" sx={{ color: colors.taupe, display: 'block', mb: 1.5 }}>
                                        📍 {listing.location?.address || 'Location available'}
                                    </Typography>

                                    {/* Action Button */}
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        size="small"
                                        endIcon={<OpenInNewIcon />}
                                        onClick={() => navigate(`/listings/${listing._id}`)}
                                        sx={{
                                            bgcolor: colors.sapGreen,
                                            textTransform: 'none',
                                            '&:hover': { bgcolor: colors.sapGreenLight },
                                        }}
                                    >
                                        View Details
                                    </Button>
                                </Box>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>

            {/* No listings message */}
            {validListings.length === 0 && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 1000,
                        textAlign: 'center',
                    }}
                >
                    <Paper sx={{ p: 3, borderRadius: 3 }}>
                        <RecyclingIcon sx={{ fontSize: 48, color: colors.clayDark, mb: 1 }} />
                        <Typography variant="h6" sx={{ color: colors.forestGreen, fontWeight: 600 }}>
                            No listings with location data
                        </Typography>
                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                            Available listings will appear on the map
                        </Typography>
                    </Paper>
                </Box>
            )}
        </Box>
    );
};

export default WasteMap;
