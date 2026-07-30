import { Box, Container, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import useReveal from '../hooks/useReveal';

export default function Problema() {
  const { ref, sx: revealSx } = useReveal();
  return (
    <Box
      ref={ref}
      id="problema"
      component="section"
      sx={{ position: 'relative', overflow: 'hidden', bgcolor: '#EAF3E4', py: { xs: 7, md: 11.5 }, pb: { xs: 10, md: 16 }, ...revealSx }}
    >
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: { xs: 64, md: 130 },
          background: 'linear-gradient(180deg, rgba(94,150,54,0) 0%, rgba(108,164,66,.82) 55%, #5E9636 100%)',
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 3.5, md: 7.5 }, alignItems: 'center' }}>
          <Box>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.1, color: 'secondary.main', fontWeight: 800, fontSize: 13, letterSpacing: '.16em', textTransform: 'uppercase' }}>
              <Box component="span" sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: 'secondary.main' }} />
              El problema
            </Box>
            <Typography variant="h2" sx={{ fontSize: { xs: 27, md: 44 }, lineHeight: 1.07, letterSpacing: '-.02em', color: '#103a22', mt: 2, maxWidth: '18ch' }}>
              Riego manual ineficiente y desperdicio de agua
            </Typography>
            <Typography sx={{ fontSize: { xs: 16, md: 19 }, lineHeight: 1.6, color: 'text.secondary', mt: 2.25, maxWidth: 620 }}>
              El riego agrícola tradicional depende de la inspección visual y estimaciones subjetivas del
              agricultor, sin datos objetivos de humedad del suelo. Esto provoca sobre-riego o riego
              insuficiente, desperdicio del recurso hídrico, estrés en los cultivos y una alta dependencia de
              la disponibilidad y experiencia de una persona para tomar la decisión de regar en el momento
              correcto.
            </Typography>
            <Button
              href="#como"
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              sx={{ mt: 3.25, px: 3, py: 1.5, fontSize: 16, boxShadow: '0 14px 28px -14px rgba(20,90,40,.6)' }}
            >
              Ver la solución
            </Button>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ position: 'relative', width: 'min(430px, 92%)', aspectRatio: '1 / 1' }}>
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 50% 42%, #F1F6E6 0%, #DBE7C6 72%, #CFDDB6 100%)',
                  boxShadow: 'inset 0 0 60px rgba(90,140,60,.15)',
                }}
              />
              <Box
                component="img"
                src="/assets/campo.jpg"
                alt="Terreno de cultivo en Loja"
                sx={{
                  position: 'absolute',
                  inset: '7%',
                  width: '86%',
                  height: '86%',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  boxShadow: '0 30px 60px -28px rgba(20,50,30,.6)',
                  border: '6px solid rgba(255,255,255,.6)',
                }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
