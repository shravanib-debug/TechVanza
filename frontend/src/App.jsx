import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import AppRoutes from './routes/AppRoutes';
import { Toast, ErrorBoundary } from './components/common';
import { earthTheme } from './theme';

function App() {
    return (
        <Provider store={store}>
            <ThemeProvider theme={earthTheme}>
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
