import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import MemoryIcon from '@mui/icons-material/Memory';
import SettingsInputAntennaIcon from '@mui/icons-material/SettingsInputAntenna';
import DnsIcon from '@mui/icons-material/Dns';
import HubIcon from '@mui/icons-material/Hub';
import ForumIcon from '@mui/icons-material/Forum';
import BatteryChargingFullIcon from '@mui/icons-material/BatteryChargingFull';
import { BLOQUES } from '../data/proyecto';
import useReveal from '../hooks/useReveal';

const ICONS = {
  memory: MemoryIcon,
  settings_input_antenna: SettingsInputAntennaIcon,
  dns: DnsIcon,
  hub: HubIcon,
  forum: ForumIcon,
  battery_charging_full: BatteryChargingFullIcon,
};

const POSICIONES = [
  { top: '3%', left: 0, width: '27%', align: 'right', pad: 'pr' },
  { top: '40%', left: 0, width: '24%', align: 'right', pad: 'pr' },
  { top: '77%', left: 0, width: '27%', align: 'right', pad: 'pr' },
  { top: '3%', right: 0, width: '27%', align: 'left', pad: 'pl' },
  { top: '40%', right: 0, width: '24%', align: 'left', pad: 'pl' },
  { top: '77%', right: 0, width: '27%', align: 'left', pad: 'pl' },
];

function Etiqueta({ bloque, pos }) {
  const Icon = ICONS[bloque.icon];
  const { ref, sx: revealSx } = useReveal();
  return (
    <Box
      ref={ref}
      sx={{
        position: 'absolute',
        top: pos.top,
        left: pos.left,
        right: pos.right,
        width: pos.width,
        textAlign: pos.align,
        [pos.pad === 'pr' ? 'pr' : 'pl']: { xs: 1.5, md: 2.25 },
        ...revealSx,
      }}
    >
      <Box sx={{ position: 'absolute', [pos.pad === 'pr' ? 'right' : 'left']: 0, top: 6, width: 9, height: 9, borderRadius: '50%', bgcolor: 'accent.main', boxShadow: '0 0 0 4px rgba(163,230,53,.16)' }} />
      <Box sx={{ display: 'flex', justifyContent: pos.align === 'right' ? 'flex-end' : 'flex-start', color: '#9ed3a8', fontWeight: 800, fontSize: { xs: 10, md: 11.5 }, letterSpacing: '.13em', textTransform: 'uppercase', mb: 0.5 }}>
        {bloque.tag}
      </Box>
      <Typography variant="h6" sx={{ fontSize: { xs: 14, md: 18 }, color: '#fff', mb: 0.5 }}>{bloque.titulo}</Typography>
      <Typography sx={{ fontSize: { xs: 11, md: 13 }, lineHeight: 1.45, color: 'rgba(255,255,255,.6)', display: { xs: 'none', sm: 'block' } }}>
        {bloque.desc}
      </Typography>
      <Icon sx={{ display: { xs: 'inline-flex', md: 'none' }, color: '#9ed3a8', fontSize: 18, mt: 0.5 }} />
    </Box>
  );
}

function BloqueMovil({ bloque }) {
  const Icon = ICONS[bloque.icon];
  const { ref, sx: revealSx } = useReveal();
  return (
    <Card ref={ref} sx={{ bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', ...revealSx }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Icon sx={{ color: '#9ed3a8', fontSize: 20 }} />
          <Typography sx={{ color: '#9ed3a8', fontWeight: 800, fontSize: 11, letterSpacing: '.13em', textTransform: 'uppercase' }}>{bloque.tag}</Typography>
        </Box>
        <Typography variant="h6" sx={{ fontSize: 16, color: '#fff', mb: 0.5 }}>{bloque.titulo}</Typography>
        <Typography sx={{ fontSize: 13, lineHeight: 1.45, color: 'rgba(255,255,255,.6)' }}>{bloque.desc}</Typography>
      </CardContent>
    </Card>
  );
}

export default function Arquitectura() {
  const { ref, sx: revealSx } = useReveal();
  return (
    <Box
      ref={ref}
      id="arquitectura"
      component="section"
      sx={{
        position: 'relative',
        background: 'radial-gradient(120% 90% at 50% 24%, #123a22 0%, #0b2716 58%, #071a0f 100%)',
        py: { xs: 7, md: 13 },
        ...revealSx,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 600 }}>
          <Typography sx={{ color: '#9ed3a8', fontWeight: 800, fontSize: 13, letterSpacing: '.16em', textTransform: 'uppercase' }}>
            Arquitectura del sistema
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 27, md: 44 }, lineHeight: 1.08, letterSpacing: '-.02em', color: '#fff', mt: 1.75 }}>
            Modelo IoT de 6 bloques — Nivel 3
          </Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 19 }, lineHeight: 1.55, color: 'rgba(255,255,255,.72)', mt: 2 }}>
            Los dispositivos capturan y transmiten; la decisión de riego se delega a la nube.
          </Typography>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'relative', width: '100%', maxWidth: 900, mx: 'auto', mt: 6.5, aspectRatio: '1 / 1' }}>
          <Box sx={{ position: 'absolute', top: '12%', left: '12%', width: '76%', height: '76%', borderRadius: '50%', border: '1px dashed rgba(255,255,255,.18)' }} />
          <Box sx={{ position: 'absolute', top: '26%', left: '26%', width: '48%', height: '48%' }}>
            <Box sx={{ position: 'absolute', inset: '-14%', background: 'radial-gradient(circle at 50% 45%, rgba(163,230,53,.2), transparent 60%)' }} />
            <Box sx={{ position: 'relative', width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(255,255,255,.2)', boxShadow: '0 40px 90px -30px rgba(0,0,0,.85)' }}>
              <Box component="img" src="/assets/concepto.jpg" alt="Tablero del sistema IoT en el campo" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          </Box>

          {BLOQUES.map((b, i) => (
            <Etiqueta key={b.titulo} bloque={b} pos={POSICIONES[i]} />
          ))}
        </Box>

        <Box sx={{ display: { xs: 'grid', md: 'none' }, gridTemplateColumns: '1fr', gap: 2, mt: 5 }}>
          {BLOQUES.map((b) => (
            <BloqueMovil key={b.titulo} bloque={b} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
