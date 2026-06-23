import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  Divider
} from "@mui/material";
import { useNavigate } from "react-router-dom"; // Use navigate for better UX
import API from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "employee"
  });

  const [error, setError] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      window.location = res.data.role === "admin" ? "/admin" : "/employee";
    } catch (err) {
      setError(err.response?.data || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1976d2, #42a5f5)"
      }}
    >
      <Card sx={{ width: 400, borderRadius: 3, boxShadow: 5, p: 1 }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" mb={2} fontWeight="bold">
            Leave Management System
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <TextField
            select
            fullWidth
            label="Login As"
            margin="normal"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <MenuItem value="employee">Employee</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <Button fullWidth variant="contained" sx={{ mt: 2, py: 1.2 }} onClick={login}>
            Login
          </Button>

          <Divider sx={{ my: 3 }}>OR</Divider>

          <Typography variant="body2" textAlign="center">
            Don't have an account?
          </Typography>
          <Button 
            fullWidth 
            variant="outlined" 
            sx={{ mt: 1 }} 
            onClick={() => navigate("/signup")}
          >
            Create Account
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}