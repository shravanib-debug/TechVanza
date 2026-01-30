import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import AppRoutes from './routes/AppRoutes';
import { Toast, ErrorBoundary } from './components/common';

// MUI Theme Configuration
const theme = createTheme({
    palette: {
        primary: {
            main: '#2E7D32', // Green 800
            light: '#4CAF50', // Green 500
            dark: '#1B5E20', // Green 900
        },
        secondary: {
            main: '#FF9800', // Orange 500
        },
        background: {
            default: '#f5f5f5',
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontWeight: 700 },
        h2: { fontWeight: 600 },
        h3: { fontWeight: 600 },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    borderRadius: 8,
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                },
            },
        },
    },
});

function App() {
    return (
        <Provider store={store}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <ErrorBoundary>
                    <BrowserRouter>
                        <AppRoutes />
                        <Toast />
                    </BrowserRouter>
                </ErrorBoundary>
            </ThemeProvider>
        </Provider>
    );
}

export default App;
