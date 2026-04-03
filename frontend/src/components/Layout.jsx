import { useState } from 'react';
import { Box, Paper, BottomNavigation, BottomNavigationAction, Badge, Avatar, Typography, Chip, Fab, IconButton, Menu, MenuItem, Divider } from '@mui/material';
import { HomeOutlined, AssignmentOutlined, EmojiEventsOutlined, NotificationsNone, Add, AccountCircle, Settings, Logout } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  
  // States for interactive menus
  const [anchorElProfile, setAnchorElProfile] = useState(null);
  const [anchorElNotif, setAnchorElNotif] = useState(null);

  if (location.pathname === '/login') return children;

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <Box sx={{ pb: 10, bgcolor: 'background.default', minHeight: '100vh' }}>
      
      {/* 🔵 Interactive Top Header */}
      <Paper sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 50, borderRadius: 0, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <Typography variant="h6" fontWeight="800" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Social</Typography>
        
        <Box display="flex" alignItems="center" gap={1.5}>
          <Chip label="50 ⭐" size="small" sx={{ bgcolor: '#fff4e5', color: '#ed6c02', fontWeight: 'bold', border: '1px solid #ffe0b2', cursor: 'pointer' }} />
          <Chip label="₹0.00" size="small" sx={{ bgcolor: '#e6f4ea', color: '#2e7d32', fontWeight: 'bold', border: '1px solid #c8e6c9', cursor: 'pointer' }} />
          
          {/* Notification Bell with Menu */}
          <IconButton onClick={(e) => setAnchorElNotif(e.currentTarget)}>
            <Badge badgeContent={1} color="error">
              <NotificationsNone sx={{ color: 'text.secondary' }} />
            </Badge>
          </IconButton>
          <Menu anchorEl={anchorElNotif} open={Boolean(anchorElNotif)} onClose={() => setAnchorElNotif(null)} PaperProps={{ sx: { width: 250, mt: 1.5, borderRadius: 3, p: 1 } }}>
            <Typography variant="subtitle2" sx={{ px: 2, pb: 1, fontWeight: 'bold' }}>Notifications</Typography>
            <Divider />
            <MenuItem onClick={() => setAnchorElNotif(null)} sx={{ borderRadius: 2, mt: 1 }}>
              <Avatar sx={{ width: 30, height: 30, mr: 1, bgcolor: '#e3f2fd', color: '#1976d2' }}>🎉</Avatar>
              <Box>
                <Typography variant="body2" fontWeight="bold">Welcome to TaskPlanet!</Typography>
                <Typography variant="caption" color="text.secondary">Just now</Typography>
              </Box>
            </MenuItem>
          </Menu>

          {/* Profile Avatar with Menu */}
          <IconButton onClick={(e) => setAnchorElProfile(e.currentTarget)} sx={{ p: 0 }}>
            <Avatar src="https://i.pravatar.cc/150?img=11" sx={{ width: 36, height: 36, border: '2px solid #2962ff', transition: '0.2s', '&:hover': { opacity: 0.8 } }} />
          </IconButton>
          <Menu anchorEl={anchorElProfile} open={Boolean(anchorElProfile)} onClose={() => setAnchorElProfile(null)} PaperProps={{ sx: { width: 200, mt: 1.5, borderRadius: 3 } }}>
            <MenuItem onClick={() => setAnchorElProfile(null)}><AccountCircle sx={{ mr: 1.5, color: 'text.secondary' }}/> My Profile</MenuItem>
            <MenuItem onClick={() => setAnchorElProfile(null)}><Settings sx={{ mr: 1.5, color: 'text.secondary' }}/> Settings</MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}><Logout sx={{ mr: 1.5 }}/> Logout</MenuItem>
          </Menu>
        </Box>
      </Paper>

      {/* Main Content */}
      <Box sx={{ maxWidth: '600px', margin: '0 auto' }}>{children}</Box>

      {/* Floating Action Button */}
      <Fab color="primary" sx={{ position: 'fixed', bottom: 80, right: 20, boxShadow: '0 4px 14px rgba(41, 98, 255, 0.4)' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Add />
      </Fab>

      {/* Bottom Navigation */}
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50, pb: 'env(safe-area-inset-bottom)' }} elevation={8}>
        <BottomNavigation showLabels value={2} sx={{ height: 65 }}>
          <BottomNavigationAction label="Home" icon={<HomeOutlined />} onClick={() => navigate('/')} />
          <BottomNavigationAction label="Tasks" icon={<AssignmentOutlined />} />
          <BottomNavigationAction label="Social" icon={<Box sx={{ bgcolor: '#2962ff', color: 'white', p: 1, borderRadius: '50%', mt: -2, border: '4px solid white', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}><HomeOutlined /></Box>} />
          <BottomNavigationAction label="Leaderboard" icon={<EmojiEventsOutlined />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}