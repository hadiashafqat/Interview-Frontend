'use client';

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PersonIcon from '@mui/icons-material/Person';

export default function Topbar({ onNewOrder }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleNewOrder = () => {
    if (onNewOrder) {
      onNewOrder();
    } else {
      // Placeholder for new order functionality
      console.log('New Order clicked');
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { xs: '100%', md: `calc(100% - 260px)` },
        ml: { xs: 0, md: '260px' },
        background: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
        borderBottom: '1px solid rgba(157, 78, 221, 0.3)',
        boxShadow: '0 4px 20px rgba(157, 78, 221, 0.2)',
      }}
    >
      <Toolbar sx={{ px: { xs: 1, sm: 3 } }}>
        <Typography
          variant={isMobile ? 'body1' : 'h6'}
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #9d4edd 0%, #00f5ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {isMobile ? 'Sales Order' : 'Sales Order Dashboard'}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleNewOrder}
            size={isMobile ? 'small' : 'medium'}
            sx={{
              background: 'linear-gradient(135deg, #9d4edd 0%, #7b2cbf 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #c77dff 0%, #9d4edd 100%)',
              },
            }}
          >
            {isMobile ? 'New' : 'New Order'}
          </Button>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar
              sx={{
                bgcolor: 'rgba(157, 78, 221, 0.3)',
                border: '1px solid rgba(157, 78, 221, 0.5)',
                width: { xs: 32, sm: 40 },
                height: { xs: 32, sm: 40 },
              }}
            >
              <PersonIcon fontSize={isMobile ? 'small' : 'medium'} />
            </Avatar>
            {!isMobile && (
              <Typography variant="body2" sx={{ color: '#e0e0e0' }}>
                Sales Person
              </Typography>
            )}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

