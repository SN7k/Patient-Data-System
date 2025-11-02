import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Box,
  Paper,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    setError("");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await authAPI.login(username, password);
      
      login(response.user, response.token);

      // Navigate based on user role
      switch (response.user.role) {
        case 'admin':
          navigate("/admin-dashboard");
          break;
        case 'doctor':
          navigate("/dashboard");
          break;
        case 'opd':
        case 'counter':
          navigate("/opd-counter");
          break;
        default:
          navigate("/dashboard");
      }
    } catch (error) {
      console.error('Login error:', error);
      setError(error.response?.data?.error || "Login failed. Please try again.");
      return; 
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        backgroundImage: "url('/login-bg.jpg')",
        backgroundSize: "cover",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Log in
          </Typography>
          
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              required
              disabled={loading}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
              disabled={loading}
            />
            <FormControlLabel
              control={<Checkbox />}
              label="Remember me"
              disabled={loading}
            />
            
            <Button 
              type="submit" 
              fullWidth 
              variant="contained" 
              color="primary"
              disabled={loading}
              sx={{ position: 'relative' }}
            >
              {loading ? (
                <>
                  <CircularProgress size={24} sx={{ position: 'absolute' }} />
                  Logging in...
                </>
              ) : (
                'Log in'
              )}
            </Button>
          </form>
          
        </Paper>
        <Typography
          variant="caption"
          align="right"
          sx={{ color: "white", mt: 4, display: "block" }}
        >
          © Manmed Dynamics
        </Typography>
      </Container>
    </Box>
  );
}
