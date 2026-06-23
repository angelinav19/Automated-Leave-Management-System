import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import {
  Box, Card, CardContent, Typography,
  TextField, MenuItem, Button, Grid, Alert
} from "@mui/material";

export default function ApplyLeave() {
  const [form, setForm] = useState({
    type: "casual",
    fromDate: "",
    toDate: "",
    reason: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const apply = async () => {
    if (!form.fromDate || !form.toDate) {
      return setError("Please select dates");
    }
    if (new Date(form.fromDate) > new Date(form.toDate)) {
      return setError("From date cannot be after To date");
    }

    try {
      await API.post("/leave/apply", form);
      navigate("/employee"); // back to dashboard
    } catch (err) {
      setError(err.response?.data || "Error applying leave");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
      <Card sx={{ width: 520, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" mb={2}>
            Apply for Leave
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                select fullWidth label="Leave Type"
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
                helperText="Choose leave category"
              >
                <MenuItem value="casual">Casual</MenuItem>
                <MenuItem value="sick">Sick</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <TextField
                type="date" fullWidth label="From"
                InputLabelProps={{ shrink: true }}
                onChange={e => setForm({ ...form, fromDate: e.target.value })}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                type="date" fullWidth label="To"
                InputLabelProps={{ shrink: true }}
                onChange={e => setForm({ ...form, toDate: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth multiline rows={3}
                label="Reason"
                placeholder="Optional but recommended"
                onChange={e => setForm({ ...form, reason: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" fullWidth onClick={apply}>
                Submit Leave Request
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}