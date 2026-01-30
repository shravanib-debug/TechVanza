import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

/**
 * Footer Component
 */
function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: 'background.paper',
                py: 6,
                borderTop: 1,
                borderColor: 'divider',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" gutterBottom>
                            Circular Economy Marketplace
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Connecting waste to value. Building a sustainable future for India.
                        </Typography>
                    </Grid>

                    <Grid item xs={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom>
                            Platform
                        </Typography>
                        <Link component={RouterLink} to="/marketplace" color="text.secondary" display="block">
                            Marketplace
                        </Link>
                        <Link component={RouterLink} to="/listings" color="text.secondary" display="block">
                            Listings
                        </Link>
                        <Link component={RouterLink} to="/analytics" color="text.secondary" display="block">
                            Analytics
                        </Link>
                    </Grid>

                    <Grid item xs={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom>
                            Company
                        </Typography>
                        <Link href="#" color="text.secondary" display="block">
                            About Us
                        </Link>
                        <Link href="#" color="text.secondary" display="block">
                            Careers
                        </Link>
                        <Link href="#" color="text.secondary" display="block">
                            Contact
                        </Link>
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Typography variant="subtitle1" gutterBottom>
                            Connect With Us
                        </Typography>
                        <Box>
                            <IconButton color="primary" href="#">
                                <FacebookIcon />
                            </IconButton>
                            <IconButton color="primary" href="#">
                                <TwitterIcon />
                            </IconButton>
                            <IconButton color="primary" href="#">
                                <LinkedInIcon />
                            </IconButton>
                            <IconButton color="primary" href="#">
                                <InstagramIcon />
                            </IconButton>
                        </Box>
                    </Grid>
                </Grid>

                <Box sx={{ mt: 4, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                    <Typography variant="body2" color="text.secondary" align="center">
                        © {new Date().getFullYear()} Circular Economy Marketplace. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}

export default Footer;
