import { Container, Card, CardContent, Box, Typography } from '@mui/material';
import MemoryIcon from '@mui/icons-material/Memory';
import SettingsInputAntennaIcon from '@mui/icons-material/SettingsInputAntenna';
import DnsIcon from '@mui/icons-material/Dns';
import HubIcon from '@mui/icons-material/Hub';
import ForumIcon from '@mui/icons-material/Forum';
import BatteryChargingFullIcon from '@mui/icons-material/BatteryChargingFull';
import { BLOQUES } from '../data/proyecto';

const ICONS = {
  memory: MemoryIcon,
  settings_input_antenna: SettingsInputAntennaIcon,
  dns: DnsIcon,
  hub: HubIcon,
  forum: ForumIcon,
  battery_charging_full: BatteryChargingFullIcon,
};

export default function Arquitectura() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
          Arquitectura del sistema
        </Typography>
        <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: 'primary.dark' }}>
          Modelo IoT de 6 bloques — Nivel 3
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: 15, mt: 0.5 }}>
          Los dispositivos capturan y transmiten; la decisión de riego se delega a la nube.
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          gap: 2.5,
        }}
      >
        {BLOQUES.map((b, i) => {
          const Icon = ICONS[b.icon];
          const accent = i % 2 === 0 ? 'primary.main' : 'secondary.main';
          const bg = i % 2 === 0 ? '#E7F3EE' : '#E6F0F7';
          return (
            <Card
              key={b.titulo}
              sx={{
                borderRadius: '14px',
                borderTop: '4px solid',
                borderTopColor: accent,
                height: '100%',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 28px rgba(15,40,35,0.14)' },
              }}
            >
              <CardContent>
                <Box sx={{ width: 44, height: 44, borderRadius: '10px', bgcolor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.75 }}>
                  <Icon sx={{ color: accent }} />
                </Box>
                <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: accent, mb: 0.5 }}>
                  {b.tag}
                </Typography>
                <Typography sx={{ fontSize: 17, fontWeight: 700, mb: 1 }}>{b.titulo}</Typography>
                <Typography sx={{ fontSize: 14, lineHeight: 1.55, color: 'text.secondary' }}>{b.desc}</Typography>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Container>
  );
}
