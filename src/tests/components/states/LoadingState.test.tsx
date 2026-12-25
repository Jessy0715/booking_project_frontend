import { render, screen } from "@testing-library/react";
import LoadingState from "@/components/states/LoadingState";

describe("LoadingState", () => {
  it("預設以 status 顯示「載入中…」", () => {
    render(<LoadingState />);
    expect(screen.getByRole("status")).toHaveTextContent("載入中…");
  });

  it("傳入自訂畫面時，以 label 作為無障礙名稱", () => {
    render(
      <LoadingState label="場地載入中">
        <span>骨架</span>
      </LoadingState>,
    );
    expect(screen.getByRole("status", { name: "場地載入中" })).toHaveTextContent("骨架");
  });
});
