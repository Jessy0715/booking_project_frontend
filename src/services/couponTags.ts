import { api } from "./emptyApi";
import "./bookingApi.generated";

/** 建立優惠碼後，後台列表自動重新取得 */
export const couponTagsApi = api.enhanceEndpoints({
  addTagTypes: ["Coupon"],
  endpoints: {
    list: { providesTags: ["Coupon"] },
    create: { invalidatesTags: ["Coupon"] },
  },
});
