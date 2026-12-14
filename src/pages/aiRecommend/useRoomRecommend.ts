import { useCallback, useState } from "react";
import { useRecommendMutation } from "@/services/bookingApi.generated";

export const MAX_REQUIREMENT_LENGTH = 200;
const FALLBACK_ERROR_MESSAGE = "AI 推薦暫時無法使用，請稍後再試，或直接瀏覽場地列表";

export type Recommendation = { roomId: number; title: string; reason: string };

/** 驗證拍攝需求（去除前後空白後 1～200 字），回傳錯誤訊息或 null。 */
export const validateRequirement = (value: string): string | null => {
  const length = value.trim().length;
  if (length === 0) return "請輸入拍攝需求";
  if (length > MAX_REQUIREMENT_LENGTH) return `拍攝需求最多 ${MAX_REQUIREMENT_LENGTH} 字`;
  return null;
};

/** AI 場地推薦：輸入、驗證、送出與結果。 */
export const useRoomRecommend = () => {
  const [recommend, { isLoading }] = useRecommendMutation();
  const [requirement, setRequirement] = useState("");
  const [recommendations, setRecommendations] = useState<Recommendation[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submit = useCallback(async () => {
    const validationError = validateRequirement(requirement);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }
    setErrorMessage(null);
    setRecommendations(null);
    try {
      const response = await recommend({ roomRecommendRequest: { requirement: requirement.trim() } }).unwrap();
      const data = response?.data as { recommendations?: Recommendation[] } | undefined;
      setRecommendations(data?.recommendations ?? []);
    } catch (err) {
      const message = (err as { data?: { message?: string } })?.data?.message;
      setErrorMessage(message || FALLBACK_ERROR_MESSAGE);
    }
  }, [recommend, requirement]);

  /** 回到初始狀態：清空需求、結果與錯誤訊息 */
  const reset = useCallback(() => {
    setRequirement("");
    setRecommendations(null);
    setErrorMessage(null);
  }, []);

  const canReset = requirement !== "" || recommendations !== null || errorMessage !== null;

  return { requirement, setRequirement, recommendations, errorMessage, isLoading, submit, reset, canReset };
};
