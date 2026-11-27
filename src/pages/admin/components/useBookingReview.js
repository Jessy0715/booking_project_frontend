import { useState, useMemo } from "react";
import { message as antdMsg } from "antd";
import {
  useSearchRoomsQuery,
  useSearchBookingsQuery,
  useReviewBookingMutation,
} from "@/services/bookingApi.generated";
import "@/services/bookingTags";
import { EMPTY_BOOKING_FILTERS, filterBookings } from "@/utils/bookingFilters";

const TIME_SLOT_ORDER = { morning: 0, afternoon: 1, night: 2 };
const STATUS_ORDER    = { pending: 0, approved: 1, rejected: 2 };

// 預約審核的資料與狀態。場地下拉的選項與場地管理共用同一個搜尋關鍵字（行為與拆分前相同）。
export const useBookingReview = ({ roomKeyword }) => {
  const [filters, setFilters]             = useState(EMPTY_BOOKING_FILTERS);
  const [sort, setSort]                   = useState({ field: "date", direction: "asc" });
  const [page, setPage]                   = useState(1); // 從 1 開始，與契約的分頁慣例一致
  const [rowsPerPage, setRowsPerPage]     = useState(10);

  const { data: roomsData } = useSearchRoomsQuery({ keyword: roomKeyword || undefined, pageSize: 100 });
  const rooms = roomsData?.data ?? [];

  const { data: bookingsData, isLoading: isBookingsLoading, isError: bookingsError } =
    useSearchBookingsQuery({});

  const [reviewBookingApi, { isLoading: isApproving }] = useReviewBookingMutation();

  const processedBookings = useMemo(() => {
    const bookings = (bookingsData?.data ?? []).map((b) => ({ ...b, status: b.status?.toLowerCase() }));
    const filtered = filterBookings(bookings, filters);
    const { field, direction } = sort;
    return [...filtered].sort((a, b) => {
      let va, vb;
      if (field === "timeSlot") { va = TIME_SLOT_ORDER[a.timeSlot] ?? 99; vb = TIME_SLOT_ORDER[b.timeSlot] ?? 99; }
      else if (field === "status") { va = STATUS_ORDER[a.status] ?? 99; vb = STATUS_ORDER[b.status] ?? 99; }
      else { va = (a[field] || "").toString(); vb = (b[field] || "").toString(); }
      if (va < vb) return direction === "asc" ? -1 : 1;
      if (va > vb) return direction === "asc" ?  1 : -1;
      return 0;
    });
  }, [bookingsData, filters, sort]);

  const handleSort = (field) => {
    setSort((prev) =>
      prev.field === field
        ? { field, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { field, direction: "asc" }
    );
    setPage(1);
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1);
  };
  const handleClearFilters = () => { setFilters(EMPTY_BOOKING_FILTERS); setPage(1); };
  const handleRowsPerPageChange = (value) => { setRowsPerPage(value); setPage(1); };

  const handleApprove = async (id) => {
    try {
      await reviewBookingApi({ id, bookingReviewRequest: { status: "approved" } }).unwrap();
      antdMsg.success("已核准");
    } catch (err) {
      antdMsg.error(err?.data?.message || "操作失敗");
    }
  };

  const totalPages    = Math.ceil(processedBookings.length / rowsPerPage) || 1;
  // 審核後筆數可能變少（例如篩「審核中」時核准掉最後一頁），頁碼不可超出總頁數
  const currentPage   = Math.min(page, totalPages);
  const pagedBookings = processedBookings.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return {
    rooms, isBookingsLoading, bookingsError, processedBookings, pagedBookings,
    filters, handleFilterChange, handleClearFilters,
    sort, handleSort,
    page: currentPage, setPage, rowsPerPage, handleRowsPerPageChange, totalPages,
    handleApprove, isApproving,
  };
};
