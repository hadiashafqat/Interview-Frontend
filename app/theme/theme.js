import { createTheme } from '@mui/material/styles';

const cyberpunkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#9d4edd', // Deep purple
      light: '#c77dff',
      dark: '#7b2cbf',
    },
    secondary: {
      main: '#00f5ff', // Cyan
      light: '#5ff9ff',
      dark: '#00b8c4',
    },
    error: {
      main: '#ff006e', // Neon pink
    },
    warning: {
      main: '#ffbe0b', // Neon yellow
    },
    success: {
      main: '#06ffa5', // Neon green/teal
    },
    info: {
      main: '#4cc9f0', // Bright blue
    },
    background: {
      default: '#0a0e27', // Deep dark blue
      paper: '#1a1f3a', // Slightly lighter dark blue
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Orbitron", "Arial", sans-serif',
    h1: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 700,
    },
    h2: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 700,
    },
    h3: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 500,
    },
    h6: {
      fontFamily: '"Orbitron", sans-serif',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: '0 4px 14px 0 rgba(157, 78, 221, 0.39)',
          '&:hover': {
            boxShadow: '0 6px 20px 0 rgba(157, 78, 221, 0.6)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
          borderRadius: 12,
          boxShadow: '0 8px 32px 0 rgba(157, 78, 221, 0.2)',
          border: '1px solid rgba(157, 78, 221, 0.3)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 6,
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundImage: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
          border: '1px solid rgba(157, 78, 221, 0.3)',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, rgba(157, 78, 221, 0.2) 0%, rgba(0, 245, 255, 0.2) 100%)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(157, 78, 221, 0.2)',
        },
      },
    },
  },
});

export default cyberpunkTheme;




