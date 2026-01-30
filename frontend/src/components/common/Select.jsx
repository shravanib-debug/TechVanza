import React from 'react';
import {
    FormControl,
    InputLabel,
    Select as MuiSelect,
    MenuItem,
    FormHelperText,
} from '@mui/material';

/**
 * Select Component
 * Dropdown select with options array
 */
function Select({
    name,
    label,
    value,
    onChange,
    options = [],
    error,
    helperText,
    fullWidth = true,
    ...props
}) {
    return (
        <FormControl fullWidth={fullWidth} error={Boolean(error)} {...props}>
            <InputLabel>{label}</InputLabel>
            <MuiSelect name={name} value={value} onChange={onChange} label={label}>
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </MuiSelect>
            {(error || helperText) && (
                <FormHelperText>{error ? String(error) : helperText}</FormHelperText>
            )}
        </FormControl>
    );
}

export default Select;
