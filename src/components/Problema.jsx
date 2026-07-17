import { Container, Card, CardContent, Box, Typography, Grow } from '@mui/material';

export default function Problema() {
  return (
    <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 1 }}>
      <Grow in timeout={600}>
        <Card sx={{ borderRadius: '18px', p: { xs: 1, md: 2 } }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.75 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'secondary.main' }} />
              <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
                El problema
              </Typography>
            </Box>
            <Typography variant="h4" sx={{ fontSize: 26, mb: 1.75, color: 'primary.dark' }}>
              Riego manual ineficiente y desperdicio de agua
            </Typography>
            <Typography sx={{ fontSize: 16, lineHeight: 1.7, color: 'text.secondary', maxWidth: 900 }}>
              El riego agrícola tradicional depende de la inspección visual y estimaciones subjetivas del
              agricultor, sin datos objetivos de humedad del suelo. Esto provoca sobre-riego o riego
              insuficiente, desperdicio del recurso hídrico, estrés en los cultivos y una alta dependencia de
              la disponibilidad y experiencia de una persona para tomar la decisión de regar en el momento
              correcto.
            </Typography>
          </CardContent>
        </Card>
      </Grow>
    </Container>
  );
}
