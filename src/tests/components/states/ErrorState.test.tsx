import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorState from "@/components/states/ErrorState";

describe("ErrorState", () => {
  it("沒有 onRetry 時只顯示錯誤訊息", () => {
    render(<ErrorState message="場地資料載入失敗" />);
    expect(screen.getByRole("alert")).toHaveTextContent("場地資料載入失敗");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("按「重試」會呼叫 onRetry", async () => {
    const handleRetry = jest.fn();
    render(<ErrorState message="載入失敗" onRetry={handleRetry} />);
    await userEvent.click(screen.getByRole("button", { name: "重試" }));
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it("重試進行中時按鈕停用", () => {
    render(<ErrorState message="載入失敗" onRetry={jest.fn()} isRetrying />);
    expect(screen.getByRole("button", { name: "重試" })).toBeDisabled();
  });
});
