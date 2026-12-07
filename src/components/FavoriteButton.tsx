type Props = {
  title: string;
  isFavorite: boolean;
  isDisabled: boolean;
  onToggle: () => void;
};

/** 場地卡片的愛心按鈕（場地列表與我的收藏共用） */
const FavoriteButton = ({ title, isFavorite, isDisabled, onToggle }: Props) => (
  <button
    type="button"
    onClick={onToggle}
    disabled={isDisabled}
    aria-pressed={isFavorite}
    aria-label={isFavorite ? `取消收藏 ${title}` : `收藏 ${title}`}
    style={{
      flexShrink: 0, width: 36, height: 36, borderRadius: "50%",
      border: "1px solid var(--border)", background: "var(--surface)",
      color: isFavorite ? "var(--accent)" : "var(--text-muted)",
      fontSize: 18, lineHeight: 1, cursor: isDisabled ? "not-allowed" : "pointer",
      opacity: isDisabled ? 0.5 : 1, transition: "color 0.15s, border-color 0.15s",
    }}
  >
    {isFavorite ? "♥" : "♡"}
  </button>
);

export default FavoriteButton;
