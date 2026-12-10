import { api } from "./emptyApi";
import "./bookingApi.generated";

/** 收藏清單用 Room tag：加入／取消收藏後清單自動重新取得 */
export const favoriteTagsApi = api.enhanceEndpoints({
  endpoints: {
    listMine1: { providesTags: ["Room"] },
    add: { invalidatesTags: ["Room"] },
    remove: { invalidatesTags: ["Room"] },
  },
});
