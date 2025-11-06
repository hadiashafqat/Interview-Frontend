'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import AssessmentIcon from '@mui/icons-material/Assessment';

const MotionBox = motion(Box);

export default function ReportsPage() {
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
          Reports
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Sales reports and analytics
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
            <AssessmentIcon sx={{ fontSize: 64, color: '#9d4edd', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Reports placeholder
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              This section will display sales reports and analytics
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </MotionBox>
  );
}


