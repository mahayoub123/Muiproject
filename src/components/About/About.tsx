import React from "react";
import { Container, Box, Typography, Grid, Paper, Avatar } from "@mui/material";

import GroupIcon from "@mui/icons-material/Group";
import CodeIcon from "@mui/icons-material/Code";
import PublicIcon from "@mui/icons-material/Public";

const About: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          textAlign: "center",
          py: 10,
        }}
      >
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          About Us
        </Typography>

        <Typography variant="h6" color="text.secondary">
          Learn more about our mission, vision, and technology
        </Typography>
      </Box>

      <Grid container spacing={4} mb={10}>
        <Grid item xs={12} md={4}>
          <Paper
            elevation={6}
            sx={{ p: 4, textAlign: "center", borderRadius: 3 }}
          >
            <Avatar sx={{ bgcolor: "primary.main", mx: "auto", mb: 2 }}>
              <GroupIcon />
            </Avatar>

            <Typography variant="h6" gutterBottom>
              Our Mission
            </Typography>

            <Typography color="text.secondary">
              To connect people through seamless and real-time communication.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={6}
            sx={{ p: 4, textAlign: "center", borderRadius: 3 }}
          >
            <Avatar sx={{ bgcolor: "primary.main", mx: "auto", mb: 2 }}>
              <PublicIcon />
            </Avatar>

            <Typography variant="h6" gutterBottom>
              Our Vision
            </Typography>

            <Typography color="text.secondary">
              Building a global platform for fast, secure, and modern chatting.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={6}
            sx={{ p: 4, textAlign: "center", borderRadius: 3 }}
          >
            <Avatar sx={{ bgcolor: "primary.main", mx: "auto", mb: 2 }}>
              <CodeIcon />
            </Avatar>

            <Typography variant="h6" gutterBottom>
              Our Technology
            </Typography>

            <Typography color="text.secondary">
              Powered by React, Redux, Django, and WebSockets.
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Box textAlign="center" mb={10}>
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Who We Are
        </Typography>

        <Typography maxWidth="700px" mx="auto" color="text.secondary">
          We are a team of developers passionate about building modern web
          applications. Our chat platform is designed to deliver fast, reliable,
          and secure communication using the latest technologies.
        </Typography>
      </Box>

      <Box mb={10}>
        <Typography variant="h4" textAlign="center" fontWeight="bold" mb={5}>
          Our Team
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {[1, 2, 3].map((member) => (
            <Grid item xs={12} sm={6} md={4} key={member}>
              <Paper
                elevation={6}
                sx={{
                  p: 4,
                  textAlign: "center",
                  borderRadius: 3,
                }}
              >
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                  }}
                />

                <Typography variant="h6">Team Member</Typography>
                <Typography color="text.secondary">
                  Frontend / Backend Developer
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default About;
