import { useEffect, useState } from "react";
import { Typography, Box, Chip, Stack } from "@mui/material";

type RotationItem = {
  text: string;
  chips: string[];
};

type Props = {
  items: RotationItem[];
  interval?: number;
};

export default function RotatingText({ items, interval = 3000 }: Props) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % items.length);
        setVisible(true);
      }, 300);
    }, interval);

    return () => clearInterval(timer);
  }, [items.length, interval]);

  const current = items[index];

  return (
    <Box mt={4}>
      <Box
        sx={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(4px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        <Typography variant="h5" color="text.primary" gutterBottom>
          {current.text}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          justifyContent="center"
          alignItems="center"
          rowGap={1}
        >
          {current.chips.map((chip) => (
            <Chip
              key={chip}
              label={chip}
              variant="outlined"
              sx={{
                height: 36,
                borderRadius: "999px",
                px: 1.5,
                display: "flex",
                alignItems: "center",
                color: "primary.main",
                borderColor: "rgba(137,152,120,0.5)",
                backgroundColor: "rgba(34,39,37,0.6)",
                backdropFilter: "blur(6px)",
                "& .MuiChip-label": {
                  padding: "0 8px",
                  lineHeight: 1,
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                },
                "&:hover": {
                  backgroundColor: "rgba(137,152,120,0.15)",
                },
              }}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
