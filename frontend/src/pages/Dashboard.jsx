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
} from '@mui/material';
import { useSelector } from 'react-redux';
import { Card, Button, Loader } from '../components/common';
import AddIcon from '@mui/icons-material/Add';
import { Link as RouterLink } from 'react-router-dom';
import { useGetListingsQuery } from '../redux/api/listingApi';

const Dashboard = () => {
    const theme = useTheme();
    const { user } = useSelector((state) => state.auth);
    const [tabValue, setTabValue] = useState(0);

    // Example query - fetching listings. In a real dashboard, we'd fetch user specific data
    const { data: listings, isLoading } = useGetListingsQuery({});

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    if (isLoading) return <Loader />;

    return (
        <Container maxWidth="lg">
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" gutterBottom>
                        Welcome back, {user?.name}!
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        {user?.role && `Role: ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}`}
                    </Typography>
                </Box>
                <Button
                    component={RouterLink}
                    to="/listings/new"
                    variant="contained"
                    startIcon={<AddIcon />}
                >
                    New Listing
                </Button>
            </Box>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="primary">0</Typography>
                        <Typography variant="body2" color="text.secondary">Active Listings</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="secondary">0</Typography>
                        <Typography variant="body2" color="text.secondary">Pending Orders</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="success.main">₹0</Typography>
                        <Typography variant="body2" color="text.secondary">Total Earnings</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h4" color="warning.main">0</Typography>
                        <Typography variant="body2" color="text.secondary">Messages</Typography>
                    </Paper>
                </Grid>
            </Grid>

            <Paper sx={{ width: '100%', mb: 2 }}>
                <Tabs
                    value={tabValue}
                    onChange={handleTabChange}
                    indicatorColor="primary"
                    textColor="primary"
                    centered
                >
                    <Tab label="Recent Activity" />
                    <Tab label="My Listings" />
                    <Tab label="Transactions" />
                </Tabs>

                <Box sx={{ p: 3 }}>
                    {tabValue === 0 && (
                        <Typography color="text.secondary" align="center">
                            No recent activity to show.
                        </Typography>
                    )}
                    {tabValue === 1 && (
                        <Grid container spacing={2}>
                            {/* Placeholder for listings list */}
                            <Typography width="100%" align="center" color="text.secondary">
                                You haven't posted any listings yet.
                            </Typography>
                        </Grid>
                    )}
                    {tabValue === 2 && (
                        <Typography color="text.secondary" align="center">
                            No transactions found.
                        </Typography>
                    )}
                </Box>
            </Paper>
        </Container>
    );
};

export default Dashboard;
