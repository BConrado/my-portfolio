import { Box, Typography, IconButton, Avatar } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
};

export default function PageHeader({ title }: Props) {
  const navigate = useNavigate();

  return (
    <Box mb={6}>

      <IconButton
        onClick={() => navigate("/")}
        sx={{
          mb: 3,
          color: "primary.main",
          display: "flex",
          alignItems: "center",
        }}
      >
        <ArrowBackIcon />
        <Typography ml={1}>Back to Home</Typography>
      </IconButton>

      <Box display="flex" alignItems="center" gap={3}>
        <Avatar
          sx={{
            width: 64,
            height: 64,
            bgcolor: "primary.main",
            color: "#121113",
            fontWeight: 700,
          }}
        >
          BC
        </Avatar>

        <Typography variant="h3" fontWeight={700}>
          {title}
        </Typography>
      </Box>
    </Box>
  );
}