'use client';

import { ThemeProvider, CssBaseline } from '@mui/material';
import { useMemo } from 'react';
import cyberpunkTheme from './theme';

export default function ThemeRegistry({ children }) {
  const theme = useMemo(() => cyberpunkTheme, []);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
