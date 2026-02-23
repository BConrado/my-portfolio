import { Box, Typography, Stack, Chip } from "@mui/material";

type ExperienceProps = {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string;
  highlights: string[];
  technologies: string[];
};

export default function ExperienceItem({
  title,
  company,
  location,
  date,
  description,
  highlights,
  technologies,
}: ExperienceProps) {
  return (
    <Box
      sx={{
        position: "relative",
        pl: 6,
        pb: 6,

        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          width: "2px",
          height: "0%",
          background: "rgba(137,152,120,0.4)",
          animation: "drawLine 0.8s ease-out forwards",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: -7,
          top: 4,
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: "primary.main",
        }}
      />

      <Typography variant="h5" fontWeight={600}>
        {title}
      </Typography>

      <Typography color="secondary.main" mt={0.5}>
        {company} • {location}
      </Typography>

      <Typography color="primary.main" mb={2}>
        {date}
      </Typography>

      <Typography color="text.secondary" mb={2}>
        {description}
      </Typography>

      <Typography fontWeight={600} mb={1}>
        Key Highlights:
      </Typography>

      <Stack spacing={1} mb={2}>
        {highlights.map((item, i) => (
          <Typography key={i} color="text.secondary">
            • {item}
          </Typography>
        ))}
      </Stack>

      <Typography fontWeight={600} mb={1}>
        Technologies:
      </Typography>

      <Stack direction="row" flexWrap="wrap" gap={1}>
        {technologies.map((tech) => (
          <Chip
            key={tech}
            label={tech}
            size="small"
            sx={{
              backgroundColor: "rgba(137,152,120,0.15)",
              color: "primary.main",
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}
