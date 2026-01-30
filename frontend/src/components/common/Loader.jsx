import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import RecyclingIcon from '@mui/icons-material/Recycling';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenSubtle: '#E8F0EA',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    taupe: '#8A7F71',
};

/**
 * Loader Component - Earth Theme
 * Displays a centered loading spinner with recycling icon
 */
function Loader({ message = 'Loading...', fullScreen = false }) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: fullScreen ? '100vh' : '100%',
                minHeight: fullScreen ? 'auto' : 200,
                gap: 2,
                backgroundColor: fullScreen ? colors.sand : 'transparent',
            }}
        >
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                <CircularProgress 
                    size={56}
                    thickness={3}
                    sx={{ 
                        color: colors.sapGreen,
                    }} 
                />
                <Box
                    sx={{
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        position: 'absolute',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <RecyclingIcon sx={{ fontSize: 24, color: colors.sapGreen }} />
                </Box>
            </Box>
            {message && (
                <Typography 
                    variant="body2" 
                    sx={{ 
                        color: colors.taupe,
                        fontWeight: 500,
                    }}
                >
                    {message}
                </Typography>
            )}
        </Box>
    );
}

export default Loader;
