import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Grid, Typography, Link, IconButton, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import RecyclingIcon from '@mui/icons-material/Recycling';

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
    taupeDark: '#6B6157',
    charcoalGreen: '#2C3830',
    warmWhite: '#FFFFFF',
};

/**
 * Footer Component - Earth Theme
 */
function Footer() {
    const linkStyle = {
        color: colors.taupe,
        textDecoration: 'none',
        display: 'block',
        py: 0.75,
        fontSize: '0.9rem',
        transition: 'color 0.2s ease',
        '&:hover': {
            color: colors.sapGreen,
        },
    };

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: colors.sandLight,
                borderTop: `1px solid ${colors.clayDark}`,
            }}
        >
            <Container maxWidth="lg">
                {/* Main Footer Content */}
                <Grid container spacing={4} sx={{ py: 6 }}>
                    {/* Brand Section */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                            <Box
                                sx={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: 2,
                                    backgroundColor: colors.sapGreenSubtle,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <RecyclingIcon sx={{ color: colors.sapGreen, fontSize: 24 }} />
                            </Box>
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    fontWeight: 700, 
                                    color: colors.forestGreen,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                TechVanza
                            </Typography>
                        </Box>
                        <Typography 
                            variant="body2" 
                            sx={{ 
                                color: colors.taupe, 
                                lineHeight: 1.7,
                                maxWidth: 280,
                            }}
                        >
                            Connecting waste to value. Building a sustainable circular economy for India's future.
                        </Typography>
                        
                        {/* Social Icons */}
                        <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
                            {[
                                { icon: <FacebookIcon />, label: 'Facebook' },
                                { icon: <TwitterIcon />, label: 'Twitter' },
                                { icon: <LinkedInIcon />, label: 'LinkedIn' },
                                { icon: <InstagramIcon />, label: 'Instagram' },
                            ].map((social) => (
                                <IconButton
                                    key={social.label}
                                    href="#"
                                    aria-label={social.label}
                                    sx={{
                                        color: colors.taupe,
                                        backgroundColor: colors.warmWhite,
                                        border: `1px solid ${colors.clay}`,
                                        width: 40,
                                        height: 40,
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            backgroundColor: colors.sapGreenSubtle,
                                            color: colors.sapGreen,
                                            borderColor: colors.sapGreen,
                                        },
                                    }}
                                >
                                    {social.icon}
                                </IconButton>
                            ))}
                        </Box>
                    </Grid>

                    {/* Platform Links */}
                    <Grid item xs={6} md={2}>
                        <Typography 
                            variant="subtitle2" 
                            sx={{ 
                                color: colors.forestGreen, 
                                fontWeight: 700,
                                mb: 2,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                fontSize: '0.75rem',
                            }}
                        >
                            Platform
                        </Typography>
                        <Link component={RouterLink} to="/listings" sx={linkStyle}>
                            Marketplace
                        </Link>
                        <Link component={RouterLink} to="/dashboard" sx={linkStyle}>
                            Dashboard
                        </Link>
                        <Link component={RouterLink} to="/listings/new" sx={linkStyle}>
                            Create Listing
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Analytics
                        </Link>
                    </Grid>

                    {/* Company Links */}
                    <Grid item xs={6} md={2}>
                        <Typography 
                            variant="subtitle2" 
                            sx={{ 
                                color: colors.forestGreen, 
                                fontWeight: 700,
                                mb: 2,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                fontSize: '0.75rem',
                            }}
                        >
                            Company
                        </Typography>
                        <Link href="#" sx={linkStyle}>
                            About Us
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Our Mission
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Careers
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Contact
                        </Link>
                    </Grid>

                    {/* Resources Links */}
                    <Grid item xs={6} md={2}>
                        <Typography 
                            variant="subtitle2" 
                            sx={{ 
                                color: colors.forestGreen, 
                                fontWeight: 700,
                                mb: 2,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                fontSize: '0.75rem',
                            }}
                        >
                            Resources
                        </Typography>
                        <Link href="#" sx={linkStyle}>
                            Help Center
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Guidelines
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Blog
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            API Docs
                        </Link>
                    </Grid>

                    {/* Legal Links */}
                    <Grid item xs={6} md={2}>
                        <Typography 
                            variant="subtitle2" 
                            sx={{ 
                                color: colors.forestGreen, 
                                fontWeight: 700,
                                mb: 2,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                fontSize: '0.75rem',
                            }}
                        >
                            Legal
                        </Typography>
                        <Link href="#" sx={linkStyle}>
                            Privacy Policy
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Terms of Service
                        </Link>
                        <Link href="#" sx={linkStyle}>
                            Cookie Policy
                        </Link>
                    </Grid>
                </Grid>

                {/* Bottom Bar */}
                <Divider sx={{ borderColor: colors.clayDark }} />
                <Box 
                    sx={{ 
                        py: 3, 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 2,
                    }}
                >
                    <Typography 
                        variant="body2" 
                        sx={{ color: colors.taupe, fontSize: '0.85rem' }}
                    >
                        © {new Date().getFullYear()} TechVanza. All rights reserved.
                    </Typography>
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            color: colors.taupe, 
                            fontSize: '0.85rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                        }}
                    >
                        Made with 
                        <Box 
                            component="span" 
                            sx={{ color: colors.sapGreen, mx: 0.5 }}
                        >
                            ♻️
                        </Box>
                        for a sustainable future
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}

export default Footer;
