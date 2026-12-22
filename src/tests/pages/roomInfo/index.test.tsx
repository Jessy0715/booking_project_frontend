import { fireEvent, screen } from "@testing-library/react";
import { renderWithProviders } from "@/utils/renderWithProviders";
import RoomInfo from "@/pages/roomInfo/index";

const mockRoom2 = {
  id: 2,
  roomImg: "room2.jpg",
  title: "黑幕棚 B",
  desc: "適合人像",
  price: { morning: 400, afternoon: 700, night: 500 },
  floor: "4F",
  area: 15,
  capacity: 4,
  facilities: [],
};

const mockRoom = {
  id: 1,
  roomImg: "room.jpg",
  title: "自然光棚 A",
  desc: "採光良好的攝影空間",
  price: { morning: 500, afternoon: 800, night: 600 },
  floor: "3F",
  area: 20,
  capacity: 8,
  facilities: ["冷氣"],
};

jest.mock("@/hooks/useFavorites", () => ({
  useFavorites: () => ({
    favoriteIds: new Set<number>(),
    isPending: false,
    actionError: null,
    toggleFavorite: jest.fn(),
  }),
}));

jest.mock("@/components/notifications/NotificationBell", () => ({ __esModule: true, default: () => null }));
jest.mock("@/services/bookingApi.generated", () => ({
  useLogoutMutation: () => [jest.fn()],
  useSearchRoomsQuery: () => ({
    data: { data: [mockRoom, mockRoom2] },
    isLoading: false,
    isError: false,
  }),
}));

describe("RoomInfo 頁 smoke test", () => {
  it("能 render 並顯示標題與場地卡片", () => {
    renderWithProviders(<RoomInfo />, { route: "/roomInfo" });

    expect(screen.getByRole("heading", { name: "Lumino 自然光攝影棚" })).toBeInTheDocument();
    expect(screen.getByText("精選空間", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "前往預約" })).toHaveLength(2);
  });

  it("關鍵字輸入時不篩選，按下篩選才生效，清除後恢復", () => {
    renderWithProviders(<RoomInfo />, { route: "/roomInfo" });

    fireEvent.change(screen.getByLabelText("搜尋空間名稱或說明"), { target: { value: "黑幕" } });
    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
    expect(screen.getByText("黑幕棚 B")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "篩選" }));
    expect(screen.queryByText("自然光棚 A")).not.toBeInTheDocument();
    expect(screen.getByText("黑幕棚 B")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "清除篩選" }));
    expect(screen.getByLabelText("搜尋空間名稱或說明")).toHaveValue("");
    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
  });

  it("搜尋框與設備最多 50 字，容納人數超過 1000 當場提示", () => {
    renderWithProviders(<RoomInfo />, { route: "/roomInfo" });

    expect(screen.getByLabelText("搜尋空間名稱或說明")).toHaveAttribute("maxLength", "50");
    expect(screen.getByLabelText("設備名稱")).toHaveAttribute("maxLength", "50");

    fireEvent.change(screen.getByLabelText("容納人數下限"), { target: { value: "1500" } });
    expect(screen.getByRole("alert")).toHaveTextContent("人數不可超過 1000");
    expect(screen.getByRole("button", { name: "篩選" })).toBeDisabled();
  });

  it("容納人數輸入負數時顯示錯誤並停用篩選按鈕", () => {
    renderWithProviders(<RoomInfo />, { route: "/roomInfo" });

    fireEvent.change(screen.getByLabelText("容納人數下限"), { target: { value: "-3" } });

    expect(screen.getByRole("alert")).toHaveTextContent("請輸入正整數");
    expect(screen.getByRole("button", { name: "篩選" })).toBeDisabled();
  });
});
