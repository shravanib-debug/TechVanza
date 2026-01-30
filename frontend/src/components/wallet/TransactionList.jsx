import React from 'react';
import {
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
    Paper,
    Chip,
    Box,
} from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { format } from 'date-fns';

const TransactionList = ({ transactions = [], loading = false }) => {
    if (loading) {
        return (
            <Paper sx={{ p: 2 }}>
                <Typography color="text.secondary">Loading transactions...</Typography>
            </Paper>
        );
    }

    if (transactions.length === 0) {
        return (
            <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography color="text.secondary">No transactions yet</Typography>
            </Paper>
        );
    }

    return (
        <Paper>
            <List disablePadding>
                {transactions.map((tx, index) => (
                    <ListItem
                        key={tx._id || index}
                        divider={index < transactions.length - 1}
                        sx={{ py: 2 }}
                    >
                        <ListItemIcon>
                            {tx.type === 'credit' ? (
                                <ArrowDownwardIcon sx={{ color: 'success.main' }} />
                            ) : (
                                <ArrowUpwardIcon sx={{ color: 'error.main' }} />
                            )}
                        </ListItemIcon>
                        <ListItemText
                            primary={
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="body1">
                                        {tx.description || tx.category}
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        fontWeight="bold"
                                        color={tx.type === 'credit' ? 'success.main' : 'error.main'}
                                    >
                                        {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                                    </Typography>
                                </Box>
                            }
                            secondary={
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
                                    <Chip
                                        label={tx.category}
                                        size="small"
                                        variant="outlined"
                                    />
                                    <Typography variant="caption" color="text.secondary">
                                        {format(new Date(tx.createdAt), 'dd MMM yyyy, HH:mm')}
                                    </Typography>
                                </Box>
                            }
                        />
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
};

export default TransactionList;
