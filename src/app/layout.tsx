// Root layout for Next.js app with required <html> and <body> tags
import './globals.css';
import type { ReactNode } from 'react';
import { AppBar, Toolbar, Typography, Box, Container, List, ListItem, ListItemIcon, ListItemText, Divider, CssBaseline } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';

const yellow = '#f7d774';
const sidebarWidth = 80;

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, href: '/' },
  { label: 'Inventory', icon: <InventoryIcon />, href: '/inventory' },
  { label: 'Manage Inventory', icon: <InventoryIcon />, href: '/inventory/manage' },
  { label: 'Production', icon: <RestaurantMenuIcon />, href: '/production' },
  { label: 'Sales', icon: <PointOfSaleIcon />, href: '/sales' },
  { label: 'Suppliers', icon: <LocalShippingIcon />, href: '/suppliers' },
  { label: 'CRM', icon: <PeopleIcon />, href: '/crm' },
  { label: 'Reports', icon: <AssessmentIcon />, href: '/reports' },
  { label: 'Settings', icon: <SettingsIcon />, href: '/settings' },
];

function Sidebar() {
  return (
    <Box sx={{ width: sidebarWidth, bgcolor: yellow, height: '100vh', position: 'fixed', left: 0, top: 0, zIndex: 1200, boxShadow: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', pt: 2 }}>
      <img src="/logo.png" alt="Logo" style={{ width: 48, height: 48, marginBottom: 16, borderRadius: 12, background: '#fff' }} />
      <List sx={{ width: '100%' }}>
        {navItems.map((item, idx) => (
          <Link href={item.href} key={item.label} passHref legacyBehavior>
            <ListItem component="a" sx={{ justifyContent: 'center', py: 1 }}>
              <ListItemIcon sx={{ minWidth: 0, color: '#222' }}>{item.icon}</ListItemIcon>
            </ListItem>
          </Link>
        ))}
      </List>
    </Box>
  );
}

function Header() {
  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: '#fff', color: '#222', ml: `${sidebarWidth}px`, boxShadow: 'none', borderBottom: '1px solid #eee' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Sweet Shop Inventory Management
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

function Footer() {
  return (
    <Box component="footer" sx={{ py: 2, textAlign: 'center', bgcolor: '#fffbe6', color: '#a88b00', mt: 4, borderTop: '1px solid #ffeaa7', ml: `${sidebarWidth}px` }}>
      <Typography variant="body2">© {new Date().getFullYear()} Sweet Shop. All rights reserved.</Typography>
    </Box>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: '#f8f8f8' }}>
        <CssBaseline />
        <Sidebar />
        <Box sx={{ ml: `${sidebarWidth}px`, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <Container maxWidth="lg" sx={{ flex: 1, py: 4, bgcolor: '#fff', borderRadius: 3, boxShadow: 1, mt: 4 }}>
            {children}
          </Container>
          <Footer />
        </Box>
      </body>
    </html>
  );
}
