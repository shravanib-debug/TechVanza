import React from 'react';
import { useSelector } from 'react-redux';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Typography,
    useTheme,
    useMediaQuery,
    Chip,
    alpha
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Dashboard as DashboardIcon,
    Add as AddIcon,
    Inventory as InventoryIcon,
    ShoppingCart as ShoppingCartIcon,
    Assignment as AssignmentIcon,
    RecyclingOutlined as RecyclingIcon,
    Business as BusinessIcon,
    TrendingUp as TrendingUpIcon,
    LocalShipping as LocalShippingIcon,
    Notifications as NotificationsIcon,
    Receipt as ReceiptIcon,
} from '@mui/icons-material';

const DRAWER_WIDTH = 260;

// Earth theme colors
const earthColors = {
    sapGreen: '#4A7C59',
    sageGreen: '#87A889',
    forestGreen: '#2D4739',
    sand: '#F5F0E8',
    sandLight: '#FAF7F2',
    clay: '#E6DDD0',
    clayDark: '#D4C8B8',
    taupe: '#8A7F71',
};

// Navigation items for different roles
const getNavigationItems = (userRole) => {
    const commonItems = [
        {
            text: 'Dashboard',
            icon: <DashboardIcon />,
            path: '/dashboard',
            roles: ['generator', 'recycler', 'manufacturer', 'admin']
        },
        {
            text: 'My Orders',
            icon: <ReceiptIcon />,
            path: '/my-orders',
            roles: ['generator', 'recycler', 'manufacturer', 'admin']
        },
        {
            text: 'Notifications',
            icon: <NotificationsIcon />,
            path: '/notifications',
            roles: ['generator', 'recycler', 'manufacturer', 'admin']
        }
    ];

    const roleSpecificItems = {
        generator: [
            {
                text: 'Add Waste Listing',
                icon: <AddIcon />,
                path: '/create-listing',
                roles: ['generator']
            },
            {
                text: 'My Waste Listings',
                icon: <RecyclingIcon />,
                path: '/my-listings',
                roles: ['generator']
            },
            {
                text: 'Waste Journey',
                icon: <LocalShippingIcon />,
                path: '/waste-journey',
                roles: ['generator'],
                badge: 'NEW'
            },
            {
                text: 'Browse Requirements',
                icon: <AssignmentIcon />,
                path: '/available-requirements',
                roles: ['generator']
            },
            {
                text: 'Market Analytics',
                icon: <TrendingUpIcon />,
                path: '/analytics',
                roles: ['generator']
            }
        ],
        recycler: [
            {
                text: 'Browse Waste',
                icon: <ShoppingCartIcon />,
                path: '/marketplace',
                roles: ['recycler']
            },
            {
                text: 'Add Recycled Product',
                icon: <AddIcon />,
                path: '/create-listing',
                roles: ['recycler']
            },
            {
                text: 'My Listings',
                icon: <InventoryIcon />,
                path: '/my-listings',
                roles: ['recycler']
            },
            {
                text: 'Processing Queue',
                icon: <LocalShippingIcon />,
                path: '/processing-queue',
                roles: ['recycler']
            },
            {
                text: 'Browse Requirements',
                icon: <AssignmentIcon />,
                path: '/available-requirements',
                roles: ['recycler']
            },
            {
                text: 'Market Analytics',
                icon: <TrendingUpIcon />,
                path: '/analytics',
                roles: ['recycler']
            }
        ],
        manufacturer: [
            {
                text: 'Browse Materials',
                icon: <ShoppingCartIcon />,
                path: '/marketplace',
                roles: ['manufacturer']
            },
            {
                text: 'Post Requirement',
                icon: <AssignmentIcon />,
                path: '/post-requirement',
                roles: ['manufacturer']
            },
            {
                text: 'My Requirements',
                icon: <BusinessIcon />,
                path: '/my-requirements',
                roles: ['manufacturer']
            },
            {
                text: 'My Orders',
                icon: <ReceiptIcon />,
                path: '/my-orders',
                roles: ['manufacturer']
            },
            {
                text: 'Sourcing Analytics',
                icon: <TrendingUpIcon />,
                path: '/sourcing-analytics',
                roles: ['manufacturer']
            }
        ]
    };

    return [...commonItems, ...(roleSpecificItems[userRole] || [])];
};

const RoleBasedSidebar = ({ open, onClose }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const navigationItems = getNavigationItems(user?.role);

    const handleNavigation = (path) => {
        navigate(path);
        if (isMobile) {
            onClose();
        }
    };

    const getRoleStyles = (role) => {
        switch (role) {
            case 'generator':
                return {
                    color: earthColors.sapGreen,
                    bgColor: alpha(earthColors.sapGreen, 0.1),
                    label: 'Waste Generator',
                    description: 'Turn waste into opportunity'
                };
            case 'recycler':
                return {
                    color: earthColors.sageGreen,
                    bgColor: alpha(earthColors.sageGreen, 0.15),
                    label: 'Recycler',
                    description: 'Transform waste into value'
                };
            case 'manufacturer':
                return {
                    color: earthColors.forestGreen,
                    bgColor: alpha(earthColors.forestGreen, 0.1),
                    label: 'Manufacturer',
                    description: 'Source sustainable materials'
                };
            default:
                return {
                    color: earthColors.taupe,
                    bgColor: alpha(earthColors.taupe, 0.1),
                    label: 'User',
                    description: 'Welcome to TechVanza'
                };
        }
    };

    const roleStyle = getRoleStyles(user?.role);

    const drawerContent = (
        <Box sx={{ 
            width: DRAWER_WIDTH, 
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: earthColors.sandLight,
        }}>
            {/* User Role Header */}
            <Box sx={{ 
                p: 3, 
                background: `linear-gradient(135deg, ${earthColors.sand} 0%, ${earthColors.clay} 100%)`,
                borderBottom: `1px solid ${earthColors.clayDark}`,
            }}>
                <Typography 
                    variant="h6" 
                    noWrap
                    sx={{ 
                        fontWeight: 700,
                        color: earthColors.forestGreen,
                        mb: 1.5,
                    }}
                >
                    {user?.name}
                </Typography>
                <Chip
                    label={roleStyle.label}
                    size="small"
                    sx={{ 
                        backgroundColor: roleStyle.bgColor,
                        color: roleStyle.color,
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        borderRadius: '6px',
                        mb: 1,
                    }}
                />
                <Typography 
                    variant="caption" 
                    sx={{ 
                        display: 'block',
                        color: earthColors.taupe,
                        mt: 0.5,
                    }}
                >
                    {roleStyle.description}
                </Typography>
            </Box>

            {/* Navigation Items */}
            <Box sx={{ flexGrow: 1, py: 2, px: 1 }}>
                <Typography
                    variant="overline"
                    sx={{
                        px: 2,
                        py: 1,
                        display: 'block',
                        color: earthColors.taupe,
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                    }}
                >
                    Navigation
                </Typography>
                <List disablePadding>
                    {navigationItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton
                                    selected={isActive}
                                    onClick={() => handleNavigation(item.path)}
                                    sx={{
                                        borderRadius: '10px',
                                        mx: 1,
                                        py: 1.25,
                                        transition: 'all 0.2s ease',
                                        '&.Mui-selected': {
                                            backgroundColor: alpha(earthColors.sapGreen, 0.12),
                                            '&:hover': {
                                                backgroundColor: alpha(earthColors.sapGreen, 0.16),
                                            },
                                        },
                                        '&:hover': {
                                            backgroundColor: alpha(earthColors.sapGreen, 0.06),
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 40,
                                            color: isActive ? earthColors.sapGreen : earthColors.taupe,
                                            transition: 'color 0.2s ease',
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary={item.text}
                                        primaryTypographyProps={{
                                            fontWeight: isActive ? 600 : 500,
                                            fontSize: '0.9rem',
                                            color: isActive ? earthColors.sapGreen : earthColors.forestGreen,
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Box>

            <Divider sx={{ borderColor: earthColors.clayDark }} />

            {/* Quick Actions */}
            <Box sx={{ p: 2 }}>
                <Typography 
                    variant="overline" 
                    sx={{ 
                        color: earthColors.taupe,
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        display: 'block',
                        mb: 1.5,
                    }}
                >
                    Quick Actions
                </Typography>
                {user?.role === 'generator' && (
                    <ListItemButton
                        onClick={() => handleNavigation('/create-listing')}
                        sx={{ 
                            borderRadius: '10px', 
                            mb: 1,
                            py: 1.25,
                            backgroundColor: alpha(earthColors.sapGreen, 0.08),
                            '&:hover': {
                                backgroundColor: alpha(earthColors.sapGreen, 0.14),
                            },
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            <AddIcon sx={{ color: earthColors.sapGreen }} />
                        </ListItemIcon>
                        <ListItemText 
                            primary="Add Waste" 
                            primaryTypographyProps={{
                                fontWeight: 600,
                                fontSize: '0.85rem',
                                color: earthColors.sapGreen,
                            }}
                        />
                    </ListItemButton>
                )}
                {user?.role === 'recycler' && (
                    <ListItemButton
                        onClick={() => handleNavigation('/marketplace')}
                        sx={{ 
                            borderRadius: '10px', 
                            mb: 1,
                            py: 1.25,
                            backgroundColor: alpha(earthColors.sageGreen, 0.12),
                            '&:hover': {
                                backgroundColor: alpha(earthColors.sageGreen, 0.18),
                            },
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            <ShoppingCartIcon sx={{ color: earthColors.sageGreen }} />
                        </ListItemIcon>
                        <ListItemText 
                            primary="Find Waste" 
                            primaryTypographyProps={{
                                fontWeight: 600,
                                fontSize: '0.85rem',
                                color: earthColors.sageGreen,
                            }}
                        />
                    </ListItemButton>
                )}
                {user?.role === 'manufacturer' && (
                    <ListItemButton
                        onClick={() => handleNavigation('/post-requirement')}
                        sx={{ 
                            borderRadius: '10px', 
                            mb: 1,
                            py: 1.25,
                            backgroundColor: alpha(earthColors.forestGreen, 0.1),
                            '&:hover': {
                                backgroundColor: alpha(earthColors.forestGreen, 0.15),
                            },
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            <AssignmentIcon sx={{ color: earthColors.forestGreen }} />
                        </ListItemIcon>
                        <ListItemText 
                            primary="Post Requirement" 
                            primaryTypographyProps={{
                                fontWeight: 600,
                                fontSize: '0.85rem',
                                color: earthColors.forestGreen,
                            }}
                        />
                    </ListItemButton>
                )}
            </Box>
        </Box>
    );

    if (isMobile) {
        return (
            <Drawer
                variant="temporary"
                open={open}
                onClose={onClose}
                ModalProps={{
                    keepMounted: true,
                }}
                sx={{
                    '& .MuiDrawer-paper': {
                        width: DRAWER_WIDTH,
                        boxSizing: 'border-box',
                        border: 'none',
                        boxShadow: '4px 0 24px rgba(44, 56, 48, 0.12)',
                    },
                }}
            >
                {drawerContent}
            </Drawer>
        );
    }

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: DRAWER_WIDTH,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: DRAWER_WIDTH,
                    boxSizing: 'border-box',
                    border: 'none',
                    borderRight: `1px solid ${earthColors.clayDark}`,
                },
            }}
        >
            {drawerContent}
        </Drawer>
    );
};

export default RoleBasedSidebar;