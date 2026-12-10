import { api } from "./emptyApi";
import "./bookingApi.generated";

/**
 * 站內通知由管理員審核預約時產生，所以與 Booking 共用 tag：
 * 審核後通知清單自動重新取得；標已讀後也重新取得未讀數。
 * （generated 的 listMine 是 GET /api/notifications；listMine1 才是收藏）
 */
export const notificationTagsApi = api.enhanceEndpoints({
  endpoints: {
    listMine: { providesTags: ["Booking"] },
    markRead: { invalidatesTags: ["Booking"] },
    markAllRead: { invalidatesTags: ["Booking"] },
  },
});
