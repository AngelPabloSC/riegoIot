import { Box, Container, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { COMO_FUNCIONA } from '../data/proyecto';
import useReveal from '../hooks/useReveal';
import useStaggerReveal from '../hooks/useStaggerReveal';

export default function ComoFunciona() {
  const { ref, sx: revealSx } = useReveal();
  const staggerRef = useStaggerReveal();
  return (
    <Box ref={ref} id="como" component="section" sx={{ py: { xs: 7, md: 12.5 }, bgcolor: 'background.default', ...revealSx }}>
      <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 800, fontSize: 13, letterSpacing: '.16em', textTransform: 'uppercase' }}>
          La solución · Así funciona
        </Box>
        <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 46 }, lineHeight: 1.06, letterSpacing: '-.02em', color: '#103a22', mt: 1.75, mx: 'auto', maxWidth: '18ch' }}>
          Así de fácil funciona
        </Typography>
        <Typography sx={{ fontSize: { xs: 17, md: 20 }, lineHeight: 1.55, color: 'text.secondary', mt: 2.25, mx: 'auto', maxWidth: 620 }}>
          Cuatro pasos. El sistema hace el trabajo pesado; tú solo decides.
        </Typography>

        <Box
          ref={staggerRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 2.5,
            mt: 5.5,
            textAlign: 'left',
          }}
        >
          {COMO_FUNCIONA.map((paso) => (
            <Box
              key={paso.paso}
              sx={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                minHeight: { xs: 320, md: 400 },
                boxShadow: '0 26px 52px -34px rgba(20,50,30,.65)',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 40px 72px -30px rgba(20,50,30,.72)' },
                '&:hover img': { transform: 'scale(1.08)' },
              }}
            >
              <Box
                component="img"
                src={paso.img}
                alt={paso.titulo}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: paso.cta ? '75% 30%' : 'center',
                  transition: 'transform 0.5s ease',
                }}
              />
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(9,32,18,.1) 0%, rgba(9,32,18,.45) 45%, rgba(9,32,18,.92) 100%)' }} />
              <Box sx={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 3.25 }}>
                <Box
                  sx={{
                    alignSelf: 'flex-start',
                    display: 'inline-flex',
                    bgcolor: 'accent.main',
                    color: 'accent.dark',
                    fontWeight: 800,
                    fontSize: 12,
                    letterSpacing: '.06em',
                    textTransform: 'uppercase',
                    px: 1.5,
                    py: 0.75,
                    borderRadius: 999,
                    mb: 1.75,
                  }}
                >
                  {paso.paso}
                </Box>
                <Typography variant="h5" sx={{ fontSize: 22, color: '#fff', mb: 1 }}>
                  {paso.titulo}
                </Typography>
                <Typography sx={{ fontSize: 15, lineHeight: 1.5, color: 'rgba(255,255,255,.85)' }}>{paso.desc}</Typography>
                {paso.cta && (
                  <Button
                    href="#contacto"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      alignSelf: 'flex-start',
                      mt: 2.25,
                      bgcolor: '#0f3b1f',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: 14,
                      letterSpacing: '.03em',
                      textTransform: 'uppercase',
                      px: 2.5,
                      '&:hover': { bgcolor: '#0a2c16' },
                    }}
                  >
                    Contáctanos
                  </Button>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
