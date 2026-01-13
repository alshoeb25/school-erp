import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Instagram, Email, Phone, LocationOn } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#1e3a8a',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Excellence Academy
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Nurturing Future Leaders with Quality Education and Values
            </Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton color="inherit" size="small" href="https://facebook.com" target="_blank">
                <Facebook />
              </IconButton>
              <IconButton color="inherit" size="small" href="https://twitter.com" target="_blank">
                <Twitter />
              </IconButton>
              <IconButton color="inherit" size="small" href="https://linkedin.com" target="_blank">
                <LinkedIn />
              </IconButton>
              <IconButton color="inherit" size="small" href="https://instagram.com" target="_blank">
                <Instagram />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/about" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                About Us
              </Link>
              <Link href="/admission" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Admissions
              </Link>
              <Link href="/academics" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Academics
              </Link>
              <Link href="/facilities" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Facilities
              </Link>
              <Link href="/contact" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Contact Us
              </Link>
            </Box>
          </Grid>

          {/* Academic Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Academic
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/curriculum" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Curriculum
              </Link>
              <Link href="/calendar" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Academic Calendar
              </Link>
              <Link href="/library" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Library
              </Link>
              <Link href="/results" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Results
              </Link>
              <Link href="/alumni" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                Alumni
              </Link>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Contact Us
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                <LocationOn fontSize="small" />
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Sector 14, Gurugram, Haryana - 122001, India
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Phone fontSize="small" />
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  +91-124-1234567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Email fontSize="small" />
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  info@excellenceacademy.edu
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Section */}
        <Box
          sx={{
            borderTop: '1px solid rgba(255, 255, 255, 0.2)',
            mt: 4,
            pt: 3,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            © 2026 Excellence Academy. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="/privacy" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
              Privacy Policy
            </Link>
            <Link href="/terms" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
              Terms of Service
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
