import React, { useEffect, useState } from "react";
import API from "../api";
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress
} from "@mui/material";

export default function Notifications() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/notifications")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching notifications:", err);
        setLoading(false);
      });
  }, []);

  // Use Status Dots instead of Icons to avoid "Module Not Found" errors
  const getStatusDot = (message) => {
    const msg = message.toLowerCase();
    let color = "#1976d2"; // Default Blue (Info)
    
    if (msg.includes("approved")) color = "#2e7d32"; // Green
    if (msg.includes("rejected")) color = "#d32f2f"; // Red
    if (msg.includes("pending")) color = "#ed6c02";  // Orange

    return (
      <Box 
        sx={{ 
          width: 12, 
          height: 12, 
          borderRadius: "50%", 
          bgcolor: color,
          mt: 1,
          boxShadow: `0 0 8px ${color}66` // Subtle glow
        }} 
      />
    );
  };

  return (
    <Box sx={{ p: 3, maxWidth: 800, margin: "0 auto" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 4 }}>
        Notifications
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <Paper elevation={4} sx={{ borderRadius: 4, overflow: "hidden" }}>
          {data.length === 0 ? (
            <Box sx={{ p: 6, textAlign: "center" }}>
              <Typography color="text.secondary" variant="h6">
                You're all caught up!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No new notifications at this time.
              </Typography>
            </Box>
          ) : (
            <List sx={{ p: 0 }}>
              {data.map((n, index) => (
                <React.Fragment key={n._id}>
                  <ListItem alignItems="flex-start" sx={{ py: 3, px: 3 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      {getStatusDot(n.message)}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography fontWeight="600" variant="body1" sx={{ color: "#2c3e50" }}>
                          {n.message}
                        </Typography>
                      }
                      secondary={
                        <Box component="div" sx={{ mt: 1 }}>
                          {/* SHOW REJECTION REASON IF IT EXISTS */}
                          {n.rejectionComment && (
                            <Box 
                              sx={{ 
                                bgcolor: "#fff5f5", 
                                borderLeft: "4px solid #d32f2f", 
                                p: 1.5, 
                                my: 1.5, 
                                borderRadius: "0 8px 8px 0" 
                              }}
                            >
                              <Typography variant="body2" color="error" fontWeight="bold">
                                Reason for Rejection:
                              </Typography>
                              <Typography variant="body2" color="text.primary">
                                {n.rejectionComment}
                              </Typography>
                            </Box>
                          )}
                          
                          <Typography variant="caption" color="text.secondary">
                            {new Date(n.createdAt).toLocaleString(undefined, {
                              dateStyle: 'medium',
                              timeStyle: 'short'
                            })}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < data.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Paper>
      )}
    </Box>
  );
}