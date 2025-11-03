import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { CssBaseline } from '@mui/material'
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import theme from './theme' // (ruta según tu proyecto)


createRoot(document.getElementById('root')!).render(

  <StrictMode>
    <ThemeProvider theme={theme}>
      {/* ✅ Aplicar estilos base de MUI */}
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)


