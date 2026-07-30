import { Container, Card, Box, Typography, Stack, Chip } from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import SensorsIcon from '@mui/icons-material/Sensors';
import useReveal from '../hooks/useReveal';

export default function DemoVideo() {
  const { ref, sx: revealSx } = useReveal();
  return (
    <Container ref={ref} maxWidth="lg" sx={{ mt: 8, ...revealSx }}>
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
          background: 'linear-gradient(160deg, #0A2311 0%, #123a22 55%, #1E7A3E 130%)',
          p: { xs: 3, md: 5 },
        }}
      >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 5, md: 7 }} sx={{ alignItems: 'center' }}>
          <Box sx={{ position: 'relative', flexShrink: 0, width: '100%', maxWidth: 280, mx: 'auto', my: { xs: 2, md: 3 } }}>
            {/* marco del teléfono */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                borderRadius: '38px',
                border: '3px solid rgba(163,230,53,.55)',
                bgcolor: '#000',
                p: 1,
                boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
              }}
            >
              {/* notch */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 14,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 92,
                  height: 18,
                  borderRadius: 999,
                  bgcolor: '#000',
                  border: '1px solid rgba(163,230,53,.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1.25,
                  zIndex: 2,
                }}
              >
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'rgba(255,255,255,.2)' }} />
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'accent.main' }} />
              </Box>
              <Box sx={{ borderRadius: '30px', overflow: 'hidden', lineHeight: 0 }}>
                <video
                  src="/assets/video.mp4"
                  poster="/assets/video-poster.jpg"
                  controls
                  playsInline
                  style={{ width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', display: 'block', background: '#000' }}
                />
              </Box>
            </Box>
          </Box>

          <Box sx={{ color: '#fff' }}>
            <Stack direction="row" sx={{ mb: 1.5, gap: 1, alignItems: 'center' }}>
              <PlayCircleIcon sx={{ color: 'accent.main' }} />
              <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'accent.main' }}>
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
            <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
              <Chip
                icon={<SensorsIcon sx={{ color: '#A3E635 !important' }} />}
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
