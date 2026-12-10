import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NotificationBell from "@/components/notifications/NotificationBell";

const mockMarkRead = jest.fn();
const mockMarkAll = jest.fn();
let mockState: Record<string, unknown>;

jest.mock("@/hooks/useNotifications", () => ({
  useNotifications: () => mockState,
}));
jest.mock("@/components/calendarActions/CalendarActions", () => ({
  __esModule: true,
  default: ({ bookingId }: { bookingId: number }) => <div>行事曆按鈕 {bookingId}</div>,
}));

const approved = {
  id: 1,
  type: "booking_approved",
  message: "您預約的「A 棚」已核准",
  bookingId: 10,
  read: false,
  createdAt: "2026-09-09 10:22:00",
  googleCalendarUrl: "https://calendar.google.com/x",
};
const rejected = { ...approved, id: 2, type: "booking_rejected", message: "您預約的「B 棚」已退回", bookingId: 11, read: true };

beforeEach(() => {
  jest.clearAllMocks();
  mockState = {
    isLoggedIn: true,
    notifications: [approved, rejected],
    unreadCount: 1,
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
    isMarking: false,
    actionError: null,
    handleMarkRead: mockMarkRead,
    handleMarkAllRead: mockMarkAll,
  };
});

const openBell = async () => userEvent.click(screen.getByRole("button", { name: /通知/ }));

describe("NotificationBell", () => {
  it("未登入不顯示鈴鐺", () => {
    mockState.isLoggedIn = false;
    render(<NotificationBell />);
    expect(screen.queryByRole("button", { name: /通知/ })).not.toBeInTheDocument();
  });

  it("顯示未讀數", () => {
    render(<NotificationBell />);
    expect(screen.getByRole("button", { name: "通知，1 則未讀" })).toBeInTheDocument();
  });

  it("核准通知附行事曆按鈕，退回通知沒有", async () => {
    render(<NotificationBell />);
    await openBell();
    expect(screen.getByText("行事曆按鈕 10")).toBeInTheDocument();
    expect(screen.queryByText("行事曆按鈕 11")).not.toBeInTheDocument();
  });

  it("點未讀通知會標為已讀，已讀的不會", async () => {
    render(<NotificationBell />);
    await openBell();
    await userEvent.click(screen.getByRole("button", { name: /未讀：/ }));
    expect(mockMarkRead).toHaveBeenCalledWith(1);
    await userEvent.click(screen.getByRole("button", { name: "您預約的「B 棚」已退回" }));
    expect(mockMarkRead).toHaveBeenCalledTimes(1);
  });

  it("可全部標為已讀；沒有未讀時停用", async () => {
    const { unmount } = render(<NotificationBell />);
    await openBell();
    await userEvent.click(screen.getByRole("button", { name: "全部標為已讀" }));
    expect(mockMarkAll).toHaveBeenCalledTimes(1);
    unmount();

    mockState.unreadCount = 0;
    render(<NotificationBell />);
    await openBell();
    expect(screen.getByRole("button", { name: "全部標為已讀" })).toBeDisabled();
  });

  it("空狀態", async () => {
    mockState.notifications = [];
    mockState.unreadCount = 0;
    render(<NotificationBell />);
    await openBell();
    expect(screen.getByText("目前沒有通知")).toBeInTheDocument();
  });

  it("載入失敗可重試", async () => {
    mockState.isError = true;
    render(<NotificationBell />);
    await openBell();
    expect(screen.getByRole("alert")).toHaveTextContent("通知載入失敗");
    await userEvent.click(screen.getByRole("button", { name: "重試" }));
    expect(mockState.refetch).toHaveBeenCalled();
  });
});
