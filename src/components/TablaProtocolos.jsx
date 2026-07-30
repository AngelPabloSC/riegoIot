import {
  Container, Box, Typography, TableContainer, Table, TableHead, TableRow,
  TableCell, TableBody, Chip, Card,
} from '@mui/material';
import { PROTOCOLOS } from '../data/proyecto';
import useReveal from '../hooks/useReveal';

export default function TablaProtocolos() {
  const { ref, sx: revealSx } = useReveal();
  return (
    <Container ref={ref} maxWidth="lg" sx={{ py: { xs: 5, md: 8 }, ...revealSx }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 800, letterSpacing: '.16em', textTransform: 'uppercase', color: 'primary.main' }}>
          Protocolos de comunicación
        </Typography>
        <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: '#103a22' }}>
          Comparativa técnica
        </Typography>
      </Box>
      <Card sx={{ borderRadius: '18px', overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#103a22' }}>
                {['Protocolo', 'Puerto / Seguridad', 'Uso en el sistema', 'Justificación técnica'].map((h) => (
                  <TableCell key={h} sx={{ color: '#fff', fontWeight: 700, fontSize: 13, letterSpacing: 0.5, textTransform: 'uppercase' }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {PROTOCOLOS.map((p) => (
                <TableRow key={p.nombre}>
                  <TableCell sx={{ fontWeight: 700 }}>{p.nombre}</TableCell>
                  <TableCell>
                    <Chip label={p.puerto} size="small" sx={{ bgcolor: '#EAF3E4', color: 'primary.main' }} />
                  </TableCell>
                  <TableCell sx={{ color: 'text.primary' }}>{p.uso}</TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>{p.justificacion}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Container>
  );
}
