import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#121113",
      paper: "#222725",
    },
    primary: {
      main: "#899878",
    },
    secondary: {
      main: "#e4e6c3",
    },
    text: {
      primary: "#f7f7f2",
      secondary: "#e4e6c3",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h3: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h5: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
});
