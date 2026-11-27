type Props = {
  /** 目前頁碼，從 1 開始 */
  page: number;
  totalPages: number;
  total: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
};

const ROWS_PER_PAGE_OPTIONS = [5, 10, 25];
const PAGE_WINDOW = 2;

const BookingPagination = ({ page, totalPages, total, rowsPerPage, onPageChange, onRowsPerPageChange }: Props) => {
  const firstRow = (page - 1) * rowsPerPage + 1;
  const lastRow = Math.min(page * rowsPerPage, total);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter((n) => Math.abs(n - page) <= PAGE_WINDOW);

  return (
    <nav
      aria-label="預約列表分頁"
      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 20, fontSize: 12, color: "var(--text-muted)" }}
    >
      <span>
        共 {total} 筆，第 {firstRow}–{lastRow} 筆
      </span>
      <div style={{ display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap" }}>
        <label style={{ display: "inline-flex", alignItems: "center", marginRight: 8 }}>
          每頁：
          <select
            value={rowsPerPage}
            onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
            style={{ border: "1px solid var(--border)", borderRadius: 6, padding: "3px 6px", fontSize: 12, fontFamily: "var(--font-sans)", background: "var(--surface)", color: "var(--text)", marginLeft: 4 }}
          >
            {ROWS_PER_PAGE_OPTIONS.map((n) => <option key={n} value={n}>{n} 筆</option>)}
          </select>
        </label>
        <button type="button" className="pg-btn" aria-label="第一頁" disabled={page <= 1} onClick={() => onPageChange(1)}>«</button>
        <button type="button" className="pg-btn" aria-label="上一頁" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>‹</button>
        {pageNumbers.map((n) => (
          <button
            type="button"
            key={n}
            className={`pg-btn${n === page ? " active" : ""}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onPageChange(n)}
          >
            {n}
          </button>
        ))}
        <button type="button" className="pg-btn" aria-label="下一頁" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>›</button>
        <button type="button" className="pg-btn" aria-label="最後一頁" disabled={page >= totalPages} onClick={() => onPageChange(totalPages)}>»</button>
      </div>
    </nav>
  );
};

export default BookingPagination;
