import type { CSSProperties } from "react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { isDateRangeInvalid, type BookingFilterValues } from "@/utils/bookingFilters";

type Props = {
  filters: BookingFilterValues;
  rooms: { id?: number; title?: string }[];
  onFilterChange: (name: keyof BookingFilterValues, value: string) => void;
  onClear: () => void;
};

const controlStyle = (hasValue: boolean, minWidth: number): CSSProperties => ({
  height: 34, padding: "0 10px", border: "1px solid var(--border)", borderRadius: 7,
  fontSize: 13, fontFamily: "var(--font-sans)", background: "var(--surface)",
  color: hasValue ? "var(--text)" : "var(--text-muted)", minWidth, maxWidth: "100%",
});

const dateLabelStyle: CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 6,
  fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-sans)",
};

const BookingFilters = ({ filters, rooms, onFilterChange, onClear }: Props) => {
  const hasFilter = Object.values(filters).some(Boolean);
  const { isMobile } = useBreakpoint();

  // 手機版改用彈性寬度：固定的 minWidth 相加會超過 390px
  const selectStyle = (hasValue: boolean, minWidth: number, mobileFlex: string): CSSProperties =>
    isMobile
      ? { ...controlStyle(hasValue, 0), flex: mobileFlex }
      : controlStyle(hasValue, minWidth);
  const dateFieldStyle: CSSProperties = isMobile ? { ...dateLabelStyle, flex: "1 1 100%" } : dateLabelStyle;
  const dateInputStyle = (hasValue: boolean): CSSProperties =>
    isMobile ? { ...controlStyle(hasValue, 0), flex: 1 } : controlStyle(hasValue, 140);

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <select
          aria-label="場地"
          value={filters.roomId}
          onChange={(e) => onFilterChange("roomId", e.target.value)}
          style={selectStyle(Boolean(filters.roomId), 160, "1 1 100%")}
        >
          <option value="">全部場地</option>
          {rooms.map((r) => <option key={r.id} value={String(r.id)}>{r.title}</option>)}
        </select>
        <select
          aria-label="時段"
          value={filters.timeSlot}
          onChange={(e) => onFilterChange("timeSlot", e.target.value)}
          style={selectStyle(Boolean(filters.timeSlot), 120, "1 1 0")}
        >
          <option value="">全部時段</option>
          <option value="morning">上午</option>
          <option value="afternoon">下午</option>
          <option value="night">晚上</option>
        </select>
        <select
          aria-label="狀態"
          value={filters.status}
          onChange={(e) => onFilterChange("status", e.target.value)}
          style={selectStyle(Boolean(filters.status), 120, "1 1 0")}
        >
          <option value="">全部狀態</option>
          <option value="pending">審核中</option>
          <option value="approved">已核准</option>
          <option value="rejected">已拒絕</option>
        </select>
        <label style={dateFieldStyle}>
          起始日期
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => onFilterChange("dateFrom", e.target.value)}
            style={dateInputStyle(Boolean(filters.dateFrom))}
          />
        </label>
        <label style={dateFieldStyle}>
          結束日期
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => onFilterChange("dateTo", e.target.value)}
            style={dateInputStyle(Boolean(filters.dateTo))}
          />
        </label>
        {hasFilter && (
          <button
            type="button"
            onClick={onClear}
            style={{ height: 34, padding: "0 14px", border: "1px solid var(--border)", borderRadius: 7, fontSize: 12, fontFamily: "var(--font-sans)", background: "transparent", color: "var(--text-muted)", cursor: "pointer" }}
          >
            清除篩選
          </button>
        )}
      </div>
      {isDateRangeInvalid(filters) && (
        <p role="alert" style={{ marginTop: 8, fontSize: 12, color: "var(--accent)", fontFamily: "var(--font-sans)" }}>
          起始日期不能晚於結束日期
        </p>
      )}
    </div>
  );
};

export default BookingFilters;
