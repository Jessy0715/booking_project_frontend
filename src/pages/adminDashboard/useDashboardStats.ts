import { useGetDashboardStatsQuery } from "@/services/bookingApi.generated";
import "@/services/bookingTags";
import type { AdminStatsResponse } from "./types";

export const useDashboardStats = () => {
  // 新增預約、場地改價不會讓 cache 失效，所以每次進頁面都重抓
  const { data, isLoading, isFetching, isError, refetch } = useGetDashboardStatsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  // generated 的回應型別不正確（見 types.ts），在這裡集中轉成契約型別
  const response = data as unknown as AdminStatsResponse | undefined;

  return { stats: response?.data, isLoading, isFetching, isError, refetch };
};
