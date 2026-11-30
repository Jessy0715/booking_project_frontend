/**
 * GET /api/admin/stats 的回應型別，依後端 docs/api-contract.md「14.」手寫。
 * 原因：spec 的泛型回應被併成同一個 ApiResponse schema，generated 檔把 data 標成 RoomResponse。
 */
export type TimeSlot = "morning" | "afternoon" | "night";

export type AdminStats = {
  /** 實際採用的統計期間，格式 yyyy-MM-dd，含頭尾 */
  from: string;
  to: string;
  bookings: { total: number; pending: number; approved: number };
  revenue: { estimated: number; approved: number; pending: number };
  rooms: Array<{ roomId: number; roomTitle: string; bookingCount: number }>;
  timeSlots: Array<{ timeSlot: TimeSlot; bookingCount: number }>;
};

export type AdminStatsResponse = { success: boolean; data?: AdminStats };
