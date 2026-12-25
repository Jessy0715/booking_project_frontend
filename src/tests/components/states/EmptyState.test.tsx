import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EmptyState from "@/components/states/EmptyState";

describe("EmptyState", () => {
  it("只有說明文字時不顯示按鈕", () => {
    render(<EmptyState message="尚無場地資料" />);
    expect(screen.getByText("尚無場地資料")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("有動作時顯示按鈕，按下會呼叫", async () => {
    const handleClear = jest.fn();
    render(
      <EmptyState
        message="找不到符合條件的場地"
        action={{ label: "清除所有篩選", onClick: handleClear, variant: "link" }}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "清除所有篩選" }));
    expect(handleClear).toHaveBeenCalledTimes(1);
  });
});
