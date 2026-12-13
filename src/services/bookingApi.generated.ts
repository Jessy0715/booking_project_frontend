import { api } from "./emptyApi";
const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    getRoom: build.query<GetRoomApiResponse, GetRoomApiArg>({
      query: (queryArg) => ({ url: `/api/rooms/${queryArg.id}` }),
    }),
    updateRoom: build.mutation<UpdateRoomApiResponse, UpdateRoomApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms/${queryArg.id}`,
        method: "PUT",
        body: queryArg.roomCreateRequest,
      }),
    }),
    deleteRoom: build.mutation<DeleteRoomApiResponse, DeleteRoomApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms/${queryArg.id}`,
        method: "DELETE",
      }),
    }),
    add: build.mutation<AddApiResponse, AddApiArg>({
      query: (queryArg) => ({
        url: `/api/favorites/${queryArg.roomId}`,
        method: "PUT",
      }),
    }),
    remove: build.mutation<RemoveApiResponse, RemoveApiArg>({
      query: (queryArg) => ({
        url: `/api/favorites/${queryArg.roomId}`,
        method: "DELETE",
      }),
    }),
    uploadImage: build.mutation<UploadImageApiResponse, UploadImageApiArg>({
      query: (queryArg) => ({
        url: `/api/uploads/images`,
        method: "POST",
        body: queryArg.body,
      }),
    }),
    searchRooms: build.query<SearchRoomsApiResponse, SearchRoomsApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms`,
        params: {
          keyword: queryArg.keyword,
          minCapacity: queryArg.minCapacity,
          facility: queryArg.facility,
          page: queryArg.page,
          pageSize: queryArg.pageSize,
        },
      }),
    }),
    createRoom: build.mutation<CreateRoomApiResponse, CreateRoomApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms`,
        method: "POST",
        body: queryArg.roomCreateRequest,
      }),
    }),
    deleteRooms: build.mutation<DeleteRoomsApiResponse, DeleteRoomsApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms`,
        method: "DELETE",
        params: {
          ids: queryArg.ids,
        },
      }),
    }),
    searchBookings: build.query<
      SearchBookingsApiResponse,
      SearchBookingsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/bookings`,
        params: {
          userId: queryArg.userId,
          status: queryArg.status,
          roomId: queryArg.roomId,
        },
      }),
    }),
    createBooking: build.mutation<
      CreateBookingApiResponse,
      CreateBookingApiArg
    >({
      query: (queryArg) => ({
        url: `/api/bookings`,
        method: "POST",
        body: queryArg.bookingCreateRequest,
      }),
    }),
    createReview: build.mutation<CreateReviewApiResponse, CreateReviewApiArg>({
      query: (queryArg) => ({
        url: `/api/bookings/${queryArg.id}/review`,
        method: "POST",
        body: queryArg.reviewCreateRequest,
      }),
    }),
    register: build.mutation<RegisterApiResponse, RegisterApiArg>({
      query: (queryArg) => ({
        url: `/api/auth/register`,
        method: "POST",
        body: queryArg.registerRequest,
      }),
    }),
    logout: build.mutation<LogoutApiResponse, LogoutApiArg>({
      query: () => ({ url: `/api/auth/logout`, method: "POST" }),
    }),
    login: build.mutation<LoginApiResponse, LoginApiArg>({
      query: (queryArg) => ({
        url: `/api/auth/login`,
        method: "POST",
        body: queryArg.loginRequest,
      }),
    }),
    recommend: build.mutation<RecommendApiResponse, RecommendApiArg>({
      query: (queryArg) => ({
        url: `/api/ai/room-recommendations`,
        method: "POST",
        body: queryArg.roomRecommendRequest,
      }),
    }),
    generateRoomDescription: build.mutation<
      GenerateRoomDescriptionApiResponse,
      GenerateRoomDescriptionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/ai/room-description`,
        method: "POST",
        body: queryArg.roomDescriptionRequest,
      }),
    }),
    list: build.query<ListApiResponse, ListApiArg>({
      query: () => ({ url: `/api/admin/coupons` }),
    }),
    create: build.mutation<CreateApiResponse, CreateApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/coupons`,
        method: "POST",
        body: queryArg.couponCreateRequest,
      }),
    }),
    markRead: build.mutation<MarkReadApiResponse, MarkReadApiArg>({
      query: (queryArg) => ({
        url: `/api/notifications/${queryArg.id}/read`,
        method: "PATCH",
      }),
    }),
    markAllRead: build.mutation<MarkAllReadApiResponse, MarkAllReadApiArg>({
      query: () => ({ url: `/api/notifications/read-all`, method: "PATCH" }),
    }),
    getBooking: build.query<GetBookingApiResponse, GetBookingApiArg>({
      query: (queryArg) => ({ url: `/api/bookings/${queryArg.id}` }),
    }),
    cancelBooking: build.mutation<
      CancelBookingApiResponse,
      CancelBookingApiArg
    >({
      query: (queryArg) => ({
        url: `/api/bookings/${queryArg.id}`,
        method: "DELETE",
      }),
    }),
    reviewBooking: build.mutation<
      ReviewBookingApiResponse,
      ReviewBookingApiArg
    >({
      query: (queryArg) => ({
        url: `/api/bookings/${queryArg.id}`,
        method: "PATCH",
        body: queryArg.bookingReviewRequest,
      }),
    }),
    stream: build.query<StreamApiResponse, StreamApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms/${queryArg.roomId}/slots/stream`,
      }),
    }),
    getSlots: build.query<GetSlotsApiResponse, GetSlotsApiArg>({
      query: (queryArg) => ({
        url: `/api/rooms/${queryArg.id}/slots`,
        params: {
          date: queryArg.date,
        },
      }),
    }),
    listReviews: build.query<ListReviewsApiResponse, ListReviewsApiArg>({
      query: (queryArg) => ({ url: `/api/rooms/${queryArg.id}/reviews` }),
    }),
    getRoomOptions: build.query<
      GetRoomOptionsApiResponse,
      GetRoomOptionsApiArg
    >({
      query: () => ({ url: `/api/rooms/options` }),
    }),
    listMine: build.query<ListMineApiResponse, ListMineApiArg>({
      query: () => ({ url: `/api/notifications` }),
    }),
    listMine1: build.query<ListMine1ApiResponse, ListMine1ApiArg>({
      query: () => ({ url: `/api/favorites` }),
    }),
    downloadCalendar: build.query<
      DownloadCalendarApiResponse,
      DownloadCalendarApiArg
    >({
      query: (queryArg) => ({
        url: `/api/bookings/${queryArg.id}/calendar.ics`,
      }),
    }),
    getDashboardStats: build.query<
      GetDashboardStatsApiResponse,
      GetDashboardStatsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/stats`,
        params: {
          from: queryArg["from"],
          to: queryArg.to,
        },
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as bookingApi };
export type GetRoomApiResponse = /** status 200 查詢成功 */ ApiResponse;
export type GetRoomApiArg = {
  /** 場地 id */
  id: number;
};
export type UpdateRoomApiResponse =
  /** status 200 修改成功，回更新後的場地 */ ApiResponse;
export type UpdateRoomApiArg = {
  /** 場地 id */
  id: number;
  roomCreateRequest: RoomCreateRequest;
};
export type DeleteRoomApiResponse =
  /** status 200 刪除成功（回 message 不回 data） */ Blob;
export type DeleteRoomApiArg = {
  /** 場地 id */
  id: number;
};
export type AddApiResponse = /** status 200 OK */ ApiResponse;
export type AddApiArg = {
  /** 場地 id */
  roomId: number;
};
export type RemoveApiResponse = /** status 200 OK */ ApiResponse;
export type RemoveApiArg = {
  /** 場地 id */
  roomId: number;
};
export type UploadImageApiResponse =
  /** status 201 上傳成功，回圖片網址 */ Blob;
export type UploadImageApiArg = {
  body: {
    /** 要上傳的圖片檔。欄位名必須是 `file`。限 jpg / png / webp，5 MB 以內。 */
    file: Blob;
  };
};
export type SearchRoomsApiResponse = /** status 200 查詢成功 */ Blob;
export type SearchRoomsApiArg = {
  /** 關鍵字，只對場地名稱做模糊比對，不分大小寫。空白或省略視為不篩選。 */
  keyword?: string;
  /** 容納人數下限，只回 capacity 大於等於此值的場地。必須為正整數，省略視為不篩選。 */
  minCapacity?: number;
  /** 設備名稱，須完整符合場地設備清單中的某一項（不分大小寫）。空白或省略視為不篩選。 */
  facility?: string;
  /** 第幾頁，從 1 開始。超出總頁數回空陣列，不是錯誤。 */
  page?: number;
  /** 每頁幾筆，上限 100（超過會被夾到 100）。實際生效的值見 `pagination.pageSize`。 */
  pageSize?: number;
};
export type CreateRoomApiResponse =
  /** status 201 建立成功，回新建立的場地 */ ApiResponse;
export type CreateRoomApiArg = {
  roomCreateRequest: RoomCreateRequest;
};
export type DeleteRoomsApiResponse =
  /** status 200 全部刪除成功（回 message 不回 data） */ Blob;
export type DeleteRoomsApiArg = {
  /** 場地 id 清單，逗號分隔（例如 `1,2,3`）。必填。 */
  ids: string;
};
export type SearchBookingsApiResponse =
  /** status 200 查詢成功（沒有 pagination 欄位） */ Blob;
export type SearchBookingsApiArg = {
  /** 只看某個使用者的預約。值是登入回傳的 `data.id`。 */
  userId?: number;
  /** 只看某個狀態的預約。全小寫，送其他值會回 400。 */
  status?: "pending" | "approved" | "rejected";
  /** 只看某間棚的預約。值是場地 id。 */
  roomId?: number;
};
export type CreateBookingApiResponse =
  /** status 201 預約建立成功，狀態為 pending */ Blob;
export type CreateBookingApiArg = {
  bookingCreateRequest: BookingCreateRequest;
};
export type CreateReviewApiResponse = /** status 201 Created */ ApiResponse;
export type CreateReviewApiArg = {
  /** 預約 id */
  id: number;
  reviewCreateRequest: ReviewCreateRequest;
};
export type RegisterApiResponse =
  /** status 201 註冊成功（回應沒有 token） */ Blob;
export type RegisterApiArg = {
  registerRequest: RegisterRequest;
};
export type LogoutApiResponse =
  /** status 200 登出成功（回 message 不回 data） */ Blob;
export type LogoutApiArg = void;
export type LoginApiResponse = /** status 200 登入成功 */ Blob;
export type LoginApiArg = {
  loginRequest: LoginRequest;
};
export type RecommendApiResponse = /** status 200 OK */ ApiResponse;
export type RecommendApiArg = {
  roomRecommendRequest: RoomRecommendRequest;
};
export type GenerateRoomDescriptionApiResponse =
  /** status 200 生成成功 */ Blob;
export type GenerateRoomDescriptionApiArg = {
  roomDescriptionRequest: RoomDescriptionRequest;
};
export type ListApiResponse = /** status 200 OK */ ApiResponse;
export type ListApiArg = void;
export type CreateApiResponse = /** status 201 Created */ ApiResponse;
export type CreateApiArg = {
  couponCreateRequest: CouponCreateRequest;
};
export type MarkReadApiResponse = /** status 200 OK */ ApiResponse;
export type MarkReadApiArg = {
  /** 通知 id */
  id: number;
};
export type MarkAllReadApiResponse = /** status 200 OK */ ApiResponse;
export type MarkAllReadApiArg = void;
export type GetBookingApiResponse = /** status 200 查詢成功 */ ApiResponse;
export type GetBookingApiArg = {
  /** 預約 id */
  id: number;
};
export type CancelBookingApiResponse =
  /** status 200 取消成功（回 message 不回 data） */ Blob;
export type CancelBookingApiArg = {
  /** 預約 id */
  id: number;
};
export type ReviewBookingApiResponse =
  /** status 200 審核成功，回更新後的預約 */ ApiResponse;
export type ReviewBookingApiArg = {
  /** 預約 id */
  id: number;
  bookingReviewRequest: BookingReviewRequest;
};
export type StreamApiResponse = unknown;
export type StreamApiArg = {
  roomId: number;
};
export type GetSlotsApiResponse = /** status 200 查詢成功 */ ApiResponse;
export type GetSlotsApiArg = {
  /** 場地 id */
  id: number;
  /** 要查的日期，格式 yyyy-MM-dd。必填。 */
  date: string;
};
export type ListReviewsApiResponse = /** status 200 OK */ ApiResponse;
export type ListReviewsApiArg = {
  /** 場地 id */
  id: number;
};
export type GetRoomOptionsApiResponse =
  /** status 200 查詢成功。沒有場地時回空陣列。 */ Blob;
export type GetRoomOptionsApiArg = void;
export type ListMineApiResponse = /** status 200 OK */ ApiResponse;
export type ListMineApiArg = void;
export type ListMine1ApiResponse = /** status 200 OK */ ApiResponse;
export type ListMine1ApiArg = void;
export type DownloadCalendarApiResponse = /** status 200 iCalendar 檔案 */ Blob;
export type DownloadCalendarApiArg = {
  /** 預約 id */
  id: number;
};
export type GetDashboardStatsApiResponse =
  /** status 200 查詢成功 */ ApiResponse;
export type GetDashboardStatsApiArg = {
  /** 統計起始日（含），格式 yyyy-MM-dd；不給則為本月月初 */
  from?: string;
  /** 統計結束日（含），格式 yyyy-MM-dd；不給則為本月月底 */
  to?: string;
};
export type PriceResponse = {
  /** 上午價格。未設定時是 `"0"`。 */
  morning: string;
  /** 下午價格。未設定時是 `"0"`。 */
  afternoon: string;
  /** 晚上價格。未設定時是 `"0"`。 */
  night: string;
};
export type RoomResponse = {
  /** 場地 id */
  id: number;
  /** 照片網址，可直接放進 `<img src>`。沒有時是空字串。 */
  roomImg: string;
  /** 場地名稱 */
  title: string;
  /** 場地說明文字 */
  desc: string;
  /** 樓層。自由文字，無固定值域。 */
  floor: string;
  /** 坪數 */
  area: number;
  /** 可容納人數 */
  capacity: number;
  /** 設備清單。沒有時是空陣列。 */
  facilities: string[];
  /** 三個時段的價格。值是字串不是數字。 */
  price: PriceResponse;
  /** 建立時間，格式 `yyyy-MM-dd HH:mm:ss`（不是 ISO 8601） */
  createdAt: string;
  /** 平均星等（1～5，四捨五入到小數 1 位）。還沒有評價時是 `0`。 */
  averageRating: number;
  /** 評價則數。還沒有評價時是 `0`。 */
  reviewCount: number;
  /** 封面（`roomImg`）以外的照片網址，依顯示順序。沒有時是空陣列。 */
  extraImages: string[];
};
export type PaginationResponse = {
  /** 目前第幾頁，從 1 開始。 */
  page: number;
  /** 每頁幾筆。這是後端實際採用的值，不一定等於你送出的值。 */
  pageSize: number;
  /** 符合條件的總筆數（不是這一頁的筆數） */
  total: number;
  /** 總頁數。總筆數為 0 時是 0。 */
  totalPages: number;
};
export type ApiResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: RoomResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type PriceRequest = {
  /** 上午價格 */
  morning?: number;
  /** 下午價格 */
  afternoon?: number;
  /** 晚上價格 */
  night?: number;
};
export type RoomCreateRequest = {
  /** 場地名稱。唯一必填欄位。 */
  title: string;
  /** 照片網址。建議填 `POST /api/uploads/images` 回傳的 url。 */
  roomImg?: string;
  /** 場地說明文字 */
  desc?: string;
  /** 樓層。自由文字，無固定值域。 */
  floor?: string;
  /** 坪數 */
  area?: number;
  /** 可容納人數 */
  capacity?: number;
  /** 設備清單。後端以逗號串接儲存，**名稱本身不能含逗號**。 */
  facilities?: string[];
  /** 三個時段的價格，送數字。整個物件可省略。 */
  price?: PriceRequest;
  /** 封面以外的照片網址，依顯示順序，整份取代。省略時 PUT 保留原有照片，送 `[]` 清空。 */
  extraImages?: string[];
};
export type BookingCreateRequest = {
  /** 要預約哪一間棚 */
  roomId: number;
  /** 預約人姓名（顯示用，與登入帳號無關） */
  userName?: string;
  /** 預約日期，格式 `yyyy-MM-dd` */
  date: string;
  /** 時段。只能是三個小寫字串之一，大寫也不行。 */
  timeSlot: "morning" | "afternoon" | "night";
  /** 用途說明，給 admin 審核參考 */
  reason?: string;
  /** 優惠碼（選填，不分大小寫）。驗證失敗整筆預約不會建立。 */
  couponCode?: string;
};
export type ReviewCreateRequest = {
  /** 星等 1～5 */
  rating: number;
  /** 評語，選填，最多 500 字 */
  comment?: string;
};
export type RegisterRequest = {
  /** 登入帳號，不可重複。前後空白會自動去除。 */
  account: string;
  /** 密碼。目前沒有長度或複雜度限制。 */
  password: string;
};
export type LoginRequest = {
  /** 登入帳號。前後空白會自動去除。 */
  account: string;
  /** 密碼。區分大小寫。 */
  password: string;
};
export type RoomRecommendRequest = {
  /** 拍攝需求，1～200 字 */
  requirement: string;
};
export type RoomDescriptionRequest = {
  /** 場地名稱。名稱越具體，生成品質越好。 */
  title: string;
  /** 照片網址。必須是 `POST /api/uploads/images` 回傳的網址，後端要讀取圖片內容交給 AI。 */
  roomImg: string;
};
export type CouponCreateRequest = {
  /** 優惠碼 */
  code: string;
  /** 折扣方式：percent = 折抵百分比，fixed = 折抵固定金額 */
  type: "percent" | "fixed";
  /** percent 時為 1–100；fixed 時為折抵金額（元） */
  value: number;
  /** 全站可被使用的總次數 */
  maxUses: number;
  /** 到期時間（UTC），格式 `yyyy-MM-dd HH:mm:ss`，必須晚於現在 */
  expiresAt: string;
};
export type BookingReviewRequest = {
  /** 審核結果。`approved` 繼續佔用時段，`rejected` 釋出時段。送 `pending` 或其他值回 400。 */
  status: "approved" | "rejected";
  /** 拒絕原因。`status` 為 `rejected` 時必填（不可只有空白），`approved` 時忽略。 */
  rejectReason?: string | null;
};
export const {
  useGetRoomQuery,
  useLazyGetRoomQuery,
  useUpdateRoomMutation,
  useDeleteRoomMutation,
  useAddMutation,
  useRemoveMutation,
  useUploadImageMutation,
  useSearchRoomsQuery,
  useLazySearchRoomsQuery,
  useCreateRoomMutation,
  useDeleteRoomsMutation,
  useSearchBookingsQuery,
  useLazySearchBookingsQuery,
  useCreateBookingMutation,
  useCreateReviewMutation,
  useRegisterMutation,
  useLogoutMutation,
  useLoginMutation,
  useRecommendMutation,
  useGenerateRoomDescriptionMutation,
  useListQuery,
  useLazyListQuery,
  useCreateMutation,
  useMarkReadMutation,
  useMarkAllReadMutation,
  useGetBookingQuery,
  useLazyGetBookingQuery,
  useCancelBookingMutation,
  useReviewBookingMutation,
  useStreamQuery,
  useLazyStreamQuery,
  useGetSlotsQuery,
  useLazyGetSlotsQuery,
  useListReviewsQuery,
  useLazyListReviewsQuery,
  useGetRoomOptionsQuery,
  useLazyGetRoomOptionsQuery,
  useListMineQuery,
  useLazyListMineQuery,
  useListMine1Query,
  useLazyListMine1Query,
  useDownloadCalendarQuery,
  useLazyDownloadCalendarQuery,
  useGetDashboardStatsQuery,
  useLazyGetDashboardStatsQuery,
} = injectedRtkApi;
