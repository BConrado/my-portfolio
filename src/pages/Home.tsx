import { Container, Box } from "@mui/material";
import TypewriterText from "../components/TypeWriter";
import RotatingText from "../components/RotatingText";
import { items } from "../data/rotationIems";

export default function Home() {
  return (
    <Container>
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <TypewriterText
          text="Hi, I'm Conrado 👋"
          typingSpeed={90}
          deletingSpeed={60}
          pauseTime={1500}
        />

        <RotatingText items={items} interval={3500} />
      </Box>
    </Container>
  );
}
