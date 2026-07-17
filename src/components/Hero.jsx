import { Box, Container, Typography, Chip, Stack, Fade } from '@mui/material';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import { INTEGRANTES } from '../data/proyecto';

export default function Hero() {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(120deg, #0B4F3C 0%, #0E6E52 45%, #0B5A8A 100%)',
        color: '#fff',
        pb: 9,
        boxShadow: '0 4px 24px rgba(11,79,60,0.25)',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          background:
            'radial-gradient(circle at 85% 0%, rgba(255,255,255,0.16), transparent 45%), radial-gradient(circle at 5% 90%, rgba(255,255,255,0.12), transparent 40%)',
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="lg" sx={{ pt: 3, position: 'relative' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" rowGap={1}>
          <Stack direction="row" alignItems="center" gap={1.2}>
            <Box sx={{ width: 34, height: 34, borderRadius: '8px', bgcolor: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <EnergySavingsLeafIcon fontSize="small" />
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: 15, letterSpacing: 0.5 }}>
              UIDE · Ingeniería en Tecnologías de la Información
            </Typography>
          </Stack>
          <Typography sx={{ fontSize: 13, opacity: 0.85 }}>Proyecto Integrador · 2026</Typography>
        </Stack>

        <Fade in timeout={700}>
          <Box sx={{ mt: 5, maxWidth: 780 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', color: '#9FE8CE', mb: 1.75 }}>
              Sistema IoT Nivel 3
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: 32, md: 46 }, lineHeight: 1.15, mb: 2.25 }}>
              Prototipo IoT para Monitoreo de Humedad del Suelo y Riego Automatizado con ESP32
            </Typography>
            <Typography sx={{ fontSize: 17, lineHeight: 1.6, maxWidth: 680, color: 'rgba(255,255,255,0.88)', mb: 3.5 }}>
              Captura de humedad en dos nodos ESP32, decisión en la nube y accionamiento automático de una
              válvula solenoide, con notificación y control manual vía Telegram.
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1.25}>
              {INTEGRANTES.map((p) => (
                <Chip
                  key={p}
                  label={p}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.14)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: '#fff',
                    fontWeight: 500,
                  }}
                />
              ))}
            </Stack>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}
