/**
 * GET /api/admin/stats 的回應型別，依後端 docs/api-contract.md「14.」手寫。
 * 原因：spec 的泛型回應被併成同一個 ApiResponse schema，generated 檔把 data 標成 RoomResponse。
 */
export type TimeSlot = "morning" | "afternoon" | "night";

export type AdminStats = {
  bookings: { total: number; pending: number; approved: number };
  monthlyRevenue: {
    /** 格式 YYYY-MM */
    month: string;
    bookingCount: number;
    estimated: number;
    approved: number;
    pending: number;
  };
  rooms: Array<{ roomId: number; roomTitle: string; bookingCount: number }>;
  timeSlots: Array<{ timeSlot: TimeSlot; bookingCount: number }>;
};

export type AdminStatsResponse = { success: boolean; data?: AdminStats };
