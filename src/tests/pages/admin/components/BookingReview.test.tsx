import { screen, waitForElementToBeRemoved } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/utils/renderWithProviders";
import BookingReview from "@/pages/admin/components/BookingReview";

// 全套測試一起跑時機器負載高，userEvent.type 與對話框關閉動畫會變慢，放寬逾時避免誤判
jest.setTimeout(20000);

const mockReview = jest.fn();

jest.mock("@/services/bookingApi.generated", () => ({
  useSearchRoomsQuery: () => ({ data: { data: [] } }),
  useSearchBookingsQuery: () => ({
    data: { data: [{ id: 7, roomTitle: "黑棚 B", date: "2026-12-02", timeSlot: "night", status: "pending" }] },
    isLoading: false,
    isError: false,
  }),
  useReviewBookingMutation: () => [mockReview, { isLoading: false }],
}));

const openDialog = async () => {
  renderWithProviders(<BookingReview roomKeyword="" />);
  await userEvent.click(screen.getByRole("button", { name: "拒絕" }));
};

describe("BookingReview 拒絕預約", () => {
  beforeEach(() => {
    mockReview.mockReset();
    mockReview.mockReturnValue({ unwrap: () => Promise.resolve({}) });
  });

  it("按拒絕先跳出對話框，按取消不呼叫 API", async () => {
    await openDialog();
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "取消" }));

    expect(mockReview).not.toHaveBeenCalled();
  });

  it("原因只有空白時顯示必填提示，不送出", async () => {
    await openDialog();
    await userEvent.type(screen.getByRole("textbox", { name: /拒絕原因/ }), "   ");
    await userEvent.click(screen.getByRole("button", { name: "確認拒絕" }));

    expect(screen.getByText("請填寫拒絕原因")).toBeInTheDocument();
    expect(mockReview).not.toHaveBeenCalled();
  });

  it("送出去頭尾空白的原因，成功後關閉對話框", async () => {
    await openDialog();
    await userEvent.type(screen.getByRole("textbox", { name: /拒絕原因/ }), "  場地維修  ");
    await userEvent.click(screen.getByRole("button", { name: "確認拒絕" }));

    expect(mockReview).toHaveBeenCalledWith({
      id: 7,
      bookingReviewRequest: { status: "rejected", rejectReason: "場地維修" },
    });
    await waitForElementToBeRemoved(() => screen.queryByRole("dialog"), { timeout: 5000 });
  });

  it("API 失敗時在對話框顯示後端訊息", async () => {
    mockReview.mockReturnValue({ unwrap: () => Promise.reject({ data: { message: "找不到此預約" } }) });
    await openDialog();
    await userEvent.type(screen.getByRole("textbox", { name: /拒絕原因/ }), "場地維修");
    await userEvent.click(screen.getByRole("button", { name: "確認拒絕" }));

    expect(await screen.findByText("找不到此預約")).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
