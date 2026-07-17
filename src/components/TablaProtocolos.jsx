import {
  Container, Box, Typography, TableContainer, Table, TableHead, TableRow,
  TableCell, TableBody, Chip, Card,
} from '@mui/material';
import { PROTOCOLOS } from '../data/proyecto';

export default function TablaProtocolos() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'secondary.main' }}>
          Protocolos de comunicación
        </Typography>
        <Typography variant="h4" sx={{ fontSize: 28, mt: 0.5, color: 'primary.dark' }}>
          Comparativa técnica
        </Typography>
      </Box>
      <Card sx={{ borderRadius: '14px', overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'primary.dark' }}>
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
                    <Chip label={p.puerto} size="small" sx={{ bgcolor: '#E7F3EE', color: 'secondary.main' }} />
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
