import React from 'react';
import {
    Box,
    Paper,
    Typography,
    Button,
    Divider,
    Chip,
} from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AddIcon from '@mui/icons-material/Add';
import { useGetWalletBalanceQuery } from '../../redux/api/walletApi';

const WalletCard = ({ onAddMoney }) => {
    const { data: wallet, isLoading } = useGetWalletBalanceQuery();

    return (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
            <AccountBalanceWalletIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
            
            <Typography variant="h6" color="text.secondary" gutterBottom>
                Wallet Balance
            </Typography>
            
            <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
                {isLoading ? '...' : `₹${wallet?.balance?.toLocaleString() || 0}`}
            </Typography>
            
            <Chip
                label={wallet?.currency || 'INR'}
                size="small"
                sx={{ mb: 2 }}
            />

            <Divider sx={{ my: 2 }} />

            <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={onAddMoney}
                fullWidth
            >
                Add Money
            </Button>
        </Paper>
    );
};

export default WalletCard;
