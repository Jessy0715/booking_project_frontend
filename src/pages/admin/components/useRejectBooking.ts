import { useState } from "react";
import { message as antdMsg } from "antd";
import { useReviewBookingMutation } from "@/services/bookingApi.generated";
import "@/services/bookingTags";

// 拒絕預約的對話框狀態與送出。錯誤顯示在對話框內，避免被遮罩蓋住。
export const useRejectBooking = () => {
  const [rejectingId, setRejectingId] = useState<number | null>(null);
  const [reason, setReason] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [reviewBooking, { isLoading: isRejecting }] = useReviewBookingMutation();

  const handleOpen = (id: number) => {
    setRejectingId(id);
    setReason("");
    setErrorMessage("");
  };

  const handleClose = () => setRejectingId(null);

  const handleReasonChange = (value: string) => {
    setReason(value);
    setErrorMessage("");
  };

  const handleConfirm = async () => {
    if (rejectingId === null) return;
    const rejectReason = reason.trim();
    if (!rejectReason) {
      setErrorMessage("請填寫拒絕原因");
      return;
    }
    try {
      await reviewBooking({
        id: rejectingId,
        bookingReviewRequest: { status: "rejected", rejectReason },
      }).unwrap();
      setRejectingId(null);
      antdMsg.success("已拒絕");
    } catch (err) {
      const { data } = err as { data?: { message?: string } };
      setErrorMessage(data?.message || "操作失敗");
    }
  };

  return {
    isOpen: rejectingId !== null,
    reason,
    errorMessage,
    isRejecting,
    handleOpen,
    handleClose,
    handleReasonChange,
    handleConfirm,
  };
};
