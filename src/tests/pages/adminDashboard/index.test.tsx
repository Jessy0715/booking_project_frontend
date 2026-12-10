import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { renderWithProviders } from "@/utils/renderWithProviders";
import AdminDashboard from "@/pages/adminDashboard/index";
import { currentMonthRange } from "@/pages/adminDashboard/utils";

const mockRefetch = jest.fn();
const mockUseStats = jest.fn();

jest.mock("@/components/notifications/NotificationBell", () => ({ __esModule: true, default: () => null }));
jest.mock("@/services/bookingApi.generated", () => ({
  useLogoutMutation: () => [jest.fn()],
  useGetDashboardStatsQuery: (...args: unknown[]) => mockUseStats(...args),
}));

const stats = {
  from: "2026-11-01",
  to: "2026-11-30",
  bookings: { total: 12, pending: 3, approved: 9 },
  revenue: { estimated: 15000, approved: 12000, pending: 3000 },
  rooms: [
    { roomId: 1, roomTitle: "日光大空間", bookingCount: 12 },
    { roomId: 2, roomTitle: "黑棚", bookingCount: 0 },
  ],
  timeSlots: [
    { timeSlot: "morning", bookingCount: 6 },
    { timeSlot: "afternoon", bookingCount: 4 },
    { timeSlot: "night", bookingCount: 2 },
  ],
};

const queryResult = (overrides = {}) => ({
  data: { success: true, data: stats },
  isLoading: false,
  isFetching: false,
  isError: false,
  refetch: mockRefetch,
  ...overrides,
});

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route path="/adminDashboard" element={<AdminDashboard />} />
    </Routes>,
    { route: "/adminDashboard" },
  );

beforeEach(() => {
  mockRefetch.mockReset();
  mockUseStats.mockReset();
  mockUseStats.mockReturnValue(queryResult());
});

describe("AdminDashboard 內容", () => {
  it("顯示 KPI、營收只列已核准與審核中金額，以及場地與時段筆數", () => {
    renderPage();

    expect(screen.getByText("12 筆", { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText("預估營收")).toBeInTheDocument();
    expect(screen.getByText("NT$ 15,000")).toBeInTheDocument();
    expect(screen.getByText("NT$ 12,000")).toBeInTheDocument();
    expect(screen.getByText("NT$ 3,000")).toBeInTheDocument();
    expect(screen.getByText("審核中")).toBeInTheDocument();
    expect(screen.queryByText(/筆有效預約/)).not.toBeInTheDocument();

    const rooms = within(screen.getByRole("list", { name: "場地熱門度" })).getAllByRole("listitem");
    expect(rooms.map((room) => room.textContent)).toEqual(["日光大空間12 筆", "黑棚0 筆"]);
    expect(within(screen.getByRole("list", { name: "時段熱門度" })).getByText("上午")).toBeInTheDocument();
  });

  it("沒有場地與預約時顯示空狀態", () => {
    mockUseStats.mockReturnValue(
      queryResult({
        data: { success: true, data: { ...stats, bookings: { total: 0, pending: 0, approved: 0 }, rooms: [] } },
      }),
    );
    renderPage();

    expect(screen.getByText("目前沒有場地資料")).toBeInTheDocument();
    expect(screen.getByText("目前還沒有有效預約")).toBeInTheDocument();
    expect(screen.queryByRole("list", { name: "時段熱門度" })).not.toBeInTheDocument();
  });

  it("載入中顯示進度指示", () => {
    mockUseStats.mockReturnValue(queryResult({ data: undefined, isLoading: true, isFetching: true }));
    renderPage();

    expect(screen.getByRole("progressbar", { name: "統計資料載入中" })).toBeInTheDocument();
  });

  it("載入失敗顯示錯誤，按重試會重新呼叫", async () => {
    mockUseStats.mockReturnValue(queryResult({ data: undefined, isError: true }));
    renderPage();

    expect(screen.getByRole("alert")).toHaveTextContent("統計資料載入失敗");
    await userEvent.click(screen.getByRole("button", { name: "重試" }));
    expect(mockRefetch).toHaveBeenCalledTimes(1);
  });

  it("預設查本月，起訖欄位帶入本月", () => {
    const { from, to } = currentMonthRange();
    renderPage();

    expect(mockUseStats).toHaveBeenLastCalledWith({ from, to }, expect.objectContaining({ skip: false }));
    expect(screen.getByLabelText("起始日期")).toHaveValue(from);
    expect(screen.getByLabelText("結束日期")).toHaveValue(to);
    expect(screen.queryByText(/資料期間/)).not.toBeInTheDocument();
  });

  it("改期間後用新期間查詢，可按「回到本月」還原", async () => {
    const { from, to } = currentMonthRange();
    renderPage();

    const start = screen.getByLabelText("起始日期");
    await userEvent.clear(start);
    await userEvent.type(start, "2026-01-01");

    expect(mockUseStats).toHaveBeenLastCalledWith({ from: "2026-01-01", to }, expect.anything());
    await userEvent.click(screen.getByRole("button", { name: "回到本月" }));
    expect(mockUseStats).toHaveBeenLastCalledWith({ from, to }, expect.anything());
  });

  it("起始晚於結束時提示錯誤、不送出查詢", async () => {
    renderPage();

    const start = screen.getByLabelText("起始日期");
    await userEvent.clear(start);
    await userEvent.type(start, "2099-01-01");

    expect(screen.getByRole("alert")).toHaveTextContent("起始日期不能晚於結束日期");
    expect(mockUseStats).toHaveBeenLastCalledWith(expect.anything(), expect.objectContaining({ skip: true }));
  });

  it("重試進行中時按鈕停用", () => {
    mockUseStats.mockReturnValue(queryResult({ data: undefined, isError: true, isFetching: true }));
    renderPage();

    expect(screen.getByRole("button", { name: "重試" })).toBeDisabled();
  });
});
