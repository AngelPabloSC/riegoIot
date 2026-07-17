import { Container, Card, CardContent, Box, Typography, Chip, Stack } from '@mui/material';
import { METRICAS, CAMPOS } from '../data/proyecto';

export default function Metricas() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
          Métricas del prototipo
        </Typography>
        <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: 'primary.dark' }}>
          Rendimiento y alcance
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: 2.5,
        }}
      >
        {METRICAS.map((m) => (
          <Card key={m.label} sx={{ borderRadius: '14px', textAlign: 'center', height: '100%' }}>
            <CardContent>
              <Typography sx={{ fontSize: 30, fontWeight: 900, color: 'primary.dark' }}>{m.valor}</Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>{m.label}</Typography>
              <Typography sx={{ fontSize: 12.5, color: 'text.secondary', mt: 1 }}>{m.detalle}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Card sx={{ borderRadius: '14px', mt: 2.5, p: 1 }}>
        <CardContent>
          <Typography sx={{ fontSize: 13, fontWeight: 700, color: 'secondary.main', textTransform: 'uppercase', letterSpacing: 0.5, mb: 1.5 }}>
            Canal ThingSpeak — 4 campos
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1.25}>
            {CAMPOS.map((c) => (
              <Chip key={c} label={c} sx={{ bgcolor: '#F0F6F4', border: '1px solid #DCE6E2', color: 'primary.dark', fontWeight: 600 }} />
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
