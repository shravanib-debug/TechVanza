import React, { useState, useMemo } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Typography,
    TextField,
    Slider,
    RadioGroup,
    FormControlLabel,
    Radio,
    Divider,
    Chip,
    Alert,
    CircularProgress,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PaymentIcon from '@mui/icons-material/Payment';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Button } from './index';
import { usePlaceOrderMutation } from '../../redux/api/transactionApi';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    sapGreenSubtle: '#E8F0EA',
    sageGreen: '#87A889',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    sandLight: '#FAF7F2',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
    charcoalGreen: '#2C3830',
    warmWhite: '#FFFFFF',
};

const PlaceOrderDialog = ({ open, onClose, listing, onSuccess }) => {
    const [quantity, setQuantity] = useState(1);
    const [deliveryOption, setDeliveryOption] = useState('pickup');
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [notes, setNotes] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('wallet');
    
    const [placeOrder, { isLoading }] = usePlaceOrderMutation();

    const maxQuantity = listing?.quantity || 1;
    
    // Calculate pricing
    const pricing = useMemo(() => {
        const unitPrice = listing?.price || 0;
        const subtotal = unitPrice * quantity;
        const deliveryFee = deliveryOption === 'delivery' ? Math.min(subtotal * 0.05, 500) : 0;
        const platformFee = subtotal * 0.02;
        const total = subtotal + deliveryFee + platformFee;
        
        return {
            unitPrice,
            subtotal,
            deliveryFee,
            platformFee,
            total,
        };
    }, [listing?.price, quantity, deliveryOption]);

    const handleSubmit = async () => {
        if (deliveryOption === 'delivery' && !deliveryAddress.trim()) {
            return;
        }
        
        try {
            await placeOrder({
                listingId: listing._id,
                quantity,
                deliveryOption,
                deliveryAddress: deliveryOption === 'delivery' ? deliveryAddress : listing?.location?.address,
                notes,
                paymentMethod,
                totalAmount: pricing.total,
            }).unwrap();
            
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error('Order failed:', error);
        }
    };
    
    const handleClose = () => {
        setQuantity(1);
        setDeliveryOption('pickup');
        setDeliveryAddress('');
        setNotes('');
        setPaymentMethod('wallet');
        onClose();
    };

    if (!listing) return null;

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 4,
                    backgroundColor: colors.warmWhite,
                },
            }}
        >
            <DialogTitle sx={{ pb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <ShoppingCartIcon sx={{ color: colors.sapGreen }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                        Place Order
                    </Typography>
                </Box>
            </DialogTitle>
            
            <DialogContent>
                {/* Listing Summary */}
                <Box
                    sx={{
                        p: 2,
                        mb: 3,
                        borderRadius: 3,
                        backgroundColor: colors.sandLight,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Box
                            sx={{
                                width: 80,
                                height: 80,
                                borderRadius: 2,
                                backgroundColor: colors.clay,
                                backgroundImage: `url(${listing.images?.[0] || 'https://via.placeholder.com/100'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                            }}
                        />
                        <Box sx={{ flex: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen, mb: 0.5 }}>
                                {listing.title}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                                <Chip
                                    label={listing.category}
                                    size="small"
                                    sx={{ backgroundColor: colors.sapGreenSubtle, color: colors.sapGreen }}
                                />
                                {listing.quality && (
                                    <Chip
                                        label={`Grade ${listing.quality}`}
                                        size="small"
                                        sx={{ backgroundColor: colors.clay, color: colors.taupe }}
                                    />
                                )}
                            </Box>
                            <Typography sx={{ color: colors.sapGreen, fontWeight: 700, mt: 1 }}>
                                ₹{listing.price} / {listing.unit}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* Quantity Selection */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}>
                        Quantity ({listing.unit})
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Slider
                            value={quantity}
                            onChange={(e, value) => setQuantity(value)}
                            min={1}
                            max={maxQuantity}
                            valueLabelDisplay="auto"
                            sx={{
                                flex: 1,
                                color: colors.sapGreen,
                                '& .MuiSlider-thumb': {
                                    backgroundColor: colors.sapGreen,
                                },
                            }}
                        />
                        <TextField
                            type="number"
                            value={quantity}
                            onChange={(e) => {
                                const val = Math.min(Math.max(1, parseInt(e.target.value) || 1), maxQuantity);
                                setQuantity(val);
                            }}
                            size="small"
                            sx={{
                                width: 100,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                    backgroundColor: colors.sandLight,
                                },
                            }}
                            InputProps={{
                                inputProps: { min: 1, max: maxQuantity }
                            }}
                        />
                    </Box>
                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                        Available: {maxQuantity} {listing.unit}
                    </Typography>
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Delivery Options */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocalShippingIcon fontSize="small" />
                        Delivery Option
                    </Typography>
                    <RadioGroup
                        value={deliveryOption}
                        onChange={(e) => setDeliveryOption(e.target.value)}
                    >
                        <FormControlLabel
                            value="pickup"
                            control={<Radio sx={{ color: colors.sapGreen, '&.Mui-checked': { color: colors.sapGreen } }} />}
                            label={
                                <Box>
                                    <Typography sx={{ fontWeight: 500 }}>Self Pickup</Typography>
                                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                                        Pick up from: {listing.location?.address || 'Seller location'}
                                    </Typography>
                                </Box>
                            }
                        />
                        <FormControlLabel
                            value="delivery"
                            control={<Radio sx={{ color: colors.sapGreen, '&.Mui-checked': { color: colors.sapGreen } }} />}
                            label={
                                <Box>
                                    <Typography sx={{ fontWeight: 500 }}>Request Delivery</Typography>
                                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                                        5% delivery fee (max ₹500)
                                    </Typography>
                                </Box>
                            }
                        />
                    </RadioGroup>
                    
                    {deliveryOption === 'delivery' && (
                        <TextField
                            fullWidth
                            multiline
                            rows={2}
                            placeholder="Enter your delivery address..."
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            sx={{
                                mt: 2,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                    backgroundColor: colors.sandLight,
                                },
                            }}
                            InputProps={{
                                startAdornment: (
                                    <LocationOnIcon sx={{ color: colors.taupe, mr: 1, alignSelf: 'flex-start', mt: 1 }} />
                                ),
                            }}
                        />
                    )}
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Payment Method */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PaymentIcon fontSize="small" />
                        Payment Method
                    </Typography>
                    <RadioGroup
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                        <FormControlLabel
                            value="wallet"
                            control={<Radio sx={{ color: colors.sapGreen, '&.Mui-checked': { color: colors.sapGreen } }} />}
                            label="Platform Wallet"
                        />
                        <FormControlLabel
                            value="bank"
                            control={<Radio sx={{ color: colors.sapGreen, '&.Mui-checked': { color: colors.sapGreen } }} />}
                            label="Bank Transfer"
                        />
                        <FormControlLabel
                            value="cod"
                            control={<Radio sx={{ color: colors.sapGreen, '&.Mui-checked': { color: colors.sapGreen } }} />}
                            label="Cash on Pickup/Delivery"
                        />
                    </RadioGroup>
                </Box>

                {/* Notes */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}>
                        Order Notes (Optional)
                    </Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={2}
                        placeholder="Any special instructions or notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                backgroundColor: colors.sandLight,
                            },
                        }}
                    />
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Order Summary */}
                <Box
                    sx={{
                        p: 2,
                        borderRadius: 3,
                        backgroundColor: colors.sapGreenSubtle,
                        border: `1px solid ${colors.sapGreen}20`,
                    }}
                >
                    <Typography variant="subtitle2" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 2 }}>
                        Order Summary
                    </Typography>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography sx={{ color: colors.taupe }}>
                            Subtotal ({quantity} × ₹{pricing.unitPrice})
                        </Typography>
                        <Typography sx={{ fontWeight: 500 }}>₹{pricing.subtotal.toFixed(2)}</Typography>
                    </Box>
                    
                    {deliveryOption === 'delivery' && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography sx={{ color: colors.taupe }}>Delivery Fee</Typography>
                            <Typography sx={{ fontWeight: 500 }}>₹{pricing.deliveryFee.toFixed(2)}</Typography>
                        </Box>
                    )}
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography sx={{ color: colors.taupe }}>Platform Fee (2%)</Typography>
                        <Typography sx={{ fontWeight: 500 }}>₹{pricing.platformFee.toFixed(2)}</Typography>
                    </Box>
                    
                    <Divider sx={{ my: 1.5 }} />
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography sx={{ color: colors.forestGreen, fontWeight: 700 }}>Total</Typography>
                        <Typography sx={{ color: colors.sapGreen, fontWeight: 700, fontSize: '1.25rem' }}>
                            ₹{pricing.total.toFixed(2)}
                        </Typography>
                    </Box>
                </Box>

                <Alert
                    icon={<VerifiedIcon />}
                    severity="info"
                    sx={{
                        mt: 2,
                        borderRadius: 2,
                        backgroundColor: colors.sandLight,
                        '& .MuiAlert-icon': { color: colors.sapGreen },
                    }}
                >
                    Your payment is protected. Funds will be released to the seller only after you confirm receipt.
                </Alert>
            </DialogContent>
            
            <DialogActions sx={{ p: 3, pt: 1 }}>
                <Button
                    variant="outlined"
                    onClick={handleClose}
                    sx={{
                        borderColor: colors.clayDark,
                        color: colors.taupe,
                        borderRadius: 2.5,
                        '&:hover': {
                            borderColor: colors.taupe,
                            backgroundColor: colors.sandLight,
                        },
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    disabled={isLoading || (deliveryOption === 'delivery' && !deliveryAddress.trim())}
                    sx={{
                        backgroundColor: colors.sapGreen,
                        color: colors.warmWhite,
                        borderRadius: 2.5,
                        px: 4,
                        '&:hover': {
                            backgroundColor: colors.sapGreenLight,
                        },
                        '&:disabled': {
                            backgroundColor: colors.clayDark,
                            color: colors.taupe,
                        },
                    }}
                >
                    {isLoading ? (
                        <CircularProgress size={24} sx={{ color: colors.warmWhite }} />
                    ) : (
                        `Confirm Order • ₹${pricing.total.toFixed(2)}`
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default PlaceOrderDialog;
