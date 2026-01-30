import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Paper,
    Grid,
    Chip,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    Divider,
    Tabs,
    Tab,
} from '@mui/material';
import {
    Add,
    MoreVert,
    Edit,
    Delete,
    Visibility,
    Inventory,
    Schedule,
    CheckCircle,
    Cancel,
    LocalOffer,
    Category,
} from '@mui/icons-material';
import {
    useGetMyListingsQuery,
    useUpdateListingMutation,
    useDeleteListingMutation,
} from '../redux/api/listingApi';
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

const statusConfig = {
    active: { color: colors.sapGreen, bg: colors.sapGreenSubtle, icon: CheckCircle, label: 'Active' },
    pending: { color: '#F59E0B', bg: '#FEF3C7', icon: Schedule, label: 'Pending' },
    sold: { color: '#3B82F6', bg: '#DBEAFE', icon: LocalOffer, label: 'Sold' },
    inactive: { color: colors.taupe, bg: colors.sand, icon: Cancel, label: 'Inactive' },
};

const ListingCard = ({ listing, onEdit, onDelete, onView }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const status = statusConfig[listing.status] || statusConfig.pending;
    const StatusIcon = status.icon;

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 3,
                backgroundColor: colors.warmWhite,
                border: `1px solid ${colors.clay}`,
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                '&:hover': {
                    boxShadow: '0 4px 16px rgba(44, 56, 48, 0.08)',
                },
            }}
        >
            {/* Image */}
            <Box
                sx={{
                    height: 140,
                    backgroundColor: colors.sand,
                    backgroundImage: listing.images?.[0]
                        ? `url(${listing.images[0]})`
                        : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                }}
            >
                {!listing.images?.[0] && (
                    <Inventory sx={{ fontSize: 48, color: colors.clayDark }} />
                )}
                <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                    <Chip
                        icon={<StatusIcon sx={{ fontSize: 14 }} />}
                        label={status.label}
                        size="small"
                        sx={{
                            backgroundColor: status.bg,
                            color: status.color,
                            fontWeight: 600,
                            '& .MuiChip-icon': { color: status.color },
                        }}
                    />
                </Box>
            </Box>

            {/* Content */}
            <Box sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 600,
                                color: colors.forestGreen,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {listing.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: colors.taupe }}>
                            {listing.category}
                        </Typography>
                    </Box>
                    <IconButton
                        size="small"
                        onClick={(e) => setAnchorEl(e.currentTarget)}
                        sx={{ color: colors.taupe }}
                    >
                        <MoreVert />
                    </IconButton>
                </Box>

                <Divider sx={{ my: 1.5, borderColor: colors.clay }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                        <Typography variant="caption" sx={{ color: colors.taupe }}>
                            Quantity
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                            {listing.quantity} {listing.unit}
                        </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="caption" sx={{ color: colors.taupe }}>
                            Price
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: colors.sapGreen }}>
                            ₹{listing.price}/{listing.unit}
                        </Typography>
                    </Box>
                </Box>

                <Typography variant="caption" sx={{ color: colors.taupe, mt: 1.5, display: 'block' }}>
                    Created: {new Date(listing.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                    })}
                </Typography>
            </Box>

            {/* Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    },
                }}
            >
                <MenuItem onClick={() => { onView(listing._id); setAnchorEl(null); }}>
                    <Visibility sx={{ fontSize: 18, mr: 1, color: colors.sapGreen }} />
                    View
                </MenuItem>
                <MenuItem onClick={() => { onEdit(listing); setAnchorEl(null); }}>
                    <Edit sx={{ fontSize: 18, mr: 1, color: '#3B82F6' }} />
                    Edit
                </MenuItem>
                <MenuItem
                    onClick={() => { onDelete(listing._id); setAnchorEl(null); }}
                    sx={{ color: '#EF4444' }}
                >
                    <Delete sx={{ fontSize: 18, mr: 1 }} />
                    Delete
                </MenuItem>
            </Menu>
        </Paper>
    );
};

const EditDialog = ({ open, listing, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        title: listing?.title || '',
        description: listing?.description || '',
        price: listing?.price || '',
        quantity: listing?.quantity || '',
        status: listing?.status || 'active',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        await onSave(listing._id, formData);
        setIsSubmitting(false);
    };

    React.useEffect(() => {
        if (listing) {
            setFormData({
                title: listing.title || '',
                description: listing.description || '',
                price: listing.price || '',
                quantity: listing.quantity || '',
                status: listing.status || 'active',
            });
        }
    }, [listing]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                },
            }}
        >
            <DialogTitle sx={{ color: colors.forestGreen, fontWeight: 600 }}>
                Edit Listing
            </DialogTitle>
            <DialogContent>
                <Box sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                        label="Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        fullWidth
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                '&:hover fieldset': { borderColor: colors.sapGreen },
                                '&.Mui-focused fieldset': { borderColor: colors.sapGreen },
                            },
                            '& .MuiInputLabel-root.Mui-focused': { color: colors.sapGreen },
                        }}
                    />
                    <TextField
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={3}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                '&:hover fieldset': { borderColor: colors.sapGreen },
                                '&.Mui-focused fieldset': { borderColor: colors.sapGreen },
                            },
                            '& .MuiInputLabel-root.Mui-focused': { color: colors.sapGreen },
                        }}
                    />
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <TextField
                                label="Price (₹)"
                                name="price"
                                type="number"
                                value={formData.price}
                                onChange={handleChange}
                                fullWidth
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                        '&:hover fieldset': { borderColor: colors.sapGreen },
                                        '&.Mui-focused fieldset': { borderColor: colors.sapGreen },
                                    },
                                    '& .MuiInputLabel-root.Mui-focused': { color: colors.sapGreen },
                                }}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                label="Quantity"
                                name="quantity"
                                type="number"
                                value={formData.quantity}
                                onChange={handleChange}
                                fullWidth
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2,
                                        '&:hover fieldset': { borderColor: colors.sapGreen },
                                        '&.Mui-focused fieldset': { borderColor: colors.sapGreen },
                                    },
                                    '& .MuiInputLabel-root.Mui-focused': { color: colors.sapGreen },
                                }}
                            />
                        </Grid>
                    </Grid>
                    <FormControl fullWidth>
                        <InputLabel
                            sx={{ '&.Mui-focused': { color: colors.sapGreen } }}
                        >
                            Status
                        </InputLabel>
                        <Select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            label="Status"
                            sx={{
                                borderRadius: 2,
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.sapGreen },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.sapGreen },
                            }}
                        >
                            <MenuItem value="active">Active</MenuItem>
                            <MenuItem value="inactive">Inactive</MenuItem>
                            <MenuItem value="pending">Pending</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
                <Button
                    variant="outlined"
                    onClick={onClose}
                    sx={{
                        borderColor: colors.clay,
                        color: colors.taupe,
                    }}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    sx={{
                        backgroundColor: colors.sapGreen,
                        '&:hover': { backgroundColor: colors.sapGreenLight },
                    }}
                >
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

const MyListings = () => {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const [editDialog, setEditDialog] = useState({ open: false, listing: null });
    const [deleteDialog, setDeleteDialog] = useState({ open: false, listingId: null });

    const { data: listings, isLoading, refetch } = useGetMyListingsQuery({});
    const [updateListing] = useUpdateListingMutation();
    const [deleteListing, { isLoading: isDeleting }] = useDeleteListingMutation();

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const filterListings = (listings, filter) => {
        if (!listings) return [];
        switch (filter) {
            case 1:
                return listings.filter(l => l.status === 'active');
            case 2:
                return listings.filter(l => l.status === 'inactive' || l.status === 'pending');
            case 3:
                return listings.filter(l => l.status === 'sold');
            default:
                return listings;
        }
    };

    const listingsArray = listings?.listings || listings || [];
    const filteredListings = filterListings(listingsArray, tabValue);

    const handleEdit = (listing) => {
        setEditDialog({ open: true, listing });
    };

    const handleSave = async (id, data) => {
        try {
            await updateListing({ id, ...data });
            refetch();
            setEditDialog({ open: false, listing: null });
        } catch (e) {
            console.error('Update failed:', e);
        }
    };

    const handleDelete = (id) => {
        setDeleteDialog({ open: true, listingId: id });
    };

    const confirmDelete = async () => {
        try {
            await deleteListing(deleteDialog.listingId);
            refetch();
            setDeleteDialog({ open: false, listingId: null });
        } catch (e) {
            console.error('Delete failed:', e);
        }
    };

    if (isLoading) return <Loader fullScreen />;

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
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
                            My Listings
                        </Typography>
                        <Typography sx={{ color: colors.taupe }}>
                            Manage your material listings
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/create-listing')}
                        sx={{
                            backgroundColor: colors.sapGreen,
                            textTransform: 'none',
                            px: 3,
                            '&:hover': { backgroundColor: colors.sapGreenLight },
                        }}
                    >
                        New Listing
                    </Button>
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
                        <Tab label={`All (${listingsArray.length})`} />
                        <Tab label="Active" />
                        <Tab label="Inactive/Pending" />
                        <Tab label="Sold" />
                    </Tabs>
                </Paper>

                {/* Listings Grid */}
                {filteredListings.length === 0 ? (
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
                        <Inventory sx={{ fontSize: 64, color: colors.clayDark, mb: 2 }} />
                        <Typography
                            variant="h6"
                            sx={{ color: colors.forestGreen, fontWeight: 600, mb: 1 }}
                        >
                            No listings found
                        </Typography>
                        <Typography sx={{ color: colors.taupe, mb: 3 }}>
                            {tabValue === 0
                                ? "You haven't created any listings yet."
                                : "No listings in this category."}
                        </Typography>
                        <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={() => navigate('/create-listing')}
                            sx={{
                                backgroundColor: colors.sapGreen,
                                '&:hover': { backgroundColor: colors.sapGreenLight },
                            }}
                        >
                            Create Listing
                        </Button>
                    </Paper>
                ) : (
                    <Grid container spacing={3}>
                        {filteredListings.map((listing) => (
                            <Grid item xs={12} sm={6} md={4} key={listing._id}>
                                <ListingCard
                                    listing={listing}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                    onView={(id) => navigate(`/listings/${id}`)}
                                />
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Container>

            {/* Edit Dialog */}
            <EditDialog
                open={editDialog.open}
                listing={editDialog.listing}
                onClose={() => setEditDialog({ open: false, listing: null })}
                onSave={handleSave}
            />

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialog.open}
                onClose={() => setDeleteDialog({ open: false, listingId: null })}
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        p: 1,
                    },
                }}
            >
                <DialogTitle sx={{ color: colors.forestGreen, fontWeight: 600 }}>
                    Delete Listing?
                </DialogTitle>
                <DialogContent>
                    <Typography sx={{ color: colors.taupe }}>
                        Are you sure you want to delete this listing? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setDeleteDialog({ open: false, listingId: null })}
                        sx={{
                            borderColor: colors.clay,
                            color: colors.taupe,
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={confirmDelete}
                        disabled={isDeleting}
                        sx={{
                            backgroundColor: '#EF4444',
                            '&:hover': { backgroundColor: '#DC2626' },
                        }}
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default MyListings;
