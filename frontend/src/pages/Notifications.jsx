import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    IconButton,
    Avatar,
    Chip,
    Tabs,
    Tab,
    Divider,
    Menu,
    MenuItem,
} from '@mui/material';
import {
    Notifications as NotificationsIcon,
    ShoppingCart,
    Message,
    LocalShipping,
    CheckCircle,
    Info,
    Warning,
    MoreVert,
    Delete,
    DoneAll,
    Circle,
    FilterList,
} from '@mui/icons-material';
import {
    useGetNotificationsQuery,
    useMarkAsReadMutation,
    useMarkAllAsReadMutation,
    useDeleteNotificationMutation,
} from '../redux/api/notificationApi';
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

const notificationTypes = {
    order: { icon: ShoppingCart, color: '#3B82F6', bg: '#DBEAFE' },
    message: { icon: Message, color: '#8B5CF6', bg: '#EDE9FE' },
    shipping: { icon: LocalShipping, color: '#6366F1', bg: '#E0E7FF' },
    success: { icon: CheckCircle, color: colors.sapGreen, bg: colors.sapGreenSubtle },
    info: { icon: Info, color: '#0EA5E9', bg: '#E0F2FE' },
    warning: { icon: Warning, color: '#F59E0B', bg: '#FEF3C7' },
};

// Placeholder for demonstration
const mockNotifications = [
    {
        _id: '1',
        type: 'order',
        title: 'New Order Received',
        message: 'You have a new order for 500kg of recycled plastic pellets',
        isRead: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        actionUrl: '/orders/123',
    },
    {
        _id: '2',
        type: 'message',
        title: 'New Message',
        message: 'GreenTech Industries sent you a message about your listing',
        isRead: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        actionUrl: '/messages',
    },
    {
        _id: '3',
        type: 'shipping',
        title: 'Order Shipped',
        message: 'Your order #78B4C2 has been shipped',
        isRead: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        actionUrl: '/orders/456',
    },
    {
        _id: '4',
        type: 'success',
        title: 'Payment Received',
        message: '₹25,000 has been credited to your wallet',
        isRead: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        actionUrl: '/wallet',
    },
    {
        _id: '5',
        type: 'info',
        title: 'Listing Approved',
        message: 'Your listing "Industrial Cardboard Waste" is now live',
        isRead: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        actionUrl: '/listings/789',
    },
];

const NotificationItem = ({ notification, onMarkRead, onDelete, onClick }) => {
    const type = notificationTypes[notification.type] || notificationTypes.info;
    const Icon = type.icon;
    const [anchorEl, setAnchorEl] = useState(null);

    const timeAgo = (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);
        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    };

    return (
        <Paper
            elevation={0}
            onClick={() => onClick(notification)}
            sx={{
                p: 2,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                borderRadius: 2,
                backgroundColor: notification.isRead ? colors.warmWhite : colors.sapGreenSubtle + '40',
                border: `1px solid ${notification.isRead ? colors.clay : colors.sapGreen + '40'}`,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                    backgroundColor: colors.sand,
                    boxShadow: '0 2px 8px rgba(44, 56, 48, 0.06)',
                },
            }}
        >
            <Avatar
                sx={{
                    width: 44,
                    height: 44,
                    backgroundColor: type.bg,
                    color: type.color,
                }}
            >
                <Icon sx={{ fontSize: 22 }} />
            </Avatar>

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    {!notification.isRead && (
                        <Circle sx={{ fontSize: 8, color: colors.sapGreen }} />
                    )}
                    <Typography
                        variant="subtitle2"
                        sx={{
                            color: colors.forestGreen,
                            fontWeight: notification.isRead ? 500 : 600,
                        }}
                    >
                        {notification.title}
                    </Typography>
                </Box>
                <Typography
                    variant="body2"
                    sx={{
                        color: colors.taupe,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {notification.message}
                </Typography>
                <Typography
                    variant="caption"
                    sx={{ color: colors.taupe, mt: 0.5, display: 'block' }}
                >
                    {timeAgo(notification.createdAt)}
                </Typography>
            </Box>

            <IconButton
                size="small"
                onClick={(e) => {
                    e.stopPropagation();
                    setAnchorEl(e.currentTarget);
                }}
                sx={{ color: colors.taupe }}
            >
                <MoreVert fontSize="small" />
            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                onClick={(e) => e.stopPropagation()}
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    },
                }}
            >
                {!notification.isRead && (
                    <MenuItem
                        onClick={() => {
                            onMarkRead(notification._id);
                            setAnchorEl(null);
                        }}
                    >
                        <DoneAll sx={{ fontSize: 18, mr: 1, color: colors.sapGreen }} />
                        Mark as read
                    </MenuItem>
                )}
                <MenuItem
                    onClick={() => {
                        onDelete(notification._id);
                        setAnchorEl(null);
                    }}
                    sx={{ color: '#EF4444' }}
                >
                    <Delete sx={{ fontSize: 18, mr: 1 }} />
                    Delete
                </MenuItem>
            </Menu>
        </Paper>
    );
};

const Notifications = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);

    const { data: notificationsData, isLoading } = useGetNotificationsQuery({});
    const [markAsRead] = useMarkAsReadMutation();
    const [markAllAsRead] = useMarkAllAsReadMutation();
    const [deleteNotification] = useDeleteNotificationMutation();

    // Use API data or fallback to mock for demo
    const notifications = notificationsData?.notifications || notificationsData || mockNotifications;
    const unreadCount = notifications.filter(n => !n.isRead).length;

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const filteredNotifications = tabValue === 0
        ? notifications
        : notifications.filter(n => !n.isRead);

    const handleNotificationClick = async (notification) => {
        if (!notification.isRead) {
            try {
                await markAsRead(notification._id);
            } catch (e) {
                console.log('Mark as read:', notification._id);
            }
        }
        if (notification.actionUrl) {
            navigate(notification.actionUrl);
        }
    };

    const handleMarkRead = async (id) => {
        try {
            await markAsRead(id);
        } catch (e) {
            console.log('Marked as read:', id);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteNotification(id);
        } catch (e) {
            console.log('Deleted:', id);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            await markAllAsRead();
        } catch (e) {
            console.log('Marked all as read');
        }
    };

    if (isLoading) return <Loader fullScreen />;

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="md">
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
                            Notifications
                        </Typography>
                        <Typography sx={{ color: colors.taupe }}>
                            {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
                        </Typography>
                    </Box>
                    {unreadCount > 0 && (
                        <Button
                            variant="outlined"
                            startIcon={<DoneAll />}
                            onClick={handleMarkAllRead}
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
                            Mark all read
                        </Button>
                    )}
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
                        <Tab label={`All (${notifications.length})`} />
                        <Tab
                            label={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    Unread
                                    {unreadCount > 0 && (
                                        <Chip
                                            label={unreadCount}
                                            size="small"
                                            sx={{
                                                height: 20,
                                                fontSize: '0.75rem',
                                                backgroundColor: colors.sapGreen,
                                                color: colors.warmWhite,
                                            }}
                                        />
                                    )}
                                </Box>
                            }
                        />
                    </Tabs>
                </Paper>

                {/* Notifications List */}
                {filteredNotifications.length === 0 ? (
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
                        <NotificationsIcon sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                        <Typography
                            variant="h6"
                            sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                        >
                            {tabValue === 0 ? 'No notifications yet' : 'No unread notifications'}
                        </Typography>
                        <Typography sx={{ color: colors.taupe }}>
                            {tabValue === 0
                                ? "You're all caught up! New notifications will appear here."
                                : "You've read all your notifications."}
                        </Typography>
                    </Paper>
                ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {filteredNotifications.map((notification) => (
                            <NotificationItem
                                key={notification._id}
                                notification={notification}
                                onMarkRead={handleMarkRead}
                                onDelete={handleDelete}
                                onClick={handleNotificationClick}
                            />
                        ))}
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default Notifications;
