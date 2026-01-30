import React, { useState } from 'react';
import {
    Container,
    Grid,
    Typography,
    Box,
    Paper,
    Tabs,
    Tab,
    useTheme,
    Avatar,
    LinearProgress,
    Divider,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { Card, Button, Loader } from '../components/common';
import AddIcon from '@mui/icons-material/Add';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InventoryIcon from '@mui/icons-material/Inventory';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import RecyclingIcon from '@mui/icons-material/Recycling';
import { Link as RouterLink } from 'react-router-dom';
import { useGetListingsQuery } from '../redux/api/listingApi';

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

const StatCard = ({ icon, value, label, color, trend }) => (
    <Paper
        elevation={0}
        sx={{
            p: 3,
            borderRadius: 4,
            backgroundColor: colors.warmWhite,
            border: `1px solid ${colors.clay}`,
            transition: 'all 0.2s ease',
            '&:hover': {
                boxShadow: '0 8px 24px rgba(44, 56, 48, 0.08)',
                transform: 'translateY(-2px)',
            },
        }}
    >
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <Box>
                <Typography 
                    variant="h3" 
                    sx={{ 
                        fontWeight: 700, 
                        color: color || colors.forestGreen,
                        mb: 0.5,
                    }}
                >
                    {value}
                </Typography>
                <Typography 
                    variant="body2" 
                    sx={{ color: colors.taupe, fontWeight: 500 }}
                >
                    {label}
                </Typography>
            </Box>
            <Avatar
                sx={{
                    width: 48,
                    height: 48,
                    backgroundColor: colors.sapGreenSubtle,
                    color: colors.sapGreen,
                }}
            >
                {icon}
            </Avatar>
        </Box>
        {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 0.5 }}>
                <TrendingUpIcon sx={{ fontSize: 16, color: colors.sapGreen }} />
                <Typography variant="caption" sx={{ color: colors.sapGreen, fontWeight: 600 }}>
                    {trend}
                </Typography>
            </Box>
        )}
    </Paper>
);

const Dashboard = () => {
    const theme = useTheme();
    const { user } = useSelector((state) => state.auth);
    const [tabValue, setTabValue] = useState(0);

    const { data: listings, isLoading } = useGetListingsQuery({});

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    if (isLoading) return <Loader />;

    const getRoleColor = (role) => {
        switch (role) {
            case 'generator': return '#5B8C5A';
            case 'recycler': return '#4A90A4';
            case 'manufacturer': return '#8B6F47';
            default: return colors.sapGreen;
        }
    };

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Header Section */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        mb: 4,
                        borderRadius: 4,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                        background: `linear-gradient(135deg, ${colors.warmWhite} 0%, ${colors.sandLight} 100%)`,
                    }}
                >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Avatar
                                sx={{
                                    width: 72,
                                    height: 72,
                                    backgroundColor: colors.sapGreenSubtle,
                                    color: colors.sapGreen,
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                    border: `3px solid ${colors.sapGreen}`,
                                }}
                            >
                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                            </Avatar>
                            <Box>
                                <Typography 
                                    variant="h4" 
                                    sx={{ 
                                        fontWeight: 700, 
                                        color: colors.forestGreen,
                                        mb: 0.5,
                                    }}
                                >
                                    Welcome back, {user?.name || 'User'}!
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box
                                        sx={{
                                            px: 1.5,
                                            py: 0.5,
                                            borderRadius: 2,
                                            backgroundColor: `${getRoleColor(user?.role)}15`,
                                            border: `1px solid ${getRoleColor(user?.role)}40`,
                                        }}
                                    >
                                        <Typography 
                                            variant="body2" 
                                            sx={{ 
                                                color: getRoleColor(user?.role),
                                                fontWeight: 600,
                                                textTransform: 'capitalize',
                                            }}
                                        >
                                            {user?.role || 'Member'}
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                                        • Joined the circular economy
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                        <Button
                            component={RouterLink}
                            to="/listings/new"
                            variant="contained"
                            startIcon={<AddIcon />}
                            sx={{
                                px: 3,
                                py: 1.5,
                                borderRadius: 3,
                                textTransform: 'none',
                                fontWeight: 600,
                                backgroundColor: colors.sapGreen,
                                '&:hover': {
                                    backgroundColor: colors.sapGreenLight,
                                },
                            }}
                        >
                            Create New Listing
                        </Button>
                    </Box>
                </Paper>

                {/* Stats Grid */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            icon={<InventoryIcon />}
                            value="0"
                            label="Active Listings"
                            color={colors.sapGreen}
                            trend="+0% this week"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            icon={<PendingActionsIcon />}
                            value="0"
                            label="Pending Orders"
                            color={colors.sageGreen}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            icon={<AccountBalanceWalletIcon />}
                            value="₹0"
                            label="Total Earnings"
                            color={colors.forestGreen}
                            trend="+0% this month"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            icon={<ChatBubbleOutlineIcon />}
                            value="0"
                            label="Messages"
                            color={colors.taupe}
                        />
                    </Grid>
                </Grid>

                {/* Tabs Section */}
                <Paper
                    elevation={0}
                    sx={{
                        borderRadius: 4,
                        backgroundColor: colors.warmWhite,
                        border: `1px solid ${colors.clay}`,
                        overflow: 'hidden',
                    }}
                >
                    <Box sx={{ borderBottom: `1px solid ${colors.clay}` }}>
                        <Tabs
                            value={tabValue}
                            onChange={handleTabChange}
                            sx={{
                                '& .MuiTab-root': {
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    color: colors.taupe,
                                    py: 2,
                                    '&.Mui-selected': {
                                        color: colors.sapGreen,
                                    },
                                },
                                '& .MuiTabs-indicator': {
                                    backgroundColor: colors.sapGreen,
                                    height: 3,
                                    borderRadius: '3px 3px 0 0',
                                },
                            }}
                            centered
                        >
                            <Tab label="Recent Activity" />
                            <Tab label="My Listings" />
                            <Tab label="Transactions" />
                        </Tabs>
                    </Box>

                    <Box sx={{ p: 4 }}>
                        {tabValue === 0 && (
                            <Box sx={{ textAlign: 'center', py: 6 }}>
                                <RecyclingIcon sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                                <Typography 
                                    variant="h6" 
                                    sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                                >
                                    No recent activity
                                </Typography>
                                <Typography sx={{ color: colors.taupe }}>
                                    Start by creating your first listing or browsing the marketplace.
                                </Typography>
                            </Box>
                        )}
                        {tabValue === 1 && (
                            <Box sx={{ textAlign: 'center', py: 6 }}>
                                <InventoryIcon sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                                <Typography 
                                    variant="h6" 
                                    sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                                >
                                    No listings yet
                                </Typography>
                                <Typography sx={{ color: colors.taupe, mb: 3 }}>
                                    You haven't posted any listings yet. Start contributing to the circular economy!
                                </Typography>
                                <Button
                                    component={RouterLink}
                                    to="/listings/new"
                                    variant="outlined"
                                    sx={{
                                        borderColor: colors.sapGreen,
                                        color: colors.sapGreen,
                                        '&:hover': {
                                            borderColor: colors.sapGreenLight,
                                            backgroundColor: colors.sapGreenSubtle,
                                        },
                                    }}
                                >
                                    Create Your First Listing
                                </Button>
                            </Box>
                        )}
                        {tabValue === 2 && (
                            <Box sx={{ textAlign: 'center', py: 6 }}>
                                <AccountBalanceWalletIcon sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                                <Typography 
                                    variant="h6" 
                                    sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                                >
                                    No transactions found
                                </Typography>
                                <Typography sx={{ color: colors.taupe }}>
                                    Your transaction history will appear here once you start trading.
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Dashboard;
