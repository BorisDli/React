import React from "react";
import {
  Box,
  CssBaseline,
  Typography,
  Drawer,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Button,
  Container,
} from "@mui/material";
import Sidebar from "@/layout/components/Sidebar";
import Footer from "@/layout/components/Footer";
import Header from "@/layout/components/Header";
import MainContent from "@/layout/components/MainContent";

const HomePage: React.FC = () => {
  const drawerWidth = 240;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <CssBaseline />
      <Header />

      <Box flexGrow={1}>
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <Sidebar drawerWidth={drawerWidth} />
        </Box>
        <Box sx={{ flexGrow: 1, bgcolor: "rgba(0, 71, 27, 0.33)", mt: 8 }}>
          <MainContent />
        </Box>
      </Box>

      <Footer />
    </Box>
  );
};

export default HomePage;
