import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { 
  Box, Typography, Button, Grid, Card, CardContent, 
  Table, TableBody, TableCell, TableContainer, TableHead, 
  TableRow, Paper, Chip, CircularProgress 
} from "@mui/material";
import AddIcon from '@mui/icons-material/Add';

export default function EmployeeDashboard() {
    const [leaves, setLeaves] = useState([]);
    const [balance, setBalance] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchData = async () => {
        try {
            setLoading(true);
            const l = await API.get("/leave/my");
            const u = await API.get("/auth/me");
            
            // Log this to your browser console to see the structure!
            console.log("Leave Data:", l.data); 

            // Handle both array responses and nested object responses
            const leaveArray = Array.isArray(l.data) ? l.data : (l.data.leaves || []);
            setLeaves(leaveArray);
            
            setBalance(u.data.leaveBalance || {});
        } catch (err) {
            console.error("Error fetching data", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "approved": return "success";
            case "rejected": return "error";
            default: return "warning";
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* FIXED HEADER: Added space-between and display flex */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">Employee Dashboard</Typography>
                <Button 
                    variant="contained" 
                    startIcon={<AddIcon />} 
                    onClick={() => navigate("/employee/apply")}
                    sx={{ borderRadius: 2 }}
                >
                    Apply Leave
                </Button>
            </Box>

            {/* LEAVE BALANCE CARDS */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                {Object.keys(balance).length === 0 ? (
                     <Grid item xs={12}><Typography>Loading balances...</Typography></Grid>
                ) : (
                    Object.keys(balance).map((type) => (
                        <Grid item xs={12} sm={6} md={3} key={type}>
                            <Card sx={{ borderRadius: 3, boxShadow: 2, textAlign: 'center', bgcolor: 'primary.main', color: 'white' }}>
                                <CardContent>
                                    <Typography variant="subtitle1" sx={{ textTransform: 'capitalize', opacity: 0.8 }}>
                                        {type} Balance
                                    </Typography>
                                    <Typography variant="h3" fontWeight="bold">
                                        {balance[type]}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>

            {/* LEAVE HISTORY TABLE */}
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>My Leave History</Typography>
            <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
                {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}><CircularProgress /></Box>
                ) : (
                    <Table>
                        <TableHead sx={{ bgcolor: "#f5f5f5" }}>
                            <TableRow>
                                <TableCell><strong>Type</strong></TableCell>
                                <TableCell><strong>From</strong></TableCell>
                                <TableCell><strong>To</strong></TableCell>
                                <TableCell><strong>Reason</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {leaves.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                        <Typography color="text.secondary">No leave records found</Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                leaves.map((l) => (
                                    <TableRow key={l._id} hover>
                                        <TableCell sx={{ textTransform: 'capitalize' }}>{l.type}</TableCell>
                                        <TableCell>{l.fromDate ? new Date(l.fromDate).toLocaleDateString() : "N/A"}</TableCell>
                                        <TableCell>{l.toDate ? new Date(l.toDate).toLocaleDateString() : "N/A"}</TableCell>
                                        <TableCell>{l.reason || "N/A"}</TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={l.status || "pending"} 
                                                color={getStatusColor(l.status)} 
                                                size="small" 
                                                sx={{ fontWeight: 'bold', textTransform: 'capitalize' }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                )}
            </TableContainer>
        </Box>
    );
}