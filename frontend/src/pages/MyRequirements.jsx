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
    Divider,
    Tabs,
    Tab,
    IconButton,
    Menu,
    MenuItem,
} from '@mui/material';
import {
    Assignment,
    Add,
    MoreVert,
    Visibility,
    Edit,
    Delete,
    Schedule,
    CheckCircle,
    Cancel,
    Category,
    LocationOn,
    AttachMoney,
} from '@mui/icons-material';
import { useGetMyRequirementsQuery } from '../redux/api/requirementApi';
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
    active: { color: colors.sapGreen, bg: colors.sapGreenSubtle, icon: CheckCircle, label: 'Active' },
    pending: { color: '#F59E0B', bg: '#FEF3C7', icon: Schedule, label: 'Pending' },
    fulfilled: { color: '#3B82F6', bg: '#DBEAFE', icon: CheckCircle, label: 'Fulfilled' },
    closed: { color: colors.taupe, bg: colors.sand, icon: Cancel, label: 'Closed' },
};

const RequirementCard = ({ requirement, onView }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const status = statusConfig[requirement.status] || statusConfig.active;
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
                        sx={{
                            width: 48,
                            height: 48,
                            backgroundColor: colors.sapGreenSubtle,
                            color: colors.sapGreen,
                        }}
                    >
                        <Assignment />
                    </Avatar>
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            {requirement.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                            {new Date(requirement.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                            })}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
                    <IconButton
                        size="small"
                        onClick={(e) => setAnchorEl(e.currentTarget)}
                        sx={{ color: colors.taupe }}
                    >
                        <MoreVert />
                    </IconButton>
                </Box>
            </Box>

            <Divider sx={{ my: 2, borderColor: colors.clay }} />

            <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Category sx={{ fontSize: 18, color: colors.sapGreen }} />
                        <Box>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Category
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                                {requirement.category}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Assignment sx={{ fontSize: 18, color: colors.sapGreen }} />
                        <Box>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Quantity
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                                {requirement.quantity} {requirement.unit}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AttachMoney sx={{ fontSize: 18, color: colors.sapGreen }} />
                        <Box>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Budget
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                                ₹{requirement.budget?.min}-{requirement.budget?.max}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocationOn sx={{ fontSize: 18, color: colors.sapGreen }} />
                        <Box>
                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                Location
                            </Typography>
                            <Typography variant="body2" sx={{ color: colors.forestGreen, fontWeight: 500 }}>
                                {requirement.location?.address?.split(',')[0] || 'N/A'}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                        label={`${requirement.responses?.length || 0} Responses`}
                        size="small"
                        sx={{
                            backgroundColor: requirement.responses?.length > 0 ? colors.sapGreenSubtle : colors.sand,
                            color: requirement.responses?.length > 0 ? colors.sapGreen : colors.taupe,
                            fontWeight: 600,
                        }}
                    />
                </Box>
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => onView(requirement._id)}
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
                    View Responses
                </Button>
            </Box>

            {/* Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    },
                }}
            >
                <MenuItem onClick={() => { onView(requirement._id); setAnchorEl(null); }}>
                    <Visibility sx={{ fontSize: 18, mr: 1, color: colors.sapGreen }} />
                    View Details
                </MenuItem>
                <MenuItem onClick={() => setAnchorEl(null)}>
                    <Edit sx={{ fontSize: 18, mr: 1, color: '#3B82F6' }} />
                    Edit
                </MenuItem>
                <MenuItem
                    onClick={() => setAnchorEl(null)}
                    sx={{ color: '#EF4444' }}
                >
                    <Delete sx={{ fontSize: 18, mr: 1 }} />
                    Delete
                </MenuItem>
            </Menu>
        </Paper>
    );
};

// Mock data for demonstration (with valid-looking ObjectIds for testing)
const mockRequirements = [
    {
        _id: '507f1f77bcf86cd799439011',
        title: 'Recycled PET Pellets',
        category: 'Plastics',
        materialType: 'PET',
        quantity: 5000,
        unit: 'kg',
        budget: { min: 40, max: 60 },
        location: { address: 'Mumbai, Maharashtra' },
        status: 'active',
        responses: [{ id: 1 }, { id: 2 }],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    },
    {
        _id: '507f1f77bcf86cd799439012',
        title: 'Recycled HDPE Granules',
        category: 'Plastics',
        materialType: 'HDPE',
        quantity: 2000,
        unit: 'kg',
        budget: { min: 35, max: 50 },
        location: { address: 'Pune, Maharashtra' },
        status: 'pending',
        responses: [],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
];

const MyRequirements = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);

    const { data: requirementsData, isLoading } = useGetMyRequirementsQuery({});

    // Safely extract array from API response
    const getRequirementsArray = (data) => {
        if (!data) return mockRequirements;
        if (Array.isArray(data)) return data;
        if (Array.isArray(data.requirements)) return data.requirements;
        if (Array.isArray(data.data)) return data.data;
        return mockRequirements;
    };
    
    const requirements = getRequirementsArray(requirementsData);

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const filterRequirements = (reqs, filter) => {
        if (!reqs) return [];
        switch (filter) {
            case 1:
                return reqs.filter(r => r.status === 'active');
            case 2:
                return reqs.filter(r => r.status === 'fulfilled');
            case 3:
                return reqs.filter(r => r.status === 'closed');
            default:
                return reqs;
        }
    };

    const filteredRequirements = filterRequirements(requirements, tabValue);

    if (isLoading) return <Loader fullScreen />;

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                    <Box>
                        <Typography
                            variant="h4"
                            sx={{
                                color: colors.forestGreen,
                                fontWeight: 700,
                                mb: 0.5,
                            }}
                        >
                            My Requirements
                        </Typography>
                        <Typography sx={{ color: colors.taupe }}>
                            Manage your material requirements
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/post-requirement')}
                        sx={{
                            backgroundColor: colors.sapGreen,
                            textTransform: 'none',
                            px: 3,
                            '&:hover': { backgroundColor: colors.sapGreenLight },
                        }}
                    >
                        Post Requirement
                    </Button>
                </Box>

                {/* Tabs */}
                <Paper
                    elevation={0}
                    sx={{
                        mb: 3,
                        borderRadius: 3,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                    }}
                >
                    <Tabs
                        value={tabValue}
                        onChange={handleTabChange}
                        sx={{
                            '& .MuiTab-root': {
                                textTransform: 'none',
                                fontWeight: 600,
                                color: colors.taupe,
                                '&.Mui-selected': { color: colors.sapGreen },
                            },
                            '& .MuiTabs-indicator': {
                                backgroundColor: colors.sapGreen,
                            },
                        }}
                    >
                        <Tab label={`All (${requirements.length})`} />
                        <Tab label="Active" />
                        <Tab label="Fulfilled" />
                        <Tab label="Closed" />
                    </Tabs>
                </Paper>

                {/* Requirements List */}
                {filteredRequirements.length === 0 ? (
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
                        <Assignment sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                        <Typography
                            variant="h6"
                            sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                        >
                            No requirements found
                        </Typography>
                        <Typography sx={{ color: colors.taupe, mb: 3 }}>
                            {tabValue === 0
                                ? "You haven't posted any requirements yet."
                                : "No requirements in this category."}
                        </Typography>
                        <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={() => navigate('/post-requirement')}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Post Requirement
                        </Button>
                    </Paper>
                ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {filteredRequirements.map((requirement) => (
                            <RequirementCard
                                key={requirement._id}
                                requirement={requirement}
                                onView={(id) => navigate(`/requirements/${id}`)}
                            />
                        ))}
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default MyRequirements;
