import { Box, ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import Hero from './components/Hero';
import Problema from './components/Problema';
import Arquitectura from './components/Arquitectura';
import DemoVideo from './components/DemoVideo';
import BotTelegram from './components/BotTelegram';
import FlujoDatos from './components/FlujoDatos';
import TablaProtocolos from './components/TablaProtocolos';
import Metricas from './components/Metricas';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
        <Hero />
        <Problema />
        <Arquitectura />
        <DemoVideo />
        <BotTelegram />
        <FlujoDatos />
        <TablaProtocolos />
        <Metricas />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
