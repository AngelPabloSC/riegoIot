import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0B4F3C', light: '#0E6E52', dark: '#082F23', contrastText: '#fff' },
    secondary: { main: '#0B5A8A', light: '#1E88C7', dark: '#073A59', contrastText: '#fff' },
    background: { default: '#F4F7F6', paper: '#FFFFFF' },
    text: { primary: '#1B2A26', secondary: '#5A6B66' },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 4px 20px rgba(15,40,35,0.07)' },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
});

export default theme;
