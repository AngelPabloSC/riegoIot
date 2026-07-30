import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Container, Box, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { animate } from 'animejs';
import { PASOS } from '../data/proyecto';
import useReveal from '../hooks/useReveal';

export default function FlujoDatos() {
  const [abierto, setAbierto] = useState(0);
  const { ref, sx: revealSx } = useReveal();
  const panelRefs = useRef([]);
  const yaMontado = useRef(false);

  useLayoutEffect(() => {
    panelRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.overflow = 'hidden';
      el.style.height = i === abierto ? 'auto' : '0px';
    });
    yaMontado.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!yaMontado.current) return;
    panelRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === abierto) {
        const destino = el.scrollHeight;
        animate(el, {
          height: [el.offsetHeight, destino],
          duration: 350,
          ease: 'outQuad',
          onComplete: () => {
            el.style.height = 'auto';
          },
        });
      } else if (el.offsetHeight > 0) {
        animate(el, { height: [el.offsetHeight, 0], duration: 300, ease: 'outQuad' });
      }
    });
  }, [abierto]);

  return (
    <Container ref={ref} maxWidth="md" sx={{ py: { xs: 7, md: 11 }, ...revealSx }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 800, letterSpacing: '.16em', textTransform: 'uppercase', color: 'primary.main' }}>
          Flujo de datos
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: 27, md: 44 }, lineHeight: 1.06, letterSpacing: '-.02em', color: '#103a22', mt: 1.5 }}>
          Del sensor a la notificación
        </Typography>
      </Box>

      <Box sx={{ bgcolor: 'background.paper', borderRadius: '26px', px: { xs: 2.5, md: 4.5 }, py: 1, boxShadow: '0 30px 70px -46px rgba(20,50,30,.5)', border: '1px solid #E7EEDF' }}>
        {PASOS.map((s, i) => {
          const open = abierto === i;
          return (
            <Box key={s.titulo} sx={{ borderTop: i === 0 ? 0 : '1px solid #EEF3E9' }}>
              <Box
                component="button"
                type="button"
                onClick={() => setAbierto(open ? -1 : i)}
                sx={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  bgcolor: 'transparent',
                  border: 0,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  py: 2.75,
                  px: 1,
                  mx: -1,
                  textAlign: 'left',
                  font: 'inherit',
                  transition: 'background-color 0.2s ease',
                  '&:hover': { bgcolor: 'rgba(30,122,62,0.05)' },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, minWidth: 0 }}>
                  <Typography sx={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, color: '#9fbfa6', fontSize: 14, flexShrink: 0 }}>
                    {String(i + 1).padStart(2, '0')}
                  </Typography>
                  <Typography sx={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: { xs: 16, md: 20 }, color: '#17301F' }}>
                    {s.titulo}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    flexShrink: 0,
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: open ? 'primary.main' : 'transparent',
                    color: open ? '#fff' : '#3f6a30',
                    border: open ? 'none' : '1.5px solid #cdd8cb',
                  }}
                >
                  {open ? <RemoveIcon sx={{ fontSize: 15 }} /> : <AddIcon sx={{ fontSize: 15 }} />}
                </Box>
              </Box>
              <Box ref={(el) => { panelRefs.current[i] = el; }}>
                <Typography sx={{ m: 0, pb: 3, pl: { xs: 4.5, md: 4.25 }, color: 'text.secondary', fontSize: 16, lineHeight: 1.6, maxWidth: '72ch' }}>
                  {s.desc}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Container>
  );
}
