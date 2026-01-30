import React, { useState } from 'react';
import {
    Container,
    Grid,
    Paper,
    Typography,
    Box,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Chip,
    IconButton,
    TextField,
    InputAdornment,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    CircularProgress,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
    useGetUsersQuery,
    useGetListingsAdminQuery,
    useBanUserMutation,
    useDeleteListingMutation,
    useVerifyUserMutation,
    useGetAnalyticsQuery,
} from '../redux/api/adminApi';

const AdminPanel = () => {
    const [tabValue, setTabValue] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    const { data: users, isLoading: usersLoading } = useGetUsersQuery();
    const { data: listings, isLoading: listingsLoading } = useGetListingsAdminQuery();
    const { data: analytics, isLoading: analyticsLoading } = useGetAnalyticsQuery();
    const [banUser] = useBanUserMutation();
    const [deleteListing] = useDeleteListingMutation();
    const [verifyUser] = useVerifyUserMutation();

    const handleBanUser = async (userId) => {
        if (window.confirm('Are you sure you want to ban this user?')) {
            await banUser(userId);
        }
    };

    const handleVerifyUser = async (userId) => {
        await verifyUser(userId);
    };

    const handleDeleteListing = async (listingId) => {
        if (window.confirm('Are you sure you want to delete this listing?')) {
            await deleteListing(listingId);
        }
    };

    const filteredUsers = users?.filter(
        (user) =>
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredListings = listings?.filter(
        (listing) =>
            listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            listing.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>
                Admin Panel
            </Typography>

            {/* Analytics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'primary.light', color: 'white' }}>
                        <Typography variant="h4">{analytics?.totalUsers || 0}</Typography>
                        <Typography>Total Users</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'success.light', color: 'white' }}>
                        <Typography variant="h4">{analytics?.totalListings || 0}</Typography>
                        <Typography>Active Listings</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'warning.light', color: 'white' }}>
                        <Typography variant="h4">{analytics?.totalTransactions || 0}</Typography>
                        <Typography>Transactions</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'info.light', color: 'white' }}>
                        <Typography variant="h4">₹{(analytics?.totalRevenue || 0).toLocaleString()}</Typography>
                        <Typography>Total Revenue</Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* Main Content */}
            <Paper sx={{ p: 2 }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                    <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
                        <Tab label="Users" />
                        <Tab label="Listings" />
                        <Tab label="Transactions" />
                        <Tab label="Reports" />
                    </Tabs>
                </Box>

                {/* Search */}
                <TextField
                    fullWidth
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{ mb: 2 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Users Tab */}
                {tabValue === 0 && (
                    <TableContainer>
                        {usersLoading ? (
                            <Box sx={{ textAlign: 'center', py: 4 }}>
                                <CircularProgress />
                            </Box>
                        ) : (
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>User</TableCell>
                                        <TableCell>Email</TableCell>
                                        <TableCell>Role</TableCell>
                                        <TableCell>Trust Score</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredUsers?.map((user) => (
                                        <TableRow key={user._id}>
                                            <TableCell>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Avatar src={user.avatar} alt={user.name} />
                                                    {user.name}
                                                </Box>
                                            </TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={user.role}
                                                    size="small"
                                                    color={user.role === 'admin' ? 'primary' : 'default'}
                                                />
                                            </TableCell>
                                            <TableCell>{user.trustScore}%</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={user.isVerified ? 'Verified' : 'Unverified'}
                                                    size="small"
                                                    color={user.isVerified ? 'success' : 'warning'}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <IconButton
                                                    size="small"
                                                    color="success"
                                                    onClick={() => handleVerifyUser(user._id)}
                                                    disabled={user.isVerified}
                                                >
                                                    <CheckCircleIcon />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleBanUser(user._id)}
                                                >
                                                    <BlockIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </TableContainer>
                )}

                {/* Listings Tab */}
                {tabValue === 1 && (
                    <TableContainer>
                        {listingsLoading ? (
                            <Box sx={{ textAlign: 'center', py: 4 }}>
                                <CircularProgress />
                            </Box>
                        ) : (
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Title</TableCell>
                                        <TableCell>Category</TableCell>
                                        <TableCell>Seller</TableCell>
                                        <TableCell>Price</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredListings?.map((listing) => (
                                        <TableRow key={listing._id}>
                                            <TableCell>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Avatar
                                                        variant="rounded"
                                                        src={listing.images?.[0]}
                                                        alt={listing.title}
                                                    />
                                                    {listing.title}
                                                </Box>
                                            </TableCell>
                                            <TableCell>{listing.category}</TableCell>
                                            <TableCell>{listing.seller?.name}</TableCell>
                                            <TableCell>₹{listing.price}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={listing.status}
                                                    size="small"
                                                    color={
                                                        listing.status === 'available'
                                                            ? 'success'
                                                            : listing.status === 'sold'
                                                            ? 'default'
                                                            : 'warning'
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <IconButton size="small">
                                                    <VisibilityIcon />
                                                </IconButton>
                                                <IconButton size="small">
                                                    <EditIcon />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleDeleteListing(listing._id)}
                                                >
                                                    <DeleteIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </TableContainer>
                )}

                {/* Transactions Tab */}
                {tabValue === 2 && (
                    <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                        Transaction management coming soon...
                    </Typography>
                )}

                {/* Reports Tab */}
                {tabValue === 3 && (
                    <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                        Reports and analytics coming soon...
                    </Typography>
                )}
            </Paper>
        </Container>
    );
};

export default AdminPanel;
