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
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    LinearProgress,
} from '@mui/material';
import {
    TrendingUp,
    TrendingDown,
    ShoppingCart,
    Assignment,
    CheckCircle,
    LocalShipping,
    Category,
    AttachMoney,
    Inventory,
    Business,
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
import { useGetMyRequirementsQuery } from '../redux/api/requirementApi';
import { useGetTransactionsQuery } from '../redux/api/transactionApi';
import { useGetAvailableMaterialsQuery } from '../redux/api/listingApi';
import { Loader } from '../components/common';
import { format, subDays, subMonths } from 'date-fns';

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

const chartColors = [
    colors.sapGreen,
    '#3B82F6',
    '#F59E0B',
    '#EF4444',
    '#8B5CF6',
    '#EC4899',
    '#10B981',
];

const categoryColors = {
    plastic: '#2196F3',
    paper: '#8D6E63',
    metal: '#607D8B',
    glass: '#00BCD4',
    ewaste: '#FF9800',
    textile: '#9C27B0',
};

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
                    backgroundColor: `${color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Icon sx={{ color, fontSize: 24 }} />
            </Box>
        </Box>
        {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 0.5 }}>
                {trend === 'up' ? (
                    <TrendingUp sx={{ fontSize: 16, color: colors.sapGreen }} />
                ) : (
                    <TrendingDown sx={{ fontSize: 16, color: '#EF4444' }} />
                )}
                <Typography
                    variant="caption"
                    sx={{ color: trend === 'up' ? colors.sapGreen : '#EF4444', fontWeight: 600 }}
                >
                    {trendValue}
                </Typography>
                <Typography variant="caption" sx={{ color: colors.taupe }}>
                    vs last month
                </Typography>
            </Box>
        )}
    </Paper>
);

const SourcingAnalytics = () => {
    const { data: requirements = [], isLoading: reqLoading } = useGetMyRequirementsQuery();
    const { data: transactions = [], isLoading: txLoading } = useGetTransactionsQuery({});
    const { data: materials = [], isLoading: matLoading } = useGetAvailableMaterialsQuery();

    const isLoading = reqLoading || txLoading || matLoading;

    // Calculate analytics data
    const analytics = useMemo(() => {
        // Requirements stats
        const openRequirements = requirements.filter(r => r.status === 'open').length;
        const closedRequirements = requirements.filter(r => r.status === 'closed').length;
        const totalRequirements = requirements.length;

        // Order stats (transactions where user is buyer)
        const orders = transactions.filter(t => t.type === 'purchase' || t.buyer);
        const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'delivered').length;
        const pendingOrders = orders.filter(o => ['pending', 'confirmed', 'processing', 'shipped'].includes(o.status)).length;
        const totalOrderValue = orders.reduce((sum, o) => sum + (o.totalAmount || o.amount || 0), 0);

        // Category breakdown from requirements
        const categoryBreakdown = requirements.reduce((acc, req) => {
            const cat = req.category || 'other';
            if (!acc[cat]) acc[cat] = { count: 0, quantity: 0 };
            acc[cat].count++;
            acc[cat].quantity += req.quantity || 0;
            return acc;
        }, {});

        const categoryData = Object.entries(categoryBreakdown).map(([name, data]) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            value: data.count,
            quantity: data.quantity,
            color: categoryColors[name] || colors.sapGreen,
        }));

        // Monthly trend data (last 6 months)
        const monthlyData = [];
        for (let i = 5; i >= 0; i--) {
            const monthDate = subMonths(new Date(), i);
            const monthName = format(monthDate, 'MMM');
            const monthReqs = requirements.filter(r => {
                const reqDate = new Date(r.createdAt);
                return format(reqDate, 'MMM yyyy') === format(monthDate, 'MMM yyyy');
            }).length;
            const monthOrders = orders.filter(o => {
                const orderDate = new Date(o.createdAt);
                return format(orderDate, 'MMM yyyy') === format(monthDate, 'MMM yyyy');
            }).length;
            monthlyData.push({
                name: monthName,
                requirements: monthReqs,
                orders: monthOrders,
            });
        }

        // Top suppliers (from transactions)
        const supplierMap = {};
        orders.forEach(o => {
            const sellerId = o.seller?._id || o.seller;
            const sellerName = o.seller?.name || 'Unknown Supplier';
            if (!supplierMap[sellerId]) {
                supplierMap[sellerId] = { name: sellerName, orders: 0, value: 0 };
            }
            supplierMap[sellerId].orders++;
            supplierMap[sellerId].value += o.totalAmount || o.amount || 0;
        });
        const topSuppliers = Object.values(supplierMap)
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);

        // Requirement fulfillment rate
        const fulfillmentRate = totalRequirements > 0 
            ? Math.round((closedRequirements / totalRequirements) * 100) 
            : 0;

        return {
            openRequirements,
            closedRequirements,
            totalRequirements,
            completedOrders,
            pendingOrders,
            totalOrderValue,
            categoryData,
            monthlyData,
            topSuppliers,
            fulfillmentRate,
            availableMaterials: materials.length,
        };
    }, [requirements, transactions, materials]);

    if (isLoading) {
        return <Loader fullScreen />;
    }

    return (
        <Box sx={{ backgroundColor: colors.sand, minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Page Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography 
                        variant="h4" 
                        sx={{ 
                            color: colors.forestGreen, 
                            fontWeight: 700,
                            mb: 1,
                        }}
                    >
                        Sourcing Analytics
                    </Typography>
                    <Typography sx={{ color: colors.taupe }}>
                        Track your material sourcing, requirements, and supplier performance
                    </Typography>
                </Box>

                {/* Key Metrics */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Active Requirements"
                            value={analytics.openRequirements}
                            subtitle={`${analytics.totalRequirements} total posted`}
                            icon={Assignment}
                            color={colors.sapGreen}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Orders Placed"
                            value={analytics.completedOrders + analytics.pendingOrders}
                            subtitle={`${analytics.pendingOrders} in progress`}
                            icon={ShoppingCart}
                            color="#3B82F6"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Total Spend"
                            value={`₹${analytics.totalOrderValue.toLocaleString()}`}
                            subtitle="All time purchases"
                            icon={AttachMoney}
                            color="#F59E0B"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Available Materials"
                            value={analytics.availableMaterials}
                            subtitle="Recycled products in market"
                            icon={Inventory}
                            color="#8B5CF6"
                        />
                    </Grid>
                </Grid>

                {/* Fulfillment Rate & Category Breakdown */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {/* Fulfillment Rate */}
                    <Grid item xs={12} md={4}>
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
                            <Typography variant="h6" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 3 }}>
                                Requirement Fulfillment
                            </Typography>
                            <Box sx={{ textAlign: 'center', mb: 3 }}>
                                <Typography variant="h2" sx={{ color: colors.sapGreen, fontWeight: 700 }}>
                                    {analytics.fulfillmentRate}%
                                </Typography>
                                <Typography variant="body2" sx={{ color: colors.taupe }}>
                                    of requirements fulfilled
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={analytics.fulfillmentRate}
                                sx={{
                                    height: 10,
                                    borderRadius: 5,
                                    backgroundColor: colors.clay,
                                    '& .MuiLinearProgress-bar': {
                                        backgroundColor: colors.sapGreen,
                                        borderRadius: 5,
                                    },
                                }}
                            />
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                                <Box>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>Open</Typography>
                                    <Typography variant="h6" sx={{ color: colors.forestGreen }}>
                                        {analytics.openRequirements}
                                    </Typography>
                                </Box>
                                <Box sx={{ textAlign: 'right' }}>
                                    <Typography variant="body2" sx={{ color: colors.taupe }}>Fulfilled</Typography>
                                    <Typography variant="h6" sx={{ color: colors.sapGreen }}>
                                        {analytics.closedRequirements}
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Category Distribution */}
                    <Grid item xs={12} md={8}>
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
                            <Typography variant="h6" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 2 }}>
                                Materials by Category
                            </Typography>
                            {analytics.categoryData.length > 0 ? (
                                <Box sx={{ display: 'flex', alignItems: 'center', height: 250 }}>
                                    <ResponsiveContainer width="50%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={analytics.categoryData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={90}
                                                paddingAngle={2}
                                                dataKey="value"
                                            >
                                                {analytics.categoryData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <Box sx={{ flex: 1 }}>
                                        {analytics.categoryData.map((cat, index) => (
                                            <Box 
                                                key={index} 
                                                sx={{ 
                                                    display: 'flex', 
                                                    alignItems: 'center', 
                                                    mb: 1,
                                                    gap: 1,
                                                }}
                                            >
                                                <Box 
                                                    sx={{ 
                                                        width: 12, 
                                                        height: 12, 
                                                        borderRadius: '50%', 
                                                        backgroundColor: cat.color 
                                                    }} 
                                                />
                                                <Typography variant="body2" sx={{ color: colors.forestGreen, flex: 1 }}>
                                                    {cat.name}
                                                </Typography>
                                                <Chip 
                                                    label={`${cat.value} req`} 
                                                    size="small"
                                                    sx={{ 
                                                        backgroundColor: `${cat.color}15`,
                                                        color: cat.color,
                                                        fontSize: '0.7rem',
                                                    }}
                                                />
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                            ) : (
                                <Box sx={{ textAlign: 'center', py: 5, color: colors.taupe }}>
                                    <Category sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} />
                                    <Typography>No requirement data yet</Typography>
                                </Box>
                            )}
                        </Paper>
                    </Grid>
                </Grid>

                {/* Monthly Trend & Top Suppliers */}
                <Grid container spacing={3}>
                    {/* Monthly Activity Trend */}
                    <Grid item xs={12} md={8}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: colors.warmWhite,
                                border: `1px solid ${colors.clay}`,
                            }}
                        >
                            <Typography variant="h6" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 2 }}>
                                Sourcing Activity (Last 6 Months)
                            </Typography>
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={analytics.monthlyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={colors.clay} />
                                    <XAxis 
                                        dataKey="name" 
                                        stroke={colors.taupe}
                                        tick={{ fontSize: 12 }}
                                    />
                                    <YAxis 
                                        stroke={colors.taupe}
                                        tick={{ fontSize: 12 }}
                                    />
                                    <Tooltip 
                                        contentStyle={{
                                            backgroundColor: colors.warmWhite,
                                            border: `1px solid ${colors.clay}`,
                                            borderRadius: 8,
                                        }}
                                    />
                                    <Legend />
                                    <Area
                                        type="monotone"
                                        dataKey="requirements"
                                        name="Requirements"
                                        stroke={colors.sapGreen}
                                        fill={`${colors.sapGreen}30`}
                                        strokeWidth={2}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="orders"
                                        name="Orders"
                                        stroke="#3B82F6"
                                        fill="#3B82F630"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Paper>
                    </Grid>

                    {/* Top Suppliers */}
                    <Grid item xs={12} md={4}>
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
                            <Typography variant="h6" sx={{ color: colors.forestGreen, fontWeight: 600, mb: 2 }}>
                                Top Suppliers
                            </Typography>
                            {analytics.topSuppliers.length > 0 ? (
                                <List sx={{ p: 0 }}>
                                    {analytics.topSuppliers.map((supplier, index) => (
                                        <ListItem 
                                            key={index}
                                            sx={{ 
                                                px: 0,
                                                borderBottom: index < analytics.topSuppliers.length - 1 
                                                    ? `1px solid ${colors.clay}` 
                                                    : 'none',
                                            }}
                                        >
                                            <ListItemAvatar>
                                                <Avatar sx={{ bgcolor: chartColors[index % chartColors.length] }}>
                                                    <Business />
                                                </Avatar>
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={supplier.name}
                                                secondary={`${supplier.orders} orders`}
                                                primaryTypographyProps={{ 
                                                    fontWeight: 500,
                                                    color: colors.forestGreen,
                                                }}
                                                secondaryTypographyProps={{ 
                                                    color: colors.taupe,
                                                    fontSize: '0.75rem',
                                                }}
                                            />
                                            <Typography 
                                                variant="body2" 
                                                sx={{ fontWeight: 600, color: colors.sapGreen }}
                                            >
                                                ₹{supplier.value.toLocaleString()}
                                            </Typography>
                                        </ListItem>
                                    ))}
                                </List>
                            ) : (
                                <Box sx={{ textAlign: 'center', py: 5, color: colors.taupe }}>
                                    <Business sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} />
                                    <Typography>No supplier data yet</Typography>
                                    <Typography variant="caption">
                                        Place orders to see your top suppliers
                                    </Typography>
                                </Box>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default SourcingAnalytics;
