import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { renderWithProviders } from "@/utils/renderWithProviders";
import AdminDashboard from "./index";

const mockAuth = { isLoggedIn: true, role: "admin" };
const mockRefetch = jest.fn();
const mockUseStats = jest.fn();

jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useSelector: (selector: (state: unknown) => unknown) => selector({ auth: mockAuth }),
}));

jest.mock("@/services/bookingApi.generated", () => ({
  useLogoutMutation: () => [jest.fn()],
  useGetDashboardStatsQuery: () => mockUseStats(),
}));

const stats = {
  bookings: { total: 12, pending: 3, approved: 9 },
  monthlyRevenue: { month: "2026-11", bookingCount: 5, estimated: 15000, approved: 12000, pending: 3000 },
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
      <Route path="/login" element={<p>登入頁</p>} />
      <Route path="/roomInfo" element={<p>場地頁</p>} />
    </Routes>,
    { route: "/adminDashboard" },
  );

beforeEach(() => {
  Object.assign(mockAuth, { isLoggedIn: true, role: "admin" });
  mockRefetch.mockReset();
  mockUseStats.mockReset();
  mockUseStats.mockReturnValue(queryResult());
});

describe("AdminDashboard 權限", () => {
  it("未登入導向登入頁，不呼叫統計 API", () => {
    Object.assign(mockAuth, { isLoggedIn: false, role: null });
    renderPage();

    expect(screen.getByText("登入頁")).toBeInTheDocument();
    expect(mockUseStats).not.toHaveBeenCalled();
  });

  it("非 admin 導向場地頁，不呼叫統計 API", () => {
    mockAuth.role = "user";
    renderPage();

    expect(screen.getByText("場地頁")).toBeInTheDocument();
    expect(mockUseStats).not.toHaveBeenCalled();
  });
});

describe("AdminDashboard 內容", () => {
  it("顯示 KPI、標示為預估的營收，以及場地與時段筆數", () => {
    renderPage();

    expect(screen.getByText("12 筆", { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText("本月預估營收")).toBeInTheDocument();
    expect(screen.getByText("NT$ 15,000")).toBeInTheDocument();
    expect(screen.getByText("2026 年 11 月，共 5 筆有效預約")).toBeInTheDocument();
    expect(screen.getByText("依使用日期與場地目前單價估算，非實收金額")).toBeInTheDocument();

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

  it("重試進行中時按鈕停用", () => {
    mockUseStats.mockReturnValue(queryResult({ data: undefined, isError: true, isFetching: true }));
    renderPage();

    expect(screen.getByRole("button", { name: "重試" })).toBeDisabled();
  });
});
