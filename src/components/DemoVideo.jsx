import { Container, Card, Box, Typography, Stack, Chip } from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import SensorsIcon from '@mui/icons-material/Sensors';

export default function DemoVideo() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
          Demostración en video
        </Typography>
        <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: 'primary.dark' }}>
          El prototipo instalado en campo
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 15, mt: 0.5, maxWidth: 620, mx: 'auto' }}>
          Recorrido por el cableado, la electroválvula y el nodo ESP32 tal como quedaron instalados junto al cultivo.
        </Typography>
      </Box>

      <Card
        sx={{
          borderRadius: '24px',
          overflow: 'hidden',
          background: 'linear-gradient(160deg, #0B2A22 0%, #0B4F3C 55%, #0B5A8A 130%)',
          p: { xs: 3, md: 5 },
        }}
      >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 3, md: 5 }} alignItems="center">
          <Box
            sx={{
              flexShrink: 0,
              width: '100%',
              maxWidth: 300,
              mx: 'auto',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0,0,0,0.45)',
              border: '4px solid rgba(255,255,255,0.12)',
              lineHeight: 0,
            }}
          >
            <video
              src="/assets/video.mp4"
              poster="/assets/video-poster.jpg"
              controls
              playsInline
              style={{ width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', display: 'block', background: '#000' }}
            />
          </Box>

          <Box sx={{ color: '#fff' }}>
            <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
              <PlayCircleIcon sx={{ color: '#9FE8CE' }} />
              <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#9FE8CE' }}>
                Video · Instalación real
              </Typography>
            </Stack>
            <Typography sx={{ fontSize: { xs: 20, md: 24 }, fontWeight: 700, mb: 1.5 }}>
              Manguera, electroválvula y nodo ESP32 en el terreno
            </Typography>
            <Typography sx={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(255,255,255,0.82)', mb: 2.5, maxWidth: 480 }}>
              El clip muestra el trayecto de la manguera hasta el splitter de riego, la electroválvula
              solenoide conectada al relé y el cableado que la vincula con el nodo ESP32 alimentado por
              powerbank, exactamente como opera en el prototipo.
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              <Chip
                icon={<SensorsIcon sx={{ color: '#9FE8CE !important' }} />}
                label="Electroválvula solenoide 12V"
                sx={{ bgcolor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff' }}
              />
              <Chip
                label="Relé 5V + ESP32"
                sx={{ bgcolor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff' }}
              />
            </Stack>
          </Box>
        </Stack>
      </Card>
    </Container>
  );
}
