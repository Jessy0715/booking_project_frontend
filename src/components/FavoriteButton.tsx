import { HeartFilled, HeartOutlined } from "@ant-design/icons";

type Props = {
  title: string;
  isFavorite: boolean;
  isDisabled: boolean;
  onToggle: () => void;
};

/** 場地卡片的愛心按鈕（場地列表與我的收藏共用）；提示用原生 title，與深色模式切換按鈕一致 */
const FavoriteButton = ({ title, isFavorite, isDisabled, onToggle }: Props) => (
  <button
    title={isFavorite ? "取消收藏" : "加入收藏"}
    type="button"
    onClick={onToggle}
    disabled={isDisabled}
    aria-pressed={isFavorite}
    aria-label={isFavorite ? `取消收藏 ${title}` : `收藏 ${title}`}
    style={{
      flexShrink: 0, width: 36, height: 36, borderRadius: "50%",
      border: "1px solid var(--border)", background: "var(--surface)",
      color: isFavorite ? "var(--accent)" : "var(--text-muted)",
      fontSize: 17, lineHeight: 1,
      display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: isDisabled ? "not-allowed" : "pointer",
      opacity: isDisabled ? 0.5 : 1, transition: "color 0.15s, border-color 0.15s",
    }}
  >
    {isFavorite ? <HeartFilled aria-hidden /> : <HeartOutlined aria-hidden />}
  </button>
);

export default FavoriteButton;
