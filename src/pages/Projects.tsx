import { Container, Typography, Grid } from "@mui/material";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <Container id="projects" sx={{ py: 8 }}>
      <Typography variant="h4" gutterBottom>
        Projects
      </Typography>

      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid size={{ xs: 12, md: 6 }} key={project.title}>
            <ProjectCard project={project} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
