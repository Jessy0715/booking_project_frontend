import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { getBarPercent, type BarItem } from "../utils";
import DashboardCard from "./DashboardCard";

type BarChartCardProps = { title: string; description: string; items: BarItem[]; emptyText: string };

/** 橫向長條圖：名稱與筆數以文字呈現，長條本身只是視覺輔助 */
const BarChartCard = ({ title, description, items, emptyText }: BarChartCardProps) => {
  const max = Math.max(0, ...items.map((item) => item.value));

  return (
    <DashboardCard>
      <Typography component="h2" sx={{ fontSize: 16, color: "var(--text)", fontFamily: "var(--font-serif)" }}>
        {title}
      </Typography>
      <Typography sx={{ fontSize: 12, mb: 2, color: "var(--text-secondary)", fontFamily: "var(--font-sans)" }}>
        {description}
      </Typography>

      {items.length === 0 ? (
        <Typography sx={{ py: 3, textAlign: "center", fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-sans)" }}>
          {emptyText}
        </Typography>
      ) : (
        <Box component="ul" aria-label={title} sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.5 }}>
          {items.map((item) => (
            <li key={item.id}>
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1.5, mb: 0.5, fontSize: 13, fontFamily: "var(--font-sans)" }}>
                <Box component="span" sx={{ minWidth: 0, overflowWrap: "anywhere" }}>{item.label}</Box>
                <Box component="span" sx={{ flexShrink: 0, color: "var(--text-secondary)" }}>{item.value} 筆</Box>
              </Box>
              <Box aria-hidden="true" sx={{ height: 10, background: "var(--accent-light)", borderRadius: "var(--r)", overflow: "hidden" }}>
                <Box sx={{ height: "100%", width: `${getBarPercent(item.value, max)}%`, background: "var(--accent)", borderRadius: "var(--r)" }} />
              </Box>
            </li>
          ))}
        </Box>
      )}
    </DashboardCard>
  );
};

export default BarChartCard;
