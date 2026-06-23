import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Box ,Toolbar} from "@mui/material";
import { Outlet } from "react-router-dom";

const drawerWidth = 240; // 👈 define width

export default function Layout() {
    return (
        <Box sx={{ display: "flex" }}>
            
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    ml: `${drawerWidth}px`, // 👈 PUSH CONTENT RIGHT
                    width: `calc(100% - ${drawerWidth}px)`
                }}
            >
                <Topbar />
                 <Toolbar />
                <Box sx={{ p: 3 }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}