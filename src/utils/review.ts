import dayjs from "dayjs";

/** 已核准且預約日期早於今天才能評價（後端另有最終檢查，重複評價回 409） */
export const isReviewable = (
  booking: { status?: string; date?: string },
  today: dayjs.Dayjs = dayjs(),
): boolean =>
  booking.status === "approved" &&
  !!booking.date &&
  dayjs(booking.date).isBefore(today.startOf("day"));
