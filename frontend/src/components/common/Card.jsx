import React from 'react';
import { Card as MuiCard, CardContent, CardActions, CardMedia, Typography } from '@mui/material';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    clay: '#E6DDD0',
    taupe: '#8A7F71',
    warmWhite: '#FFFFFF',
};

/**
 * Card Component - Earth Theme
 * Reusable card wrapper with consistent styling
 */
function Card({
    children,
    title,
    subtitle,
    image,
    imageAlt,
    actions,
    elevation = 0,
    sx = {},
    ...props
}) {
    return (
        <MuiCard 
            elevation={elevation} 
            sx={{ 
                height: '100%',
                borderRadius: 4,
                backgroundColor: colors.warmWhite,
                border: `1px solid ${colors.clay}`,
                transition: 'all 0.2s ease',
                '&:hover': {
                    boxShadow: '0 8px 24px rgba(44, 56, 48, 0.10)',
                    transform: 'translateY(-2px)',
                },
                ...sx 
            }} 
            {...props}
        >
            {image && (
                <CardMedia
                    component="img"
                    height="160"
                    image={image}
                    alt={imageAlt || title}
                    sx={{ 
                        backgroundColor: colors.sand,
                    }}
                />
            )}
            <CardContent sx={{ p: 2.5 }}>
                {title && (
                    <Typography 
                        variant="h6" 
                        component="h2" 
                        sx={{ 
                            color: colors.forestGreen,
                            fontWeight: 600,
                            mb: 0.5,
                        }}
                    >
                        {title}
                    </Typography>
                )}
                {subtitle && (
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            color: colors.taupe,
                            mb: 1,
                        }}
                    >
                        {subtitle}
                    </Typography>
                )}
                {children}
            </CardContent>
            {actions && (
                <CardActions sx={{ p: 2.5, pt: 0 }}>
                    {actions}
                </CardActions>
            )}
        </MuiCard>
    );
}

export default Card;
