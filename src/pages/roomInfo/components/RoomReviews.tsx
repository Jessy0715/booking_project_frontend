import { useState } from "react";
import { useListReviewsQuery } from "@/services/bookingApi.generated";
import "@/services/reviewTags";
import type { ReviewResponse } from "@/types/review.types";

const Stars = ({ rating }: { rating: number }) => (
  <span role="img" aria-label={`${rating} 顆星`} style={{ color: "var(--accent)", letterSpacing: 1 }}>
    {"★".repeat(rating)}
    <span aria-hidden="true" style={{ color: "var(--border)" }}>{"★".repeat(Math.max(0, 5 - rating))}</span>
  </span>
);

const ReviewList = ({ roomId }: { roomId: number }) => {
  const { data, isLoading, isError, refetch } = useListReviewsQuery({ id: roomId });
  const reviews = (data?.data as unknown as ReviewResponse[] | undefined) ?? [];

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
  );
};

type Props = { roomId: number };

/** 場地卡片上的評價區：展開才載入評價列表 */
const RoomReviews = ({ roomId }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ marginLeft: 14 }}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        style={{ border: "none", background: "none", padding: "4px 0", fontSize: 12, color: "var(--accent)", cursor: "pointer", fontFamily: "var(--font-sans)" }}
      >
        {isOpen ? "收合評價" : "查看評價"}
      </button>
      {isOpen && (
        <div style={{ marginTop: 6 }}>
          <ReviewList roomId={roomId} />
        </div>
      )}
    </div>
  );
};

export default RoomReviews;
