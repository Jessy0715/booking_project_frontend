import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RoomReviews from "@/pages/roomInfo/components/RoomReviews";

let mockState: Record<string, unknown> = {};

jest.mock("@/services/bookingApi.generated", () => ({
  useListReviewsQuery: () => mockState,
}));
jest.mock("@/services/reviewTags", () => ({}));

const open = async () => {
  render(<RoomReviews roomId={1} />);
  await userEvent.click(screen.getByRole("button", { name: "查看評價" }));
};

describe("RoomReviews", () => {
  it("展開前不顯示評價內容", () => {
    mockState = { isLoading: false, isError: false, data: { data: [] } };
    render(<RoomReviews roomId={1} />);
    expect(screen.queryByText("還沒有人留下評價")).not.toBeInTheDocument();
  });

  it("載入中、失敗、空資料各有對應畫面", async () => {
    mockState = { isLoading: true };
    await open();
    expect(screen.getByText("評價載入中…")).toBeInTheDocument();
  });

  it("失敗時顯示錯誤與重試", async () => {
    mockState = { isLoading: false, isError: true, refetch: jest.fn() };
    await open();
    expect(screen.getByRole("alert")).toHaveTextContent("評價載入失敗");
    expect(screen.getByRole("button", { name: "重試" })).toBeInTheDocument();
  });

  it("沒有評價時顯示空狀態", async () => {
    mockState = { isLoading: false, isError: false, data: { data: [] } };
    await open();
    expect(screen.getByText("還沒有人留下評價")).toBeInTheDocument();
  });

  it("顯示評價內容", async () => {
    mockState = {
      isLoading: false,
      isError: false,
      data: { data: [{ id: 1, userName: "小明", rating: 5, comment: "超讚", createdAt: "2026-12-01 10:00:00" }] },
    };
    await open();
    expect(screen.getByText("小明")).toBeInTheDocument();
    expect(screen.getByText("超讚")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "5 顆星" })).toBeInTheDocument();
  });
});
