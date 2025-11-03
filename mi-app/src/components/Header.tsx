import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

function Header() {
  return (
    <AppBar position="static" color="primary" role="banner">
      <Toolbar>

        {/* Icono de menú accesible */}
        <IconButton
          edge="start"
          color="inherit"
          aria-label="abrir menú"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Título centrado */}
        <Typography
          variant="h6"
          component="h1"
          sx={{ flexGrow: 1, textAlign: 'center' }}
        >
          Mi Aplicación
        </Typography>

      </Toolbar>
    </AppBar>
  );
}

export default Header; // ✅ exportación al final

// TODO: AppBar con título de la app
// TODO: accesibilidad: aria-label en iconos / rol en la barra