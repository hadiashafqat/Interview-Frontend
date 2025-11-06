import ThemeRegistry from './theme/ThemeRegistry';
import LayoutWrapper from './components/LayoutWrapper';
import './globals.css';

export const metadata = {
  title: 'Sales Order Dashboard',
  description: 'Sales Order Management Dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap"
        />
      </head>
      <body>
        <ThemeRegistry>
          <LayoutWrapper>{children}</LayoutWrapper>
        </ThemeRegistry>
      </body>
    </html>
  );
}

