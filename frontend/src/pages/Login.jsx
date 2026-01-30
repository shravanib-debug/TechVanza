import React from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
    Box,
    Container,
    Typography,
    Paper,
    Link,
    Alert,
    Divider,
} from '@mui/material';
import { Input, Button } from '../components/common';
import { useLoginMutation } from '../redux/api/authApi';
import { loginSuccess } from '../redux/slices/authSlice';

const validationSchema = yup.object({
    email: yup
        .string()
        .email('Enter a valid email')
        .required('Email is required'),
    password: yup
        .string()
        .min(6, 'Password should be of minimum 6 characters length')
        .required('Password is required'),
});

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const [login, { isLoading, error }] = useLoginMutation();

    // Redirect to dashboard after login
    const from = location.state?.from?.pathname || '/dashboard';

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                const result = await login(values).unwrap();
                dispatch(loginSuccess(result));
                navigate(from, { replace: true });
            } catch (err) {
                console.error('Login failed:', err);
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
                            Welcome Back
                        </Typography>
                        <Typography 
                            variant="body1"
                            sx={{ color: '#8A7F71' }}
                        >
                            Sign in to continue your sustainable journey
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
                            {error?.data?.message || 'Login failed. Please try again.'}
                        </Alert>
                    )}

                    <form onSubmit={formik.handleSubmit}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                            <Input
                                id="email"
                                name="email"
                                label="Email Address"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && formik.errors.email}
                                autoComplete="email"
                                autoFocus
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
                                autoComplete="current-password"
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
                                Sign In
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
                            Don't have an account?{' '}
                            <Link 
                                component={RouterLink} 
                                to="/register"
                                sx={{ 
                                    color: '#4A7C59',
                                    fontWeight: 600,
                                    textDecoration: 'none',
                                    '&:hover': {
                                        textDecoration: 'underline',
                                    }
                                }}
                            >
                                Sign Up
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;
