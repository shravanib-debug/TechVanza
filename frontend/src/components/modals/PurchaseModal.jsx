import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Typography,
    TextField,
    Button,
    Divider,
    Alert,
    CircularProgress,
    Chip,
    Paper,
    LinearProgress,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PaymentIcon from '@mui/icons-material/Payment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LockIcon from '@mui/icons-material/Lock';
import { useInitiatePaymentMutation, useVerifyPaymentMutation } from '../../redux/api/transactionApi';

// Colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    warmWhite: '#FFFFFF',
    taupe: '#8A7F71',
};

const PurchaseModal = ({ open, onClose, listing }) => {
    const [quantity, setQuantity] = useState(1);
    const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, mock_payment, processing, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [transactionData, setTransactionData] = useState(null);

    const [initiatePayment, { isLoading: isInitiating }] = useInitiatePaymentMutation();
    const [verifyPayment, { isLoading: isVerifying }] = useVerifyPaymentMutation();

    const totalAmount = listing ? listing.price * quantity : 0;

    const handlePayment = async () => {
        try {
            setPaymentStatus('processing');
            setErrorMessage('');

            // Initiate payment on backend
            const result = await initiatePayment({
                listingId: listing._id,
                quantity,
            }).unwrap();

            const { orderId, transactionId } = result.data;
            setTransactionData({ orderId, transactionId });

            // Show mock payment UI
            setPaymentStatus('mock_payment');
        } catch (error) {
            setPaymentStatus('error');
            setErrorMessage(error?.data?.message || 'Failed to initiate payment');
        }
    };

    const handleMockPaymentComplete = async () => {
        try {
            setPaymentStatus('processing');

            // Verify payment on backend (with mock data)
            await verifyPayment({
                razorpay_order_id: transactionData.orderId,
                razorpay_payment_id: `mock_pay_${Date.now()}`,
                razorpay_signature: 'mock_signature_demo',
                transactionId: transactionData.transactionId,
            }).unwrap();

            setPaymentStatus('success');
        } catch (err) {
            setPaymentStatus('error');
            setErrorMessage('Payment verification failed. Please try again.');
        }
    };

    const handleClose = () => {
        if (paymentStatus !== 'processing') {
            setPaymentStatus('idle');
            setQuantity(1);
            setErrorMessage('');
            setTransactionData(null);
            onClose();
        }
    };

    if (!listing) return null;

    // Mock payment dialog content
    const renderMockPaymentUI = () => (
        <Box sx={{ textAlign: 'center', py: 2 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 3,
                    mx: 'auto',
                    maxWidth: 360,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                    color: 'white',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 3 }}>
                    <LockIcon sx={{ color: '#4ADE80' }} />
                    <Typography variant="body2" sx={{ color: '#4ADE80' }}>
                        Secure Demo Payment
                    </Typography>
                </Box>

                <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
                    ₹{totalAmount.toLocaleString()}
                </Typography>

                <Box sx={{ mb: 3 }}>
                    <CreditCardIcon sx={{ fontSize: 48, color: '#FFD700' }} />
                </Box>

                <TextField
                    fullWidth
                    size="small"
                    placeholder="4111 1111 1111 1111"
                    defaultValue="4111 1111 1111 1111"
                    disabled
                    sx={{
                        mb: 2,
                        '& .MuiInputBase-root': {
                            bgcolor: 'rgba(255,255,255,0.1)',
                            color: 'white',
                        },
                        '& .MuiInputBase-input.Mui-disabled': {
                            WebkitTextFillColor: 'rgba(255,255,255,0.7)',
                        },
                    }}
                />

                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <TextField
                        size="small"
                        placeholder="MM/YY"
                        defaultValue="12/26"
                        disabled
                        sx={{
                            flex: 1,
                            '& .MuiInputBase-root': {
                                bgcolor: 'rgba(255,255,255,0.1)',
                                color: 'white',
                            },
                            '& .MuiInputBase-input.Mui-disabled': {
                                WebkitTextFillColor: 'rgba(255,255,255,0.7)',
                            },
                        }}
                    />
                    <TextField
                        size="small"
                        placeholder="CVV"
                        defaultValue="123"
                        disabled
                        sx={{
                            flex: 1,
                            '& .MuiInputBase-root': {
                                bgcolor: 'rgba(255,255,255,0.1)',
                                color: 'white',
                            },
                            '& .MuiInputBase-input.Mui-disabled': {
                                WebkitTextFillColor: 'rgba(255,255,255,0.7)',
                            },
                        }}
                    />
                </Box>

                <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={handleMockPaymentComplete}
                    disabled={isVerifying}
                    sx={{
                        bgcolor: '#4ADE80',
                        color: '#1a1a2e',
                        fontWeight: 700,
                        '&:hover': { bgcolor: '#22C55E' },
                    }}
                >
                    {isVerifying ? <CircularProgress size={24} /> : 'Complete Payment'}
                </Button>

                <Typography variant="caption" sx={{ display: 'block', mt: 2, color: 'rgba(255,255,255,0.5)' }}>
                    Demo Mode - No real payment processed
                </Typography>
            </Paper>
        </Box>
    );

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: { borderRadius: 3 }
            }}
        >
            <DialogTitle sx={{ bgcolor: colors.sand, color: colors.forestGreen }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ShoppingCartIcon />
                    <Typography variant="h6" fontWeight={600}>
                        {paymentStatus === 'mock_payment' ? 'Complete Payment' : 'Purchase Material'}
                    </Typography>
                </Box>
            </DialogTitle>

            <DialogContent sx={{ pt: 3 }}>
                {paymentStatus === 'success' ? (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                        <CheckCircleIcon sx={{ fontSize: 64, color: colors.sapGreen, mb: 2 }} />
                        <Typography variant="h5" fontWeight={600} color={colors.forestGreen}>
                            Payment Successful!
                        </Typography>
                        <Typography color={colors.taupe} sx={{ mt: 1 }}>
                            Your order has been placed. The seller will be notified.
                        </Typography>
                        <Chip
                            label="View My Orders"
                            color="success"
                            sx={{ mt: 3, cursor: 'pointer' }}
                            onClick={() => {
                                handleClose();
                                window.location.href = '/my-orders';
                            }}
                        />
                    </Box>
                ) : paymentStatus === 'mock_payment' ? (
                    renderMockPaymentUI()
                ) : paymentStatus === 'processing' ? (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                        <CircularProgress sx={{ color: colors.sapGreen, mb: 2 }} />
                        <Typography color={colors.forestGreen}>
                            Processing your payment...
                        </Typography>
                        <LinearProgress sx={{ mt: 2, borderRadius: 1 }} />
                    </Box>
                ) : (
                    <>
                        {errorMessage && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {errorMessage}
                            </Alert>
                        )}

                        {/* Listing Info */}
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h6" fontWeight={600} color={colors.forestGreen}>
                                {listing.title}
                            </Typography>
                            <Typography variant="body2" color={colors.taupe}>
                                Category: {listing.category} | Quality: Grade {listing.quality}
                            </Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        {/* Quantity Selection */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                            <Typography>Quantity:</Typography>
                            <TextField
                                type="number"
                                size="small"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, Math.min(listing.quantity, parseInt(e.target.value) || 1)))}
                                inputProps={{ min: 1, max: listing.quantity }}
                                sx={{ width: 100 }}
                            />
                            <Typography variant="body2" color={colors.taupe}>
                                Available: {listing.quantity} {listing.unit}
                            </Typography>
                        </Box>

                        {/* Price Breakdown */}
                        <Box sx={{ bgcolor: colors.sand, p: 2, borderRadius: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography>Unit Price:</Typography>
                                <Typography>₹{listing.price} / {listing.unit}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography>Quantity:</Typography>
                                <Typography>{quantity} {listing.unit}</Typography>
                            </Box>
                            <Divider sx={{ my: 1 }} />
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography fontWeight={600}>Total Amount:</Typography>
                                <Typography fontWeight={600} color={colors.sapGreen} variant="h6">
                                    ₹{totalAmount.toLocaleString()}
                                </Typography>
                            </Box>
                        </Box>
                    </>
                )}
            </DialogContent>

            <DialogActions sx={{ p: 2, bgcolor: colors.sand }}>
                {paymentStatus === 'success' ? (
                    <Button onClick={handleClose} variant="outlined">
                        Close
                    </Button>
                ) : paymentStatus === 'mock_payment' ? (
                    <Button onClick={() => setPaymentStatus('idle')} variant="outlined">
                        Cancel
                    </Button>
                ) : paymentStatus !== 'processing' && (
                    <>
                        <Button
                            onClick={handleClose}
                            disabled={paymentStatus === 'processing'}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<PaymentIcon />}
                            onClick={handlePayment}
                            disabled={isInitiating}
                            sx={{
                                bgcolor: colors.sapGreen,
                                '&:hover': { bgcolor: colors.sapGreenLight },
                            }}
                        >
                            {isInitiating ? 'Processing...' : `Pay ₹${totalAmount.toLocaleString()}`}
                        </Button>
                    </>
                )}
            </DialogActions>
        </Dialog>
    );
};

export default PurchaseModal;
