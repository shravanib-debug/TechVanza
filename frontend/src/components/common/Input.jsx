import React from 'react';
import { TextField } from '@mui/material';

/**
 * Input Component
 * Wrapper for MUI TextField with common defaults
 */
function Input({
    name,
    label,
    type = 'text',
    error,
    helperText,
    fullWidth = true,
    ...props
}) {
    return (
        <TextField
            name={name}
            label={label}
            type={type}
            error={Boolean(error)}
            helperText={error || helperText}
            fullWidth={fullWidth}
            variant="outlined"
            {...props}
        />
    );
}

export default Input;
