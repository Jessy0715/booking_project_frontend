/** 後台預約列表的篩選條件；空字串代表不篩選。 */
export type BookingFilterValues = {
  roomId: string;
  timeSlot: string;
  status: string;
  keyword: string;
  /** `yyyy-MM-dd`，含當天 */
  dateFrom: string;
  /** `yyyy-MM-dd`，含當天 */
  dateTo: string;
};

export const EMPTY_BOOKING_FILTERS: BookingFilterValues = {
  roomId: "",
  timeSlot: "",
  status: "",
  keyword: "",
  dateFrom: "",
  dateTo: "",
};

/** 篩選會用到的預約欄位（產生檔沒有匯出預約回應的型別，只列這裡需要的）。 */
export type FilterableBooking = {
  roomId?: number;
  roomTitle?: string | null;
  userName?: string | null;
  reason?: string | null;
  date?: string;
  timeSlot?: string;
  status?: string;
};

export const isDateRangeInvalid = ({ dateFrom, dateTo }: BookingFilterValues): boolean =>
  dateFrom !== "" && dateTo !== "" && dateFrom > dateTo;

/** 各條件為 AND；關鍵字比對場地、預約人、事由任一欄，不分大小寫。 */
export const filterBookings = <T extends FilterableBooking>(
  bookings: T[],
  filters: BookingFilterValues,
): T[] => {
  const { roomId, timeSlot, status, dateFrom, dateTo } = filters;
  const keyword = filters.keyword.trim().toLowerCase();

  return bookings.filter((booking) => {
    if (roomId && String(booking.roomId) !== roomId) return false;
    if (timeSlot && booking.timeSlot !== timeSlot) return false;
    if (status && booking.status !== status) return false;
    // yyyy-MM-dd 字串的字典序等於日期先後
    if (dateFrom && !(booking.date && booking.date >= dateFrom)) return false;
    if (dateTo && !(booking.date && booking.date <= dateTo)) return false;
    if (!keyword) return true;
    return [booking.roomTitle, booking.userName, booking.reason].some((text) =>
      text?.toLowerCase().includes(keyword),
    );
  });
};
