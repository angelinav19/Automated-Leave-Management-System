import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Signup() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee"
  });
  const [error, setError] = useState("");

  const signup = async () => {
    try {
      await API.post("/auth/register", data);
      alert("Registered successfully! Please login.");
      navigate("/"); // Go back to login page
    } catch (err) {
      setError(err.response?.data || "Signup failed. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #43a047, #66bb6a)" // Green gradient for signup
      }}
    >
      <Card sx={{ width: 400, borderRadius: 3, boxShadow: 5, p: 1 }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" mb={2} fontWeight="bold">
            Create Account
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField
            fullWidth
            label="Full Name"
            margin="normal"
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />

          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />

          <TextField
            select
            fullWidth
            label="Role"
            margin="normal"
            value={data.role}
            onChange={(e) => setData({ ...data, role: e.target.value })}
          >
            <MenuItem value="employee">Employee</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>

          <Button 
            fullWidth 
            variant="contained" 
            color="success" 
            sx={{ mt: 3, py: 1.2 }} 
            onClick={signup}
          >
            Sign Up
          </Button>

          <Button 
            fullWidth 
            sx={{ mt: 2 }} 
            onClick={() => navigate("/")}
          >
            Already have an account? Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}