import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    Grid,
    Chip,
    Avatar,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Divider,
    InputAdornment,
    Alert,
    Tabs,
    Tab,
    Card,
    CardContent,
    Skeleton,
    alpha,
} from '@mui/material';
import {
    Search,
    FilterList,
    Business,
    LocationOn,
    Schedule,
    Category,
    LocalOffer,
    Send,
    Visibility,
    AccessTime,
    CheckCircle,
    PendingActions,
    Cancel,
    AttachMoney,
    Inventory,
} from '@mui/icons-material';
import {
    useGetAvailableRequirementsQuery,
    useRespondToRequirementMutation,
} from '../redux/api/requirementApi';
import { Button, Loader } from '../components/common';
import { useSelector } from 'react-redux';
import { formatDistanceToNow, format } from 'date-fns';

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

const urgencyConfig = {
    high: { color: '#EF4444', bg: '#FEE2E2', label: 'Urgent' },
    medium: { color: '#F59E0B', bg: '#FEF3C7', label: 'Medium' },
    low: { color: colors.sapGreen, bg: colors.sapGreenSubtle, label: 'Flexible' },
};

const statusConfig = {
    active: { color: colors.sapGreen, bg: colors.sapGreenSubtle, icon: CheckCircle, label: 'Open' },
    in_progress: { color: '#3B82F6', bg: '#DBEAFE', icon: PendingActions, label: 'In Progress' },
    fulfilled: { color: '#10B981', bg: '#D1FAE5', icon: CheckCircle, label: 'Fulfilled' },
    cancelled: { color: colors.taupe, bg: colors.sand, icon: Cancel, label: 'Cancelled' },
    expired: { color: '#EF4444', bg: '#FEE2E2', icon: Cancel, label: 'Expired' },
};

// Requirement Card Component
const RequirementCard = ({ requirement, onRespond, onView, hasResponded }) => {
    const urgency = urgencyConfig[requirement.urgency] || urgencyConfig.medium;
    const status = statusConfig[requirement.status] || statusConfig.open;
    const StatusIcon = status.icon;

    const daysRemaining = requirement.requiredBy
        ? Math.ceil((new Date(requirement.requiredBy) - new Date()) / (1000 * 60 * 60 * 24))
        : null;

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 3,
                backgroundColor: colors.warmWhite,
                border: `1px solid ${colors.clay}`,
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                '&:hover': {
                    boxShadow: '0 4px 16px rgba(44, 56, 48, 0.08)',
                    transform: 'translateY(-2px)',
                },
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    p: 2,
                    backgroundColor: colors.sandLight,
                    borderBottom: `1px solid ${colors.clay}`,
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 600,
                                color: colors.forestGreen,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {requirement.title}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                            <Chip
                                icon={<StatusIcon sx={{ fontSize: 14 }} />}
                                label={status.label}
                                size="small"
                                sx={{
                                    backgroundColor: status.bg,
                                    color: status.color,
                                    fontWeight: 600,
                                    '& .MuiChip-icon': { color: status.color },
                                }}
                            />
                            <Chip
                                label={urgency.label}
                                size="small"
                                sx={{
                                    backgroundColor: urgency.bg,
                                    color: urgency.color,
                                    fontWeight: 600,
                                }}
                            />
                        </Box>
                    </Box>
                    {daysRemaining !== null && (
                        <Box
                            sx={{
                                textAlign: 'right',
                                ml: 2,
                            }}
                        >
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 700,
                                    color: daysRemaining <= 3 ? '#EF4444' : colors.sapGreen,
                                }}
                            >
                                {daysRemaining > 0 ? daysRemaining : 0}
                            </Typography>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                days left
                            </Typography>
                        </Box>
                    )}
                </Box>
            </Box>

            {/* Content */}
            <Box sx={{ p: 2 }}>
                {/* Manufacturer Info */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                        src={requirement.manufacturer?.avatar}
                        sx={{
                            width: 36,
                            height: 36,
                            bgcolor: colors.sapGreen,
                            mr: 1.5,
                        }}
                    >
                        {requirement.manufacturer?.name?.[0] || <Business />}
                    </Avatar>
                    <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            {requirement.manufacturer?.name || 'Manufacturer'}
                        </Typography>
                        <Typography variant="caption" sx={{ color: colors.taupe }}>
                            {requirement.manufacturer?.company || 'Company Name'}
                        </Typography>
                    </Box>
                </Box>

                {/* Description */}
                <Typography
                    variant="body2"
                    sx={{
                        color: colors.taupe,
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {requirement.description}
                </Typography>

                {/* Details Grid */}
                <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Category sx={{ fontSize: 16, color: colors.sapGreen, mr: 0.5 }} />
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Category
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            {requirement.category}
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Inventory sx={{ fontSize: 16, color: colors.sapGreen, mr: 0.5 }} />
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Quantity
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            {requirement.quantity} {requirement.unit || 'kg'}
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <AttachMoney sx={{ fontSize: 16, color: colors.sapGreen, mr: 0.5 }} />
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Max Price
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            ₹{requirement.maxPrice || 0}/{requirement.unit || 'kg'}
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <LocationOn sx={{ fontSize: 16, color: colors.sapGreen, mr: 0.5 }} />
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Location
                            </Typography>
                        </Box>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 600,
                                color: colors.forestGreen,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {requirement.location?.address || requirement.location?.city || 'Remote'}
                        </Typography>
                    </Grid>
                </Grid>

                {/* Responses count */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 2,
                        p: 1.5,
                        backgroundColor: colors.sand,
                        borderRadius: 2,
                    }}
                >
                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                        {requirement.responses?.length || 0} responses received
                    </Typography>
                    {requirement.requiredBy && (
                        <Typography variant="caption" sx={{ color: colors.taupe }}>
                            Due: {format(new Date(requirement.requiredBy), 'MMM d, yyyy')}
                        </Typography>
                    )}
                </Box>

                <Divider sx={{ borderColor: colors.clay, mb: 2 }} />

                {/* Actions */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={() => onView(requirement._id)}
                        sx={{
                            flex: 1,
                            borderColor: colors.clay,
                            color: colors.forestGreen,
                            '&:hover': {
                                borderColor: colors.sapGreen,
                                backgroundColor: colors.sapGreenSubtle,
                            },
                        }}
                    >
                        <Visibility sx={{ fontSize: 16, mr: 0.5 }} />
                        View Details
                    </Button>
                    <Button
                        variant="contained"
                        size="small"
                        disabled={hasResponded || requirement.status !== 'active'}
                        onClick={() => onRespond(requirement)}
                        sx={{
                            flex: 1,
                            backgroundColor: colors.sapGreen,
                            '&:hover': {
                                backgroundColor: colors.forestGreen,
                            },
                            '&.Mui-disabled': {
                                backgroundColor: colors.clay,
                                color: colors.taupe,
                            },
                        }}
                    >
                        <Send sx={{ fontSize: 16, mr: 0.5 }} />
                        {hasResponded ? 'Responded' : 'Respond'}
                    </Button>
                </Box>
            </Box>
        </Paper>
    );
};

// Response Dialog Component
const ResponseDialog = ({ open, requirement, onClose, onSubmit, isSubmitting }) => {
    const [formData, setFormData] = useState({
        proposedPrice: '',
        proposedQuantity: '',
        message: '',
        availableFrom: '',
        qualityCertification: '',
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = () => {
        if (!formData.proposedPrice || !formData.proposedQuantity) {
            setError('Please provide proposed price and quantity');
            return;
        }
        if (!formData.message) {
            setError('Please add a message to the manufacturer');
            return;
        }
        onSubmit(formData);
    };

    React.useEffect(() => {
        if (!open) {
            setFormData({
                proposedPrice: '',
                proposedQuantity: '',
                message: '',
                availableFrom: '',
                qualityCertification: '',
            });
            setError('');
        }
    }, [open]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    backgroundColor: colors.sandLight,
                },
            }}
        >
            <DialogTitle
                sx={{
                    backgroundColor: colors.sapGreen,
                    color: 'white',
                    pb: 2,
                }}
            >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Respond to Requirement
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                    {requirement?.title}
                </Typography>
            </DialogTitle>

            <DialogContent sx={{ pt: 3 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                {/* Requirement Summary */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 2,
                        mb: 3,
                        backgroundColor: colors.sand,
                        borderRadius: 2,
                    }}
                >
                    <Typography variant="subtitle2" sx={{ color: colors.forestGreen, mb: 1 }}>
                        Requirement Summary
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Category
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {requirement?.category}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Quantity Needed
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {requirement?.quantity} {requirement?.unit || 'kg'}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Max Price
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                ₹{requirement?.maxPrice}/{requirement?.unit || 'kg'}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Required By
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {requirement?.requiredBy
                                    ? format(new Date(requirement.requiredBy), 'MMM d, yyyy')
                                    : 'Flexible'}
                            </Typography>
                        </Grid>
                    </Grid>
                </Paper>

                {/* Response Form */}
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Proposed Price"
                            name="proposedPrice"
                            type="number"
                            value={formData.proposedPrice}
                            onChange={handleChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">₹</InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        /{requirement?.unit || 'kg'}
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.warmWhite,
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Available Quantity"
                            name="proposedQuantity"
                            type="number"
                            value={formData.proposedQuantity}
                            onChange={handleChange}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        {requirement?.unit || 'kg'}
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.warmWhite,
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Available From"
                            name="availableFrom"
                            type="date"
                            value={formData.availableFrom}
                            onChange={handleChange}
                            InputLabelProps={{ shrink: true }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.warmWhite,
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Quality Certification (optional)"
                            name="qualityCertification"
                            value={formData.qualityCertification}
                            onChange={handleChange}
                            placeholder="e.g., ISO 9001"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.warmWhite,
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Message to Manufacturer"
                            name="message"
                            multiline
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your material quality, delivery capabilities, and why you're a good fit for this requirement..."
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.warmWhite,
                                },
                            }}
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 1 }}>
                <Button
                    variant="outlined"
                    onClick={onClose}
                    disabled={isSubmitting}
                    sx={{
                        borderColor: colors.clay,
                        color: colors.forestGreen,
                    }}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    sx={{
                        backgroundColor: colors.sapGreen,
                        '&:hover': { backgroundColor: colors.forestGreen },
                    }}
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Response'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

const AvailableRequirements = () => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [urgencyFilter, setUrgencyFilter] = useState('');
    const [respondDialog, setRespondDialog] = useState({ open: false, requirement: null });
    const [successMessage, setSuccessMessage] = useState('');

    const { data: requirementsData, isLoading, refetch } = useGetAvailableRequirementsQuery({
        category: categoryFilter || undefined,
        urgency: urgencyFilter || undefined,
    });

    const [respondToRequirement, { isLoading: isResponding }] = useRespondToRequirementMutation();

    const requirements = requirementsData?.results || requirementsData || [];

    // Filter requirements based on search
    const filteredRequirements = requirements.filter((req) => {
        if (!searchTerm) return true;
        const search = searchTerm.toLowerCase();
        return (
            req.title?.toLowerCase().includes(search) ||
            req.category?.toLowerCase().includes(search) ||
            req.description?.toLowerCase().includes(search) ||
            req.manufacturer?.name?.toLowerCase().includes(search)
        );
    });

    // Check if user has already responded
    const hasResponded = (requirement) => {
        return requirement.responses?.some(
            (response) => response.supplier?.toString() === user?._id || 
                         response.supplier?._id?.toString() === user?._id ||
                         response.supplier === user?._id
        );
    };

    const handleRespond = (requirement) => {
        setRespondDialog({ open: true, requirement });
    };

    const handleSubmitResponse = async (formData) => {
        try {
            // Map form data to backend expected fields
            const responseData = {
                message: formData.message,
                quotedPrice: parseFloat(formData.proposedPrice),
                availableQuantity: parseFloat(formData.proposedQuantity),
                proposedDelivery: formData.availableFrom || undefined,
            };

            await respondToRequirement({
                requirementId: respondDialog.requirement._id,
                responseData,
            }).unwrap();

            setRespondDialog({ open: false, requirement: null });
            setSuccessMessage('Your response has been submitted successfully!');
            refetch();
            setTimeout(() => setSuccessMessage(''), 5000);
        } catch (error) {
            console.error('Failed to submit response:', error);
        }
    };

    const handleView = (requirementId) => {
        navigate(`/requirements/${requirementId}`);
    };

    const categories = [
        'Plastic',
        'Metal',
        'Paper',
        'Glass',
        'E-waste',
        'Organic',
        'Textile',
        'Construction',
        'Rubber',
        'Other',
    ];

    if (isLoading) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Grid container spacing={3}>
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Grid item xs={12} sm={6} md={4} key={i}>
                            <Skeleton variant="rounded" height={400} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: colors.forestGreen, mb: 1 }}>
                    Available Requirements
                </Typography>
                <Typography variant="body1" sx={{ color: colors.taupe }}>
                    Browse manufacturer requirements and submit your proposals
                </Typography>
            </Box>

            {/* Success Message */}
            {successMessage && (
                <Alert
                    severity="success"
                    sx={{ mb: 3 }}
                    onClose={() => setSuccessMessage('')}
                >
                    {successMessage}
                </Alert>
            )}

            {/* Filters */}
            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mb: 4,
                    borderRadius: 3,
                    backgroundColor: colors.warmWhite,
                    border: `1px solid ${colors.clay}`,
                }}
            >
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={4}>
                        <TextField
                            fullWidth
                            placeholder="Search requirements..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{ color: colors.taupe }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: colors.sand,
                                    borderRadius: 2,
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={categoryFilter}
                                label="Category"
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                sx={{
                                    backgroundColor: colors.sand,
                                    borderRadius: 2,
                                }}
                            >
                                <MenuItem value="">All Categories</MenuItem>
                                {categories.map((cat) => (
                                    <MenuItem key={cat} value={cat}>
                                        {cat}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Urgency</InputLabel>
                            <Select
                                value={urgencyFilter}
                                label="Urgency"
                                onChange={(e) => setUrgencyFilter(e.target.value)}
                                sx={{
                                    backgroundColor: colors.sand,
                                    borderRadius: 2,
                                }}
                            >
                                <MenuItem value="">All Urgencies</MenuItem>
                                <MenuItem value="high">Urgent</MenuItem>
                                <MenuItem value="medium">Medium</MenuItem>
                                <MenuItem value="low">Flexible</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} md={2}>
                        <Typography variant="body2" sx={{ color: colors.taupe, textAlign: 'center' }}>
                            {filteredRequirements.length} requirements found
                        </Typography>
                    </Grid>
                </Grid>
            </Paper>

            {/* Requirements Grid */}
            {filteredRequirements.length === 0 ? (
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        textAlign: 'center',
                        borderRadius: 3,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    <Business sx={{ fontSize: 64, color: colors.clay, mb: 2 }} />
                    <Typography variant="h6" sx={{ color: colors.forestGreen, mb: 1 }}>
                        No Requirements Found
                    </Typography>
                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                        There are no open requirements matching your criteria. Check back later!
                    </Typography>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {filteredRequirements.map((requirement) => (
                        <Grid item xs={12} sm={6} lg={4} key={requirement._id}>
                            <RequirementCard
                                requirement={requirement}
                                onRespond={handleRespond}
                                onView={handleView}
                                hasResponded={hasResponded(requirement)}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Response Dialog */}
            <ResponseDialog
                open={respondDialog.open}
                requirement={respondDialog.requirement}
                onClose={() => setRespondDialog({ open: false, requirement: null })}
                onSubmit={handleSubmitResponse}
                isSubmitting={isResponding}
            />
        </Container>
    );
};

export default AvailableRequirements;
