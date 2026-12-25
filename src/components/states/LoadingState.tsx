import type { ReactNode } from "react";

interface LoadingStateProps {
  /** 沒有 children 時顯示的文字；有 children 時只當作無障礙標籤 */
  label?: string;
  /** 自訂的載入畫面，例如骨架或轉圈 */
  children?: ReactNode;
}

const LoadingState = ({ label = "載入中…", children }: LoadingStateProps) => {
  if (children) {
    return <div role="status" aria-label={label}>{children}</div>;
  }
  return (
    <div
      role="status"
      style={{ textAlign: "center", padding: "52px 16px", color: "var(--text-muted)", fontSize: 13 }}
    >
      {label}
    </div>
  );
};

export default LoadingState;
