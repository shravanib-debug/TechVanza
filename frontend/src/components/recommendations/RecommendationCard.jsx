import React from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    Avatar,
    Rating,
    Skeleton,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import VerifiedIcon from '@mui/icons-material/Verified';

const RecommendationCard = ({ recommendation, loading = false }) => {
    const navigate = useNavigate();
    const { listing, matchScore, reason } = recommendation || {};

    if (loading) {
        return (
            <Card sx={{ height: '100%' }}>
                <Skeleton variant="rectangular" height={140} />
                <CardContent>
                    <Skeleton variant="text" width="80%" />
                    <Skeleton variant="text" width="60%" />
                    <Skeleton variant="text" width="40%" />
                </CardContent>
            </Card>
        );
    }

    const matchPercentage = Math.round((matchScore || 0) * 100);

    return (
        <Card
            sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                position: 'relative',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                },
            }}
            onClick={() => navigate(`/listings/${listing?._id}`)}
        >
            {/* Match Score Badge */}
            <Chip
                label={`${matchPercentage}% Match`}
                color={matchPercentage >= 80 ? 'success' : matchPercentage >= 60 ? 'warning' : 'default'}
                size="small"
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1,
                    fontWeight: 'bold',
                }}
            />

            {/* Image */}
            <Box
                sx={{
                    height: 140,
                    backgroundImage: `url(${listing?.images?.[0] || 'https://via.placeholder.com/300x140?text=No+Image'})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            <CardContent>
                {/* Title */}
                <Typography variant="h6" noWrap gutterBottom>
                    {listing?.title}
                </Typography>

                {/* Category & Quality */}
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                    <Chip label={listing?.category} size="small" variant="outlined" />
                    <Chip
                        label={`Grade ${listing?.quality}`}
                        size="small"
                        color={listing?.quality === 'A' ? 'success' : listing?.quality === 'B' ? 'warning' : 'default'}
                    />
                </Box>

                {/* Price */}
                <Typography variant="h6" color="primary" gutterBottom>
                    ₹{listing?.price} / {listing?.unit}
                </Typography>

                {/* Quantity */}
                <Typography variant="body2" color="text.secondary">
                    Quantity: {listing?.quantity} {listing?.unit}
                </Typography>

                {/* Location */}
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <LocationOnIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary" noWrap sx={{ ml: 0.5 }}>
                        {listing?.location?.address || 'Location not specified'}
                    </Typography>
                </Box>

                {/* Seller Info */}
                {listing?.seller && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
                        <Avatar
                            src={listing.seller.avatar}
                            alt={listing.seller.name}
                            sx={{ width: 24, height: 24, mr: 1 }}
                        />
                        <Typography variant="body2" sx={{ flexGrow: 1 }}>
                            {listing.seller.name}
                        </Typography>
                        {listing.seller.trustScore > 70 && (
                            <VerifiedIcon fontSize="small" color="primary" />
                        )}
                    </Box>
                )}

                {/* Match Reason */}
                {reason && (
                    <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 1 }}>
                        ✨ {reason}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
};

export default RecommendationCard;
