import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CalendarActions from "@/components/calendarActions/CalendarActions";
import { downloadFile } from "@/utils/downloadFile";

const mockFetchCalendar = jest.fn();
let mockQueryState: { isFetching: boolean; error?: unknown };

jest.mock("@/services/bookingApi.generated", () => ({
  useLazyDownloadCalendarQuery: () => [mockFetchCalendar, mockQueryState],
}));
jest.mock("@/utils/downloadFile", () => ({ downloadFile: jest.fn() }));

const downloadButtonName = "下載行事曆檔 (.ics)";

describe("CalendarActions", () => {
  beforeEach(() => {
    mockFetchCalendar.mockReset();
    (downloadFile as jest.Mock).mockReset();
    mockQueryState = { isFetching: false };
  });

  it("點下載後以 booking-{id}.ics 存檔", async () => {
    mockFetchCalendar.mockResolvedValue({ isSuccess: true, data: "BEGIN:VCALENDAR" });
    render(<CalendarActions bookingId={12} />);

    await userEvent.click(screen.getByRole("button", { name: downloadButtonName }));

    expect(mockFetchCalendar).toHaveBeenCalledWith({ id: 12 });
    await waitFor(() =>
      expect(downloadFile).toHaveBeenCalledWith("BEGIN:VCALENDAR", "booking-12.ics", "text/calendar;charset=utf-8"),
    );
  });

  it("API 失敗時不存檔", async () => {
    mockFetchCalendar.mockResolvedValue({ isSuccess: false });
    render(<CalendarActions bookingId={12} />);

    await userEvent.click(screen.getByRole("button", { name: downloadButtonName }));

    expect(downloadFile).not.toHaveBeenCalled();
  });

  it("顯示後端的錯誤訊息", () => {
    mockQueryState = { isFetching: false, error: { status: 403, data: { message: "不能下載別人的預約" } } };
    render(<CalendarActions bookingId={12} />);

    expect(screen.getByRole("alert")).toHaveTextContent("不能下載別人的預約");
  });

  it("網路錯誤時顯示預設訊息", () => {
    mockQueryState = { isFetching: false, error: { status: "FETCH_ERROR", error: "TypeError" } };
    render(<CalendarActions bookingId={12} />);

    expect(screen.getByRole("alert")).toHaveTextContent("行事曆下載失敗，請稍後再試");
  });

  it("下載中按鈕停用", () => {
    mockQueryState = { isFetching: true };
    render(<CalendarActions bookingId={12} />);

    expect(screen.getByRole("button", { name: "下載中…" })).toBeDisabled();
  });

  it("Google 日曆連結在新分頁開啟，沒有網址時不顯示", () => {
    const { rerender } = render(<CalendarActions bookingId={12} googleCalendarUrl="https://calendar.google.com/x" />);
    expect(screen.getByRole("link", { name: "加到 Google 日曆" })).toHaveAttribute("target", "_blank");

    rerender(<CalendarActions bookingId={12} googleCalendarUrl={null} />);
    expect(screen.queryByRole("link", { name: "加到 Google 日曆" })).not.toBeInTheDocument();
  });
});
