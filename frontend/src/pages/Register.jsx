import React from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
    Box,
    Container,
    Typography,
    Paper,
    Link,
    Alert,
    Divider,
    Grid,
    alpha,
} from '@mui/material';
import RecyclingIcon from '@mui/icons-material/Recycling';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import FactoryIcon from '@mui/icons-material/Factory';
import { Input, Button, Select } from '../components/common';
import { useRegisterMutation } from '../redux/api/authApi';
import { loginSuccess } from '../redux/slices/authSlice';

const validationSchema = yup.object({
    name: yup
        .string()
        .min(2, 'Name must be at least 2 characters')
        .required('Name is required'),
    email: yup
        .string()
        .email('Enter a valid email')
        .required('Email is required'),
    password: yup
        .string()
        .min(6, 'Password should be of minimum 6 characters length')
        .required('Password is required'),
    role: yup
        .string()
        .oneOf(['generator', 'recycler', 'manufacturer'], 'Invalid role')
        .required('Role is required'),
});

const roles = [
    { 
        value: 'generator', 
        label: 'Waste Generator',
        description: 'I have waste materials to sell',
        icon: DeleteOutlineIcon,
        color: '#4A7C59',
    },
    { 
        value: 'recycler', 
        label: 'Recycler',
        description: 'I process and recycle materials',
        icon: RecyclingIcon,
        color: '#87A889',
    },
    { 
        value: 'manufacturer', 
        label: 'Manufacturer',
        description: 'I need recycled raw materials',
        icon: FactoryIcon,
        color: '#2D4739',
    },
];

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [register, { isLoading, error }] = useRegisterMutation();

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            role: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                const result = await register(values).unwrap();
                dispatch(loginSuccess(result));
                navigate('/dashboard');
            } catch (err) {
                console.error('Registration failed:', err);
            }
        },
    });

    return (
        <Box 
            sx={{ 
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#F5F0E8',
                py: 4,
            }}
        >
            <Container maxWidth="sm">
                <Paper 
                    elevation={0}
                    sx={{ 
                        p: { xs: 3, sm: 5 },
                        borderRadius: 4,
                        border: '1px solid #E6DDD0',
                        boxShadow: '0 8px 32px rgba(44, 56, 48, 0.08)',
                    }}
                >
                    {/* Logo and Header */}
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <Box
                            sx={{
                                width: 56,
                                height: 56,
                                borderRadius: '14px',
                                background: 'linear-gradient(135deg, #4A7C59 0%, #3A6347 100%)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 2,
                                boxShadow: '0 4px 14px rgba(74, 124, 89, 0.3)',
                            }}
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                            </svg>
                        </Box>
                        <Typography 
                            variant="h4" 
                            sx={{ 
                                fontWeight: 700,
                                color: '#2D4739',
                                mb: 1,
                            }}
                        >
                            Join TechVanza
                        </Typography>
                        <Typography 
                            variant="body1"
                            sx={{ color: '#8A7F71' }}
                        >
                            Start your journey towards a sustainable future
                        </Typography>
                    </Box>

                    {error && (
                        <Alert 
                            severity="error" 
                            sx={{ 
                                mb: 3,
                                borderRadius: 2,
                                backgroundColor: '#FAECEC',
                                color: '#8B4444',
                            }}
                        >
                            {error?.data?.message || 'Registration failed. Please try again.'}
                        </Alert>
                    )}

                    <form onSubmit={formik.handleSubmit}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                            {/* Role Selection Cards */}
                            <Box>
                                <Typography 
                                    variant="subtitle2" 
                                    sx={{ 
                                        mb: 1.5, 
                                        color: '#2D4739',
                                        fontWeight: 600,
                                    }}
                                >
                                    I am a...
                                </Typography>
                                <Grid container spacing={1.5}>
                                    {roles.map((role) => {
                                        const Icon = role.icon;
                                        const isSelected = formik.values.role === role.value;
                                        return (
                                            <Grid item xs={12} sm={4} key={role.value}>
                                                <Box
                                                    onClick={() => formik.setFieldValue('role', role.value)}
                                                    sx={{
                                                        p: 2,
                                                        borderRadius: 2,
                                                        border: '2px solid',
                                                        borderColor: isSelected ? role.color : '#E6DDD0',
                                                        backgroundColor: isSelected ? alpha(role.color, 0.08) : '#FAF7F2',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.2s ease',
                                                        textAlign: 'center',
                                                        '&:hover': {
                                                            borderColor: role.color,
                                                            backgroundColor: alpha(role.color, 0.05),
                                                        },
                                                    }}
                                                >
                                                    <Icon 
                                                        sx={{ 
                                                            fontSize: 28, 
                                                            color: isSelected ? role.color : '#8A7F71',
                                                            mb: 0.5,
                                                        }} 
                                                    />
                                                    <Typography 
                                                        variant="body2" 
                                                        sx={{ 
                                                            fontWeight: 600,
                                                            color: isSelected ? role.color : '#2D4739',
                                                        }}
                                                    >
                                                        {role.label}
                                                    </Typography>
                                                    <Typography 
                                                        variant="caption" 
                                                        sx={{ 
                                                            color: '#8A7F71',
                                                            display: { xs: 'none', sm: 'block' },
                                                        }}
                                                    >
                                                        {role.description}
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        );
                                    })}
                                </Grid>
                                {formik.touched.role && formik.errors.role && (
                                    <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
                                        {formik.errors.role}
                                    </Typography>
                                )}
                            </Box>

                            <Divider sx={{ borderColor: '#E6DDD0' }} />

                            <Input
                                id="name"
                                name="name"
                                label="Full Name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.name && formik.errors.name}
                            />
                            <Input
                                id="email"
                                name="email"
                                label="Email Address"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && formik.errors.email}
                            />
                            <Input
                                id="password"
                                name="password"
                                label="Password"
                                type="password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.password && formik.errors.password}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                loading={isLoading}
                                fullWidth
                                sx={{ 
                                    mt: 1,
                                    py: 1.5,
                                    fontSize: '1rem',
                                }}
                            >
                                Create Account
                            </Button>
                        </Box>
                    </form>

                    <Divider sx={{ my: 3, borderColor: '#E6DDD0' }}>
                        <Typography variant="body2" sx={{ color: '#A69B8D', px: 2 }}>
                            or
                        </Typography>
                    </Divider>

                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" sx={{ color: '#8A7F71' }}>
                            Already have an account?{' '}
                            <Link 
                                component={RouterLink} 
                                to="/login"
                                sx={{ 
                                    color: '#4A7C59',
                                    fontWeight: 600,
                                    textDecoration: 'none',
                                    '&:hover': {
                                        textDecoration: 'underline',
                                    }
                                }}
                            >
                                Sign In
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Register;
