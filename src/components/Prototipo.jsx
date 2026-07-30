import { Box, Container, Typography } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import useReveal from '../hooks/useReveal';

const FEATURES = [
  { icon: GridViewIcon, titulo: 'Captura en campo', desc: '2 nodos ESP32 con sensores de humedad capacitivos v1.2.' },
  { icon: CloudDoneIcon, titulo: 'Decisión en la nube', desc: 'n8n evalúa la humedad y acciona la válvula de riego.' },
];

export default function Prototipo() {
  const { ref, sx: revealSx } = useReveal();
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: 'background.paper', py: { xs: 7, md: 12 }, ...revealSx }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 4, md: 8 },
            alignItems: 'center',
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Typography
              aria-hidden
              sx={{
                position: 'absolute',
                left: -2,
                top: -30,
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: { xs: 44, md: 82 },
                lineHeight: 1,
                color: '#ECF1E4',
                letterSpacing: '-.02em',
                whiteSpace: 'nowrap',
                zIndex: 0,
              }}
            >
              PROTOTIPO
            </Typography>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography sx={{ color: 'primary.main', fontWeight: 800, fontSize: 13, letterSpacing: '.16em', textTransform: 'uppercase' }}>
                Sistema IoT · Nivel 3
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: 26, md: 40 }, lineHeight: 1.08, letterSpacing: '-.02em', color: '#103a22', mt: 1.25 }}>
                Monitoreo de humedad del suelo y riego automatizado con ESP32
              </Typography>
              <Typography sx={{ fontSize: { xs: 16, md: 18 }, lineHeight: 1.6, color: 'text.secondary', mt: 2.5, maxWidth: 480 }}>
                Captura de humedad en dos nodos ESP32, decisión en la nube y accionamiento automático de una
                válvula solenoide, con notificación y control vía Telegram.
              </Typography>
              <Typography sx={{ color: '#8a9a8d', fontSize: 13.5, fontWeight: 600, mt: 1.5 }}>
                UIDE · Ingeniería en Tecnologías de la Información · Proyecto Integrador 2026
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3, mt: 4 }}>
                {FEATURES.map((f) => (
                  <Box key={f.titulo}>
                    <f.icon sx={{ color: 'primary.main', fontSize: 34 }} />
                    <Typography sx={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: 19, color: '#153a24', mt: 1.25, mb: 0.5 }}>
                      {f.titulo}
                    </Typography>
                    <Typography sx={{ fontSize: 14.5, lineHeight: 1.5, color: 'text.secondary' }}>{f.desc}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          <Box sx={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 380, mx: 'auto', mt: { xs: 0, md: 'clamp(-180px, -13vw, -48px)' } }}>
            {/* marco del teléfono */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                borderRadius: '40px',
                border: '3px solid rgba(163,230,53,.6)',
                bgcolor: '#000',
                p: 1.25,
                boxShadow: '0 40px 80px -34px rgba(10,30,18,.7)',
              }}
            >
              <Box sx={{ position: 'relative', aspectRatio: '1376 / 3038', borderRadius: '30px', overflow: 'hidden' }}>
                <Box
                  component="img"
                  src="/assets/telegram-bot-mock.jpg"
                  alt="Chat de Telegram del bot IoT Nivel 3 mostrando el reporte de humedad, la foto del nodo y el comando /activate_valve"
                  sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
