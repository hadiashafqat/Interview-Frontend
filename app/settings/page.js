'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import SettingsIcon from '@mui/icons-material/Settings';

const MotionBox = motion(Box);

export default function SettingsPage() {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
            background: 'linear-gradient(135deg, #9d4edd 0%, #00f5ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Application settings and preferences
        </Typography>
      </Box>

      <Card
        sx={{
          background: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
          border: '1px solid rgba(157, 78, 221, 0.3)',
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 8,
            }}
          >
            <SettingsIcon sx={{ fontSize: 64, color: '#9d4edd', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Settings placeholder
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              This section will display application settings
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </MotionBox>
  );
}


