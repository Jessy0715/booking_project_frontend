/**
 * 評價物件（api-contract §20、§21 的 data）。
 * generated 檔把 ApiResponse.data 一律標成 RoomResponse，所以這裡補上正確形狀。
 */
export type ReviewResponse = {
  id: number;
  bookingId: number;
  roomId: number;
  userName: string;
  /** 星等 1～5 */
  rating: number;
  /** 沒寫評語時是空字串 */
  comment: string;
  /** 格式 yyyy-MM-dd HH:mm:ss */
  createdAt: string;
};
