import type { CSSProperties } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { currentMonthRange, isRangeInvalid, type DateRange } from "../utils";

type Props = { range: DateRange; onChange: (range: DateRange) => void };

const inputStyle: CSSProperties = {
  height: 34, padding: "0 10px", border: "1px solid var(--border)", borderRadius: 7,
  fontSize: 13, fontFamily: "var(--font-sans)", background: "var(--surface)", color: "var(--text)",
};

const labelStyle: CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 6,
  fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-sans)",
};

const DateRangeFilter = ({ range, onChange }: Props) => {
  const thisMonth = currentMonthRange();
  const isCurrentMonth = range.from === thisMonth.from && range.to === thisMonth.to;

  return (
    <Box>
      <Box className="date-range-row" sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.25 }}>
        <label className="date-range-field" style={labelStyle}>
          起始日期
          <input type="date" value={range.from} onChange={(e) => onChange({ ...range, from: e.target.value })} style={inputStyle} />
        </label>
        <label className="date-range-field" style={labelStyle}>
          結束日期
          <input type="date" value={range.to} onChange={(e) => onChange({ ...range, to: e.target.value })} style={inputStyle} />
        </label>
        {!isCurrentMonth && (
          <button
            type="button"
            onClick={() => onChange(thisMonth)}
            className="date-range-reset"
            style={{ ...inputStyle, padding: "0 14px", fontSize: 12, background: "transparent", color: "var(--text-muted)", cursor: "pointer" }}
          >
            回到本月
          </button>
        )}
      </Box>
      {isRangeInvalid(range) && (
        <Typography role="alert" sx={{ mt: 1, fontSize: 12, color: "var(--accent)", fontFamily: "var(--font-sans)" }}>
          請選擇起始與結束日期，且起始日期不能晚於結束日期
        </Typography>
      )}
    </Box>
  );
};

export default DateRangeFilter;
