import { fireEvent, screen } from "@testing-library/react";
import { renderWithProviders } from "@/utils/renderWithProviders";
import AiRecommend from "@/pages/aiRecommend/index";
import { validateRequirement } from "@/pages/aiRecommend/useRoomRecommend";

const mockSubmit = jest.fn();
const mockReset = jest.fn();
let mockState: Record<string, unknown>;

jest.mock("@/components/Header", () => () => <header />);
jest.mock("@/pages/aiRecommend/useRoomRecommend", () => ({
  ...jest.requireActual("@/pages/aiRecommend/useRoomRecommend"),
  useRoomRecommend: () => mockState,
}));

const baseState = {
  requirement: "6 人外拍", setRequirement: jest.fn(), recommendations: null,
  errorMessage: null, isLoading: false, submit: mockSubmit,
  reset: mockReset, canReset: true,
};

describe("AI 場地推薦頁", () => {
  beforeEach(() => { mockSubmit.mockClear(); mockReset.mockClear(); });

  it("按重置呼叫 reset", () => {
    mockState = baseState;
    renderWithProviders(<AiRecommend />);

    fireEvent.click(screen.getByRole("button", { name: "重置" }));
    expect(mockReset).toHaveBeenCalled();
  });

  it("沒有可重置的內容或推薦中時，重置按鈕停用", () => {
    mockState = { ...baseState, canReset: false };
    const { unmount } = renderWithProviders(<AiRecommend />);
    expect(screen.getByRole("button", { name: "重置" })).toBeDisabled();
    unmount();

    mockState = { ...baseState, isLoading: true };
    renderWithProviders(<AiRecommend />);
    expect(screen.getByRole("button", { name: "重置" })).toBeDisabled();
  });

  it("送出表單呼叫 submit", () => {
    mockState = baseState;
    renderWithProviders(<AiRecommend />);

    fireEvent.click(screen.getByRole("button", { name: "推薦場地" }));
    expect(mockSubmit).toHaveBeenCalled();
  });

  it("推薦中按鈕停用", () => {
    mockState = { ...baseState, isLoading: true };
    renderWithProviders(<AiRecommend />);

    expect(screen.getByRole("button", { name: "推薦中…"})).toBeDisabled();
  });

  it("顯示後端錯誤訊息", () => {
    mockState = { ...baseState, errorMessage: "AI 推薦暫時無法使用，請稍後再試，或直接瀏覽場地列表" };
    renderWithProviders(<AiRecommend />);

    expect(screen.getByText(/AI 推薦暫時無法使用/)).toBeInTheDocument();
  });

  it("顯示推薦結果與理由", () => {
    mockState = { ...baseState, recommendations: [{ roomId: 3, title: "自然光棚 A", reason: "採光佳" }] };
    renderWithProviders(<AiRecommend />);

    expect(screen.getByText("自然光棚 A")).toBeInTheDocument();
    expect(screen.getByText("採光佳")).toBeInTheDocument();
  });

  it("結果為空時顯示空狀態", () => {
    mockState = { ...baseState, recommendations: [] };
    renderWithProviders(<AiRecommend />);

    expect(screen.getByText(/目前沒有適合的推薦/)).toBeInTheDocument();
  });
});

describe("validateRequirement", () => {
  it("空白或超過 200 字回傳錯誤", () => {
    expect(validateRequirement("   ")).not.toBeNull();
    expect(validateRequirement("a".repeat(201))).not.toBeNull();
  });

  it("1～200 字通過", () => {
    expect(validateRequirement("a")).toBeNull();
    expect(validateRequirement("a".repeat(200))).toBeNull();
  });
});
