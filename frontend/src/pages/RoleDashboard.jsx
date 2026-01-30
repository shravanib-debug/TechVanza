import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, Grid, Paper, Card, CardContent } from '@mui/material';
import GeneratorDashboard from '../components/dashboards/GeneratorDashboard';
import RecyclerDashboard from '../components/dashboards/RecyclerDashboard';
import ManufacturerDashboard from '../components/dashboards/ManufacturerDashboard';

const RoleDashboard = () => {
    const { user } = useSelector((state) => state.auth);

    const renderDashboard = () => {
        switch (user?.role) {
            case 'generator':
                return <GeneratorDashboard />;
            case 'recycler':
                return <RecyclerDashboard />;
            case 'manufacturer':
                return <ManufacturerDashboard />;
            default:
                return (
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h6" color="error">
                            Invalid user role. Please contact support.
                        </Typography>
                    </Paper>
                );
        }
    };

    return (
        <Box sx={{ flexGrow: 1, p: 3 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                {user?.role && `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard`}
            </Typography>
            {renderDashboard()}
        </Box>
    );
};

export default RoleDashboard;