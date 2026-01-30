import React, { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Grid,
    Alert,
    Button,
    CircularProgress,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import RecommendationCard from './RecommendationCard';
import { useGetRecommendationsQuery, useRefreshRecommendationsMutation } from '../../redux/api/recommendationApi';

const RecommendationList = ({ title = 'Recommended for You', limit = 6 }) => {
    const [location, setLocation] = useState(null);
    
    // Get user location
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                () => {
                    // Default location if permission denied
                    setLocation({ lat: 28.6139, lng: 77.2090 }); // Delhi
                }
            );
        }
    }, []);

    const { data: recommendations, isLoading, isError, refetch } = useGetRecommendationsQuery(
        { lat: location?.lat, lng: location?.lng, limit },
        { skip: !location }
    );

    const [refreshRecommendations, { isLoading: isRefreshing }] = useRefreshRecommendationsMutation();

    const handleRefresh = async () => {
        if (location) {
            await refreshRecommendations({ lat: location.lat, lng: location.lng });
            refetch();
        }
    };

    if (!location) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <CircularProgress />
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                    Getting your location...
                </Typography>
            </Box>
        );
    }

    if (isError) {
        return (
            <Alert severity="error" sx={{ my: 2 }}>
                Failed to load recommendations. Please try again.
            </Alert>
        );
    }

    return (
        <Box sx={{ my: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2">
                    {title}
                </Typography>
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<RefreshIcon />}
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                >
                    {isRefreshing ? 'Refreshing...' : 'Refresh'}
                </Button>
            </Box>

            <Grid container spacing={3}>
                {isLoading ? (
                    // Loading skeletons
                    [...Array(limit)].map((_, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <RecommendationCard loading />
                        </Grid>
                    ))
                ) : recommendations?.length > 0 ? (
                    recommendations.map((rec, index) => (
                        <Grid item xs={12} sm={6} md={4} key={rec.listing?._id || index}>
                            <RecommendationCard recommendation={rec} />
                        </Grid>
                    ))
                ) : (
                    <Grid item xs={12}>
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <Typography color="text.secondary">
                                No recommendations available at the moment.
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                Update your preferences to get personalized recommendations.
                            </Typography>
                        </Box>
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

export default RecommendationList;
