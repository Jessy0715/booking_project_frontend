import { useLazyDownloadCalendarQuery } from "@/services/bookingApi.generated";
import "@/services/bookingCalendar";
import { downloadFile } from "@/utils/downloadFile";

const FALLBACK_ERROR_MESSAGE = "行事曆下載失敗，請稍後再試";

export const useCalendarDownload = (bookingId: number) => {
  const [fetchCalendar, { isFetching, error }] = useLazyDownloadCalendarQuery();

  const handleDownload = async () => {
    const result = await fetchCalendar({ id: bookingId });
    if (result.isSuccess && result.data) {
      downloadFile(result.data, `booking-${bookingId}.ics`, "text/calendar;charset=utf-8");
    }
  };

  let errorMessage: string | null = null;
  if (error && !isFetching) {
    const body = "data" in error ? (error.data as { message?: string } | null) : null;
    errorMessage = body?.message || FALLBACK_ERROR_MESSAGE;
  }

  return { handleDownload, isDownloading: isFetching, errorMessage };
};
