import React from 'react';
import { TextField } from '@mui/material';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    forestGreen: '#2D4739',
    sandLight: '#FAF7F2',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
};

/**
 * Input Component - Earth Theme
 * Wrapper for MUI TextField with earth theme styling
 */
function Input({
    name,
    label,
    type = 'text',
    error,
    helperText,
    fullWidth = true,
    sx = {},
    ...props
}) {
    return (
        <TextField
            name={name}
            label={label}
            type={type}
            error={Boolean(error)}
            helperText={error ? String(error) : helperText}
            fullWidth={fullWidth}
            variant="outlined"
            sx={{
                '& .MuiOutlinedInput-root': {
                    backgroundColor: colors.sandLight,
                    borderRadius: 2.5,
                    '& fieldset': {
                        borderColor: colors.clayDark,
                    },
                    '&:hover fieldset': {
                        borderColor: colors.sapGreen,
                    },
                    '&.Mui-focused fieldset': {
                        borderColor: colors.sapGreen,
                    },
                },
                '& .MuiInputLabel-root': {
                    color: colors.taupe,
                    '&.Mui-focused': {
                        color: colors.sapGreen,
                    },
                },
                '& .MuiFormHelperText-root': {
                    marginLeft: 1,
                },
                ...sx,
            }}
            {...props}
        />
    );
}

export default Input;
