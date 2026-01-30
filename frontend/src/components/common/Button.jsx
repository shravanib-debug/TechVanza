import React from 'react';
import { Button as MuiButton, CircularProgress } from '@mui/material';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    sapGreenSubtle: '#E8F0EA',
    forestGreen: '#2D4739',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
    warmWhite: '#FFFFFF',
};

/**
 * Custom Button Component - Earth Theme
 * Extends MUI Button with loading state and earth styling
 */
function Button({
    children,
    loading = false,
    disabled = false,
    startIcon,
    variant = 'contained',
    sx = {},
    ...props
}) {
    const getVariantStyles = () => {
        if (variant === 'contained') {
            return {
                backgroundColor: colors.sapGreen,
                color: colors.warmWhite,
                '&:hover': {
                    backgroundColor: colors.sapGreenLight,
                },
                '&:disabled': {
                    backgroundColor: colors.clay,
                    color: colors.taupe,
                },
            };
        }
        if (variant === 'outlined') {
            return {
                borderColor: colors.sapGreen,
                color: colors.sapGreen,
                '&:hover': {
                    borderColor: colors.sapGreenLight,
                    backgroundColor: colors.sapGreenSubtle,
                },
            };
        }
        return {};
    };

    return (
        <MuiButton
            variant={variant}
            disabled={disabled || loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : startIcon}
            sx={{
                borderRadius: 2.5,
                textTransform: 'none',
                fontWeight: 600,
                px: 2.5,
                py: 1,
                ...getVariantStyles(),
                ...sx,
            }}
            {...props}
        >
            {children}
        </MuiButton>
    );
}

export default Button;
