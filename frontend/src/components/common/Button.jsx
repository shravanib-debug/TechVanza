import React from 'react';
import { Button as MuiButton, CircularProgress } from '@mui/material';

/**
 * Custom Button Component
 * Extends MUI Button with loading state
 */
function Button({
    children,
    loading = false,
    disabled = false,
    startIcon,
    ...props
}) {
    return (
        <MuiButton
            disabled={disabled || loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : startIcon}
            {...props}
        >
            {children}
        </MuiButton>
    );
}

export default Button;
