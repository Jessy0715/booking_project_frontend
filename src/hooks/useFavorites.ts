import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import {
  useAddMutation,
  useListMine1Query,
  useRemoveMutation,
  type RoomResponse,
} from "@/services/bookingApi.generated";
import "@/services/favoriteTags";

const ACTION_ERROR_MESSAGE = "收藏操作失敗，請稍後再試";

/**
 * 我的收藏：清單、愛心狀態與切換。
 * 未登入時不呼叫 API，點愛心改導向登入頁。
 */
export const useFavorites = () => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const { data, isLoading, isError, refetch } = useListMine1Query(undefined, { skip: !isLoggedIn });
  const [addFavorite, { isLoading: isAdding }] = useAddMutation();
  const [removeFavorite, { isLoading: isRemoving }] = useRemoveMutation();
  const [actionError, setActionError] = useState<string | null>(null);

  // 契約：GET /api/favorites 的 data 是場地陣列（generated 型別誤標為單一物件）
  const rooms = useMemo(() => (data?.data as unknown as RoomResponse[] | undefined) ?? [], [data]);
  const favoriteIds = useMemo(() => new Set(rooms.map((room) => room.id)), [rooms]);
  const isPending = isAdding || isRemoving;

  const toggleFavorite = useCallback(
    async (roomId: number) => {
      if (!isLoggedIn) {
        navigate("/login");
        return;
      }
      setActionError(null);
      try {
        if (favoriteIds.has(roomId)) await removeFavorite({ roomId }).unwrap();
        else await addFavorite({ roomId }).unwrap();
      } catch (err) {
        const message = (err as { data?: { message?: string } })?.data?.message;
        setActionError(message || ACTION_ERROR_MESSAGE);
      }
    },
    [isLoggedIn, navigate, favoriteIds, addFavorite, removeFavorite],
  );

  return { rooms, favoriteIds, isLoading, isError, refetch, isPending, actionError, toggleFavorite };
};
