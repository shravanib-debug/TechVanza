import React from 'react';
import {
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Typography,
    Badge,
    Box,
    Paper,
    Skeleton,
} from '@mui/material';
import { formatDistanceToNow } from 'date-fns';

const ConversationList = ({
    conversations = [],
    selectedId,
    onSelect,
    loading = false,
}) => {
    if (loading) {
        return (
            <Paper sx={{ height: '100%', overflow: 'auto' }}>
                <List>
                    {[...Array(5)].map((_, index) => (
                        <ListItem key={index}>
                            <ListItemAvatar>
                                <Skeleton variant="circular" width={40} height={40} />
                            </ListItemAvatar>
                            <ListItemText
                                primary={<Skeleton variant="text" width="60%" />}
                                secondary={<Skeleton variant="text" width="80%" />}
                            />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        );
    }

    if (conversations.length === 0) {
        return (
            <Paper sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="text.secondary">
                    No conversations yet
                </Typography>
            </Paper>
        );
    }

    return (
        <Paper sx={{ height: '100%', overflow: 'auto' }}>
            <List disablePadding>
                {conversations.map((conversation) => {
                    const otherParticipant = conversation.participants?.[0];
                    const unreadCount = conversation.unreadCount || 0;
                    const isSelected = selectedId === conversation._id;

                    return (
                        <ListItem
                            key={conversation._id}
                            button
                            selected={isSelected}
                            onClick={() => onSelect(conversation)}
                            sx={{
                                borderBottom: '1px solid',
                                borderColor: 'divider',
                                '&.Mui-selected': {
                                    bgcolor: 'action.selected',
                                },
                            }}
                        >
                            <ListItemAvatar>
                                <Badge
                                    color="primary"
                                    badgeContent={unreadCount}
                                    invisible={unreadCount === 0}
                                >
                                    <Avatar src={otherParticipant?.avatar} alt={otherParticipant?.name} />
                                </Badge>
                            </ListItemAvatar>
                            <ListItemText
                                primary={
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography
                                            variant="subtitle2"
                                            fontWeight={unreadCount > 0 ? 'bold' : 'normal'}
                                        >
                                            {otherParticipant?.name || 'Unknown User'}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {conversation.lastMessageAt &&
                                                formatDistanceToNow(new Date(conversation.lastMessageAt), {
                                                    addSuffix: true,
                                                })}
                                        </Typography>
                                    </Box>
                                }
                                secondary={
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        noWrap
                                        sx={{ fontWeight: unreadCount > 0 ? 'medium' : 'normal' }}
                                    >
                                        {conversation.lastMessage?.content || 'No messages yet'}
                                    </Typography>
                                }
                            />
                        </ListItem>
                    );
                })}
            </List>
        </Paper>
    );
};

export default ConversationList;
