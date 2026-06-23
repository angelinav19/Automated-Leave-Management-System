import { AppBar, Toolbar, Typography, Button } from "@mui/material";

const drawerWidth = 240;

export default function Topbar() {
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    window.location = "/";
  };

  return (
    <AppBar
      position="fixed"
      sx={{ ml: `${drawerWidth}px`, width: `calc(100% - ${drawerWidth}px)` }}
    >
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>
          {role === "admin" ? "Admin Dashboard" : "Employee Dashboard"}
        </Typography>

        <Button color="inherit" onClick={logout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}