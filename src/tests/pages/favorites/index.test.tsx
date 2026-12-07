import { fireEvent, screen } from "@testing-library/react";
import { renderWithProviders } from "@/utils/renderWithProviders";
import Favorites from "@/pages/favorites/index";

const mockToggle = jest.fn();
let mockState: Record<string, unknown>;

const room = {
  id: 7, roomImg: "a.jpg", title: "自然光棚 A", desc: "採光良好",
  area: 20, floor: "3F", capacity: 8, facilities: [], price: {},
};

jest.mock("@/components/Header", () => () => <header />);
jest.mock("@/hooks/useFavorites", () => ({ useFavorites: () => mockState }));

const baseState = {
  rooms: [], isLoading: false, isError: false, refetch: jest.fn(),
  isPending: false, actionError: null, toggleFavorite: mockToggle,
};

describe("我的收藏頁", () => {
  beforeEach(() => { mockToggle.mockClear(); });

  it("沒有收藏時顯示空狀態", () => {
    mockState = baseState;
    renderWithProviders(<Favorites />);

    expect(screen.getByText(/還沒有收藏的場地/)).toBeInTheDocument();
  });

  it("載入失敗時顯示錯誤與重試", () => {
    mockState = { ...baseState, isError: true };
    renderWithProviders(<Favorites />);

    expect(screen.getByText("無法取得收藏清單，請稍後再試。")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "重試" })).toBeInTheDocument();
  });

  it("列出收藏場地，點愛心取消收藏", () => {
    mockState = { ...baseState, rooms: [room] };
    renderWithProviders(<Favorites />);

    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "取消收藏 自然光棚 A" }));
    expect(mockToggle).toHaveBeenCalledWith(7);
  });

  it("請求中愛心按鈕停用", () => {
    mockState = { ...baseState, rooms: [room], isPending: true };
    renderWithProviders(<Favorites />);

    expect(screen.getByRole("button", { name: "取消收藏 自然光棚 A" })).toBeDisabled();
  });
});
