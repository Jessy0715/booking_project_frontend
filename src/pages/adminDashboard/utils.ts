import dayjs from "dayjs";
import type { AdminStats, TimeSlot } from "./types";

const TIME_SLOT_LABEL: Record<TimeSlot, string> = { morning: "上午", afternoon: "下午", night: "晚上" };

export type BarItem = { id: string | number; label: string; value: number };

export const formatCurrency = (amount: number) => `NT$ ${amount.toLocaleString("en-US")}`;

export type DateRange = { from: string; to: string };

/** 預設統計期間：本月 1 日到月底 */
export const currentMonthRange = (today = dayjs()): DateRange => ({
  from: today.startOf("month").format("YYYY-MM-DD"),
  to: today.endOf("month").format("YYYY-MM-DD"),
});

/** 兩端都要有值，且起始不晚於結束 */
export const isRangeInvalid = ({ from, to }: DateRange) => !from || !to || from > to;

/** 長條寬度（百分比）：以最大值為 100，全部為 0 時回 0 */
export const getBarPercent = (value: number, max: number) => (max > 0 ? (value / max) * 100 : 0);

export const toRoomBarItems = (rooms: AdminStats["rooms"]): BarItem[] =>
  rooms.map(({ roomId, roomTitle, bookingCount }) => ({ id: roomId, label: roomTitle, value: bookingCount }));

export const toTimeSlotBarItems = (timeSlots: AdminStats["timeSlots"]): BarItem[] =>
  timeSlots.map(({ timeSlot, bookingCount }) => ({
    id: timeSlot,
    label: TIME_SLOT_LABEL[timeSlot],
    value: bookingCount,
  }));
