import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Snackbar, Alert } from '@mui/material';
import { hideToast } from '../../redux/slices/uiSlice';

/**
 * Toast Notification Component
 * Displays global toast messages using MUI Snackbar
 */
function Toast() {
    const dispatch = useDispatch();
    const { toast } = useSelector((state) => state.ui);

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        dispatch(hideToast());
    };

    return (
        <Snackbar
            open={toast.open}
            autoHideDuration={4000}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert
                onClose={handleClose}
                severity={toast.severity}
                variant="filled"
                sx={{ width: '100%' }}
            >
                {toast.message}
            </Alert>
        </Snackbar>
    );
}

export default Toast;
