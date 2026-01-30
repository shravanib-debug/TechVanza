import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    Grid,
    Chip,
    Avatar,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material';
import {
    ArrowBack,
    Assignment,
    Person,
    LocationOn,
    Category,
    AttachMoney,
    Schedule,
    CheckCircle,
    Cancel,
    HourglassEmpty,
    Chat,
    Business,
} from '@mui/icons-material';
import { useGetRequirementByIdQuery, useUpdateResponseStatusMutation } from '../redux/api/requirementApi';
import { Loader, Button } from '../components/common';

// Earth theme colors
const colors = {
    sapGreen: '#4A7C59',
    sapGreenLight: '#6B9B7A',
    sapGreenSubtle: '#E8F0EA',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    sandLight: '#FAF7F2',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
    charcoalGreen: '#2C3830',
    warmWhite: '#FFFFFF',
};

const statusConfig = {
    pending: { color: '#F59E0B', bg: '#FEF3C7', icon: HourglassEmpty, label: 'Pending' },
    accepted: { color: colors.sapGreen, bg: colors.sapGreenSubtle, icon: CheckCircle, label: 'Accepted' },
    rejected: { color: '#EF4444', bg: '#FEE2E2', icon: Cancel, label: 'Rejected' },
};

const InfoItem = ({ icon, label, value }) => (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
        <Avatar
            sx={{
                width: 36,
                height: 36,
                backgroundColor: colors.sapGreenSubtle,
                color: colors.sapGreen,
            }}
        >
            {icon}
        </Avatar>
        <Box>
            <Typography variant="body2" sx={{ color: colors.taupe, mb: 0.25 }}>
                {label}
            </Typography>
            <Typography sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                {value || 'N/A'}
            </Typography>
        </Box>
    </Box>
);

const ResponseCard = ({ response, onAccept, onReject, onContact }) => {
    const status = statusConfig[response.status] || statusConfig.pending;
    const StatusIcon = status.icon;

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 3,
                backgroundColor: colors.warmWhite,
                border: `1px solid ${colors.clay}`,
                transition: 'all 0.2s ease',
                '&:hover': {
                    boxShadow: '0 4px 12px rgba(44, 56, 48, 0.08)',
                },
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                        src={response.responder?.avatar}
                        sx={{
                            width: 48,
                            height: 48,
                            backgroundColor: colors.sapGreenSubtle,
                            color: colors.sapGreen,
                        }}
                    >
                        {response.responder?.name?.[0] || <Business />}
                    </Avatar>
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            {response.responder?.name || 'Recycler'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                            {response.responder?.company || response.responder?.email}
                        </Typography>
                    </Box>
                </Box>
                <Chip
                    icon={<StatusIcon sx={{ fontSize: 16 }} />}
                    label={status.label}
                    size="small"
                    sx={{
                        backgroundColor: status.bg,
                        color: status.color,
                        fontWeight: 600,
                        '& .MuiChip-icon': { color: status.color },
                    }}
                />
            </Box>

            <Divider sx={{ my: 2, borderColor: colors.clay }} />

            <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                    <Typography variant="body2" sx={{ color: colors.taupe, mb: 0.5 }}>
                        Offered Price
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: colors.sapGreen }}>
                        ₹{response.offeredPrice?.toLocaleString() || '0'}/kg
                    </Typography>
                </Grid>
                <Grid item xs={6}>
                    <Typography variant="body2" sx={{ color: colors.taupe, mb: 0.5 }}>
                        Available Quantity
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                        {response.quantity?.toLocaleString() || 'N/A'} kg
                    </Typography>
                </Grid>
            </Grid>

            {response.message && (
                <Box sx={{ mb: 2, p: 2, backgroundColor: colors.sand, borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ color: colors.charcoalGreen }}>
                        {response.message}
                    </Typography>
                </Box>
            )}

            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {response.status === 'pending' && (
                    <>
                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<CheckCircle />}
                            onClick={() => onAccept(response._id)}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                textTransform: 'none',
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Accept
                        </Button>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<Cancel />}
                            onClick={() => onReject(response._id)}
                            sx={{
                                borderColor: '#EF4444',
                                color: '#EF4444',
                                textTransform: 'none',
                                '&:hover': {
                                    borderColor: '#DC2626',
                                    backgroundColor: '#FEE2E2',
                                },
                            }}
                        >
                            Reject
                        </Button>
                    </>
                )}
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Chat />}
                    onClick={() => onContact(response.responder?._id)}
                    sx={{
                        borderColor: colors.sapGreen,
                        color: colors.sapGreen,
                        textTransform: 'none',
                        '&:hover': {
                            borderColor: colors.sapGreenLight,
                            backgroundColor: colors.sapGreenSubtle,
                        },
                    }}
                >
                    Contact
                </Button>
            </Box>
        </Paper>
    );
};

// Mock data for demonstration
const mockRequirement = {
    _id: '507f1f77bcf86cd799439011',
    title: 'Recycled PET Pellets',
    description: 'Looking for high-quality recycled PET pellets for manufacturing bottles. Need consistent quality and regular supply.',
    category: 'Plastics',
    materialType: 'PET',
    quantity: 5000,
    unit: 'kg',
    budget: { min: 40, max: 60 },
    frequency: 'Monthly',
    location: { address: 'Mumbai, Maharashtra' },
    specifications: ['Clear/transparent pellets', 'IV value > 0.80', 'Low moisture content'],
    status: 'active',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    responses: [
        {
            _id: '507f1f77bcf86cd799439021',
            responder: { _id: '507f1f77bcf86cd799439031', name: 'GreenRecycle Ltd', company: 'Certified Recycler', email: 'green@recycle.com' },
            offeredPrice: 52,
            quantity: 5000,
            message: 'We can supply premium quality recycled PET pellets meeting all your specifications. Our facility is ISO certified and we offer COD.',
            status: 'pending',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        },
        {
            _id: '507f1f77bcf86cd799439022',
            responder: { _id: '507f1f77bcf86cd799439032', name: 'EcoPlast Solutions', company: 'Mumbai Recycler', email: 'eco@plast.com' },
            offeredPrice: 48,
            quantity: 3000,
            message: 'We have 3000kg available immediately. Can arrange for delivery within 3 days.',
            status: 'pending',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        },
    ],
};

const RequirementDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [confirmDialog, setConfirmDialog] = useState({ open: false, action: null, responseId: null });

    // Check if ID looks like a valid MongoDB ObjectId (24 hex characters)
    const isValidObjectId = id && /^[0-9a-fA-F]{24}$/.test(id);
    
    const { data: requirement, isLoading, error } = useGetRequirementByIdQuery(id, {
        skip: !isValidObjectId, // Skip the query if ID is invalid
    });
    const [updateResponseStatus, { isLoading: isUpdating }] = useUpdateResponseStatusMutation();

    // Use API data or fallback to mock for demo purposes
    const req = requirement || (isValidObjectId ? null : mockRequirement);

    const handleAccept = (responseId) => {
        setConfirmDialog({ open: true, action: 'accept', responseId });
    };

    const handleReject = (responseId) => {
        setConfirmDialog({ open: true, action: 'reject', responseId });
    };

    const handleConfirmAction = async () => {
        const { action, responseId } = confirmDialog;
        try {
            await updateResponseStatus({
                requirementId: id,
                responseId,
                status: action === 'accept' ? 'accepted' : 'rejected',
            });
        } catch (e) {
            console.log(`${action} response:`, responseId);
        }
        setConfirmDialog({ open: false, action: null, responseId: null });
    };

    const handleContact = (userId) => {
        navigate(`/messages?user=${userId}`);
    };

    if (isLoading) return <Loader fullScreen />;

    if ((error && isValidObjectId) || (!req && isValidObjectId)) {
        return (
            <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 8 }}>
                <Container sx={{ textAlign: 'center' }}>
                    <Typography sx={{ color: '#8B4444', mb: 3 }}>
                        {error?.data?.message || 'Requirement not found or you do not have permission to view it'}
                    </Typography>
                    <Button onClick={() => navigate('/my-requirements')}>Back to My Requirements</Button>
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Back Button */}
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{
                        mb: 3,
                        color: colors.taupe,
                        textTransform: 'none',
                        '&:hover': {
                            backgroundColor: 'rgba(74, 124, 89, 0.08)',
                            color: colors.sapGreen,
                        },
                    }}
                >
                    Back
                </Button>

                <Grid container spacing={3}>
                    {/* Requirement Details */}
                    <Grid item xs={12} md={5}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 4,
                                borderRadius: 4,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                                position: 'sticky',
                                top: 24,
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                <Avatar
                                    sx={{
                                        width: 56,
                                        height: 56,
                                        backgroundColor: colors.sapGreenSubtle,
                                        color: colors.sapGreen,
                                    }}
                                >
                                    <Assignment sx={{ fontSize: 28 }} />
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                                        {req.title}
                                    </Typography>
                                    <Chip
                                        label={req.status || 'Active'}
                                        size="small"
                                        sx={{
                                            mt: 0.5,
                                            backgroundColor: colors.sapGreenSubtle,
                                            color: colors.sapGreen,
                                            fontWeight: 600,
                                            textTransform: 'capitalize',
                                        }}
                                    />
                                </Box>
                            </Box>

                            <Typography sx={{ color: colors.charcoalGreen, mb: 3 }}>
                                {req.description}
                            </Typography>

                            <Divider sx={{ my: 3, borderColor: colors.clay }} />

                            <InfoItem
                                icon={<Category sx={{ fontSize: 18 }} />}
                                label="Category"
                                value={req.category}
                            />
                            <InfoItem
                                icon={<Assignment sx={{ fontSize: 18 }} />}
                                label="Material Type"
                                value={req.materialType}
                            />
                            <InfoItem
                                icon={<AttachMoney sx={{ fontSize: 18 }} />}
                                label="Quantity Required"
                                value={`${req.quantity?.toLocaleString()} ${req.unit}`}
                            />
                            <InfoItem
                                icon={<AttachMoney sx={{ fontSize: 18 }} />}
                                label="Budget Range"
                                value={`₹${req.budget?.min} - ₹${req.budget?.max} per ${req.unit}`}
                            />
                            <InfoItem
                                icon={<Schedule sx={{ fontSize: 18 }} />}
                                label="Frequency"
                                value={req.frequency}
                            />
                            <InfoItem
                                icon={<LocationOn sx={{ fontSize: 18 }} />}
                                label="Location"
                                value={req.location?.address}
                            />

                            {req.specifications?.length > 0 && (
                                <>
                                    <Divider sx={{ my: 2, borderColor: colors.clay }} />
                                    <Typography variant="subtitle2" sx={{ color: colors.taupe, mb: 1 }}>
                                        Specifications
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {req.specifications.map((spec, idx) => (
                                            <Chip
                                                key={idx}
                                                label={spec}
                                                size="small"
                                                sx={{
                                                    backgroundColor: colors.sand,
                                                    color: colors.forestGreen,
                                                }}
                                            />
                                        ))}
                                    </Box>
                                </>
                            )}
                        </Paper>
                    </Grid>

                    {/* Responses */}
                    <Grid item xs={12} md={7}>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: colors.forestGreen, mb: 3 }}
                        >
                            Responses ({req.responses?.length || 0})
                        </Typography>

                        {!req.responses || req.responses.length === 0 ? (
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 6,
                                    textAlign: 'center',
                                    borderRadius: 4,
                                    backgroundColor: colors.warmWhite,
                                    border: `1px solid ${colors.clay}`,
                                }}
                            >
                                <HourglassEmpty sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                                <Typography
                                    variant="h6"
                                    sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                                >
                                    No responses yet
                                </Typography>
                                <Typography sx={{ color: colors.taupe }}>
                                    Recyclers will respond to your requirement soon.
                                </Typography>
                            </Paper>
                        ) : (
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                {req.responses.map((response) => (
                                    <ResponseCard
                                        key={response._id}
                                        response={response}
                                        onAccept={handleAccept}
                                        onReject={handleReject}
                                        onContact={handleContact}
                                    />
                                ))}
                            </Box>
                        )}
                    </Grid>
                </Grid>
            </Container>

            {/* Confirmation Dialog */}
            <Dialog
                open={confirmDialog.open}
                onClose={() => setConfirmDialog({ open: false, action: null, responseId: null })}
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        p: 1,
                    },
                }}
            >
                <DialogTitle sx={{ color: colors.forestGreen, fontWeight: 600 }}>
                    {confirmDialog.action === 'accept' ? 'Accept Response?' : 'Reject Response?'}
                </DialogTitle>
                <DialogContent>
                    <Typography sx={{ color: colors.taupe }}>
                        {confirmDialog.action === 'accept'
                            ? 'Are you sure you want to accept this response? This will notify the recycler.'
                            : 'Are you sure you want to reject this response?'}
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setConfirmDialog({ open: false, action: null, responseId: null })}
                        sx={{
                            borderColor: colors.clay,
                            color: colors.taupe,
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleConfirmAction}
                        disabled={isUpdating}
                        sx={{
                            backgroundColor: confirmDialog.action === 'accept' ? colors.sapGreen : '#EF4444',
                            '&:hover': {
                                backgroundColor: confirmDialog.action === 'accept' ? colors.sapGreenLight : '#DC2626',
                            },
                        }}
                    >
                        {isUpdating ? 'Processing...' : 'Confirm'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default RequirementDetails;
