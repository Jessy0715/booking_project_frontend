import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/utils/renderWithProviders";
import BookingReview from "./BookingReview";

let mockBookings: object[] = [];

jest.mock("@/services/bookingApi.generated", () => ({
  useSearchRoomsQuery: () => ({ data: { data: [] } }),
  useSearchBookingsQuery: () => ({ data: { data: mockBookings }, isLoading: false, isError: false }),
  useReviewBookingMutation: () => [jest.fn(), { isLoading: false }],
}));

/** 12 筆，預約人依日期為「客戶01」到「客戶12」 */
const makeBookings = (count: number) =>
  Array.from({ length: count }, (_, i) => {
    const no = String(i + 1).padStart(2, "0");
    return {
      id: i + 1, roomTitle: "黑棚 B", userName: `客戶${no}`, date: `2026-12-${no}`,
      timeSlot: "night", status: "pending",
    };
  });

const renderList = () => renderWithProviders(<BookingReview roomKeyword="" />);
const currentPage = () => screen.getByRole("button", { current: "page" });

describe("BookingReview 篩選與分頁", () => {
  beforeEach(() => {
    mockBookings = makeBookings(12);
  });

  it("頁碼從 1 開始，換頁後顯示下一批資料", async () => {
    renderList();
    expect(currentPage()).toHaveTextContent("1");
    expect(screen.getByText("共 12 筆，第 1–10 筆")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "下一頁" }));

    expect(currentPage()).toHaveTextContent("2");
    expect(screen.getByText("共 12 筆，第 11–12 筆")).toBeInTheDocument();
    expect(screen.getByText("客戶11")).toBeInTheDocument();
  });

  it.each([
    ["關鍵字", () => userEvent.type(screen.getByRole("searchbox", { name: "關鍵字" }), "客戶")],
    ["起始日期", () => userEvent.type(screen.getByLabelText("起始日期"), "2026-12-01")],
    ["狀態", () => userEvent.selectOptions(screen.getByRole("combobox", { name: "狀態" }), "pending")],
  ])("改%s篩選時回到第 1 頁", async (_label, changeFilter) => {
    renderList();
    await userEvent.click(screen.getByRole("button", { name: "下一頁" }));

    await changeFilter();

    expect(currentPage()).toHaveTextContent("1");
  });

  it("查無結果時顯示提示並收起分頁，清除篩選後還原", async () => {
    renderList();
    await userEvent.type(screen.getByRole("searchbox", { name: "關鍵字" }), "不存在");

    expect(screen.getByText("查無符合的預約紀錄")).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "預約列表分頁" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "清除篩選" }));

    expect(screen.getByText("共 12 筆，第 1–10 筆")).toBeInTheDocument();
  });

  it("起始日期晚於結束日期時提示錯誤", async () => {
    renderList();
    await userEvent.type(screen.getByLabelText("起始日期"), "2026-12-10");
    await userEvent.type(screen.getByLabelText("結束日期"), "2026-12-02");

    expect(screen.getByRole("alert")).toHaveTextContent("起始日期不能晚於結束日期");
  });

  it("資料變少讓目前頁超出範圍時，停在最後一頁", async () => {
    renderList();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: /每頁/ }), "5");
    await userEvent.click(screen.getByRole("button", { name: "最後一頁" }));
    expect(currentPage()).toHaveTextContent("3");

    mockBookings = makeBookings(10);
    // 開啟對話框讓元件重繪，模擬 RTK Query 重抓到較少的資料
    await userEvent.click(screen.getAllByRole("button", { name: "拒絕" })[0]);

    expect(screen.getByText("共 10 筆，第 6–10 筆")).toBeInTheDocument();
  });
});
