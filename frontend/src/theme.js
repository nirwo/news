import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    background: { default: "#f4f6fa" },
  },
  typography: {
    fontFamily: 'Segoe UI, Arial, sans-serif',
    h4: { fontWeight: 700 },
  },
});

export default theme;
