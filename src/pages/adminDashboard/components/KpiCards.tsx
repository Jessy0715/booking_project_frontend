import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { AdminStats } from "../types";
import { formatCurrency } from "../utils";
import DashboardCard from "./DashboardCard";

// 顏色與後台預約列表的狀態 badge 一致
const BADGE_COLORS = {
  approved: { color: "oklch(0.42 0.1 145)", bg: "oklch(0.95 0.04 145)", border: "oklch(0.72 0.08 145)" },
  pending: { color: "oklch(0.52 0.12 55)", bg: "oklch(0.96 0.04 75)", border: "oklch(0.80 0.08 55)" },
};

const StatusAmount = ({ status, label, amount }: { status: keyof typeof BADGE_COLORS; label: string; amount: string }) => {
  const c = BADGE_COLORS[status];
  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mt: 0.75 }}>
      <Box
        component="span"
        sx={{
          fontSize: 11, px: 1.1, py: 0.4, borderRadius: 20, fontWeight: 500, whiteSpace: "nowrap",
          color: c.color, background: c.bg, border: `1px solid ${c.border}`, fontFamily: "var(--font-sans)",
        }}
      >
        {label}
      </Box>
      <Typography component="span" sx={{ fontSize: 13, color: "var(--text)", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
        {amount}
      </Typography>
    </Box>
  );
};

type KpiCardProps = { title: string; value: string; notes?: string[]; children?: ReactNode };

const KpiCard = ({ title, value, notes = [], children }: KpiCardProps) => (
  <DashboardCard>
    <Typography component="h2" sx={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-sans)" }}>
      {title}
    </Typography>
    <Typography sx={{ fontSize: 26, my: 0.5, color: "var(--text)", fontFamily: "var(--font-serif)", overflowWrap: "anywhere" }}>
      {value}
    </Typography>
    {notes.map((note) => (
      <Typography key={note} sx={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-sans)" }}>
        {note}
      </Typography>
    ))}
    {children}
  </DashboardCard>
);

type KpiCardsProps = Pick<AdminStats, "bookings" | "revenue">;

const KpiCards = ({ bookings, revenue }: KpiCardsProps) => (
  <Box className="kpi-grid" sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" } }}>
    <KpiCard title="有效預約" value={`${bookings.total} 筆`} notes={["含審核中與已核准"]} />
    <KpiCard title="待審核" value={`${bookings.pending} 筆`} />
    <KpiCard title="已核准" value={`${bookings.approved} 筆`} />
    <KpiCard title="預估營收" value={formatCurrency(revenue.estimated)}>
      <StatusAmount status="approved" label="已核准" amount={formatCurrency(revenue.approved)} />
      <StatusAmount status="pending" label="審核中" amount={formatCurrency(revenue.pending)} />
    </KpiCard>
  </Box>
);

export default KpiCards;
