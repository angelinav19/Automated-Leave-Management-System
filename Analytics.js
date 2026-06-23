import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer, Legend } from "recharts";
import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import API from "../api";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function Analytics() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/analytics/types")
      .then((res) => {
        const formattedData = res.data.map((d) => ({
          name: d._id || "Other",
          value: d.count,
        }));
        setData(formattedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Analytics Error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <Box sx={{ p: 3, textAlign: "center" }}>
      <Typography variant="h5" fontWeight="bold" mb={4}>
        My Leave Analytics
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : data.length === 0 ? (
        <Paper sx={{ p: 5, borderRadius: 3 }}>
          <Typography color="text.secondary">No leave data found.</Typography>
        </Paper>
      ) : (
        <Box sx={{ width: "100%", height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Box>
  ); // <-- Ensure this closing brace for the return exists
} // <-- Ensure this closing brace for the function exists