import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookingSuccess from "@/pages/roomReserve/components/BookingSuccess";

jest.mock("@/services/bookingApi.generated", () => ({
  useLazyDownloadCalendarQuery: () => [jest.fn(), { isFetching: false }],
}));

const summary = {
  bookingId: 7,
  googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE",
  roomName: "A 棚",
  date: "2026-12-01",
  timeSlotLabel: "上午 09:00 - 12:00",
  userName: "jessy",
};

describe("BookingSuccess", () => {
  it("shows booking details and pending status", () => {
    render(<MemoryRouter><BookingSuccess summary={summary} onBookAgain={() => {}} /></MemoryRouter>);
    expect(screen.getByText("A 棚")).toBeInTheDocument();
    expect(screen.getByText("2026-12-01")).toBeInTheDocument();
    expect(screen.getByText("審核中")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "前往我的預約" })).toHaveAttribute("href", "/myBookings");
    expect(screen.getByRole("link", { name: "回首頁" })).toHaveAttribute("href", "/");
  });

  it("offers calendar download and Google Calendar link", () => {
    render(<MemoryRouter><BookingSuccess summary={summary} onBookAgain={() => {}} /></MemoryRouter>);
    expect(screen.getByRole("button", { name: "下載行事曆檔 (.ics)" })).toBeEnabled();
    expect(screen.getByRole("link", { name: "加到 Google 日曆" })).toHaveAttribute("href", summary.googleCalendarUrl);
  });

  it("calls onBookAgain", () => {
    const onBookAgain = jest.fn();
    render(<MemoryRouter><BookingSuccess summary={summary} onBookAgain={onBookAgain} /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "繼續預約" }));
    expect(onBookAgain).toHaveBeenCalled();
  });
});
