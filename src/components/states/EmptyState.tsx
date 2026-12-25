import type { ReactNode } from "react";
import { Box, Button } from "@mui/material";

interface EmptyStateAction {
  label: string;
  onClick: () => void;
  /** primary 為實心主按鈕，link 為底線文字按鈕 */
  variant?: "primary" | "link";
}

interface EmptyStateProps {
  message: ReactNode;
  icon?: string;
  action?: EmptyStateAction;
  /** 放在表格等已有外框的容器內時，不再畫卡片外框 */
  isBare?: boolean;
}

const ACTION_SX = {
  primary: {
    mt: 2, px: 2.5, fontSize: 13, color: "var(--surface)", background: "var(--accent)",
    "&:hover": { background: "var(--accent-hover)" },
  },
  link: {
    mt: 1.5, fontSize: 12, color: "var(--accent)", textDecoration: "underline",
    "&:hover": { textDecoration: "underline" },
  },
};

const CARD_SX = {
  background: "var(--surface)",
  border: "1px solid var(--border-light)",
  borderRadius: "var(--r)",
};

const EmptyState = ({ message, icon, action, isBare = false }: EmptyStateProps) => (
  <Box sx={{ textAlign: "center", py: "52px", px: 2, color: "var(--text-muted)", fontSize: 13, ...(isBare ? {} : CARD_SX) }}>
    {icon && (
      <Box aria-hidden="true" sx={{ fontSize: 30, mb: 1.5, opacity: 0.4 }}>{icon}</Box>
    )}
    <div>{message}</div>
    {action && (
      <Button type="button" disableElevation onClick={action.onClick} sx={ACTION_SX[action.variant ?? "primary"]}>
        {action.label}
      </Button>
    )}
  </Box>
);

export default EmptyState;
