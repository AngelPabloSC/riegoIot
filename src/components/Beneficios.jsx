import { Box, Container, Card, Typography } from '@mui/material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ScheduleIcon from '@mui/icons-material/Schedule';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import ShieldIcon from '@mui/icons-material/Shield';
import { BENEFICIOS } from '../data/proyecto';
import useReveal from '../hooks/useReveal';
import useStaggerReveal from '../hooks/useStaggerReveal';

const ICONS = {
  water_drop: WaterDropIcon,
  schedule: ScheduleIcon,
  eco: EnergySavingsLeafIcon,
  shield: ShieldIcon,
};

export default function Beneficios() {
  const { ref, sx: revealSx } = useReveal();
  const staggerRef = useStaggerReveal();
  return (
    <Box ref={ref} id="beneficios" component="section" sx={{ py: { xs: 7, md: 12.5 }, bgcolor: '#EAF3E4', ...revealSx }}>
      <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 800, fontSize: 13, letterSpacing: '.16em', textTransform: 'uppercase' }}>
          <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
          Beneficios
        </Box>
        <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 46 }, lineHeight: 1.06, letterSpacing: '-.02em', color: '#103a22', mt: 1.75, mx: 'auto', maxWidth: '20ch' }}>
          Lo que ganas con Riego IoT
        </Typography>

        <Box ref={staggerRef} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2.75, mt: 5.5, textAlign: 'left' }}>
          {BENEFICIOS.map((b) => {
            const Icon = ICONS[b.icon];
            return (
              <Card
                key={b.titulo}
                sx={{
                  border: '1px solid #E7EEDF',
                  p: 3.5,
                  transition: 'transform 0.22s ease, box-shadow 0.22s ease',
                  '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 30px 56px -30px rgba(20,50,30,.6)' },
                }}
              >
                <Box sx={{ width: 58, height: 58, borderRadius: '16px', bgcolor: '#EAF3E4', color: 'primary.main', display: 'grid', placeItems: 'center' }}>
                  <Icon sx={{ fontSize: 28 }} />
                </Box>
                <Typography variant="h5" sx={{ fontSize: 20, color: '#17301F', mt: 2.25, mb: 1 }}>
                  {b.titulo}
                </Typography>
                <Typography sx={{ fontSize: 15.5, lineHeight: 1.55, color: 'text.secondary' }}>{b.desc}</Typography>
              </Card>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
