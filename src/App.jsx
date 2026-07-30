import { Box, ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import Hero from './components/Hero';
import Prototipo from './components/Prototipo';
import Problema from './components/Problema';
import ComoFunciona from './components/ComoFunciona';
import Arquitectura from './components/Arquitectura';
import DemoVideo from './components/DemoVideo';
import BotTelegram from './components/BotTelegram';
import FlujoDatos from './components/FlujoDatos';
import TablaProtocolos from './components/TablaProtocolos';
import Metricas from './components/Metricas';
import Beneficios from './components/Beneficios';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
        <Hero />
        <Prototipo />
        <Problema />
        <ComoFunciona />
        <Arquitectura />
        <DemoVideo />
        <BotTelegram />
        <FlujoDatos />
        <TablaProtocolos />
        <Metricas />
        <Beneficios />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
