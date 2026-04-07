import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
} from "@mui/material";

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);
    setSuccess(true);

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          py: 10,
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={2}>
          Contact Us
        </Typography>

        <Typography color="text.secondary" mb={4}>
          We'd love to hear from you!
        </Typography>

        <Paper sx={{ p: 4, borderRadius: 3 }} elevation={6}>
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Message sent successfully!
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Name"
              name="name"
              fullWidth
              margin="normal"
              required
              value={form.name}
              onChange={handleChange}
            />

            <TextField
              label="Email"
              name="email"
              fullWidth
              margin="normal"
              required
              value={form.email}
              onChange={handleChange}
            />

            <TextField
              label="Message"
              name="message"
              fullWidth
              margin="normal"
              required
              multiline
              rows={4}
              value={form.message}
              onChange={handleChange}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2, py: 1.5 }}
            >
              Send Message
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Contact;
