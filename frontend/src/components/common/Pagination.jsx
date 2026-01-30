import React from 'react';
import { Pagination as MuiPagination, Box } from '@mui/material';

/**
 * Pagination Component
 * Page navigation controls
 */
function Pagination({
    page,
    totalPages,
    onChange,
    size = 'medium',
    ...props
}) {
    if (totalPages <= 1) return null;

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <MuiPagination
                page={page}
                count={totalPages}
                onChange={(event, value) => onChange(value)}
                color="primary"
                size={size}
                showFirstButton
                showLastButton
                {...props}
            />
        </Box>
    );
}

export default Pagination;
