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
} from '@mui/material';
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
    { value: 'generator', label: 'Waste Generator' },
    { value: 'recycler', label: 'Recycler' },
    { value: 'manufacturer', label: 'Manufacturer' },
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
            role: 'generator',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                const result = await register(values).unwrap();
                dispatch(loginSuccess(result));
                navigate('/');
            } catch (err) {
                console.error('Registration failed:', err);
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
                        Create Account
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ width: '100%' }}>
                            {error?.data?.message || 'Registration failed. Please try again.'}
                        </Alert>
                    )}

                    <form onSubmit={formik.handleSubmit} style={{ width: '100%' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Input
                                id="name"
                                name="name"
                                label="Full Name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
                                autoFocus
                            />
                            <Input
                                id="email"
                                name="email"
                                label="Email Address"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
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
                            />
                            <Select
                                id="role"
                                name="role"
                                label="I am a..."
                                options={roles}
                                value={formik.values.role}
                                onChange={formik.handleChange}
                                error={formik.touched.role && Boolean(formik.errors.role)}
                                helperText={formik.touched.role && formik.errors.role}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                loading={isLoading}
                                fullWidth
                            >
                                Sign Up
                            </Button>
                        </Box>
                    </form>

                    <Box sx={{ mt: 2 }}>
                        <Link component={RouterLink} to="/login" variant="body2">
                            {"Already have an account? Sign In"}
                        </Link>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default Register;
