import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
    AppBar,
    Box,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Avatar,
    Menu,
    MenuItem,
    Badge,
    useTheme,
    useMediaQuery,
    Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';

import { logout } from '../../redux/slices/authSlice';
import { toggleSidebar } from '../../redux/slices/uiSlice';

/**
 * Top Navigation Bar Component - Earth Theme
 */
function Navbar() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const { unreadCount } = useSelector((state) => state.notifications);

    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        dispatch(logout());
        handleMenuClose();
        navigate('/login');
    };

    const handleProfile = () => {
        handleMenuClose();
        navigate('/profile');
    };

    return (
        <AppBar 
            position="sticky" 
            elevation={0}
            sx={{
                backgroundColor: 'background.paper',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Toolbar sx={{ px: { xs: 2, md: 3 } }}>
                {isAuthenticated && isMobile && (
                    <IconButton
                        edge="start"
                        onClick={() => dispatch(toggleSidebar())}
                        sx={{ 
                            mr: 2,
                            color: 'text.primary',
                            '&:hover': {
                                backgroundColor: 'action.hover',
                            }
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                )}

                {/* Logo */}
                <Box 
                    component={RouterLink} 
                    to={isAuthenticated ? '/dashboard' : '/'}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        textDecoration: 'none',
                        flexGrow: isMobile ? 1 : 0,
                    }}
                >
                    <Box
                        sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #4A7C59 0%, #3A6347 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 8px rgba(74, 124, 89, 0.25)',
                        }}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                        </svg>
                    </Box>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            letterSpacing: '-0.01em',
                            display: { xs: 'none', sm: 'block' }
                        }}
                    >
                        TechVanza
                    </Typography>
                </Box>

                <Box sx={{ flexGrow: 1 }} />

                {isAuthenticated ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {/* Notifications */}
                        <IconButton 
                            component={RouterLink} 
                            to="/notifications"
                            sx={{ 
                                color: 'text.secondary',
                                '&:hover': {
                                    color: 'primary.main',
                                    backgroundColor: 'action.hover',
                                }
                            }}
                        >
                            <Badge 
                                badgeContent={unreadCount} 
                                color="error"
                                sx={{
                                    '& .MuiBadge-badge': {
                                        backgroundColor: '#B85C5C',
                                    }
                                }}
                            >
                                <NotificationsIcon />
                            </Badge>
                        </IconButton>

                        {/* User Menu */}
                        <IconButton 
                            onClick={handleMenuOpen}
                            sx={{
                                p: 0.5,
                                border: '2px solid transparent',
                                '&:hover': {
                                    borderColor: 'primary.light',
                                }
                            }}
                        >
                            {user?.avatar ? (
                                <Avatar 
                                    src={user.avatar} 
                                    alt={user.name} 
                                    sx={{ 
                                        width: 36, 
                                        height: 36,
                                        border: '2px solid',
                                        borderColor: 'primary.light',
                                    }} 
                                />
                            ) : (
                                <Avatar 
                                    sx={{ 
                                        width: 36, 
                                        height: 36,
                                        backgroundColor: 'primary.main',
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                    }}
                                >
                                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                </Avatar>
                            )}
                        </IconButton>

                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleMenuClose}
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                            PaperProps={{
                                sx: {
                                    mt: 1,
                                    minWidth: 200,
                                }
                            }}
                        >
                            <Box sx={{ px: 2, py: 1.5 }}>
                                <Typography variant="subtitle2" fontWeight={600}>
                                    {user?.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {user?.email}
                                </Typography>
                            </Box>
                            <Divider />
                            <MenuItem onClick={handleProfile} sx={{ gap: 1.5 }}>
                                <PersonIcon fontSize="small" />
                                Profile
                            </MenuItem>
                            <MenuItem 
                                component={RouterLink} 
                                to="/settings" 
                                onClick={handleMenuClose}
                                sx={{ gap: 1.5 }}
                            >
                                <SettingsIcon fontSize="small" />
                                Settings
                            </MenuItem>
                            <Divider />
                            <MenuItem 
                                onClick={handleLogout}
                                sx={{ 
                                    gap: 1.5,
                                    color: 'error.main',
                                }}
                            >
                                <LogoutIcon fontSize="small" />
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>
                ) : (
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button 
                            component={RouterLink} 
                            to="/login"
                            sx={{ 
                                color: 'text.primary',
                                fontWeight: 500,
                                '&:hover': {
                                    backgroundColor: 'action.hover',
                                }
                            }}
                        >
                            Login
                        </Button>
                        <Button 
                            variant="contained" 
                            component={RouterLink} 
                            to="/register"
                        >
                            Get Started
                        </Button>
                    </Box>
                )}
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
