import type { CSSProperties } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { currentMonthRange, isRangeInvalid, type DateRange } from "../utils";

type Props = { range: DateRange; onChange: (range: DateRange) => void };

const inputStyle: CSSProperties = {
  height: 34, padding: "0 10px", border: "1px solid var(--border)", borderRadius: 7,
  fontSize: 13, fontFamily: "var(--font-sans)", background: "var(--surface)", color: "var(--text)",
};

// 手機：兩個日期各佔一半寬，文字在輸入框上方；桌機：文字與輸入框同一行
const labelSx = {
  display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "stretch", sm: "center" },
  gap: { xs: 0.5, sm: 0.75 }, minWidth: 0,
  fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-sans)",
} as const;

const dateInputStyle: CSSProperties = { ...inputStyle, minWidth: 0, width: "100%", boxSizing: "border-box" };

const DateRangeFilter = ({ range, onChange }: Props) => {
  const thisMonth = currentMonthRange();
  const isCurrentMonth = range.from === thisMonth.from && range.to === thisMonth.to;

  return (
    <Box>
      <Box
        sx={{
          display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          flexWrap: "wrap", alignItems: { xs: "end", sm: "center" }, gap: 1.25,
        }}
      >
        <Box component="label" sx={labelSx}>
          起始日期
          <input type="date" value={range.from} onChange={(e) => onChange({ ...range, from: e.target.value })} style={dateInputStyle} />
        </Box>
        <Box component="label" sx={labelSx}>
          結束日期
          <input type="date" value={range.to} onChange={(e) => onChange({ ...range, to: e.target.value })} style={dateInputStyle} />
        </Box>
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
