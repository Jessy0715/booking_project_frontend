import dayjs from "dayjs";
import type { AdminStats, TimeSlot } from "./types";

const TIME_SLOT_LABEL: Record<TimeSlot, string> = { morning: "上午", afternoon: "下午", night: "晚上" };

export type BarItem = { id: string | number; label: string; value: number };

export const formatCurrency = (amount: number) => `NT$ ${amount.toLocaleString("en-US")}`;

/** "2026-11" → "2026 年 11 月" */
export const formatMonth = (month: string) => dayjs(`${month}-01`).format("YYYY 年 M 月");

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
