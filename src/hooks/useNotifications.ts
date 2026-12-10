import { useCallback, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import {
  useListMineQuery as useListNotificationsQuery,
  useMarkAllReadMutation,
  useMarkReadMutation,
} from "@/services/bookingApi.generated";
import "@/services/notificationTags";

/** 契約 §22 的通知項目（generated 型別誤標為場地，這裡依契約自訂） */
export type NotificationItem = {
  id: number;
  type: "booking_approved" | "booking_rejected";
  message: string;
  bookingId: number;
  read: boolean;
  createdAt: string;
  googleCalendarUrl?: string | null;
};

type NotificationsData = { unreadCount: number; notifications: NotificationItem[] };

const POLLING_INTERVAL_MS = 60_000;
const ACTION_ERROR_MESSAGE = "操作失敗，請稍後再試";

/** 站內通知：清單、未讀數、標已讀。未登入時不呼叫 API。 */
export const useNotifications = () => {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const { data, isLoading, isError, refetch } = useListNotificationsQuery(undefined, {
    skip: !isLoggedIn,
    pollingInterval: POLLING_INTERVAL_MS,
  });
  const [markRead, { isLoading: isMarkingOne }] = useMarkReadMutation();
  const [markAllRead, { isLoading: isMarkingAll }] = useMarkAllReadMutation();
  const [actionError, setActionError] = useState<string | null>(null);

  // 契約：data 是 { unreadCount, notifications }
  const payload = data?.data as unknown as NotificationsData | undefined;
  const notifications = useMemo(() => payload?.notifications ?? [], [payload]);
  const unreadCount = payload?.unreadCount ?? 0;
  const isMarking = isMarkingOne || isMarkingAll;

  const handleMarkRead = useCallback(
    async (id: number) => {
      if (isMarking) return;
      setActionError(null);
      try {
        await markRead({ id }).unwrap();
      } catch {
        setActionError(ACTION_ERROR_MESSAGE);
      }
    },
    [isMarking, markRead],
  );

  const handleMarkAllRead = useCallback(async () => {
    if (isMarking) return;
    setActionError(null);
    try {
      await markAllRead().unwrap();
    } catch {
      setActionError(ACTION_ERROR_MESSAGE);
    }
  }, [isMarking, markAllRead]);

  return {
    isLoggedIn,
    notifications,
    unreadCount,
    isLoading,
    isError,
    refetch,
    isMarking,
    actionError,
    handleMarkRead,
    handleMarkAllRead,
  };
};
