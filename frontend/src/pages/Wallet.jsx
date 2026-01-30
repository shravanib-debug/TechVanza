import React, { useState, useEffect } from 'react';
import {
    Container,
    Grid,
    Box,
    Typography,
    Button,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Paper,
    Tab,
    Tabs,
    Alert,
    CircularProgress,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { WalletCard, TransactionList } from '../components/wallet';
import {
    useGetWalletBalanceQuery,
    useGetWalletTransactionsQuery,
    useAddMoneyMutation,
} from '../redux/api/walletApi';

const Wallet = () => {
    const [tabValue, setTabValue] = useState(0);
    const [addMoneyOpen, setAddMoneyOpen] = useState(false);
    const [amount, setAmount] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const { data: wallet, isLoading: walletLoading } = useGetWalletBalanceQuery();
    const { data: transactions, isLoading: txLoading } = useGetWalletTransactionsQuery();
    const [addMoney, { isLoading: isAdding }] = useAddMoneyMutation();

    const handleAddMoney = async () => {
        setError(null);
        if (!amount || parseFloat(amount) < 100) {
            setError('Minimum amount is ₹100');
            return;
        }

        try {
            const result = await addMoney({ amount: parseFloat(amount) }).unwrap();
            
            // Initialize Razorpay
            const options = {
                key: result.razorpayKey,
                amount: result.order.amount,
                currency: result.order.currency,
                name: 'Circular Economy Marketplace',
                description: 'Add Money to Wallet',
                order_id: result.order.id,
                handler: async function (response) {
                    // Verify payment on backend
                    setSuccess('Money added successfully!');
                    setAddMoneyOpen(false);
                    setAmount('');
                },
                prefill: {
                    name: wallet?.user?.name,
                    email: wallet?.user?.email,
                },
                theme: {
                    color: '#2E7D32',
                },
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (err) {
            setError(err?.data?.message || 'Failed to initiate payment');
        }
    };

    const filterTransactions = () => {
        if (!transactions) return [];
        if (tabValue === 0) return transactions;
        if (tabValue === 1) return transactions.filter(t => t.type === 'credit');
        return transactions.filter(t => t.type === 'debit');
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>
                My Wallet
            </Typography>

            {success && (
                <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>
                    {success}
                </Alert>
            )}

            <Grid container spacing={3}>
                {/* Wallet Card */}
                <Grid item xs={12} md={4}>
                    <WalletCard onAddMoney={() => setAddMoneyOpen(true)} />

                    {/* Quick Actions */}
                    <Paper sx={{ p: 2, mt: 2 }}>
                        <Typography variant="subtitle2" gutterBottom>
                            Quick Actions
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            <Button size="small" variant="outlined" onClick={() => setAddMoneyOpen(true)}>
                                Add ₹500
                            </Button>
                            <Button size="small" variant="outlined" onClick={() => setAddMoneyOpen(true)}>
                                Add ₹1000
                            </Button>
                            <Button size="small" variant="outlined" onClick={() => setAddMoneyOpen(true)}>
                                Add ₹2000
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Transactions */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Transaction History
                        </Typography>

                        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ mb: 2 }}>
                            <Tab label="All" />
                            <Tab label="Credits" />
                            <Tab label="Debits" />
                        </Tabs>

                        {txLoading ? (
                            <Box sx={{ textAlign: 'center', py: 4 }}>
                                <CircularProgress />
                            </Box>
                        ) : (
                            <TransactionList transactions={filterTransactions()} />
                        )}
                    </Paper>
                </Grid>
            </Grid>

            {/* Add Money Dialog */}
            <Dialog open={addMoneyOpen} onClose={() => setAddMoneyOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Add Money to Wallet</DialogTitle>
                <DialogContent>
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
                            {error}
                        </Alert>
                    )}
                    <TextField
                        autoFocus
                        fullWidth
                        label="Amount (₹)"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        sx={{ mt: 2 }}
                        InputProps={{
                            inputProps: { min: 100 },
                        }}
                        helperText="Minimum amount: ₹100"
                    />

                    {/* Preset amounts */}
                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        {[500, 1000, 2000, 5000].map((preset) => (
                            <Button
                                key={preset}
                                size="small"
                                variant={amount === String(preset) ? 'contained' : 'outlined'}
                                onClick={() => setAmount(String(preset))}
                            >
                                ₹{preset}
                            </Button>
                        ))}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAddMoneyOpen(false)}>Cancel</Button>
                    <Button
                        variant="contained"
                        onClick={handleAddMoney}
                        disabled={isAdding || !amount}
                    >
                        {isAdding ? <CircularProgress size={24} /> : 'Proceed to Pay'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Wallet;
