/**
 * 功能開關。暫時隱藏的功能在這裡關掉，程式碼與 API 保留，要恢復時改回 true 即可。
 */
export const FEATURES = {
  /** 優惠碼（3.5-9）：預約頁的優惠碼欄位、後台「優惠碼」分頁。人類要求暫時隱藏 2026-12-14 */
  coupon: false,
} as const;
