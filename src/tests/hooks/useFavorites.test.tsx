import { act, renderHook } from "@testing-library/react";
import { useFavorites } from "@/hooks/useFavorites";

const mockNavigate = jest.fn();
const mockAdd = jest.fn();
const mockRemove = jest.fn();
let mockIsLoggedIn = true;

jest.mock("react-router-dom", () => ({ useNavigate: () => mockNavigate }));
jest.mock("react-redux", () => ({
  useSelector: (select: (state: unknown) => unknown) => select({ auth: { isLoggedIn: mockIsLoggedIn } }),
}));
jest.mock("@/services/favoriteTags", () => ({}));
jest.mock("@/services/bookingApi.generated", () => ({
  useListMine1Query: () => ({
    data: { data: [{ id: 1 }, { id: 2 }] },
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  }),
  useAddMutation: () => [mockAdd, { isLoading: false }],
  useRemoveMutation: () => [mockRemove, { isLoading: false }],
}));

beforeEach(() => {
  jest.clearAllMocks();
  mockIsLoggedIn = true;
  mockAdd.mockReturnValue({ unwrap: () => Promise.resolve({}) });
  mockRemove.mockReturnValue({ unwrap: () => Promise.resolve({}) });
});

describe("useFavorites", () => {
  it("由收藏清單算出已收藏的場地 id", () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favoriteIds.has(1)).toBe(true);
    expect(result.current.favoriteIds.has(3)).toBe(false);
  });

  it("未登入點愛心導向登入頁，不呼叫 API", async () => {
    mockIsLoggedIn = false;
    const { result } = renderHook(() => useFavorites());

    await act(() => result.current.toggleFavorite(3));

    expect(mockNavigate).toHaveBeenCalledWith("/login");
    expect(mockAdd).not.toHaveBeenCalled();
  });

  it("未收藏的場地呼叫加入，已收藏的呼叫取消", async () => {
    const { result } = renderHook(() => useFavorites());

    await act(() => result.current.toggleFavorite(3));
    await act(() => result.current.toggleFavorite(1));

    expect(mockAdd).toHaveBeenCalledWith({ roomId: 3 });
    expect(mockRemove).toHaveBeenCalledWith({ roomId: 1 });
  });

  it("API 失敗時顯示後端訊息", async () => {
    mockAdd.mockReturnValue({ unwrap: () => Promise.reject({ data: { message: "場地不存在" } }) });
    const { result } = renderHook(() => useFavorites());

    await act(() => result.current.toggleFavorite(3));

    expect(result.current.actionError).toBe("場地不存在");
  });
});
