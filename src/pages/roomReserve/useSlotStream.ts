import { useEffect, useRef } from "react";

export type SlotChangedEvent = {
  roomId: number;
  date: string;
  timeSlot: string;
  status: "booked" | "released";
};

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8088";

/**
 * 訂閱場地時段的 SSE 推播。只處理與目前日期相同的事件。
 * 換場地或離開頁面時關閉連線；連線失敗時靜默（瀏覽器會自動重連，不影響預約流程）。
 */
export function useSlotStream(
  roomId: number | null,
  date: string | null,
  onSlotChanged: (event: SlotChangedEvent) => void,
) {
  const handlerRef = useRef(onSlotChanged);
  useEffect(() => {
    handlerRef.current = onSlotChanged;
  }, [onSlotChanged]);

  useEffect(() => {
    if (!roomId || !date || typeof EventSource === "undefined") return undefined;

    const source = new EventSource(`${API_BASE_URL}/api/rooms/${roomId}/slots/stream`);
    const handleSlotChanged = (e: MessageEvent<string>) => {
      try {
        const payload = JSON.parse(e.data) as SlotChangedEvent;
        if (payload.date === date) handlerRef.current(payload);
      } catch {
        // 格式錯誤的事件直接忽略
      }
    };
    source.addEventListener("slot-changed", handleSlotChanged as EventListener);

    return () => {
      source.removeEventListener("slot-changed", handleSlotChanged as EventListener);
      source.close();
    };
  }, [roomId, date]);
}
