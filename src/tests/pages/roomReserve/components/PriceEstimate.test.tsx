import { render, screen } from "@testing-library/react";
import PriceEstimate from "@/pages/roomReserve/components/PriceEstimate";

const price = { morning: "1000", afternoon: "1500", night: "0" };

describe("PriceEstimate", () => {
  it("shows total for the selected slot", () => {
    render(<PriceEstimate price={price} timeSlot="afternoon" isLoading={false} isError={false} />);
    expect(screen.getByText("NT$ 1,500")).toBeInTheDocument();
  });

  it("shows hint when no slot is selected", () => {
    render(<PriceEstimate price={price} isLoading={false} isError={false} />);
    expect(screen.getByText("請選擇時段以試算價格")).toBeInTheDocument();
    expect(screen.queryByText(/NaN/)).not.toBeInTheDocument();
  });

  it("shows loading and error states", () => {
    const { rerender } = render(<PriceEstimate timeSlot="morning" isLoading isError={false} />);
    expect(screen.getByText("價格載入中…")).toBeInTheDocument();
    rerender(<PriceEstimate timeSlot="morning" isLoading={false} isError />);
    expect(screen.getByText("價格載入失敗，請稍後再試")).toBeInTheDocument();
  });

  it("shows message when price is missing", () => {
    render(<PriceEstimate price={{ morning: "1000" }} timeSlot="night" isLoading={false} isError={false} />);
    expect(screen.getByText("此時段尚未設定價格")).toBeInTheDocument();
  });
});
