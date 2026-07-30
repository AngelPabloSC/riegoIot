import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1E7A3E', light: '#3f9a52', dark: '#103a22', contrastText: '#fff' },
    secondary: { main: '#C0553A', light: '#d97656', dark: '#8a3e28', contrastText: '#fff' },
    accent: { main: '#A3E635', dark: '#12351f' },
    background: { default: '#F4F0E4', paper: '#FFFFFF' },
    text: { primary: '#17301F', secondary: '#56655a' },
  },
  typography: {
    fontFamily: "'Nunito Sans', sans-serif",
    h1: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800 },
    h2: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800 },
    h3: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800 },
    h4: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800 },
    h5: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700 },
    h6: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 800 },
  },
  shape: { borderRadius: 18 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 18px 40px -34px rgba(20,50,30,0.5)' },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 700 } },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999 },
      },
    },
  },
});

export default theme;
