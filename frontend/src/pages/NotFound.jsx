import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const NotFound = () => {
    return (
        <Container>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '60vh',
                    textAlign: 'center',
                }}
            >
                <ErrorOutlineIcon sx={{ fontSize: 100, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h2" gutterBottom color="text.primary">
                    404
                </Typography>
                <Typography variant="h5" paragraph color="text.secondary">
                    Page Not Found
                </Typography>
                <Typography variant="body1" paragraph color="text.secondary" sx={{ maxWidth: 400 }}>
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </Typography>
                <Button variant="contained" component={RouterLink} to="/">
                    Go to Homepage
                </Button>
            </Box>
        </Container>
    );
};

export default NotFound;
