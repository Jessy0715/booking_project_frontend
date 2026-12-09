import { api } from "./emptyApi";
import "./bookingApi.generated";

/** 評價送出後，場地列表、收藏清單與評價列表的平均星等／則數自動重新取得 */
export const reviewTagsApi = api.enhanceEndpoints({
  endpoints: {
    searchRooms: { providesTags: ["Room"] },
    listReviews: { providesTags: ["Room"] },
    createReview: { invalidatesTags: ["Room"] },
  },
});
