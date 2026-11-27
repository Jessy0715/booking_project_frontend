import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { AdminStats } from "../types";
import { formatCurrency, formatMonth } from "../utils";
import DashboardCard from "./DashboardCard";

type KpiCardProps = { title: string; value: string; notes: string[] };

const KpiCard = ({ title, value, notes }: KpiCardProps) => (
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
  </DashboardCard>
);

type KpiCardsProps = Pick<AdminStats, "bookings" | "monthlyRevenue">;

const KpiCards = ({ bookings, monthlyRevenue }: KpiCardsProps) => (
  <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" } }}>
    <KpiCard title="有效預約" value={`${bookings.total} 筆`} notes={["全期間，含審核中與已核准"]} />
    <KpiCard title="待審核" value={`${bookings.pending} 筆`} notes={["全期間"]} />
    <KpiCard title="已核准" value={`${bookings.approved} 筆`} notes={["全期間"]} />
    <KpiCard
      title="本月預估營收"
      value={formatCurrency(monthlyRevenue.estimated)}
      notes={[
        `${formatMonth(monthlyRevenue.month)}，共 ${monthlyRevenue.bookingCount} 筆有效預約`,
        `已核准 ${formatCurrency(monthlyRevenue.approved)}`,
        `審核中 ${formatCurrency(monthlyRevenue.pending)}（可能被拒絕）`,
        "依使用日期與場地目前單價估算，非實收金額",
      ]}
    />
  </Box>
);

export default KpiCards;
