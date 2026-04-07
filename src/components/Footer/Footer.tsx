import React from "react";
import { Box, Typography } from "@mui/material";

const Footer: React.FC = () => {
  return (
    <Box
      sx={{
        mt: 10,
        py: 3,
        textAlign: "center",
        bgcolor: "grey.200",
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} ChatApp. Developed by Full-stack web
        developer Eng:Mahmoud Ayoub All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
