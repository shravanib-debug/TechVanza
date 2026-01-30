import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    sidebarOpen: true,
    modalOpen: false,
    modalContent: null,
    toast: {
        open: false,
        message: '',
        severity: 'info', // 'success' | 'error' | 'warning' | 'info'
    },
    theme: localStorage.getItem('theme') || 'light',
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },
        setSidebarOpen: (state, action) => {
            state.sidebarOpen = action.payload;
        },
        openModal: (state, action) => {
            state.modalOpen = true;
            state.modalContent = action.payload;
        },
        closeModal: (state) => {
            state.modalOpen = false;
            state.modalContent = null;
        },
        showToast: (state, action) => {
            state.toast = {
                open: true,
                message: action.payload.message,
                severity: action.payload.severity || 'info',
            };
        },
        hideToast: (state) => {
            state.toast.open = false;
        },
        setTheme: (state, action) => {
            state.theme = action.payload;
            localStorage.setItem('theme', action.payload);
        },
        toggleTheme: (state) => {
            const newTheme = state.theme === 'light' ? 'dark' : 'light';
            state.theme = newTheme;
            localStorage.setItem('theme', newTheme);
        },
    },
});

export const {
    setLoading,
    toggleSidebar,
    setSidebarOpen,
    openModal,
    closeModal,
    showToast,
    hideToast,
    setTheme,
    toggleTheme,
} = uiSlice.actions;

export default uiSlice.reducer;
