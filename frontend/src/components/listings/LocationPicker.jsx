import React, { useState, useEffect, useCallback } from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    CircularProgress,
} from '@mui/material';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const LocationPicker = ({
    value,
    onChange,
    error,
    helperText,
}) => {
    const [address, setAddress] = useState(value?.address || '');
    const [coordinates, setCoordinates] = useState(value?.coordinates || null);
    const [isLoading, setIsLoading] = useState(false);
    const [geoError, setGeoError] = useState(null);

    useEffect(() => {
        if (value?.address) setAddress(value.address);
        if (value?.coordinates) setCoordinates(value.coordinates);
    }, [value]);

    const getCurrentLocation = useCallback(() => {
        setIsLoading(true);
        setGeoError(null);

        if (!navigator.geolocation) {
            setGeoError('Geolocation is not supported by your browser');
            setIsLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                const coords = [longitude, latitude]; // MongoDB uses [lng, lat]
                setCoordinates(coords);

                // Reverse geocode to get address
                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
                    );
                    const data = await response.json();
                    const addr = data.display_name || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
                    setAddress(addr);
                    
                    onChange({
                        type: 'Point',
                        coordinates: coords,
                        address: addr,
                    });
                } catch (err) {
                    const addr = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
                    setAddress(addr);
                    onChange({
                        type: 'Point',
                        coordinates: coords,
                        address: addr,
                    });
                }
                
                setIsLoading(false);
            },
            (err) => {
                setGeoError('Unable to get your location. Please enter address manually.');
                setIsLoading(false);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    }, [onChange]);

    const handleAddressChange = (e) => {
        const newAddress = e.target.value;
        setAddress(newAddress);
        
        // Update parent with address (coordinates will be geocoded on submit)
        onChange({
            type: 'Point',
            coordinates: coordinates || [0, 0],
            address: newAddress,
        });
    };

    const geocodeAddress = async () => {
        if (!address) return;
        
        setIsLoading(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
            );
            const data = await response.json();
            
            if (data && data.length > 0) {
                const { lat, lon, display_name } = data[0];
                const coords = [parseFloat(lon), parseFloat(lat)];
                setCoordinates(coords);
                setAddress(display_name);
                
                onChange({
                    type: 'Point',
                    coordinates: coords,
                    address: display_name,
                });
            } else {
                setGeoError('Address not found. Please try a different address.');
            }
        } catch (err) {
            setGeoError('Failed to geocode address. Please try again.');
        }
        setIsLoading(false);
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                <TextField
                    fullWidth
                    label="Pickup Address"
                    value={address}
                    onChange={handleAddressChange}
                    onBlur={geocodeAddress}
                    error={error}
                    helperText={helperText || geoError}
                    placeholder="Enter address or use current location"
                    InputProps={{
                        startAdornment: <LocationOnIcon color="action" sx={{ mr: 1 }} />,
                    }}
                />
                <Button
                    variant="outlined"
                    onClick={getCurrentLocation}
                    disabled={isLoading}
                    sx={{ minWidth: 120 }}
                >
                    {isLoading ? (
                        <CircularProgress size={20} />
                    ) : (
                        <>
                            <MyLocationIcon sx={{ mr: 0.5 }} />
                            GPS
                        </>
                    )}
                </Button>
            </Box>

            {coordinates && (
                <Paper variant="outlined" sx={{ p: 1.5, mt: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                        📍 Coordinates: {coordinates[1]?.toFixed(4)}, {coordinates[0]?.toFixed(4)}
                    </Typography>
                </Paper>
            )}

            {/* Map Preview Placeholder */}
            {coordinates && (
                <Box
                    sx={{
                        mt: 2,
                        height: 200,
                        borderRadius: 1,
                        overflow: 'hidden',
                        border: '1px solid',
                        borderColor: 'grey.300',
                    }}
                >
                    <iframe
                        title="Location Map"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        src={`https://www.openstreetmap.org/export/embed.html?bbox=${coordinates[0] - 0.01},${coordinates[1] - 0.01},${coordinates[0] + 0.01},${coordinates[1] + 0.01}&layer=mapnik&marker=${coordinates[1]},${coordinates[0]}`}
                    />
                </Box>
            )}
        </Box>
    );
};

export default LocationPicker;
