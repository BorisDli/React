import { Box } from "@mui/material";
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import Sidebar from "./components/Sidebar.tsx";
import MainContent from "@/layout/components/MainContent.tsx";
export default function MainLayout() {
  const sideBarWidth = 240;
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
      <Header />
      <Box sx={{ display: "flex", flexDirection: "row" }}>
        <Sidebar drawerWidth={sideBarWidth} />
        <Box sx={{ flexGrow: 1, mt: 8 }}>
          <MainContent />
        </Box>
      </Box>
      <Footer />
    </Box>
  );
}
