import { useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { useDashboardStats } from "../useDashboardStats";
import { currentMonthRange, isRangeInvalid, toRoomBarItems, toTimeSlotBarItems } from "../utils";
import BarChartCard from "./BarChartCard";
import DateRangeFilter from "./DateRangeFilter";
import KpiCards from "./KpiCards";

const DashboardContent = () => {
  const [range, setRange] = useState(currentMonthRange);
  const { stats, isLoading, isFetching, isError, refetch } = useDashboardStats(range);
  const rangeInvalid = isRangeInvalid(range);
  const roomItems = useMemo(() => toRoomBarItems(stats?.rooms ?? []), [stats]);
  // 時段固定回三筆，沒有任何預約時改顯示空狀態
  const timeSlotItems = useMemo(
    () => (stats?.bookings.total ? toTimeSlotBarItems(stats.timeSlots) : []),
    [stats],
  );

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 2 }}>
      <DateRangeFilter range={range} onChange={setRange} />
      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress aria-label="統計資料載入中" sx={{ color: "var(--accent)" }} />
        </Box>
      )}
      {!isLoading && !rangeInvalid && (isError || !stats) && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" disabled={isFetching} onClick={() => refetch()}>
              重試
            </Button>
          }
        >
          統計資料載入失敗，請稍後再試
        </Alert>
      )}
      {stats && !isLoading && !rangeInvalid && (
        <>
          <KpiCards bookings={stats.bookings} revenue={stats.revenue} />
          <Box sx={{ display: "grid", gap: 2, alignItems: "start", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" } }}>
            <BarChartCard title="場地熱門度" description="期間內有效預約筆數，由多到少" items={roomItems} emptyText="目前沒有場地資料" />
            <BarChartCard title="時段熱門度" description="期間內、所有場地的有效預約筆數" items={timeSlotItems} emptyText="目前還沒有有效預約" />
          </Box>
        </>
      )}
    </Box>
  );
};

export default DashboardContent;
