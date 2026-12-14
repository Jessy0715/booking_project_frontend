import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RoomReviews, { sortReviews } from "@/pages/roomInfo/components/RoomReviews";

let mockState: Record<string, unknown> = {};

jest.mock("@/services/bookingApi.generated", () => ({
  useListReviewsQuery: () => mockState,
}));
jest.mock("@/services/reviewTags", () => ({}));

const open = async () => {
  render(<RoomReviews roomId={1} title="A 棚" />);
  await userEvent.click(screen.getByRole("button", { name: "查看 A 棚 的評價" }));
};

describe("RoomReviews", () => {
  it("點開前不顯示跳窗，點 icon 後以跳窗顯示", async () => {
    mockState = { isLoading: false, isError: false, data: { data: [] } };
    render(<RoomReviews roomId={1} title="A 棚" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "查看 A 棚 的評價" }));
    expect(screen.getByRole("dialog", { name: "A 棚 的評價" })).toBeInTheDocument();
    expect(screen.getByText("還沒有人留下評價")).toBeInTheDocument();
  });

  it("可切換最新、最高、最低排序", async () => {
    mockState = {
      isLoading: false,
      isError: false,
      data: { data: [
        { id: 1, userName: "舊高分", rating: 5, comment: "", createdAt: "2026-11-01 10:00:00" },
        { id: 2, userName: "新低分", rating: 2, comment: "", createdAt: "2026-12-05 10:00:00" },
        { id: 3, userName: "中間", rating: 4, comment: "", createdAt: "2026-12-01 10:00:00" },
      ] },
    };
    await open();
    const names = () => screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(screen.getByRole("button", { name: "最新" })).toHaveAttribute("aria-pressed", "true");
    expect(names()[0]).toContain("新低分");
    await userEvent.click(screen.getByRole("button", { name: "最高" }));
    expect(names()[0]).toContain("舊高分");
    await userEvent.click(screen.getByRole("button", { name: "最低" }));
    expect(names()[0]).toContain("新低分");
    expect(names()[2]).toContain("舊高分");
  });

  it("同星數時依時間新到舊", () => {
    const list = [
      { id: 1, bookingId: 1, roomId: 1, userName: "a", rating: 4, comment: "", createdAt: "2026-11-01 10:00:00" },
      { id: 2, bookingId: 2, roomId: 1, userName: "b", rating: 4, comment: "", createdAt: "2026-12-01 10:00:00" },
    ];
    expect(sortReviews(list, "highest").map((r) => r.id)).toEqual([2, 1]);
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
