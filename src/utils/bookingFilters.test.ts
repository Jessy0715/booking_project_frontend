import { EMPTY_BOOKING_FILTERS, filterBookings, isDateRangeInvalid } from "./bookingFilters";

const bookings = [
  { roomId: 1, roomTitle: "Studio A", userName: "王小明", reason: "商品拍攝", date: "2026-12-01", timeSlot: "morning", status: "pending" },
  { roomId: 2, roomTitle: "黑棚 B", userName: "Amy", reason: null, date: "2026-12-05", timeSlot: "night", status: "approved" },
];

const apply = (overrides: Partial<typeof EMPTY_BOOKING_FILTERS>) =>
  filterBookings(bookings, { ...EMPTY_BOOKING_FILTERS, ...overrides }).map((b) => b.roomId);

describe("filterBookings", () => {
  it("沒有條件時全部保留", () => {
    expect(apply({})).toEqual([1, 2]);
  });

  it("場地、時段、狀態為 AND 條件", () => {
    expect(apply({ roomId: "2", timeSlot: "night", status: "approved" })).toEqual([2]);
    expect(apply({ roomId: "2", status: "pending" })).toEqual([]);
  });

  it("關鍵字比對場地、預約人、事由，忽略大小寫與頭尾空白", () => {
    expect(apply({ keyword: " studio " })).toEqual([1]);
    expect(apply({ keyword: "amy" })).toEqual([2]);
    expect(apply({ keyword: "商品" })).toEqual([1]);
    expect(apply({ keyword: "   " })).toEqual([1, 2]);
  });

  it("日期區間包含起訖當天", () => {
    expect(apply({ dateFrom: "2026-12-05" })).toEqual([2]);
    expect(apply({ dateTo: "2026-12-01" })).toEqual([1]);
    expect(apply({ dateFrom: "2026-12-01", dateTo: "2026-12-05" })).toEqual([1, 2]);
  });
});

describe("isDateRangeInvalid", () => {
  it("只有起始晚於結束才算錯誤", () => {
    expect(isDateRangeInvalid({ ...EMPTY_BOOKING_FILTERS, dateFrom: "2026-12-05", dateTo: "2026-12-01" })).toBe(true);
    expect(isDateRangeInvalid({ ...EMPTY_BOOKING_FILTERS, dateFrom: "2026-12-05" })).toBe(false);
    expect(isDateRangeInvalid({ ...EMPTY_BOOKING_FILTERS, dateFrom: "2026-12-01", dateTo: "2026-12-01" })).toBe(false);
  });
});
