import { Box, Typography, Container } from "@mui/material";
import ExperienceItem from "../components/ExperienceItem";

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
      <Typography variant="h3" fontWeight={700} mb={2}>
        Work Experience
      </Typography>

      <Typography color="text.secondary" mb={6}>
        Over a decade of professional software development experience,
        building robust applications and leading technical initiatives.
      </Typography>

      <ExperienceItem
        title="Tech Lead & Senior Full Stack Software Engineer"
        company="Quattrus"
        location="Porto Alegre, BR (Remote)"
        date="FEB 2022 – PRESENT"
        description="Collaborated with architects and engineers to implement new features in SaaS ERP products."
        highlights={[
          "Mentored junior and core developers",
          "Conducted code reviews focused on SOLID principles",
          "Optimized system performance and architecture",
          "Built and maintained CI/CD pipelines",
          "Migrated legacy applications to new tech stack",
        ]}
        technologies={[
          "React",
          "Node.js",
          "TypeScript",
          "JavaScript",
          ".NET",
          "SQL Server",
        ]}
      />

      <ExperienceItem
        title="Game Developer (Self-Employed)"
        company="Master Cat Games"
        location="Ivoti, BR"
        date="MAR 2020 – PRESENT"
        description="Independent game development studio focused on gameplay systems and performance."
        highlights={[
          "Designed gameplay mechanics",
          "Built scalable engine architecture",
          "Optimized rendering performance",
        ]}
        technologies={["Unity", "C++", "C#", "Game Design"]}
      />
    </Container>
  );
}