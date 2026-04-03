import { createTheme } from '@mui/material';

export const theme = createTheme({
  palette: {
    primary: { main: '#2962ff' }, // TaskPlanet vibrant blue
    background: { default: '#f4f6f9' }, // Light grayish-blue background
    text: { primary: '#1c1e21', secondary: '#65676b' }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif',
    button: { textTransform: 'none', fontWeight: 600 }
  },
  shape: { borderRadius: 16 }, // Global rounded corners
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          border: '1px solid #eef0f2',
          elevation: 0,
        }
      }
    }
  }
});