import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogTitle, IconButton, Tooltip } from "@mui/material";
import { useListReviewsQuery } from "@/services/bookingApi.generated";
import "@/services/reviewTags";
import type { ReviewResponse } from "@/types/review.types";

export type ReviewSort = "latest" | "highest" | "lowest";

const SORT_OPTIONS: { key: ReviewSort; label: string }[] = [
  { key: "latest", label: "最新" },
  { key: "highest", label: "最高" },
  { key: "lowest", label: "最低" },
];

/** 最新：時間新到舊；最高／最低：依星數排序，同星數再以時間新到舊 */
export const sortReviews = (reviews: ReviewResponse[], sort: ReviewSort): ReviewResponse[] => {
  const byLatest = (a: ReviewResponse, b: ReviewResponse) => b.createdAt.localeCompare(a.createdAt);
  return [...reviews].sort((a, b) => {
    if (sort === "highest" && a.rating !== b.rating) return b.rating - a.rating;
    if (sort === "lowest" && a.rating !== b.rating) return a.rating - b.rating;
    return byLatest(a, b);
  });
};

const Stars = ({ rating }: { rating: number }) => (
  <span role="img" aria-label={`${rating} 顆星`} style={{ color: "var(--accent)", letterSpacing: 1 }}>
    {"★".repeat(rating)}
    <span aria-hidden="true" style={{ color: "var(--border)" }}>{"★".repeat(Math.max(0, 5 - rating))}</span>
  </span>
);

const ReviewList = ({ roomId }: { roomId: number }) => {
  const { data, isLoading, isError, refetch } = useListReviewsQuery({ id: roomId });
  const [sort, setSort] = useState<ReviewSort>("latest");
  const reviews = useMemo(
    () => sortReviews((data?.data as unknown as ReviewResponse[] | undefined) ?? [], sort),
    [data, sort],
  );

  if (isLoading) {
    return <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>評價載入中…</div>;
  }
  if (isError) {
    return (
      <div role="alert" style={{ fontSize: 12.5, color: "oklch(0.42 0.14 15)" }}>
        評價載入失敗{" "}
        <button type="button" onClick={() => refetch()} style={{ border: "none", background: "none", color: "var(--accent)", cursor: "pointer", textDecoration: "underline", padding: 0 }}>
          重試
        </button>
      </div>
    );
  }
  if (reviews.length === 0) {
    return <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>還沒有人留下評價</div>;
  }
  return (
    <>
      <div role="group" aria-label="評價排序" style={{ display: "flex", gap: 6, marginBottom: 12 }}>
        {SORT_OPTIONS.map(({ key, label }) => {
          const isActive = sort === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSort(key)}
              style={{
                height: 30, padding: "0 14px", borderRadius: 15, cursor: "pointer",
                fontSize: 12, fontFamily: "var(--font-sans)",
                border: `1px solid ${isActive ? "var(--accent)" : "var(--border)"}`,
                background: isActive ? "var(--accent-light)" : "transparent",
                color: isActive ? "var(--accent)" : "var(--text-secondary)",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {reviews.map((r) => (
          <li key={r.id} style={{ borderTop: "1px solid var(--border-light)", paddingTop: 8 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12.5, flexWrap: "wrap" }}>
              <Stars rating={r.rating} />
              <span style={{ color: "var(--text)", fontWeight: 500 }}>{r.userName}</span>
              <span style={{ color: "var(--text-muted)", fontSize: 11 }}>{r.createdAt.slice(0, 10)}</span>
            </div>
            {r.comment && (
              <p style={{ margin: "4px 0 0", fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                {r.comment}
              </p>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

type Props = { roomId: number; title: string };

/** 場地卡片的評價按鈕（信件線條 icon），點開以跳窗顯示評價列表，可依最新／最高／最低排序 */
const RoomReviews = ({ roomId, title }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Tooltip title="查看評價" arrow>
        <IconButton
          aria-label={`查看 ${title} 的評價`}
          aria-haspopup="dialog"
          onClick={() => setIsOpen(true)}
          sx={{
            flexShrink: 0, width: 36, height: 36,
            border: "1px solid var(--border)", background: "var(--surface)",
            color: "var(--text-muted)",
            "&:hover": { color: "var(--accent)", borderColor: "var(--accent)", background: "var(--surface)" },
          }}
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </IconButton>
      </Tooltip>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        maxWidth="sm"
        fullWidth
        aria-labelledby={`room-reviews-title-${roomId}`}
        PaperProps={{ sx: { background: "var(--surface)", color: "var(--text)" } }}
      >
        <DialogTitle sx={{ fontFamily: "var(--font-serif)", fontSize: 16, pr: 6 }}>
          {title} 的評價
        </DialogTitle>
        <IconButton
          aria-label="關閉"
          onClick={() => setIsOpen(false)}
          size="small"
          sx={{ position: "absolute", top: 12, right: 12, color: "var(--text-muted)" }}
        >
          ×
        </IconButton>
        <DialogContent>
          {isOpen && <ReviewList roomId={roomId} />}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RoomReviews;
