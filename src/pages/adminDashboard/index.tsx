import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Header from "@/components/Header";
import type { RootState } from "@/store";
import DashboardContent from "./components/DashboardContent";

const AdminDashboard = () => {
  const { isLoggedIn, role } = useSelector((state: RootState) => state.auth);

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (role !== "admin") return <Navigate to="/roomInfo" replace />;

  return (
    <>
      <Header />
      <Box component="main" sx={{ maxWidth: 1100, mx: "auto", px: { xs: 2, md: 5 }, py: { xs: 2.5, md: 4.5 } }}>
        <Typography component="h1" sx={{ fontSize: 22, mb: 3, color: "var(--text)", fontFamily: "var(--font-serif)" }}>
          營運儀表板
        </Typography>
        <DashboardContent />
      </Box>
    </>
  );
};

export default AdminDashboard;
