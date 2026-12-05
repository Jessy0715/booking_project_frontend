import { api } from "./emptyApi";
import "./bookingApi.generated";
import type { DownloadCalendarApiArg } from "./bookingApi.generated";

/**
 * 行事曆檔成功時是純文字、失敗時是 JSON（帶中文 message）。
 * 以字串回傳是為了讓 Redux store 保持可序列化；非 JSON 的錯誤頁回 null，保留原狀態碼。
 */
export const readCalendarResponse = (response: Response) =>
  response.ok ? response.text() : response.json().catch(() => null);

export const bookingCalendarApi = api.enhanceEndpoints({
  endpoints: {
    downloadCalendar: {
      query: ({ id }: DownloadCalendarApiArg) => ({
        url: `/api/bookings/${id}/calendar.ics`,
        responseHandler: readCalendarResponse,
      }),
    },
  },
});
