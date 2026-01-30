import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import HomeIcon from '@mui/icons-material/Home';
import RecyclingIcon from '@mui/icons-material/Recycling';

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

const NotFound = () => {
    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
            <Container maxWidth="sm">
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        borderRadius: 4,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                        textAlign: 'center',
                    }}
                >
                    {/* Icon */}
                    <Box
                        sx={{
                            width: 120,
                            height: 120,
                            borderRadius: '50%',
                            backgroundColor: colors.sandLight,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 4,
                        }}
                    >
                        <SearchOffIcon sx={{ fontSize: 60, color: colors.clayDark }} />
                    </Box>

                    {/* 404 Text */}
                    <Typography 
                        variant="h1" 
                        sx={{ 
                            fontWeight: 800, 
                            color: colors.forestGreen,
                            fontSize: '5rem',
                            letterSpacing: '-0.05em',
                            mb: 1,
                        }}
                    >
                        404
                    </Typography>
                    
                    <Typography 
                        variant="h5" 
                        sx={{ 
                            color: colors.forestGreen,
                            fontWeight: 600,
                            mb: 2,
                        }}
                    >
                        Page Not Found
                    </Typography>
                    
                    <Typography 
                        variant="body1" 
                        sx={{ 
                            color: colors.taupe, 
                            maxWidth: 360, 
                            mx: 'auto',
                            lineHeight: 1.7,
                            mb: 4,
                        }}
                    >
                        The page you're looking for doesn't exist or has been moved. 
                        Let's get you back on track!
                    </Typography>

                    {/* Buttons */}
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button 
                            variant="contained" 
                            component={RouterLink} 
                            to="/"
                            startIcon={<HomeIcon />}
                            sx={{
                                px: 3,
                                py: 1.5,
                                borderRadius: 3,
                                backgroundColor: colors.sapGreen,
                                textTransform: 'none',
                                fontWeight: 600,
                                '&:hover': {
                                    backgroundColor: colors.sapGreenLight,
                                },
                            }}
                        >
                            Go Home
                        </Button>
                        <Button 
                            variant="outlined" 
                            component={RouterLink} 
                            to="/listings"
                            startIcon={<RecyclingIcon />}
                            sx={{
                                px: 3,
                                py: 1.5,
                                borderRadius: 3,
                                borderColor: colors.sapGreen,
                                color: colors.sapGreen,
                                textTransform: 'none',
                                fontWeight: 600,
                                '&:hover': {
                                    borderColor: colors.sapGreenLight,
                                    backgroundColor: colors.sapGreenSubtle,
                                },
                            }}
                        >
                            Browse Marketplace
                        </Button>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default NotFound;
