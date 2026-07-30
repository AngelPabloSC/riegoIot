import { useEffect, useRef, useState } from 'react';
import { Container, Card, CardContent, Box, Typography, Chip, Stack } from '@mui/material';
import { METRICAS, CAMPOS } from '../data/proyecto';
import useReveal from '../hooks/useReveal';

function AnimatedValor({ metrica }) {
  const { valor, count, decimals = 0, suffix = '' } = metrica;
  const [texto, setTexto] = useState(count === undefined ? valor : (0).toFixed(decimals) + suffix);
  const ref = useRef(null);
  const yaAnimo = useRef(false);

  useEffect(() => {
    if (count === undefined || !ref.current) return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !yaAnimo.current) {
            yaAnimo.current = true;
            const t0 = performance.now();
            const duracion = 1300;
            const paso = (t) => {
              const p = Math.min(1, (t - t0) / duracion);
              const valorActual = count * (1 - Math.pow(1 - p, 3));
              setTexto(valorActual.toFixed(decimals) + suffix);
              if (p < 1) requestAnimationFrame(paso);
            };
            requestAnimationFrame(paso);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [count, decimals, suffix]);

  return (
    <Typography ref={ref} sx={{ fontSize: { xs: 30, md: 40 }, fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, color: '#103a22', lineHeight: 1 }}>
      {texto}
    </Typography>
  );
}

export default function Metricas() {
  const { ref: revealRef, sx: revealSx } = useReveal();
  return (
    <Container ref={revealRef} maxWidth="lg" sx={{ py: { xs: 7, md: 12.5 }, ...revealSx }}>
      <Box sx={{ textAlign: 'center', mb: 5.5 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 800, letterSpacing: '.16em', textTransform: 'uppercase', color: 'primary.main' }}>
          Métricas del prototipo
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: 27, md: 44 }, lineHeight: 1.06, letterSpacing: '-.02em', color: '#103a22', mt: 1.5 }}>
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
          <Card
            key={m.label}
            sx={{
              borderRadius: '18px',
              textAlign: 'center',
              height: '100%',
              border: '1px solid #EAE1CE',
              transition: 'transform 0.22s ease, box-shadow 0.22s ease',
              '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 30px 56px -30px rgba(20,50,30,.6)' },
            }}
          >
            <CardContent sx={{ py: 3.5 }}>
              <AnimatedValor metrica={m} />
              <Typography sx={{ fontSize: 13, fontWeight: 800, mt: 1, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '.04em' }}>{m.label}</Typography>
              <Typography sx={{ fontSize: 13, color: 'text.secondary', mt: 0.75 }}>{m.detalle}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Card sx={{ borderRadius: '18px', mt: 2.5, p: 1, border: '1px solid #EAE1CE' }}>
        <CardContent>
          <Typography sx={{ fontSize: 12, fontWeight: 800, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '.14em', mb: 1.5 }}>
            Canal ThingSpeak — 4 campos
          </Typography>
          <Stack direction="row" sx={{ gap: 1.25, flexWrap: 'wrap' }}>
            {CAMPOS.map((c) => (
              <Chip key={c} label={c} sx={{ bgcolor: '#F4F0E4', border: '1px solid #E2E9DB', color: '#2b3f33', fontWeight: 700 }} />
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
