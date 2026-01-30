import React from 'react';
import { useSelector } from 'react-redux';
import { Box, CircularProgress } from '@mui/material';

import ErrorBoundary from './components/common/ErrorBoundary';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Toast from './components/common/Toast';

/**
 * Root Application Component
 * Handles global layout, routing, and error boundaries
 */
function App() {
    const { loading } = useSelector((state) => state.ui);

    return (
        <ErrorBoundary>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                }}
            >
                <Navbar />

                <Box component="main" sx={{ flexGrow: 1 }}>
                    {loading ? (
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '100%',
                                minHeight: '400px',
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    ) : (
                        <AppRoutes />
                    )}
                </Box>

                <Footer />
                <Toast />
            </Box>
        </ErrorBoundary>
    );
}

export default App;
