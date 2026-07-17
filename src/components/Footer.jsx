import { Box, Container, Stack, Typography } from '@mui/material';
import { INTEGRANTES } from '../data/proyecto';

export default function Footer() {
  return (
    <Box sx={{ mt: 9, bgcolor: '#0B2A22', color: '#CFE3DA', py: 5 }}>
      <Container maxWidth="lg">
        <Stack direction="row" justifyContent="space-between" flexWrap="wrap" gap={3}>
          <Box>
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: '#fff', mb: 0.5 }}>
              Prototipo IoT — Riego Automatizado
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#8FA69D' }}>
              UIDE · Ingeniería en Tecnologías de la Información · 2026
            </Typography>
          </Box>
          <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#CFE3DA', mb: 0.5 }}>
              Integrantes
            </Typography>
            {INTEGRANTES.map((p) => (
              <Typography key={p} sx={{ fontSize: 13, color: '#8FA69D' }}>
                {p}
              </Typography>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
