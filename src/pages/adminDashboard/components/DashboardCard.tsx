import type { ReactNode } from "react";
import Paper from "@mui/material/Paper";

const DashboardCard = ({ children }: { children: ReactNode }) => (
  <Paper
    elevation={0}
    sx={{
      p: { xs: 2, sm: 2.5 },
      minWidth: 0,
      background: "var(--surface)",
      border: "1px solid var(--border-light)",
      borderRadius: "var(--r)",
      boxShadow: "var(--shadow-sm)",
    }}
  >
    {children}
  </Paper>
);

export default DashboardCard;
