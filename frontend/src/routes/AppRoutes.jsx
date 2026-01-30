import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { Navbar, Footer, Loader } from '../components/common';
import ProtectedRoute from './ProtectedRoute';

// Lazy load pages
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Listings = lazy(() => import('../pages/Listings'));
const CreateListing = lazy(() => import('../pages/CreateListing'));
const ListingDetails = lazy(() => import('../pages/ListingDetails'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Layout wrapper
const MainLayout = ({ children }) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
            {children}
        </Box>
        <Footer />
    </Box>
);

const AppRoutes = () => {
    return (
        <Suspense fallback={<Loader fullScreen />}>
            <Routes>
                {/* Public Routes */}
                <Route
                    path="/login"
                    element={
                        <MainLayout>
                            <Login />
                        </MainLayout>
                    }
                />
                <Route
                    path="/register"
                    element={
                        <MainLayout>
                            <Register />
                        </MainLayout>
                    }
                />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/"
                        element={
                            <MainLayout>
                                <Dashboard />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/dashboard"
                        element={<Navigate to="/" replace />}
                    />
                    <Route
                        path="/listings"
                        element={
                            <MainLayout>
                                <Listings />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/listings/:id"
                        element={
                            <MainLayout>
                                <ListingDetails />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/listings/new"
                        element={
                            <MainLayout>
                                <CreateListing />
                            </MainLayout>
                        }
                    />
                </Route>

                {/* 404 Route */}
                <Route
                    path="*"
                    element={
                        <MainLayout>
                            <NotFound />
                        </MainLayout>
                    }
                />
            </Routes>
        </Suspense >
    );
};

export default AppRoutes;
