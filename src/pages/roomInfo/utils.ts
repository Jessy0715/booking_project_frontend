import type { RoomResponse } from "@/services/bookingApi.generated";

/** 場地輪播要顯示的照片：封面在前、其餘在後，濾掉空字串與重複網址（相簿以網址當 key）。 */
export const getRoomImages = ({ roomImg, extraImages }: Pick<RoomResponse, "roomImg" | "extraImages">): string[] =>
  Array.from(new Set([roomImg, ...(extraImages ?? [])].filter(Boolean)));
