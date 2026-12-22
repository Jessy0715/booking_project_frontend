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
export type GetRoomApiResponse =
  /** status 200 查詢成功 */ ApiResponseRoomResponse;
export type GetRoomApiArg = {
  /** 場地 id */
  id: number;
};
export type UpdateRoomApiResponse =
  /** status 200 修改成功，回更新後的場地 */ ApiResponseRoomResponse;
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
export type AddApiResponse = /** status 200 OK */ ApiResponseVoid;
export type AddApiArg = {
  /** 場地 id */
  roomId: number;
};
export type RemoveApiResponse = /** status 200 OK */ ApiResponseVoid;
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
  /** status 201 建立成功，回新建立的場地 */ ApiResponseRoomResponse;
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
export type CreateReviewApiResponse =
  /** status 201 Created */ ApiResponseReviewResponse;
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
export type RecommendApiResponse =
  /** status 200 OK */ ApiResponseRoomRecommendResponse;
export type RecommendApiArg = {
  roomRecommendRequest: RoomRecommendRequest;
};
export type GenerateRoomDescriptionApiResponse =
  /** status 200 生成成功 */ Blob;
export type GenerateRoomDescriptionApiArg = {
  roomDescriptionRequest: RoomDescriptionRequest;
};
export type ListApiResponse =
  /** status 200 OK */ ApiResponseListCouponResponse;
export type ListApiArg = void;
export type CreateApiResponse =
  /** status 201 Created */ ApiResponseCouponResponse;
export type CreateApiArg = {
  couponCreateRequest: CouponCreateRequest;
};
export type MarkReadApiResponse = /** status 200 OK */ ApiResponseVoid;
export type MarkReadApiArg = {
  /** 通知 id */
  id: number;
};
export type MarkAllReadApiResponse = /** status 200 OK */ ApiResponseVoid;
export type MarkAllReadApiArg = void;
export type GetBookingApiResponse =
  /** status 200 查詢成功 */ ApiResponseBookingResponse;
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
  /** status 200 審核成功，回更新後的預約 */ ApiResponseBookingResponse;
export type ReviewBookingApiArg = {
  /** 預約 id */
  id: number;
  bookingReviewRequest: BookingReviewRequest;
};
export type StreamApiResponse = unknown;
export type StreamApiArg = {
  roomId: number;
};
export type GetSlotsApiResponse =
  /** status 200 查詢成功 */ ApiResponseSlotAvailabilityResponse;
export type GetSlotsApiArg = {
  /** 場地 id */
  id: number;
  /** 要查的日期，格式 yyyy-MM-dd。必填。 */
  date: string;
};
export type ListReviewsApiResponse =
  /** status 200 OK */ ApiResponseListReviewResponse;
export type ListReviewsApiArg = {
  /** 場地 id */
  id: number;
};
export type GetRoomOptionsApiResponse =
  /** status 200 查詢成功。沒有場地時回空陣列。 */ Blob;
export type GetRoomOptionsApiArg = void;
export type ListMineApiResponse =
  /** status 200 OK */ ApiResponseNotificationListResponse;
export type ListMineApiArg = void;
export type ListMine1ApiResponse =
  /** status 200 OK */ ApiResponseListRoomResponse;
export type ListMine1ApiArg = void;
export type DownloadCalendarApiResponse = /** status 200 iCalendar 檔案 */ Blob;
export type DownloadCalendarApiArg = {
  /** 預約 id */
  id: number;
};
export type GetDashboardStatsApiResponse =
  /** status 200 查詢成功 */ ApiResponseDashboardStatsResponse;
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
export type ApiResponseRoomResponse = {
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
export type ApiResponseVoid = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: any;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type UploadResponse = {
  /** 圖片的公開網址，可直接用於 `<img src>`。網址格式依後端儲存模式而不同，前端不要做任何假設。 */
  url: string;
};
export type ApiResponseUploadResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: UploadResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type BookingResponse = {
  /** 預約 id */
  id: number;
  /** 借哪一間棚 */
  roomId: number;
  /** 場地名稱。後端已 join 好，前端不用另外查場地 API。 */
  roomTitle: string;
  /** 預約人 id。來自 token。舊資料可能是 null。 */
  userId?: number | null;
  /** 預約人姓名（顯示用，與帳號無關） */
  userName: string;
  /** 預約日期，格式 `yyyy-MM-dd` */
  date: string;
  /** 時段 */
  timeSlot: "morning" | "afternoon" | "night";
  /** 用途說明 */
  reason: string;
  /** 審核狀態。`pending` / `approved` 佔用時段，`rejected` 不佔用。 */
  status: "pending" | "approved" | "rejected";
  /** 建立時間，格式 `yyyy-MM-dd HH:mm:ss`。列表依此由新到舊排序。 */
  createdAt: string;
  /** 拒絕原因。只有 `rejected` 會有值；其他狀態與舊的退回紀錄是 null。 */
  rejectReason?: string | null;
  /** 「加到 Google 日曆」連結，直接開新分頁即可。只有 `approved` 有值，`pending` 與 `rejected` 是 null。 */
  googleCalendarUrl?: string | null;
  /** 使用的優惠碼。沒用優惠碼與舊資料是 null。 */
  couponCode?: string | null;
  /** 使用優惠碼當下的原價（元）。沒用優惠碼是 null。 */
  originalPrice?: number | null;
  /** 優惠碼折抵金額（元）。沒用優惠碼是 null。 */
  discountAmount?: number | null;
  /** 折抵後應付金額（元）= originalPrice - discountAmount。沒用優惠碼是 null。 */
  finalPrice?: number | null;
  /** 這筆預約是否已評價。每筆預約只能評價一次，前端據此停用「評價」按鈕。 */
  reviewed: boolean;
};
export type ApiResponseListBookingResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: BookingResponse[];
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type ApiResponseBookingResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: BookingResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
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
export type ReviewResponse = {
  /** 評價 id */
  id: number;
  /** 對應的預約 id */
  bookingId: number;
  /** 場地 id */
  roomId: number;
  /** 評價人名稱 */
  userName: string;
  /** 星等 1～5 */
  rating: number;
  /** 評語 */
  comment: string;
  /** 評價時間，格式 `yyyy-MM-dd HH:mm:ss` */
  createdAt: string;
};
export type ApiResponseReviewResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: ReviewResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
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
export type RoomRecommendation = {
  /** 場地 id，一定是資料庫裡存在的場地 */
  roomId: number;
  /** 場地名稱 */
  title: string;
  /** 推薦理由（繁體中文） */
  reason: string;
};
export type RoomRecommendResponse = {
  /** 推薦清單，1～3 筆，最適合的在前 */
  recommendations: RoomRecommendation[];
};
export type ApiResponseRoomRecommendResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: RoomRecommendResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type RoomRecommendRequest = {
  /** 拍攝需求，1～200 字 */
  requirement: string;
};
export type RoomDescriptionResponse = {
  /** 生成的說明文字。目標 60 字以內但**不保證**，後端不截斷。 */
  description: string;
};
export type ApiResponseRoomDescriptionResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: RoomDescriptionResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type RoomDescriptionRequest = {
  /** 場地名稱。名稱越具體，生成品質越好。 */
  title: string;
  /** 照片網址。必須是 `POST /api/uploads/images` 回傳的網址，後端要讀取圖片內容交給 AI。 */
  roomImg: string;
};
export type CouponResponse = {
  /** 優惠碼 id */
  id: number;
  /** 優惠碼（大寫） */
  code: string;
  /** 折扣方式 */
  type: "percent" | "fixed";
  /** 折扣數值：percent 為百分比，fixed 為金額 */
  value: number;
  /** 使用次數上限 */
  maxUses: number;
  /** 已使用次數 */
  usedCount: number;
  /** 到期時間，格式 `yyyy-MM-dd HH:mm:ss`（UTC） */
  expiresAt: string;
  /** 建立時間，格式 `yyyy-MM-dd HH:mm:ss`（UTC） */
  createdAt: string;
};
export type ApiResponseListCouponResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: CouponResponse[];
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type ApiResponseCouponResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: CouponResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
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
export type SlotAvailabilityResponse = {
  /** 上午時段狀態 */
  morning: "available" | "pending" | "approved";
  /** 下午時段狀態 */
  afternoon: "available" | "pending" | "approved";
  /** 晚上時段狀態 */
  night: "available" | "pending" | "approved";
};
export type ApiResponseSlotAvailabilityResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: SlotAvailabilityResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type ApiResponseListReviewResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: ReviewResponse[];
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type NotificationResponse = {
  /** 通知 id */
  id?: number;
  /** 通知類型：booking_approved / booking_rejected */
  type?: string;
  /** 通知內容，可直接顯示給使用者 */
  message?: string;
  /** 相關預約 id，.ics 下載用 GET /api/bookings/{bookingId}/calendar.ics */
  bookingId?: number;
  /** 是否已讀 */
  read?: boolean;
  /** 建立時間，格式 `yyyy-MM-dd HH:mm:ss` */
  createdAt?: string;
  /** 只有 booking_approved 有值，其餘為 null */
  googleCalendarUrl?: string;
};
export type NotificationListResponse = {
  /** 未讀總數（不受列表上限影響） */
  unreadCount?: number;
  /** 通知列表 */
  notifications?: NotificationResponse[];
};
export type ApiResponseNotificationListResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: NotificationListResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type ApiResponseListRoomResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: RoomResponse[];
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
};
export type BookingTotalsResponse = {
  /** 有效預約總筆數 */
  total: number;
  /** 審核中 */
  pending: number;
  /** 已核准 */
  approved: number;
};
export type RevenueResponse = {
  /** 預估營收合計 */
  estimated: number;
  /** 其中已核准的金額 */
  approved: number;
  /** 其中審核中的金額 */
  pending: number;
};
export type RoomStatResponse = {
  /** 場地 id */
  roomId: number;
  /** 場地名稱 */
  roomTitle: string;
  /** 期間內的有效預約筆數 */
  bookingCount: number;
};
export type TimeSlotStatResponse = {
  /** 時段 */
  timeSlot: "morning" | "afternoon" | "night";
  /** 期間內此時段的有效預約筆數 */
  bookingCount: number;
};
export type DashboardStatsResponse = {
  /** 統計起始日（含），格式 `yyyy-MM-dd` */
  from: string;
  /** 統計結束日（含），格式 `yyyy-MM-dd` */
  to: string;
  /** 期間內有效預約的筆數 */
  bookings: BookingTotalsResponse;
  /** 期間內的預估營收 */
  revenue: RevenueResponse;
  /** 各場地預約數，含 0 筆的場地。依筆數由多到少，同數依場地 id。 */
  rooms: RoomStatResponse[];
  /** 各時段熱門度。固定三筆，順序 morning、afternoon、night。 */
  timeSlots: TimeSlotStatResponse[];
};
export type ApiResponseDashboardStatsResponse = {
  /** 成功與否。前端的第一個判斷點。 */
  success: boolean;
  /** 成功時的資料本體。失敗時、或成功但無資料可回時不會出現。 */
  data?: DashboardStatsResponse;
  /** 分頁資訊。只有列表型端點會帶。 */
  pagination?: PaginationResponse;
  /** 中文訊息，可直接顯示給使用者。失敗時一定有。 */
  message?: string;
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
