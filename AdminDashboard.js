import { useEffect, useState } from "react";
import API from "../api";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack
} from "@mui/material";

// ... existing imports ...

export default function AdminDashboard() {
  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = async () => {
    try {
      const res = await API.get("/leave/admin");
      setLeaves(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      // If rejecting, you might want to prompt for a reason
      let comment = "";
      if (status === "rejected") {
        comment = window.prompt("Reason for rejection:") || "Rejected by Admin";
      }

      // Ensure we hit the main leave route, not the /admin subroute
      await API.put(`/leave/${id}`, { status, comment });
      fetchLeaves(); // Refresh list to see updated status
    } catch (err) {
      alert(err.response?.data || "Update failed");
    }
  };

  // ... return JSX (same as your current code) ...

   

  return (
    
    <Box>
      <Typography variant="h5" mb={3}>
        Admin Leave Requests
      </Typography>

      {leaves.length === 0 && (
        <Typography>No leave requests available</Typography>
      )}

      <Stack spacing={2}>
        {leaves.map((l) => (
          <Card
            key={l._id}
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              p: 1
            }}
          >
            <CardContent>
              {/* Employee Name */}
              <Typography variant="h6">
                {l.userId?.name}
              </Typography>

              {/* Leave Reason */}
              <Typography color="text.secondary" sx={{ mb: 1 }}>
                {l.reason || "No reason provided"}
              </Typography>

              {/* Status */}
              <Chip
                label={l.status}
                color={
                  l.status === "approved"
                    ? "success"
                    : l.status === "rejected"
                    ? "error"
                    : "warning"
                }
                sx={{ mb: 2 }}
              />

              {/* Buttons */}
              {l.status === "pending" && (
                <Box>
                  <Button
                    variant="contained"
                    color="success"
                    sx={{ mr: 1 }}
                    onClick={() => updateStatus(l._id, "approved")}
                  >
                    Approve
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => updateStatus(l._id, "rejected")}
                  >
                    Reject
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}