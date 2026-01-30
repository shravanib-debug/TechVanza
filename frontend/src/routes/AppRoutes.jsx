import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { Navbar, Footer, Loader } from '../components/common';
import RoleBasedSidebar from '../components/common/RoleBasedSidebar';
import ProtectedRoute from './ProtectedRoute';
import { toggleSidebar } from '../redux/slices/uiSlice';

// Lazy load pages
const LandingPage = lazy(() => import('../pages/LandingPage'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const RoleDashboard = lazy(() => import('../pages/RoleDashboard'));
const Listings = lazy(() => import('../pages/Listings'));
const CreateListing = lazy(() => import('../pages/CreateListing'));
const ListingDetails = lazy(() => import('../pages/ListingDetails'));
const PostRequirement = lazy(() => import('../pages/PostRequirement'));
const Profile = lazy(() => import('../pages/Profile'));
const Wallet = lazy(() => import('../pages/Wallet'));
const Messages = lazy(() => import('../pages/Messages'));
const Settings = lazy(() => import('../pages/Settings'));
const AdminPanel = lazy(() => import('../pages/AdminPanel'));
const NotFound = lazy(() => import('../pages/NotFound'));
// New pages for complete functionality
const MyOrders = lazy(() => import('../pages/MyOrders'));
const OrderDetails = lazy(() => import('../pages/OrderDetails'));
const Notifications = lazy(() => import('../pages/Notifications'));
const RequirementDetails = lazy(() => import('../pages/RequirementDetails'));
const MyListings = lazy(() => import('../pages/MyListings'));
const MyRequirements = lazy(() => import('../pages/MyRequirements'));
const ListingAnalytics = lazy(() => import('../pages/ListingAnalytics'));
const AvailableRequirements = lazy(() => import('../pages/AvailableRequirements'));
const ProcessingQueue = lazy(() => import('../pages/ProcessingQueue'));
const SourcingAnalytics = lazy(() => import('../pages/SourcingAnalytics'));
const WasteJourney = lazy(() => import('../pages/WasteJourney'));

// Public Layout (without sidebar)
const PublicLayout = ({ children }) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
            {children}
        </Box>
        <Footer />
    </Box>
);

// Authenticated Layout (with role-based sidebar)
const AuthenticatedLayout = ({ children }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const dispatch = useDispatch();
    const { isAuthenticated } = useSelector((state) => state.auth);
    const { sidebarOpen } = useSelector((state) => state.ui);

    const handleSidebarClose = () => {
        dispatch(toggleSidebar());
    };

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <Box sx={{ display: 'flex', flexGrow: 1 }}>
                <RoleBasedSidebar 
                    open={isMobile ? sidebarOpen : true} 
                    onClose={handleSidebarClose} 
                />
                <Box 
                    component="main" 
                    sx={{ 
                        flexGrow: 1, 
                        p: 3,
                        ml: isMobile ? 0 : '240px',
                        transition: theme.transitions.create(['margin'], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        })
                    }}
                >
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

const AppRoutes = () => {
    return (
        <Suspense fallback={<Loader fullScreen />}>
            <Routes>
                {/* Landing Page - No Layout */}
                <Route path="/" element={<LandingPage />} />

                {/* Public Routes */}
                <Route
                    path="/login"
                    element={
                        <PublicLayout>
                            <Login />
                        </PublicLayout>
                    }
                />
                <Route
                    path="/register"
                    element={
                        <PublicLayout>
                            <Register />
                        </PublicLayout>
                    }
                />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/dashboard"
                        element={
                            <AuthenticatedLayout>
                                <RoleDashboard />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/listings"
                        element={
                            <AuthenticatedLayout>
                                <Listings />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/listings/:id"
                        element={
                            <AuthenticatedLayout>
                                <ListingDetails />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/create-listing"
                        element={
                            <AuthenticatedLayout>
                                <CreateListing />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/marketplace"
                        element={
                            <AuthenticatedLayout>
                                <Listings />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/post-requirement"
                        element={
                            <AuthenticatedLayout>
                                <PostRequirement />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <AuthenticatedLayout>
                                <Profile />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/wallet"
                        element={
                            <AuthenticatedLayout>
                                <Wallet />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/messages"
                        element={
                            <AuthenticatedLayout>
                                <Messages />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/messages/:conversationId"
                        element={
                            <AuthenticatedLayout>
                                <Messages />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/settings"
                        element={
                            <AuthenticatedLayout>
                                <Settings />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <AuthenticatedLayout>
                                <AdminPanel />
                            </AuthenticatedLayout>
                        }
                    />
                    {/* New Routes */}
                    <Route
                        path="/my-orders"
                        element={
                            <AuthenticatedLayout>
                                <MyOrders />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/orders/:id"
                        element={
                            <AuthenticatedLayout>
                                <OrderDetails />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/notifications"
                        element={
                            <AuthenticatedLayout>
                                <Notifications />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/requirements/:id"
                        element={
                            <AuthenticatedLayout>
                                <RequirementDetails />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/my-listings"
                        element={
                            <AuthenticatedLayout>
                                <MyListings />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/my-requirements"
                        element={
                            <AuthenticatedLayout>
                                <MyRequirements />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/analytics"
                        element={
                            <AuthenticatedLayout>
                                <ListingAnalytics />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/available-requirements"
                        element={
                            <AuthenticatedLayout>
                                <AvailableRequirements />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/processing-queue"
                        element={
                            <AuthenticatedLayout>
                                <ProcessingQueue />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/sourcing-analytics"
                        element={
                            <AuthenticatedLayout>
                                <SourcingAnalytics />
                            </AuthenticatedLayout>
                        }
                    />
                    <Route
                        path="/waste-journey"
                        element={
                            <AuthenticatedLayout>
                                <WasteJourney />
                            </AuthenticatedLayout>
                        }
                    />
                </Route>

                {/* 404 Route */}
                <Route
                    path="*"
                    element={
                        <PublicLayout>
                            <NotFound />
                        </PublicLayout>
                    }
                />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
