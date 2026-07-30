import { Box, Container, Stack, Typography } from '@mui/material';
import PlaceIcon from '@mui/icons-material/Place';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TelegramIcon from '@mui/icons-material/Telegram';
import { INTEGRANTES, CONTACTO } from '../data/proyecto';

const REDES = [
  { icon: FacebookIcon, href: 'https://facebook.com', label: 'Facebook' },
  { icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram' },
  { icon: TelegramIcon, href: '#contacto', label: 'Telegram' },
];

export default function Footer() {
  return (
    <Box id="contacto" component="footer" sx={{ bgcolor: '#0A2311', color: '#cfe0d3', py: { xs: 5.5, md: 8.5 }, pb: 3.5 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 4 }}>
          <Box>
            <Box sx={{ display: 'inline-flex' }}>
              <Box component="img" src="/assets/logo.png" alt="Riego IoT" sx={{ height: 64, width: 'auto' }} />
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,.7)', fontSize: 15, lineHeight: 1.6, mt: 2, maxWidth: '36ch' }}>
              Prototipo IoT — Riego automatizado. Riego inteligente para el campo de Malacatos, Taxiche y la
              zona rural de Loja.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontSize: 15, letterSpacing: '.06em', textTransform: 'uppercase', color: '#9fc4a8', mb: 1.75 }}>
              Contacto
            </Typography>
            <Stack sx={{ fontSize: 15.5, gap: 1.25 }}>
              <Box sx={{ color: '#e6f2e8', display: 'inline-flex', alignItems: 'center', gap: 1.1 }}>
                <PlaceIcon sx={{ fontSize: 18 }} /> {CONTACTO.ubicacion}
              </Box>
            </Stack>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontSize: 15, letterSpacing: '.06em', textTransform: 'uppercase', color: '#9fc4a8', mb: 1.75 }}>
              Integrantes
            </Typography>
            <Stack sx={{ fontSize: 15.5, color: '#e6f2e8', gap: 1 }}>
              {INTEGRANTES.map((p) => (
                <Typography key={p} sx={{ fontSize: 15.5 }}>{p}</Typography>
              ))}
            </Stack>
            <Stack direction="row" sx={{ mt: 2, gap: 1.1 }}>
              {REDES.map((r) => (
                <Box
                  key={r.label}
                  component="a"
                  href={r.href}
                  target={r.href.startsWith('http') ? '_blank' : undefined}
                  rel={r.href.startsWith('http') ? 'noopener' : undefined}
                  aria-label={r.label}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,.1)',
                    color: '#e6f2e8',
                    display: 'grid',
                    placeItems: 'center',
                    textDecoration: 'none',
                    transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
                    '&:hover': { bgcolor: 'accent.main', color: 'accent.dark', transform: 'translateY(-2px)' },
                  }}
                >
                  <r.icon sx={{ fontSize: 18 }} />
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>

        <Stack
          direction="row"
          sx={{ borderTop: '1px solid rgba(255,255,255,.12)', mt: 4.5, pt: 2.5, color: 'rgba(255,255,255,.55)', fontSize: 13, gap: 1.25, flexWrap: 'wrap', justifyContent: 'space-between' }}
        >
          <Typography sx={{ fontSize: 13 }}>© 2026 Riego IoT · UIDE · Ingeniería en Tecnologías de la Información</Typography>
          <Typography sx={{ fontSize: 13 }}>Riega justo lo necesario, sin estar ahí.</Typography>
        </Stack>
      </Container>
    </Box>
  );
}
