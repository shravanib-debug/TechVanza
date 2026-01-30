import { createTheme, alpha } from '@mui/material/styles';

// ==========================================
// EARTH-INSPIRED INTERNAL THEME
// Brand: "Dark Eco Hero → Light Earth Workspace"
// ==========================================

// Color Palette - Earthy, Sustainable, Calm
const colors = {
    // Primary Greens (softened from landing page neon)
    sapGreen: {
        main: '#4A7C59',      // Sap Green - Primary action color
        light: '#6B9B7A',     // Lighter for hover states
        dark: '#3A6347',      // Darker for pressed states
        subtle: '#E8F0EA',    // Very light for backgrounds
    },
    sageGreen: {
        main: '#87A889',      // Sage - Secondary green
        light: '#A5C4A7',     // Light sage
        dark: '#6A8B6C',      // Dark sage
    },
    forestGreen: {
        main: '#2D4739',      // Forest green for headings
        light: '#3D5F4A',
        dark: '#1E3026',
    },

    // Earthy Neutrals
    sand: {
        main: '#F5F0E8',      // Primary background
        light: '#FAF7F2',     // Lighter surfaces
        dark: '#E8E0D4',      // Darker beige
    },
    clay: {
        main: '#E6DDD0',      // Secondary surfaces
        light: '#EDE6DC',     // Light clay
        dark: '#D4C8B8',      // Darker clay for borders
    },
    taupe: {
        main: '#A69B8D',      // Muted text
        light: '#BDB3A5',
        dark: '#8A7F71',
    },

    // Functional Colors
    charcoalGreen: '#2C3830',  // Dark text (not pure black)
    warmWhite: '#FFFFFF',      // Card backgrounds
    warmCream: '#FFFEF8',      // Slightly warm white
};

// Create the internal pages theme
const createEarthTheme = () => {
    return createTheme({
        palette: {
            mode: 'light',
            primary: {
                main: colors.sapGreen.main,
                light: colors.sapGreen.light,
                dark: colors.sapGreen.dark,
                contrastText: '#FFFFFF',
            },
            secondary: {
                main: colors.sageGreen.main,
                light: colors.sageGreen.light,
                dark: colors.sageGreen.dark,
                contrastText: '#FFFFFF',
            },
            success: {
                main: colors.sapGreen.main,
                light: colors.sapGreen.subtle,
                dark: colors.sapGreen.dark,
            },
            warning: {
                main: '#C4A35A',  // Warm gold
                light: '#E5D4A1',
                dark: '#9A7F3C',
            },
            error: {
                main: '#B85C5C',  // Muted terracotta red
                light: '#D4A5A5',
                dark: '#8B4444',
            },
            info: {
                main: colors.sageGreen.main,
                light: colors.sageGreen.light,
                dark: colors.sageGreen.dark,
            },
            background: {
                default: colors.sand.main,      // Warm beige background
                paper: colors.warmWhite,         // White for cards
                sidebar: colors.clay.main,       // Clay for sidebar
                surface: colors.sand.light,      // Light surfaces
            },
            text: {
                primary: colors.charcoalGreen,
                secondary: colors.taupe.dark,
                disabled: colors.taupe.light,
            },
            divider: colors.clay.dark,
            action: {
                active: colors.sapGreen.main,
                hover: alpha(colors.sapGreen.main, 0.08),
                selected: alpha(colors.sapGreen.main, 0.12),
                disabled: colors.taupe.light,
                disabledBackground: colors.clay.light,
            },
        },

        typography: {
            fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
            h1: {
                fontWeight: 700,
                color: colors.forestGreen.main,
                letterSpacing: '-0.02em',
            },
            h2: {
                fontWeight: 600,
                color: colors.forestGreen.main,
                letterSpacing: '-0.01em',
            },
            h3: {
                fontWeight: 600,
                color: colors.forestGreen.main,
            },
            h4: {
                fontWeight: 600,
                color: colors.forestGreen.main,
            },
            h5: {
                fontWeight: 600,
                color: colors.charcoalGreen,
            },
            h6: {
                fontWeight: 600,
                color: colors.charcoalGreen,
            },
            subtitle1: {
                color: colors.taupe.dark,
                lineHeight: 1.6,
            },
            subtitle2: {
                color: colors.taupe.dark,
                fontWeight: 500,
            },
            body1: {
                color: colors.charcoalGreen,
                lineHeight: 1.7,
            },
            body2: {
                color: colors.taupe.dark,
                lineHeight: 1.6,
            },
            button: {
                textTransform: 'none',
                fontWeight: 600,
            },
        },

        shape: {
            borderRadius: 12,
        },

        shadows: [
            'none',
            '0px 1px 3px rgba(44, 56, 48, 0.04)',
            '0px 2px 6px rgba(44, 56, 48, 0.06)',
            '0px 4px 12px rgba(44, 56, 48, 0.08)',
            '0px 6px 16px rgba(44, 56, 48, 0.10)',
            '0px 8px 20px rgba(44, 56, 48, 0.12)',
            '0px 10px 24px rgba(44, 56, 48, 0.14)',
            '0px 12px 28px rgba(44, 56, 48, 0.16)',
            '0px 14px 32px rgba(44, 56, 48, 0.18)',
            '0px 16px 36px rgba(44, 56, 48, 0.20)',
            ...Array(15).fill('0px 16px 36px rgba(44, 56, 48, 0.20)'),
        ],

        components: {
            // AppBar - Clean, grounded navigation
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.warmWhite,
                        color: colors.charcoalGreen,
                        boxShadow: `0 1px 0 ${colors.clay.dark}`,
                    },
                },
                defaultProps: {
                    elevation: 0,
                },
            },

            // Buttons - Sap green primary, outlined secondary
            MuiButton: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                        borderRadius: 10,
                        fontWeight: 600,
                        padding: '10px 20px',
                        transition: 'all 0.2s ease',
                    },
                    contained: {
                        boxShadow: 'none',
                        '&:hover': {
                            boxShadow: '0 4px 12px rgba(74, 124, 89, 0.25)',
                            transform: 'translateY(-1px)',
                        },
                    },
                    containedPrimary: {
                        background: `linear-gradient(135deg, ${colors.sapGreen.main} 0%, ${colors.sapGreen.dark} 100%)`,
                        '&:hover': {
                            background: `linear-gradient(135deg, ${colors.sapGreen.light} 0%, ${colors.sapGreen.main} 100%)`,
                        },
                    },
                    outlined: {
                        borderWidth: 2,
                        '&:hover': {
                            borderWidth: 2,
                            backgroundColor: alpha(colors.sapGreen.main, 0.04),
                        },
                    },
                    outlinedPrimary: {
                        borderColor: colors.sapGreen.main,
                        color: colors.sapGreen.main,
                    },
                    text: {
                        '&:hover': {
                            backgroundColor: alpha(colors.sapGreen.main, 0.08),
                        },
                    },
                },
            },

            // Cards - White with soft shadow, paper-like
            MuiCard: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.warmWhite,
                        borderRadius: 16,
                        boxShadow: '0 2px 12px rgba(44, 56, 48, 0.06)',
                        border: `1px solid ${colors.clay.light}`,
                        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                        '&:hover': {
                            boxShadow: '0 8px 24px rgba(44, 56, 48, 0.10)',
                        },
                    },
                },
            },

            MuiCardHeader: {
                styleOverrides: {
                    root: {
                        borderBottom: `1px solid ${colors.clay.light}`,
                        backgroundColor: colors.sand.light,
                    },
                    title: {
                        color: colors.forestGreen.main,
                        fontWeight: 600,
                    },
                },
            },

            // Paper - Elevated surfaces
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.warmWhite,
                        backgroundImage: 'none',
                    },
                    rounded: {
                        borderRadius: 16,
                    },
                    elevation1: {
                        boxShadow: '0 2px 8px rgba(44, 56, 48, 0.06)',
                    },
                    elevation2: {
                        boxShadow: '0 4px 16px rgba(44, 56, 48, 0.08)',
                    },
                    elevation3: {
                        boxShadow: '0 6px 20px rgba(44, 56, 48, 0.10)',
                    },
                },
            },

            // Inputs - Beige background with green focus
            MuiTextField: {
                styleOverrides: {
                    root: {
                        '& .MuiOutlinedInput-root': {
                            backgroundColor: colors.sand.light,
                            borderRadius: 10,
                            '& fieldset': {
                                borderColor: colors.clay.dark,
                                borderWidth: 1,
                            },
                            '&:hover fieldset': {
                                borderColor: colors.sageGreen.main,
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: colors.sapGreen.main,
                                borderWidth: 2,
                            },
                        },
                        '& .MuiInputLabel-root': {
                            color: colors.taupe.dark,
                            '&.Mui-focused': {
                                color: colors.sapGreen.main,
                            },
                        },
                    },
                },
            },

            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.sand.light,
                        borderRadius: 10,
                        '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: colors.clay.dark,
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: colors.sageGreen.main,
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: colors.sapGreen.main,
                            borderWidth: 2,
                        },
                    },
                },
            },

            // Drawer / Sidebar - Slightly darker beige
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        backgroundColor: colors.sand.light,
                        borderRight: `1px solid ${colors.clay.dark}`,
                    },
                },
            },

            // List Items - Clean navigation
            MuiListItemButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        margin: '2px 8px',
                        padding: '10px 16px',
                        '&.Mui-selected': {
                            backgroundColor: alpha(colors.sapGreen.main, 0.12),
                            color: colors.sapGreen.main,
                            '&:hover': {
                                backgroundColor: alpha(colors.sapGreen.main, 0.16),
                            },
                            '& .MuiListItemIcon-root': {
                                color: colors.sapGreen.main,
                            },
                        },
                        '&:hover': {
                            backgroundColor: alpha(colors.sapGreen.main, 0.06),
                        },
                    },
                },
            },

            MuiListItemIcon: {
                styleOverrides: {
                    root: {
                        color: colors.taupe.dark,
                        minWidth: 40,
                    },
                },
            },

            // Chips - Role indicators
            MuiChip: {
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        fontWeight: 500,
                    },
                    colorPrimary: {
                        backgroundColor: alpha(colors.sapGreen.main, 0.12),
                        color: colors.sapGreen.dark,
                    },
                    colorSecondary: {
                        backgroundColor: alpha(colors.sageGreen.main, 0.15),
                        color: colors.sageGreen.dark,
                    },
                    colorSuccess: {
                        backgroundColor: colors.sapGreen.subtle,
                        color: colors.sapGreen.dark,
                    },
                },
            },

            // Tables - Light zebra striping
            MuiTableContainer: {
                styleOverrides: {
                    root: {
                        borderRadius: 12,
                        border: `1px solid ${colors.clay.dark}`,
                    },
                },
            },

            MuiTableHead: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.sand.main,
                        '& .MuiTableCell-head': {
                            color: colors.forestGreen.main,
                            fontWeight: 600,
                            borderBottom: `2px solid ${colors.clay.dark}`,
                        },
                    },
                },
            },

            MuiTableRow: {
                styleOverrides: {
                    root: {
                        '&:nth-of-type(even)': {
                            backgroundColor: colors.sand.light,
                        },
                        '&:hover': {
                            backgroundColor: alpha(colors.sapGreen.main, 0.04),
                        },
                    },
                },
            },

            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderBottom: `1px solid ${colors.clay.light}`,
                        padding: '14px 16px',
                    },
                },
            },

            // Tabs - Underline style
            MuiTabs: {
                styleOverrides: {
                    root: {
                        borderBottom: `1px solid ${colors.clay.dark}`,
                    },
                    indicator: {
                        height: 3,
                        borderRadius: '3px 3px 0 0',
                        backgroundColor: colors.sapGreen.main,
                    },
                },
            },

            MuiTab: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        color: colors.taupe.dark,
                        '&.Mui-selected': {
                            color: colors.sapGreen.main,
                            fontWeight: 600,
                        },
                    },
                },
            },

            // Dividers - Subtle
            MuiDivider: {
                styleOverrides: {
                    root: {
                        borderColor: colors.clay.dark,
                    },
                },
            },

            // Alerts - Calm validation states
            MuiAlert: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                    },
                    standardSuccess: {
                        backgroundColor: colors.sapGreen.subtle,
                        color: colors.sapGreen.dark,
                        '& .MuiAlert-icon': {
                            color: colors.sapGreen.main,
                        },
                    },
                    standardError: {
                        backgroundColor: '#FAECEC',
                        color: '#8B4444',
                    },
                    standardWarning: {
                        backgroundColor: '#FEF7E8',
                        color: '#9A7F3C',
                    },
                    standardInfo: {
                        backgroundColor: alpha(colors.sageGreen.main, 0.1),
                        color: colors.sageGreen.dark,
                    },
                },
            },

            // Tooltip
            MuiTooltip: {
                styleOverrides: {
                    tooltip: {
                        backgroundColor: colors.charcoalGreen,
                        borderRadius: 8,
                        fontSize: '0.8rem',
                        padding: '8px 12px',
                    },
                },
            },

            // Dialog
            MuiDialog: {
                styleOverrides: {
                    paper: {
                        borderRadius: 16,
                        boxShadow: '0 24px 48px rgba(44, 56, 48, 0.16)',
                    },
                },
            },

            MuiDialogTitle: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.sand.light,
                        borderBottom: `1px solid ${colors.clay.dark}`,
                        color: colors.forestGreen.main,
                        fontWeight: 600,
                    },
                },
            },

            // Menu
            MuiMenu: {
                styleOverrides: {
                    paper: {
                        borderRadius: 12,
                        boxShadow: '0 8px 24px rgba(44, 56, 48, 0.12)',
                        border: `1px solid ${colors.clay.light}`,
                    },
                },
            },

            MuiMenuItem: {
                styleOverrides: {
                    root: {
                        borderRadius: 6,
                        margin: '2px 6px',
                        '&:hover': {
                            backgroundColor: alpha(colors.sapGreen.main, 0.08),
                        },
                        '&.Mui-selected': {
                            backgroundColor: alpha(colors.sapGreen.main, 0.12),
                        },
                    },
                },
            },

            // Badge
            MuiBadge: {
                styleOverrides: {
                    colorPrimary: {
                        backgroundColor: colors.sapGreen.main,
                    },
                },
            },

            // Avatar
            MuiAvatar: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.sageGreen.main,
                    },
                },
            },

            // Progress indicators
            MuiLinearProgress: {
                styleOverrides: {
                    root: {
                        borderRadius: 4,
                        backgroundColor: colors.clay.main,
                    },
                    barColorPrimary: {
                        backgroundColor: colors.sapGreen.main,
                    },
                },
            },

            MuiCircularProgress: {
                styleOverrides: {
                    colorPrimary: {
                        color: colors.sapGreen.main,
                    },
                },
            },

            // Skeleton
            MuiSkeleton: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.clay.light,
                    },
                },
            },
        },
    });
};

// Export colors for custom use
export { colors };

// Export the theme
export const earthTheme = createEarthTheme();
export default earthTheme;
