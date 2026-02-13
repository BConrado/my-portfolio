import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Conrado.dev
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button color="inherit" href="#projects">
            Projects
          </Button>
          <Button color="inherit" href="#about">
            Colocar mais botoes aqui
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}