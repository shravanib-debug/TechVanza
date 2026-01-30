import React, { useState } from 'react';
import {
    Container,
    Paper,
    Typography,
    Grid,
    Box,
    Switch,
    FormControlLabel,
    FormGroup,
    Divider,
    Button,
    TextField,
    Alert,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Slider,
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useUpdatePreferencesMutation, useChangePasswordMutation } from '../redux/api/authApi';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const passwordSchema = Yup.object({
    currentPassword: Yup.string().required('Current password is required'),
    newPassword: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('New password is required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword')], 'Passwords must match')
        .required('Please confirm your password'),
});

const Settings = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [updatePreferences, { isLoading: isUpdatingPrefs }] = useUpdatePreferencesMutation();
    const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();
    
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);

    // Notification settings
    const [notifications, setNotifications] = useState({
        email: user?.preferences?.notifications?.email ?? true,
        push: user?.preferences?.notifications?.push ?? true,
        sms: user?.preferences?.notifications?.sms ?? false,
        newListings: user?.preferences?.notifications?.newListings ?? true,
        priceAlerts: user?.preferences?.notifications?.priceAlerts ?? true,
        messages: user?.preferences?.notifications?.messages ?? true,
    });

    // Location settings
    const [locationSettings, setLocationSettings] = useState({
        defaultRadius: user?.preferences?.defaultRadius || 25,
        autoDetect: user?.preferences?.autoDetectLocation ?? true,
    });

    // Privacy settings
    const [privacy, setPrivacy] = useState({
        showPhone: user?.preferences?.privacy?.showPhone ?? false,
        showEmail: user?.preferences?.privacy?.showEmail ?? true,
        allowMessages: user?.preferences?.privacy?.allowMessages ?? true,
    });

    const handleNotificationChange = (event) => {
        setNotifications({
            ...notifications,
            [event.target.name]: event.target.checked,
        });
    };

    const handlePrivacyChange = (event) => {
        setPrivacy({
            ...privacy,
            [event.target.name]: event.target.checked,
        });
    };

    const handleSavePreferences = async () => {
        try {
            await updatePreferences({
                notifications,
                defaultRadius: locationSettings.defaultRadius,
                autoDetectLocation: locationSettings.autoDetect,
                privacy,
            }).unwrap();
            setSuccess('Preferences updated successfully!');
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError(err?.data?.message || 'Failed to update preferences');
        }
    };

    const passwordFormik = useFormik({
        initialValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        },
        validationSchema: passwordSchema,
        onSubmit: async (values, { resetForm }) => {
            try {
                await changePassword({
                    currentPassword: values.currentPassword,
                    newPassword: values.newPassword,
                }).unwrap();
                setSuccess('Password changed successfully!');
                resetForm();
                setTimeout(() => setSuccess(null), 3000);
            } catch (err) {
                setError(err?.data?.message || 'Failed to change password');
            }
        },
    });

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>
                Settings
            </Typography>

            {success && (
                <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>
                    {success}
                </Alert>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            <Grid container spacing={3}>
                {/* Notification Settings */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Notification Settings
                        </Typography>
                        <FormGroup>
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={notifications.email}
                                                onChange={handleNotificationChange}
                                                name="email"
                                            />
                                        }
                                        label="Email Notifications"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={notifications.push}
                                                onChange={handleNotificationChange}
                                                name="push"
                                            />
                                        }
                                        label="Push Notifications"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={notifications.sms}
                                                onChange={handleNotificationChange}
                                                name="sms"
                                            />
                                        }
                                        label="SMS Notifications"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={notifications.newListings}
                                                onChange={handleNotificationChange}
                                                name="newListings"
                                            />
                                        }
                                        label="New Listings Alerts"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={notifications.priceAlerts}
                                                onChange={handleNotificationChange}
                                                name="priceAlerts"
                                            />
                                        }
                                        label="Price Drop Alerts"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={notifications.messages}
                                                onChange={handleNotificationChange}
                                                name="messages"
                                            />
                                        }
                                        label="Message Notifications"
                                    />
                                </Grid>
                            </Grid>
                        </FormGroup>
                    </Paper>
                </Grid>

                {/* Location Settings */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Location Settings
                        </Typography>
                        <Box sx={{ mb: 3 }}>
                            <Typography gutterBottom>
                                Default Search Radius: {locationSettings.defaultRadius} km
                            </Typography>
                            <Slider
                                value={locationSettings.defaultRadius}
                                onChange={(e, value) =>
                                    setLocationSettings({ ...locationSettings, defaultRadius: value })
                                }
                                min={5}
                                max={100}
                                step={5}
                                marks={[
                                    { value: 5, label: '5km' },
                                    { value: 25, label: '25km' },
                                    { value: 50, label: '50km' },
                                    { value: 100, label: '100km' },
                                ]}
                            />
                        </Box>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={locationSettings.autoDetect}
                                    onChange={(e) =>
                                        setLocationSettings({ ...locationSettings, autoDetect: e.target.checked })
                                    }
                                />
                            }
                            label="Auto-detect my location"
                        />
                    </Paper>
                </Grid>

                {/* Privacy Settings */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Privacy Settings
                        </Typography>
                        <FormGroup>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={privacy.showPhone}
                                        onChange={handlePrivacyChange}
                                        name="showPhone"
                                    />
                                }
                                label="Show phone number on profile"
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={privacy.showEmail}
                                        onChange={handlePrivacyChange}
                                        name="showEmail"
                                    />
                                }
                                label="Show email on profile"
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={privacy.allowMessages}
                                        onChange={handlePrivacyChange}
                                        name="allowMessages"
                                    />
                                }
                                label="Allow messages from other users"
                            />
                        </FormGroup>
                        <Box sx={{ mt: 2 }}>
                            <Button
                                variant="contained"
                                onClick={handleSavePreferences}
                                disabled={isUpdatingPrefs}
                            >
                                Save Preferences
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Change Password */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Change Password
                        </Typography>
                        <Box component="form" onSubmit={passwordFormik.handleSubmit}>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        type="password"
                                        label="Current Password"
                                        name="currentPassword"
                                        value={passwordFormik.values.currentPassword}
                                        onChange={passwordFormik.handleChange}
                                        error={
                                            passwordFormik.touched.currentPassword &&
                                            Boolean(passwordFormik.errors.currentPassword)
                                        }
                                        helperText={
                                            passwordFormik.touched.currentPassword &&
                                            passwordFormik.errors.currentPassword
                                        }
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        type="password"
                                        label="New Password"
                                        name="newPassword"
                                        value={passwordFormik.values.newPassword}
                                        onChange={passwordFormik.handleChange}
                                        error={
                                            passwordFormik.touched.newPassword &&
                                            Boolean(passwordFormik.errors.newPassword)
                                        }
                                        helperText={
                                            passwordFormik.touched.newPassword &&
                                            passwordFormik.errors.newPassword
                                        }
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        type="password"
                                        label="Confirm New Password"
                                        name="confirmPassword"
                                        value={passwordFormik.values.confirmPassword}
                                        onChange={passwordFormik.handleChange}
                                        error={
                                            passwordFormik.touched.confirmPassword &&
                                            Boolean(passwordFormik.errors.confirmPassword)
                                        }
                                        helperText={
                                            passwordFormik.touched.confirmPassword &&
                                            passwordFormik.errors.confirmPassword
                                        }
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        disabled={isChangingPassword}
                                    >
                                        Change Password
                                    </Button>
                                </Grid>
                            </Grid>
                        </Box>
                    </Paper>
                </Grid>

                {/* Danger Zone */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3, border: '1px solid', borderColor: 'error.main' }}>
                        <Typography variant="h6" color="error" gutterBottom>
                            Danger Zone
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Once you delete your account, there is no going back. Please be certain.
                        </Typography>
                        <Button variant="outlined" color="error">
                            Delete Account
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Settings;
