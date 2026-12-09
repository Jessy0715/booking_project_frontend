import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Rating, TextField } from "@mui/material";
import { useCreateReviewMutation } from "@/services/bookingApi.generated";
import "@/services/reviewTags";

const MAX_COMMENT_LENGTH = 500;

type Props = {
  bookingId: number;
  roomTitle: string;
  onClose: () => void;
  onSubmitted: () => void;
};

/** 評價表單：星等 1–5 必填、留言選填；錯誤顯示後端 message。掛載時才會開啟，關閉即卸載。 */
const ReviewDialog = ({ bookingId, roomTitle, onClose, onSubmitted }: Props) => {
  const [createReview, { isLoading }] = useCreateReviewMutation();
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async () => {
    if (!rating || isLoading) return;
    setErrorMessage("");
    try {
      await createReview({
        id: bookingId,
        reviewCreateRequest: { rating, comment: comment.trim() || undefined },
      }).unwrap();
      onSubmitted();
    } catch (err) {
      const message = (err as { data?: { message?: string } })?.data?.message;
      setErrorMessage(message || "評價送出失敗，請稍後再試");
    }
  };

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={isLoading ? undefined : onClose}
      aria-labelledby="review-dialog-title"
    >
      <DialogTitle id="review-dialog-title" sx={{ fontFamily: "var(--font-serif)" }}>
        評價「{roomTitle}」
      </DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
        <div>
          <div id="review-rating-label" style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>
            星等（必填）
          </div>
          <Rating
            name="review-rating"
            value={rating}
            size="large"
            disabled={isLoading}
            onChange={(_, value) => setRating(value)}
            aria-labelledby="review-rating-label"
          />
        </div>
        <TextField
          label="評語（選填）"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          multiline
          minRows={3}
          disabled={isLoading}
          inputProps={{ maxLength: MAX_COMMENT_LENGTH }}
          helperText={`${comment.length} / ${MAX_COMMENT_LENGTH}`}
        />
        {errorMessage && (
          <div role="alert" style={{ fontSize: 13, color: "oklch(0.42 0.14 15)" }}>
            {errorMessage}
          </div>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={isLoading} sx={{ color: "var(--text-secondary)" }}>
          取消
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !rating}
          variant="contained"
          disableElevation
          sx={{ background: "var(--accent)", "&:hover": { background: "var(--accent-hover)" } }}
        >
          {isLoading ? "送出中…" : "送出評價"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReviewDialog;
