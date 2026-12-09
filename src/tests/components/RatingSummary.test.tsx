import { render, screen } from "@testing-library/react";
import RatingSummary from "@/components/RatingSummary";

describe("RatingSummary", () => {
  it("0 則評價顯示尚無評價", () => {
    render(<RatingSummary averageRating={0} reviewCount={0} />);
    expect(screen.getByText("尚無評價")).toBeInTheDocument();
  });

  it("有評價時顯示平均星等與則數", () => {
    render(<RatingSummary averageRating={4.5} reviewCount={3} />);
    expect(screen.getByRole("img", { name: "平均 4.5 顆星，共 3 則評價" })).toBeInTheDocument();
  });
});
