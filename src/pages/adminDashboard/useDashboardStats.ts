import { useGetDashboardStatsQuery } from "@/services/bookingApi.generated";
import "@/services/bookingTags";
import type { AdminStatsResponse } from "./types";
import { isRangeInvalid, type DateRange } from "./utils";

export const useDashboardStats = (range: DateRange) => {
  // 新增預約、場地改價不會讓 cache 失效，所以每次進頁面都重抓；期間不合法時不送出
  const { data, isLoading, isFetching, isError, refetch } = useGetDashboardStatsQuery(range, {
    refetchOnMountOrArgChange: true,
    skip: isRangeInvalid(range),
  });
  // generated 的回應型別不正確（見 types.ts），在這裡集中轉成契約型別
  const response = data as unknown as AdminStatsResponse | undefined;

  return { stats: response?.data, isLoading, isFetching, isError, refetch };
};
