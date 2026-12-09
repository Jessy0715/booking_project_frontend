import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReviewDialog from "@/pages/myBookings/components/ReviewDialog";

const mockCreateReview = jest.fn();
let mockIsLoading = false;

jest.mock("@/services/bookingApi.generated", () => ({
  useCreateReviewMutation: () => [mockCreateReview, { isLoading: mockIsLoading }],
}));
jest.mock("@/services/reviewTags", () => ({}));

const setup = () => {
  const onClose = jest.fn();
  const onSubmitted = jest.fn();
  render(<ReviewDialog bookingId={7} roomTitle="自然光棚 A" onClose={onClose} onSubmitted={onSubmitted} />);
  return { onClose, onSubmitted };
};

describe("ReviewDialog", () => {
  beforeEach(() => {
    mockIsLoading = false;
    mockCreateReview.mockReset();
  });

  it("沒選星等時不能送出", () => {
    setup();
    expect(screen.getByRole("button", { name: "送出評價" })).toBeDisabled();
  });

  it("選星等並寫評語後送出，呼叫 API 並通知父層", async () => {
    mockCreateReview.mockReturnValue({ unwrap: () => Promise.resolve({}) });
    const { onSubmitted } = setup();

    fireEvent.click(screen.getByRole("radio", { name: "4 Stars" }));
    await userEvent.type(screen.getByLabelText("評語（選填）"), "光線很棒");
    await userEvent.click(screen.getByRole("button", { name: "送出評價" }));

    expect(mockCreateReview).toHaveBeenCalledWith({
      id: 7,
      reviewCreateRequest: { rating: 4, comment: "光線很棒" },
    });
    expect(onSubmitted).toHaveBeenCalled();
  });

  it("重複評價時顯示後端的錯誤訊息", async () => {
    mockCreateReview.mockReturnValue({
      unwrap: () => Promise.reject({ status: 409, data: { message: "此預約已評價過" } }),
    });
    const { onSubmitted } = setup();

    fireEvent.click(screen.getByRole("radio", { name: "5 Stars" }));
    await userEvent.click(screen.getByRole("button", { name: "送出評價" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("此預約已評價過");
    expect(onSubmitted).not.toHaveBeenCalled();
  });

  it("送出中按鈕停用", () => {
    mockIsLoading = true;
    setup();
    expect(screen.getByRole("button", { name: "送出中…" })).toBeDisabled();
  });
});
