import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

/**
 * Loader Component
 * Displays a centered loading spinner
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
            }}
        >
            <CircularProgress />
            {message && (
                <Typography variant="body2" color="text.secondary">
                    {message}
                </Typography>
            )}
        </Box>
    );
}

export default Loader;
