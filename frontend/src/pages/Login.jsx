import { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, InputAdornment, Alert } from '@mui/material';
import { MailOutline, LockOutlined } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Login() {
  // Pre-filled with our static test credentials!
  const [formData, setFormData] = useState({ email: 'test@gmail.com', password: '123456' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // ⚡ STATIC OFFLINE BYPASS ⚡
    if (formData.email === 'test@gmail.com' && formData.password === '123456') {
      setTimeout(() => {
        localStorage.setItem('token', 'offline-dummy-token-12345');
        localStorage.setItem('username', 'TestUser');
        window.location.href = '/feed'; // Force reload to update App state
      }, 800); // 800ms delay to make it feel real
    } else {
      toast.error('Offline Mode: Please use the default test credentials');
      setLoading(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f4f6f9" p={2}>
      <Paper elevation={4} sx={{ p: 4, width: '100%', maxWidth: 400, borderRadius: 4, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="800" color="primary" gutterBottom>TaskPlanet</Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>Login to access your social feed</Typography>

        <Alert severity="info" sx={{ mb: 3, borderRadius: 2, textAlign: 'left' }}>
          <strong>Testing Mode Active</strong><br/>Just click Login! Credentials are pre-filled.
        </Alert>

        <form onSubmit={handleLogin}>
          <TextField fullWidth margin="normal" label="Email" name="email" value={formData.email} onChange={handleChange} InputProps={{ startAdornment: <InputAdornment position="start"><MailOutline /></InputAdornment> }} />
          <TextField fullWidth margin="normal" label="Password" name="password" type="password" value={formData.password} onChange={handleChange} InputProps={{ startAdornment: <InputAdornment position="start"><LockOutlined /></InputAdornment> }} />
          <Button fullWidth variant="contained" type="submit" disabled={loading} sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: 8, fontSize: '1.1rem', textTransform: 'none', fontWeight: 'bold' }}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <Typography variant="body2" mt={2}>
          Don't have an account? <Link to="/signup" style={{ color: '#2962ff', fontWeight: 'bold', textDecoration: 'none' }}>Sign up</Link>
        </Typography>
      </Paper>
    </Box>
  );
}