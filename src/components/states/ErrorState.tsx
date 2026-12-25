import { Alert, Button, type SxProps, type Theme } from "@mui/material";

interface ErrorStateProps {
  message: string;
  /** 有傳入才顯示「重試」按鈕 */
  onRetry?: () => void;
  isRetrying?: boolean;
  sx?: SxProps<Theme>;
}

const ErrorState = ({ message, onRetry, isRetrying = false, sx }: ErrorStateProps) => (
  <Alert
    severity="error"
    sx={sx}
    action={
      onRetry ? (
        <Button color="inherit" size="small" disabled={isRetrying} onClick={() => onRetry()}>
          重試
        </Button>
      ) : undefined
    }
  >
    {message}
  </Alert>
);

export default ErrorState;
