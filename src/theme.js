import { createTheme } from '@mui/material/styles'
export const theme = createTheme({
palette: {
primary: { main: '#6c63ff' },
secondary: { main: '#f50057' },
mode: 'light',
},
typography: {
fontFamily: 'Inter, sans-serif',
h5: { fontWeight: 700 },
},
shape: { borderRadius: 10 },
})
