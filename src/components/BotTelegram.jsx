import { Container, Card, Box, Typography, Stack, Chip } from '@mui/material';
import ForumIcon from '@mui/icons-material/Forum';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import LockIcon from '@mui/icons-material/Lock';
import { COMANDOS_BOT } from '../data/proyecto';
import useReveal from '../hooks/useReveal';

const CAPTURAS = [
  { src: '/assets/closeopen.jpg', alt: 'Chat de Telegram enviando los comandos /open y /close a la válvula' },
  { src: '/assets/dashboard-sistema.jpg', alt: 'Mensajes automáticos de n8n con el análisis de humedad y la decisión de riego' },
];

export default function BotTelegram() {
  const { ref, sx: revealSx } = useReveal();
  return (
    <Container ref={ref} maxWidth="lg" sx={{ mt: 8, ...revealSx }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
          Control remoto
        </Typography>
        <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: 'primary.dark' }}>
          El bot de Telegram en acción
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 15, mt: 0.5, maxWidth: 640, mx: 'auto' }}>
          Además de notificar la decisión automática, el bot recibe comandos manuales para abrir o cerrar la
          válvula al instante.
        </Typography>
      </Box>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ alignItems: 'stretch' }}>
        {CAPTURAS.map((cap) => (
          <Card
            key={cap.src}
            sx={{
              flex: 1,
              borderRadius: '20px',
              overflow: 'hidden',
              bgcolor: '#0A2311',
              p: 0.25,
            }}
          >
            <Box
              component="img"
              src={cap.src}
              alt={cap.alt}
              sx={{
                width: '100%',
                display: 'block',
                borderRadius: '18px',
                maxHeight: 480,
                objectFit: 'cover',
                objectPosition: 'top',
              }}
            />
          </Card>
        ))}
      </Stack>

      <Card sx={{ borderRadius: '18px', mt: 3, p: { xs: 1, md: 1.5 } }}>
        <Box sx={{ p: { xs: 2, md: 2.5 } }}>
          <Stack direction="row" sx={{ mb: 2, gap: 1, alignItems: 'center' }}>
            <ForumIcon sx={{ color: 'secondary.main' }} />
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: 'primary.dark' }}>
              Comandos disponibles
            </Typography>
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            {COMANDOS_BOT.map((c) => (
              <Stack
                key={c.comando}
                direction="row"
                sx={{ flex: 1, p: 2, borderRadius: '12px', bgcolor: '#EAF3E4', border: '1px solid #DCE6E2', gap: 1.5 }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: '10px',
                    bgcolor: c.comando === '/open' ? '#DBEBD3' : '#FBEAE4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {c.comando === '/open' ? (
                    <LockOpenIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                  ) : (
                    <LockIcon sx={{ color: 'secondary.dark', fontSize: 20 }} />
                  )}
                </Box>
                <Box>
                  <Stack direction="row" sx={{ gap: 1, alignItems: 'center' }}>
                    <Typography component="code" sx={{ fontWeight: 700, fontSize: 14 }}>{c.comando}</Typography>
                    <Chip label={c.resultado} size="small" sx={{ bgcolor: '#FBEAE4', color: 'secondary.main', fontSize: 11 }} />
                  </Stack>
                  <Typography sx={{ fontSize: 13, color: 'text.secondary', mt: 0.5 }}>{c.desc}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Card>
    </Container>
  );
}
