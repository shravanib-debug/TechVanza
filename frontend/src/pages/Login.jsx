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

    // Redirect to where user was trying to go, or home
    const from = location.state?.from?.pathname || '/';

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
        <Container maxWidth="xs">
            <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Typography component="h1" variant="h5">
                        Sign In
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ width: '100%' }}>
                            {error?.data?.message || 'Login failed. Please try again.'}
                        </Alert>
                    )}

                    <form onSubmit={formik.handleSubmit} style={{ width: '100%' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Input
                                id="email"
                                name="email"
                                label="Email Address"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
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
                                error={formik.touched.password && Boolean(formik.errors.password)}
                                helperText={formik.touched.password && formik.errors.password}
                                autoComplete="current-password"
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                loading={isLoading}
                                fullWidth
                            >
                                Sign In
                            </Button>
                        </Box>
                    </form>

                    <Box sx={{ mt: 2 }}>
                        <Link component={RouterLink} to="/register" variant="body2">
                            {"Don't have an account? Sign Up"}
                        </Link>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default Login;
