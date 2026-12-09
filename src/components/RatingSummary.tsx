type Props = {
  averageRating?: number;
  reviewCount?: number;
};

/** 場地卡片的平均星等與則數；沒有評價時顯示「尚無評價」 */
const RatingSummary = ({ averageRating = 0, reviewCount = 0 }: Props) => {
  if (reviewCount <= 0) {
    return <span style={{ fontSize: 12, color: "var(--text-muted)" }}>尚無評價</span>;
  }
  return (
    <span
      role="img"
      aria-label={`平均 ${averageRating} 顆星，共 ${reviewCount} 則評價`}
      style={{ fontSize: 12.5, color: "var(--text-secondary)", display: "inline-flex", alignItems: "center", gap: 4 }}
    >
      <span aria-hidden="true" style={{ color: "var(--accent)" }}>★</span>
      <span aria-hidden="true" style={{ fontWeight: 500 }}>{averageRating.toFixed(1)}</span>
      <span aria-hidden="true" style={{ color: "var(--text-muted)" }}>（{reviewCount} 則）</span>
    </span>
  );
};

export default RatingSummary;
