import { Container, Card, Box, Typography } from '@mui/material';
import { PASOS } from '../data/proyecto';

export default function FlujoDatos() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Card sx={{ borderRadius: '18px', p: { xs: 2, md: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
            Flujo de datos
          </Typography>
          <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: 'primary.dark' }}>
            Del sensor a la notificación
          </Typography>
        </Box>
        <Box sx={{ maxWidth: 720, mx: 'auto' }}>
          {PASOS.map((s, i) => {
            const color = i % 2 === 0 ? 'primary.main' : 'secondary.main';
            return (
              <Box key={s.titulo} sx={{ display: 'flex', gap: 2.5 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 32 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      bgcolor: color,
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </Box>
                  {i < PASOS.length - 1 && (
                    <Box sx={{ width: 2, flex: 1, minHeight: 28, bgcolor: '#DCE6E2', my: 0.5 }} />
                  )}
                </Box>
                <Box sx={{ pb: 3.5 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 0.5 }}>{s.titulo}</Typography>
                  <Typography sx={{ fontSize: 14, lineHeight: 1.55, color: 'text.secondary' }}>
                    {s.desc}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Card>
    </Container>
  );
}
