import { Box, Typography, Stack, Chip, Fade } from '@mui/material';
import { INTEGRANTES } from '../data/proyecto';

const NAV = [
  { href: '#como', label: 'Cómo funciona' },
  { href: '#arquitectura', label: 'Arquitectura' },
  { href: '#beneficios', label: 'Beneficios' },
];

export default function Hero() {
  return (
    <Box
      id="top"
      sx={{
        position: 'relative',
        minHeight: { xs: '80vh', md: 'min(92vh, 780px)' },
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#0e2a1a',
        overflow: 'hidden',
      }}
    >
      <Box
        component="img"
        src="/assets/hero-agro.jpg"
        alt="Agrónoma revisando el tablero IoT en el cultivo, junto a los sensores y la válvula de riego"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 35%',
          transform: 'scale(1.25) translateX(-8%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(8,26,16,.6) 0%, rgba(8,26,16,.26) 40%, rgba(8,26,16,.84) 100%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(120% 78% at 50% 42%, rgba(0,0,0,0) 44%, rgba(6,20,12,.55) 100%)',
        }}
      />

      <Stack
        direction="row"
        sx={{ position: 'relative', zIndex: 3, px: { xs: 2, md: 5.5 }, py: 2.5, gap: 1.75, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Box component="a" href="#top" sx={{ display: 'inline-flex', textDecoration: 'none' }}>
          <Box component="img" src="/assets/logo.png" alt="Riego IoT" sx={{ height: 106, width: 'auto' }} />
        </Box>
        <Stack direction="row" component="nav" sx={{ gap: 2.5, flexWrap: 'wrap', alignItems: 'center' }}>
          {NAV.map((n) => (
            <Box
              key={n.href}
              component="a"
              href={n.href}
              sx={{
                color: 'rgba(255,255,255,.9)',
                fontWeight: 700,
                fontSize: 12.5,
                letterSpacing: '.14em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': { color: 'accent.main' },
              }}
            >
              {n.label}
            </Box>
          ))}
        </Stack>
      </Stack>

      <Box sx={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', px: { xs: 2.5, md: 6 }, py: 3.5 }}>
        <Fade in timeout={700}>
          <Box sx={{ transform: { xs: 'translateY(-16px)', md: 'translateY(-56px)' } }}>
            <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'accent.main', mb: 2 }}>
              Sistema IoT Nivel 3
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: { xs: 72, sm: 110, md: 160, lg: 180 },
                lineHeight: 0.82,
                letterSpacing: '-.035em',
                m: 0,
                color: '#fff',
                textShadow: '0 10px 44px rgba(0,0,0,.5)',
              }}
            >
              RIEGA
            </Typography>
            <Typography sx={{ fontSize: { xs: 15, md: 20 }, lineHeight: 1.5, color: 'rgba(255,255,255,.92)', maxWidth: 620, mx: 'auto', mt: 3 }}>
              Sistema de riego inteligente que cuida tu tierra: riega justo lo necesario, sin que tengas que
              estar ahí.
            </Typography>
          </Box>
        </Fade>
      </Box>

      <Stack
        direction="row"
        sx={{ position: 'absolute', left: { xs: 16, md: 30 }, bottom: 24, zIndex: 3, maxWidth: 'calc(100% - 40px)', gap: 1.1, flexWrap: 'wrap' }}
      >
        {INTEGRANTES.map((p, i) => (
          <Chip
            key={p}
            label={p}
            sx={{
              bgcolor: 'rgba(255,255,255,.15)',
              border: '1px solid rgba(255,255,255,.32)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 13,
              '& .MuiChip-label': { display: 'flex', alignItems: 'center', gap: 0.9 },
            }}
            icon={
              <Box
                component="span"
                sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: i % 2 === 0 ? 'accent.main' : '#7fe0ff', ml: '10px !important' }}
              />
            }
          />
        ))}
      </Stack>
    </Box>
  );
}
