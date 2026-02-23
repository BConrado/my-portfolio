import { Box, Typography, Container } from "@mui/material";
import ExperienceItem from "../components/ExperienceItem";
import PageHeader from "../components/PageHeader";
import { experienceData } from "../data/experience";

export default function WorkExperience() {
  return (
    <Container
      maxWidth="md"
      sx={{
        position: "relative",
        zIndex: 1,
        py: 8,
      }}
    >
      <PageHeader title="Work Experience" />

      <Typography color="text.secondary" mb={6}>
        Over a decade of professional software development experience, building
        robust applications and leading technical initiatives.
      </Typography>

      {experienceData.map((job, index) => (
        <ExperienceItem key={index} {...job} />
      ))}
    </Container>
  );
}
