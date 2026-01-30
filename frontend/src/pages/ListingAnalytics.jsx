import React, { useMemo } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Grid,
    Card,
    CardContent,
    Chip,
    Divider,
    useTheme,
    alpha,
    Skeleton,
} from '@mui/material';
import {
    TrendingUp,
    TrendingDown,
    Inventory,
    LocalOffer,
    Visibility,
    ShoppingCart,
    Category,
    Timeline as TimelineIcon,
} from '@mui/icons-material';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { useGetMyListingsQuery } from '../redux/api/listingApi';
import { format, subDays, startOfMonth, parseISO, isAfter } from 'date-fns';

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

// Chart colors palette
const chartColors = [
    colors.sapGreen,
    '#3B82F6',
    '#F59E0B',
    '#EF4444',
    '#8B5CF6',
    '#EC4899',
    '#10B981',
    '#F97316',
];

// Stat Card Component
const StatCard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color = colors.sapGreen }) => (
    <Paper
        elevation={0}
        sx={{
            p: 3,
            borderRadius: 3,
            backgroundColor: colors.warmWhite,
            border: `1px solid ${colors.clay}`,
            height: '100%',
        }}
    >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
                <Typography variant="body2" sx={{ color: colors.taupe, mb: 0.5 }}>
                    {title}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: colors.forestGreen }}>
                    {value}
                </Typography>
                {subtitle && (
                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                        {subtitle}
                    </Typography>
                )}
            </Box>
            <Box
                sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: alpha(color, 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Icon sx={{ fontSize: 24, color }} />
            </Box>
        </Box>
        {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                {trend === 'up' ? (
                    <TrendingUp sx={{ fontSize: 16, color: colors.sapGreen, mr: 0.5 }} />
                ) : (
                    <TrendingDown sx={{ fontSize: 16, color: '#EF4444', mr: 0.5 }} />
                )}
                <Typography
                    variant="caption"
                    sx={{ color: trend === 'up' ? colors.sapGreen : '#EF4444', fontWeight: 600 }}
                >
                    {trendValue}
                </Typography>
                <Typography variant="caption" sx={{ color: colors.taupe, ml: 0.5 }}>
                    vs last month
                </Typography>
            </Box>
        )}
    </Paper>
);

// Chart Card Component
const ChartCard = ({ title, subtitle, children }) => (
    <Paper
        elevation={0}
        sx={{
            p: 3,
            borderRadius: 3,
            backgroundColor: colors.warmWhite,
            border: `1px solid ${colors.clay}`,
            height: '100%',
        }}
    >
        <Box sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                {title}
            </Typography>
            {subtitle && (
                <Typography variant="body2" sx={{ color: colors.taupe }}>
                    {subtitle}
                </Typography>
            )}
        </Box>
        {children}
    </Paper>
);

// Custom Tooltip for Charts
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <Paper
                sx={{
                    p: 1.5,
                    backgroundColor: colors.warmWhite,
                    border: `1px solid ${colors.clay}`,
                    borderRadius: 2,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
            >
                <Typography variant="body2" sx={{ fontWeight: 600, color: colors.forestGreen }}>
                    {label}
                </Typography>
                {payload.map((entry, index) => (
                    <Typography
                        key={index}
                        variant="body2"
                        sx={{ color: entry.color || colors.sapGreen }}
                    >
                        {entry.name}: {entry.value}
                    </Typography>
                ))}
            </Paper>
        );
    }
    return null;
};

const ListingAnalytics = () => {
    const { data: listings = [], isLoading } = useGetMyListingsQuery();

    // Process analytics data
    const analytics = useMemo(() => {
        if (!listings || listings.length === 0) {
            return {
                totalListings: 0,
                activeListings: 0,
                soldListings: 0,
                totalQuantity: 0,
                totalValue: 0,
                totalViews: 0,
                avgPrice: 0,
                categoryData: [],
                statusData: [],
                monthlyData: [],
                priceDistribution: [],
                recentActivity: [],
            };
        }

        const now = new Date();
        const thirtyDaysAgo = subDays(now, 30);
        const thisMonthStart = startOfMonth(now);

        // Basic stats
        const totalListings = listings.length;
        const activeListings = listings.filter(l => l.status === 'active').length;
        const soldListings = listings.filter(l => l.status === 'sold').length;
        const totalQuantity = listings.reduce((sum, l) => sum + (l.quantity || 0), 0);
        const totalValue = listings.reduce((sum, l) => sum + ((l.price || 0) * (l.quantity || 0)), 0);
        const totalViews = listings.reduce((sum, l) => sum + (l.viewCount || 0), 0);
        const avgPrice = totalListings > 0 
            ? listings.reduce((sum, l) => sum + (l.price || 0), 0) / totalListings 
            : 0;

        // Category breakdown
        const categoryMap = listings.reduce((acc, listing) => {
            const cat = listing.category || 'Other';
            if (!acc[cat]) {
                acc[cat] = { name: cat, count: 0, quantity: 0, value: 0 };
            }
            acc[cat].count += 1;
            acc[cat].quantity += listing.quantity || 0;
            acc[cat].value += (listing.price || 0) * (listing.quantity || 0);
            return acc;
        }, {});
        const categoryData = Object.values(categoryMap).sort((a, b) => b.count - a.count);

        // Status breakdown for pie chart
        const statusMap = {
            active: { name: 'Active', value: 0, color: colors.sapGreen },
            pending: { name: 'Pending', value: 0, color: '#F59E0B' },
            sold: { name: 'Sold', value: 0, color: '#3B82F6' },
            inactive: { name: 'Inactive', value: 0, color: colors.taupe },
        };
        listings.forEach(l => {
            if (statusMap[l.status]) {
                statusMap[l.status].value += 1;
            }
        });
        const statusData = Object.values(statusMap).filter(s => s.value > 0);

        // Monthly listing activity (last 6 months)
        const monthlyMap = {};
        for (let i = 5; i >= 0; i--) {
            const date = subDays(now, i * 30);
            const monthKey = format(date, 'MMM yyyy');
            monthlyMap[monthKey] = { month: format(date, 'MMM'), listings: 0, sold: 0, value: 0 };
        }
        
        listings.forEach(listing => {
            if (listing.createdAt) {
                const createdDate = new Date(listing.createdAt);
                const monthKey = format(createdDate, 'MMM yyyy');
                if (monthlyMap[monthKey]) {
                    monthlyMap[monthKey].listings += 1;
                    if (listing.status === 'sold') {
                        monthlyMap[monthKey].sold += 1;
                        monthlyMap[monthKey].value += (listing.price || 0) * (listing.quantity || 0);
                    }
                }
            }
        });
        const monthlyData = Object.values(monthlyMap);

        // Price distribution
        const priceRanges = [
            { range: '₹0-50', min: 0, max: 50, count: 0 },
            { range: '₹50-100', min: 50, max: 100, count: 0 },
            { range: '₹100-200', min: 100, max: 200, count: 0 },
            { range: '₹200-500', min: 200, max: 500, count: 0 },
            { range: '₹500+', min: 500, max: Infinity, count: 0 },
        ];
        listings.forEach(l => {
            const price = l.price || 0;
            const range = priceRanges.find(r => price >= r.min && price < r.max);
            if (range) range.count += 1;
        });
        const priceDistribution = priceRanges.filter(r => r.count > 0);

        // Recent activity (last 30 days)
        const recentListings = listings
            .filter(l => l.createdAt && isAfter(new Date(l.createdAt), thirtyDaysAgo))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        return {
            totalListings,
            activeListings,
            soldListings,
            totalQuantity,
            totalValue,
            totalViews,
            avgPrice,
            categoryData,
            statusData,
            monthlyData,
            priceDistribution,
            recentActivity: recentListings,
        };
    }, [listings]);

    if (isLoading) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Grid container spacing={3}>
                    {[1, 2, 3, 4].map((i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                    <Grid item xs={12} md={8}>
                        <Skeleton variant="rounded" height={350} sx={{ borderRadius: 3 }} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Skeleton variant="rounded" height={350} sx={{ borderRadius: 3 }} />
                    </Grid>
                </Grid>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: colors.forestGreen, mb: 1 }}>
                    Listing Analytics
                </Typography>
                <Typography variant="body1" sx={{ color: colors.taupe }}>
                    Track your waste listings performance and market insights
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Listings"
                        value={analytics.totalListings}
                        subtitle={`${analytics.activeListings} active`}
                        icon={Inventory}
                        trend="up"
                        trendValue="+12%"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Materials Sold"
                        value={analytics.soldListings}
                        subtitle={`${analytics.totalQuantity.toFixed(1)} kg total`}
                        icon={ShoppingCart}
                        color="#3B82F6"
                        trend="up"
                        trendValue="+8%"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Value"
                        value={`₹${analytics.totalValue.toLocaleString()}`}
                        subtitle={`Avg ₹${analytics.avgPrice.toFixed(0)}/unit`}
                        icon={LocalOffer}
                        color="#10B981"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Views"
                        value={analytics.totalViews}
                        subtitle="Across all listings"
                        icon={Visibility}
                        color="#F59E0B"
                        trend="up"
                        trendValue="+25%"
                    />
                </Grid>
            </Grid>

            {/* Charts Row 1 */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {/* Monthly Activity Chart */}
                <Grid item xs={12} md={8}>
                    <ChartCard
                        title="Monthly Activity"
                        subtitle="Listings created and sold over time"
                    >
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={analytics.monthlyData}>
                                    <defs>
                                        <linearGradient id="colorListings" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={colors.sapGreen} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={colors.sapGreen} stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorSold" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke={colors.clay} />
                                    <XAxis 
                                        dataKey="month" 
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <YAxis 
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Area
                                        type="monotone"
                                        dataKey="listings"
                                        name="Listings Created"
                                        stroke={colors.sapGreen}
                                        fillOpacity={1}
                                        fill="url(#colorListings)"
                                        strokeWidth={2}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="sold"
                                        name="Sold"
                                        stroke="#3B82F6"
                                        fillOpacity={1}
                                        fill="url(#colorSold)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Box>
                    </ChartCard>
                </Grid>

                {/* Status Distribution Pie Chart */}
                <Grid item xs={12} md={4}>
                    <ChartCard
                        title="Listing Status"
                        subtitle="Current distribution"
                    >
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={analytics.statusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={3}
                                        dataKey="value"
                                    >
                                        {analytics.statusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                    </ChartCard>
                </Grid>
            </Grid>

            {/* Charts Row 2 */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {/* Category Breakdown Bar Chart */}
                <Grid item xs={12} md={6}>
                    <ChartCard
                        title="Category Breakdown"
                        subtitle="Listings by material category"
                    >
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={analytics.categoryData} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke={colors.clay} />
                                    <XAxis 
                                        type="number"
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <YAxis 
                                        dataKey="name"
                                        type="category"
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                        width={100}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Bar
                                        dataKey="count"
                                        name="Listings"
                                        fill={colors.sapGreen}
                                        radius={[0, 4, 4, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </ChartCard>
                </Grid>

                {/* Price Distribution */}
                <Grid item xs={12} md={6}>
                    <ChartCard
                        title="Price Distribution"
                        subtitle="Listings by price range"
                    >
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={analytics.priceDistribution}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={colors.clay} />
                                    <XAxis 
                                        dataKey="range"
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <YAxis 
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Bar
                                        dataKey="count"
                                        name="Listings"
                                        fill="#3B82F6"
                                        radius={[4, 4, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </ChartCard>
                </Grid>
            </Grid>

            {/* Category Value & Recent Activity */}
            <Grid container spacing={3}>
                {/* Category Value Chart */}
                <Grid item xs={12} md={8}>
                    <ChartCard
                        title="Category Value Analysis"
                        subtitle="Total value and quantity by category"
                    >
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={analytics.categoryData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={colors.clay} />
                                    <XAxis 
                                        dataKey="name"
                                        stroke={colors.taupe}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <YAxis 
                                        yAxisId="left"
                                        stroke={colors.sapGreen}
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <YAxis 
                                        yAxisId="right"
                                        orientation="right"
                                        stroke="#3B82F6"
                                        tick={{ fill: colors.taupe, fontSize: 12 }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Bar
                                        yAxisId="left"
                                        dataKey="quantity"
                                        name="Quantity (kg)"
                                        fill={colors.sapGreen}
                                        radius={[4, 4, 0, 0]}
                                    />
                                    <Bar
                                        yAxisId="right"
                                        dataKey="value"
                                        name="Value (₹)"
                                        fill="#3B82F6"
                                        radius={[4, 4, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </ChartCard>
                </Grid>

                {/* Recent Activity */}
                <Grid item xs={12} md={4}>
                    <ChartCard
                        title="Recent Activity"
                        subtitle="Latest listings in 30 days"
                    >
                        <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                            {analytics.recentActivity.length === 0 ? (
                                <Box sx={{ py: 4, textAlign: 'center' }}>
                                    <TimelineIcon sx={{ fontSize: 48, color: colors.clay, mb: 1 }} />
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>
                                        No recent activity
                                    </Typography>
                                </Box>
                            ) : (
                                analytics.recentActivity.map((listing, index) => (
                                    <Box key={listing._id}>
                                        <Box sx={{ py: 1.5 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                                    <Typography
                                                        variant="body2"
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
                                                    <Typography variant="caption" sx={{ color: colors.taupe }}>
                                                        {listing.category} • {listing.quantity} {listing.unit || 'kg'}
                                                    </Typography>
                                                </Box>
                                                <Chip
                                                    label={listing.status}
                                                    size="small"
                                                    sx={{
                                                        ml: 1,
                                                        backgroundColor:
                                                            listing.status === 'active'
                                                                ? colors.sapGreenSubtle
                                                                : listing.status === 'sold'
                                                                ? '#DBEAFE'
                                                                : colors.sand,
                                                        color:
                                                            listing.status === 'active'
                                                                ? colors.sapGreen
                                                                : listing.status === 'sold'
                                                                ? '#3B82F6'
                                                                : colors.taupe,
                                                        fontWeight: 600,
                                                        fontSize: 10,
                                                    }}
                                                />
                                            </Box>
                                            <Typography variant="caption" sx={{ color: colors.taupe }}>
                                                {format(new Date(listing.createdAt), 'MMM d, yyyy')}
                                            </Typography>
                                        </Box>
                                        {index < analytics.recentActivity.length - 1 && (
                                            <Divider sx={{ borderColor: colors.clay }} />
                                        )}
                                    </Box>
                                ))
                            )}
                        </Box>
                    </ChartCard>
                </Grid>
            </Grid>
        </Container>
    );
};

export default ListingAnalytics;
