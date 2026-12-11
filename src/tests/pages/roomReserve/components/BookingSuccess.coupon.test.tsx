import { screen } from "@testing-library/react";
import BookingSuccess from "@/pages/roomReserve/components/BookingSuccess";
import { renderWithProviders } from "@/utils/renderWithProviders";

const base = { bookingId: 1, roomName: "A 棚", date: "2030-01-01", timeSlotLabel: "上午", userName: "jessy" };

describe("BookingSuccess 優惠碼明細", () => {
  it("有優惠碼時顯示原價、折扣與實付金額", () => {
    renderWithProviders(
      <BookingSuccess
        summary={{ ...base, couponCode: "SPRING20", originalPrice: 1000, discountAmount: 200, finalPrice: 800 }}
        onBookAgain={() => {}}
      />,
    );
    expect(screen.getByText("SPRING20")).toBeInTheDocument();
    expect(screen.getByText("NT$ 1,000")).toBeInTheDocument();
    expect(screen.getByText("- NT$ 200")).toBeInTheDocument();
    expect(screen.getByText("NT$ 800")).toBeInTheDocument();
  });

  it("沒有優惠碼時不顯示折扣列", () => {
    renderWithProviders(<BookingSuccess summary={base} onBookAgain={() => {}} />);
    expect(screen.queryByText("折扣")).not.toBeInTheDocument();
    expect(screen.queryByText("優惠碼")).not.toBeInTheDocument();
  });
});
