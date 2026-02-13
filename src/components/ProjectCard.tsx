import { Card, CardContent, CardActions, Typography, Button } from "@mui/material";
import type { Project } from "../types/Project";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{project.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {project.description}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          size="small"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project
        </Button>
      </CardActions>
    </Card>
  );
}
