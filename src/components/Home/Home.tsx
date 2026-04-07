import React from "react";
import { Container, Box, Typography, Button, Grid, Paper } from "@mui/material";

import ChatIcon from "@mui/icons-material/Chat";
import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";

const Home: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Box width="100%">
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Welcome to Chat App
          </Typography>

          <Typography variant="h6" color="text.secondary" mb={4}>
            A modern real-time chat application built with React, Redux & Django
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{ mr: 2, px: 4, py: 1.5 }}
          >
            Get Started
          </Button>

          <Button variant="outlined" size="large" sx={{ px: 4, py: 1.5 }}>
            Learn More
          </Button>
        </Box>
      </Box>

      <Box mb={10}>
        <Typography variant="h4" textAlign="center" fontWeight="bold" mb={5}>
          Features
        </Typography>

        <Grid container spacing={4}>
          {/* Feature 1 */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                height: "100%",
              }}
            >
              <ChatIcon color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Real-time Chat
              </Typography>
              <Typography color="text.secondary">
                Chat instantly with users in real-time using WebSockets.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                height: "100%",
              }}
            >
              <SecurityIcon color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Secure Authentication
              </Typography>
              <Typography color="text.secondary">
                JWT-based authentication for secure user sessions.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                height: "100%",
              }}
            >
              <SpeedIcon color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Fast Performance
              </Typography>
              <Typography color="text.secondary">
                Optimized performance using modern technologies.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          py: 8,
          borderRadius: 3,
          bgcolor: "primary.main",
          color: "white",
        }}
      >
        <Typography variant="h4" mb={2}>
          Ready to start chatting?
        </Typography>

        <Typography mb={3}>
          Join now and connect with your friends instantly.
        </Typography>

        <Button variant="contained" color="secondary" size="large">
          Create Account
        </Button>
      </Box>
    </Container>
  );
};

export default Home;
