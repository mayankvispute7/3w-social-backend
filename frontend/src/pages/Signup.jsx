import { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, InputAdornment } from '@mui/material';
import { PersonOutline, MailOutline, LockOutlined } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api';

export default function Signup() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/auth/signup', formData);
      toast.success('Account created! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error signing up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f4f6f9" p={2}>
      <Paper elevation={4} sx={{ p: 4, width: '100%', maxWidth: 400, borderRadius: 4, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="800" color="primary" gutterBottom>TaskPlanet</Typography>
        <Typography variant="body2" color="text.secondary" mb={4}>Create a new account</Typography>

        <form onSubmit={handleSignup}>
          <TextField fullWidth margin="normal" label="Username" name="username" required autoFocus onChange={handleChange} InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutline /></InputAdornment> }} />
          <TextField fullWidth margin="normal" label="Email" name="email" type="email" required onChange={handleChange} InputProps={{ startAdornment: <InputAdornment position="start"><MailOutline /></InputAdornment> }} />
          <TextField fullWidth margin="normal" label="Password" name="password" type="password" required onChange={handleChange} InputProps={{ startAdornment: <InputAdornment position="start"><LockOutlined /></InputAdornment> }} />
          <Button fullWidth variant="contained" type="submit" disabled={loading} sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: 8, fontSize: '1.1rem', textTransform: 'none', fontWeight: 'bold' }}>
            {loading ? 'Creating...' : 'Sign Up'}
          </Button>
        </form>

        <Typography variant="body2" mt={2}>
          Already have an account? <Link to="/login" style={{ color: '#2962ff', fontWeight: 'bold', textDecoration: 'none' }}>Log in</Link>
        </Typography>
      </Paper>
    </Box>
  );
}