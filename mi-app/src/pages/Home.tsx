import { useState } from 'react';
import {
  Grid,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';

function Home() {
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSaveClick = () => {
    // Al pulsar 'Guardar' abrir Snackbar (estado booleano -> true)
    setOpenSnackbar(true);
  };

  const handleCloseSnackbar = (
    _event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    // Cerrar el snackbar poniendo el estado a false
    // (opcionalmente ignorar 'clickaway' si no quieres cerrarlo con clic fuera)
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
  };

  return (
    <Grid
      container
      spacing={4}
      sx={{ mt: 4, px: 2 }}
      component="main"
      role="main"
    >
      {/* Fila 1: título y texto introductorio */}
      <Grid item xs={12}>
        <Typography variant="h3" color="primary" gutterBottom>
          Bienvenido
        </Typography>
        <Typography variant="body1">
          Esta es la página principal de la aplicación. Completa el mini-formulario de prueba.
        </Typography>
      </Grid>

      {/* Fila 2: Card con mini-formulario (responsive) */}
      <Grid item xs={12} sm={6}>
        <Card>
          <CardContent>
            <Grid container spacing={2}>
              {/* Nombre */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Nombre"
                  required
                  helperText="Introduce tu nombre"
                />

              {/* Email */}
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  helperText="Tu email de contacto (opcional)"
                />
              </Grid>

              {/* Botón Guardar */}
                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  onClick={handleSaveClick}
                >
                  Guardar
                </Button>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Snackbar: estado booleano openSnackbar; onClose lo pone a false */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: '100%' }}
        >
          Acción realizada
        </Alert>
      </Snackbar>
    </Grid>
  );
}

export default Home;


// TODO: importar componentes de MUI (Container, Typography, Grid, Button,Snackbar)
// TODO: crear componente Home: título, párrafo y botón principal
// TODO: preparar estado para Snackbar (abierto/cerrado)