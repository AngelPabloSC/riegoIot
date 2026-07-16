import { useState } from "react";
import { Box, Typography } from "@mui/material";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Typography
        variant="h2"
        sx={{ fontWeight: 700, color: "primary.main" }}
      >
        Hola
      </Typography>
    </Box>
  );
}

export default App;
