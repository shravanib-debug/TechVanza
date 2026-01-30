import React from 'react';
import { Card as MuiCard, CardContent, CardActions, CardMedia, Typography } from '@mui/material';

/**
 * Card Component
 * Reusable card wrapper with consistent styling
 */
function Card({
    children,
    title,
    subtitle,
    image,
    imageAlt,
    actions,
    elevation = 1,
    sx = {},
    ...props
}) {
    return (
        <MuiCard elevation={elevation} sx={{ height: '100%', ...sx }} {...props}>
            {image && (
                <CardMedia
                    component="img"
                    height="140"
                    image={image}
                    alt={imageAlt || title}
                />
            )}
            <CardContent>
                {title && (
                    <Typography variant="h6" component="h2" gutterBottom>
                        {title}
                    </Typography>
                )}
                {subtitle && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        {subtitle}
                    </Typography>
                )}
                {children}
            </CardContent>
            {actions && <CardActions>{actions}</CardActions>}
        </MuiCard>
    );
}

export default Card;
