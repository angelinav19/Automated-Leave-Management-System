import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Divider
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // employee | admin

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box"
        }
      }}
    >
      {/* Push below topbar */}
      <Toolbar />

      <List>

        {/* 🔵 EMPLOYEE MENU */}
        {role === "employee" && (
          <>
            <ListItemButton onClick={() => navigate("/employee")}>
              <ListItemText primary="Dashboard" />
            </ListItemButton>

            <ListItemButton onClick={() => navigate("/employee/apply")}>
              <ListItemText primary="Apply Leave" />
            </ListItemButton>

            <ListItemButton onClick={() => navigate("/employee/calendar")}>
              <ListItemText primary="Calendar" />
            </ListItemButton>

            <ListItemButton onClick={() => navigate("/employee/analytics")}>
              <ListItemText primary="Analytics" />
            </ListItemButton>

            <ListItemButton onClick={() => navigate("/employee/notifications")}>
              <ListItemText primary="Notifications" />
            </ListItemButton>
          </>
        )}

        {/* 🔴 ADMIN MENU */}
        {role === "admin" && (
          <>
            <ListItemButton onClick={() => navigate("/admin")}>
              <ListItemText primary="Admin Dashboard" />
            </ListItemButton>
          </>
        )}

      </List>

      <Divider />
    </Drawer>
  );
}