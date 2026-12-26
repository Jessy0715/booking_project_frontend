import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/utils/renderWithProviders";
import MyBookings from "@/pages/myBookings/index";

const mockBookings: Array<Record<string, unknown>> = [
  { id: 1, roomTitle: "自然光棚 A", date: "2026-12-01", timeSlot: "morning", status: "PENDING", reason: "" },
  { id: 2, roomTitle: "黑棚 B", date: "2026-12-02", timeSlot: "night", status: "APPROVED", reason: "" },
];

const mockCancel = jest.fn();

jest.mock("@/components/notifications/NotificationBell", () => ({ __esModule: true, default: () => null }));
jest.mock("@/services/bookingApi.generated", () => ({
  useLogoutMutation: () => [jest.fn()],
  useCancelBookingMutation: () => [mockCancel, { isLoading: false }],
  useLazyDownloadCalendarQuery: () => [jest.fn(), { isFetching: false }],
  useSearchBookingsQuery: () => ({
    data: { data: mockBookings },
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  }),
}));

describe("MyBookings 取消預約確認", () => {
  beforeEach(() => {
    mockCancel.mockReset();
    mockCancel.mockReturnValue({ unwrap: () => Promise.resolve({}) });
  });

  it("按取消預約先跳出對話框，按算了不呼叫 API", async () => {
    renderWithProviders(<MyBookings />, { route: "/myBookings" });

    await userEvent.click(screen.getByRole("button", { name: "取消預約" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(mockCancel).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "算了" }));
    expect(mockCancel).not.toHaveBeenCalled();
  });

  it("確認取消後才呼叫 API", async () => {
    renderWithProviders(<MyBookings />, { route: "/myBookings" });

    await userEvent.click(screen.getByRole("button", { name: "取消預約" }));
    await userEvent.click(screen.getByRole("button", { name: "確認取消" }));

    expect(mockCancel).toHaveBeenCalledWith({ id: 1 });
    expect(await screen.findByText("預約已取消")).toBeInTheDocument();
  });
});

describe("MyBookings 拒絕原因", () => {
  afterEach(() => {
    mockBookings.splice(2);
  });

  it("被拒絕且有原因時顯示原因，舊資料沒有原因時不顯示該區塊", () => {
    mockBookings.push(
      { id: 3, roomTitle: "白棚 C", date: "2026-12-03", timeSlot: "morning", status: "REJECTED", reason: "", rejectReason: "該時段場地維修" },
      { id: 4, roomTitle: "舊棚 D", date: "2026-12-04", timeSlot: "night", status: "REJECTED", reason: "", rejectReason: null },
    );
    renderWithProviders(<MyBookings />, { route: "/myBookings" });

    expect(screen.getByText("舊棚 D")).toBeInTheDocument();
    expect(screen.getAllByText(/^拒絕原因：/)).toHaveLength(1);
    expect(screen.getByText("拒絕原因：該時段場地維修")).toBeInTheDocument();
  });
});

describe("MyBookings 加入行事曆", () => {
  afterEach(() => {
    mockBookings.splice(2);
  });

  it("只有已核准的預約提供行事曆操作，審核中與被拒絕都沒有", () => {
    mockBookings.push({ id: 3, roomTitle: "白棚 C", date: "2026-12-03", timeSlot: "morning", status: "REJECTED", reason: "", googleCalendarUrl: null });
    renderWithProviders(<MyBookings />, { route: "/myBookings" });

    expect(screen.getByText("白棚 C")).toBeInTheDocument();
    // 三筆（審核中、已核准、已拒絕）只有已核准那筆有按鈕
    expect(screen.getAllByRole("button", { name: "下載行事曆檔 (.ics)" })).toHaveLength(1);
  });
});

describe("MyBookings 評價按鈕", () => {
  afterEach(() => {
    mockBookings.splice(2);
  });

  it("已評價的預約按鈕停用並顯示「已評價」，未評價的可以按", () => {
    mockBookings.push(
      { id: 5, roomTitle: "評過棚", date: "2026-01-01", timeSlot: "morning", status: "approved", reason: "", reviewed: true },
      { id: 6, roomTitle: "沒評棚", date: "2026-01-02", timeSlot: "morning", status: "approved", reason: "", reviewed: false },
    );
    renderWithProviders(<MyBookings />, { route: "/myBookings" });

    expect(screen.getByRole("button", { name: "已評價" })).toBeDisabled();
    // 未評價的（含預設資料中已過期的已核准預約）都可以按
    const enabled = screen.getAllByRole("button", { name: "評價" });
    expect(enabled.length).toBeGreaterThan(0);
    enabled.forEach((button) => expect(button).toBeEnabled());
  });
});

describe("MyBookings 狀態篩選", () => {
  it("預設顯示全部，點選狀態後只顯示該狀態，無資料時顯示空狀態，可回到全部", async () => {
    const user = userEvent;
    renderWithProviders(<MyBookings />, { route: "/myBookings" });

    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
    expect(screen.getByText("黑棚 B")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^已核准/ }));
    expect(screen.queryByText("自然光棚 A")).not.toBeInTheDocument();
    expect(screen.getByText("黑棚 B")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^已拒絕/ }));
    expect(screen.getByText("目前無「已拒絕」的預約")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^全部/ }));
    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
    expect(screen.getByText("黑棚 B")).toBeInTheDocument();
  });
});

describe("MyBookings 分頁", () => {
  const extra = Array.from({ length: 10 }, (_, i) => ({
    id: 100 + i, roomTitle: `測試棚 ${i + 1}`, date: "2026-12-10", timeSlot: "morning", status: "PENDING", reason: "",
  }));
  beforeAll(() => { mockBookings.push(...extra); });
  afterAll(() => { mockBookings.splice(2); });

  it("超過 10 筆時分頁，翻到第 2 頁只顯示剩下的預約", async () => {
    renderWithProviders(<MyBookings />, { route: "/myBookings" });
    expect(screen.getByText(/共 12 筆，第 1–10 筆/)).toBeInTheDocument();
    expect(screen.queryByText("測試棚 10")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "2" }));

    expect(screen.getByText(/共 12 筆，第 11–12 筆/)).toBeInTheDocument();
    expect(screen.getByText("測試棚 10")).toBeInTheDocument();
    expect(screen.queryByText("自然光棚 A")).not.toBeInTheDocument();
  });
});
