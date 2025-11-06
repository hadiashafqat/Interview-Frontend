'use client';

import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MotionBox = motion(Box);
const MotionCard = motion(Card);

const stats = [
  {
    title: 'Total Orders',
    value: '0',
    icon: <ShoppingCartIcon />,
    color: '#9d4edd',
  },
  {
    title: 'Processed',
    value: '0',
    icon: <CheckCircleIcon />,
    color: '#06ffa5',
  },
  {
    title: 'Pending',
    value: '0',
    icon: <AssessmentIcon />,
    color: '#ffbe0b',
  },
  {
    title: 'Growth',
    value: '+0%',
    icon: <TrendingUpIcon />,
    color: '#00f5ff',
  },
];

export default function DashboardPage() {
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
          Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Overview of your sales orders
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={stat.title}>
            <MotionCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              sx={{
                background: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
                border: `1px solid ${stat.color}40`,
                boxShadow: `0 8px 32px ${stat.color}20`,
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      {stat.title}
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        color: stat.color,
                      }}
                    >
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      color: stat.color,
                      fontSize: 40,
                    }}
                  >
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </MotionCard>
          </Grid>
        ))}
      </Grid>

      <Card
        sx={{
          mt: 4,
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
            <DashboardIcon sx={{ fontSize: 64, color: '#9d4edd', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Dashboard placeholder
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              This section will display analytics and charts
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </MotionBox>
  );
}

