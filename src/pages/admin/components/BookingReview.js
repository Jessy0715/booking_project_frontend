import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useBookingReview } from "./useBookingReview";
import { useRejectBooking } from "./useRejectBooking";
import RejectBookingDialog from "./RejectBookingDialog";
import BookingFilters from "./BookingFilters";
import BookingPagination from "./BookingPagination";

const TIME_SLOT_LABEL = { morning: "上午", afternoon: "下午", night: "晚上" };

const STATUS_CONFIG = {
  pending:  { text: "審核中", color: "oklch(0.52 0.12 55)",  bg: "oklch(0.96 0.04 75)",  border: "oklch(0.80 0.08 55)" },
  approved: { text: "已核准", color: "oklch(0.42 0.1 145)",  bg: "oklch(0.95 0.04 145)", border: "oklch(0.72 0.08 145)" },
  rejected: { text: "已拒絕", color: "oklch(0.42 0.14 15)",  bg: "oklch(0.97 0.03 15)",  border: "oklch(0.76 0.1 15)" },
};

const COLUMNS = [
  { key: "roomTitle", label: "場地" },
  { key: "date",      label: "日期" },
  { key: "timeSlot",  label: "時段" },
  { key: "userName",  label: "預約人" },
  { key: null,        label: "事由" },
  { key: "status",    label: "狀態" },
  { key: null,        label: "操作" },
];

const StatusBadge = ({ status }) => {
  const c = STATUS_CONFIG[status] || {};
  return (
    <span style={{
      fontSize: 11, padding: "3px 9px", borderRadius: 20, fontWeight: 500,
      color: c.color, background: c.bg, border: `1px solid ${c.border}`,
      fontFamily: "var(--font-sans)", whiteSpace: "nowrap",
    }}>
      {c.text || status}
    </span>
  );
};

// 預約審核分頁。roomKeyword 由父層提供（與場地管理共用，場地下拉選項來源不變）。
const BookingReview = ({ roomKeyword }) => {
  const { isMobile } = useBreakpoint();
  const {
    rooms, isBookingsLoading, bookingsError, processedBookings, pagedBookings,
    filters, handleFilterChange, handleClearFilters,
    sort, handleSort,
    page, setPage, rowsPerPage, handleRowsPerPageChange, totalPages,
    handleApprove, isApproving,
  } = useBookingReview({ roomKeyword });
  const rejection = useRejectBooking();

  const hasFilter = Object.values(filters).some(Boolean);

  return (
    <div className="page-enter">
      <BookingFilters
        filters={filters}
        rooms={rooms}
        onFilterChange={handleFilterChange}
        onClear={handleClearFilters}
      />

      {/* Table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border-light)", borderRadius: "var(--r)", overflow: isMobile ? "auto" : "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-sans)", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--border)" }}>
              {COLUMNS.map(({ key, label }) => (
                <th
                  key={label}
                  style={{ padding: "12px 16px", textAlign: "left", fontWeight: 500, fontSize: 12, color: "var(--text-secondary)", letterSpacing: "0.04em", whiteSpace: "nowrap", userSelect: "none" }}
                >
                  {key ? (
                    <span
                      style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 2 }}
                      onClick={() => handleSort(key)}
                    >
                      {label}
                      <span style={{ color: sort.field === key ? "var(--accent)" : "var(--text-muted)", fontSize: 11 }}>
                        {sort.field === key ? (sort.direction === "asc" ? " ↑" : " ↓") : " ⇅"}
                      </span>
                    </span>
                  ) : label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pagedBookings.map((b) => (
              <tr
                key={b.id}
                style={{ borderBottom: "1px solid var(--border-light)", transition: "background 0.1s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <td style={{ padding: "12px 16px", color: "var(--text)" }}>{b.roomTitle || "—"}</td>
                <td style={{ padding: "12px 16px", color: "var(--text)", whiteSpace: "nowrap" }}>{b.date}</td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{TIME_SLOT_LABEL[b.timeSlot]}</span>
                </td>
                <td style={{ padding: "12px 16px", color: "var(--text)" }}>{b.userName || "—"}</td>
                <td style={{ padding: "12px 16px", color: "var(--text-secondary)", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {b.reason || "—"}
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <StatusBadge status={b.status} />
                </td>
                <td style={{ padding: "12px 16px" }}>
                  {b.status === "pending" ? (
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        onClick={() => handleApprove(b.id)}
                        disabled={isApproving}
                        style={{ padding: "5px 12px", background: "var(--green-bg)", border: "1px solid var(--green)", borderRadius: 6, fontSize: 12, color: "var(--green)", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: 500, transition: "all 0.1s" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "oklch(0.90 0.06 145)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "var(--green-bg)"; }}
                      >
                        核准
                      </button>
                      <button
                        onClick={() => rejection.handleOpen(b.id)}
                        disabled={isApproving}
                        style={{ padding: "5px 12px", background: "oklch(0.97 0.03 15)", border: "1px solid oklch(0.78 0.1 15)", borderRadius: 6, fontSize: 12, color: "oklch(0.42 0.14 15)", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: 500, transition: "all 0.1s" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "oklch(0.93 0.05 15)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "oklch(0.97 0.03 15)"; }}
                      >
                        拒絕
                      </button>
                    </div>
                  ) : (
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>已審核</span>
                  )}
                </td>
              </tr>
            ))}
            {bookingsError && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "48px 0", color: "oklch(0.50 0.14 15)", fontSize: 13 }}>
                  預約資料載入失敗，請重新整理頁面
                </td>
              </tr>
            )}
            {isBookingsLoading && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "48px 0", color: "var(--text-muted)", fontSize: 13 }}>
                  載入中…
                </td>
              </tr>
            )}
            {!isBookingsLoading && !bookingsError && processedBookings.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "48px 0", color: "var(--text-muted)", fontSize: 13 }}>
                  {hasFilter ? "查無符合的預約紀錄" : "目前無預約申請"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {processedBookings.length > 0 && (
        <BookingPagination
          page={page}
          totalPages={totalPages}
          total={processedBookings.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setPage}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      )}

      <RejectBookingDialog
        isOpen={rejection.isOpen}
        reason={rejection.reason}
        errorMessage={rejection.errorMessage}
        isLoading={rejection.isRejecting}
        onReasonChange={rejection.handleReasonChange}
        onClose={rejection.handleClose}
        onConfirm={rejection.handleConfirm}
      />
    </div>
  );
};

export default BookingReview;
