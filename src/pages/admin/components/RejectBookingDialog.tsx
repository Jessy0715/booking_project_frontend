import {
  Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField,
} from "@mui/material";

const REJECT_REASON_MAX_LENGTH = 500;

interface RejectBookingDialogProps {
  isOpen: boolean;
  reason: string;
  errorMessage: string;
  isLoading: boolean;
  onReasonChange: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

const RejectBookingDialog = ({
  isOpen, reason, errorMessage, isLoading, onReasonChange, onClose, onConfirm,
}: RejectBookingDialogProps) => (
  <Dialog
    open={isOpen}
    onClose={isLoading ? undefined : onClose}
    fullWidth
    maxWidth="xs"
    aria-labelledby="reject-booking-title"
    aria-describedby="reject-booking-desc"
  >
    <DialogTitle id="reject-booking-title" sx={{ fontFamily: "var(--font-serif)" }}>
      拒絕預約
    </DialogTitle>
    <DialogContent>
      <DialogContentText id="reject-booking-desc" sx={{ mb: 2 }}>
        確定要拒絕這筆預約？拒絕後無法復原，原因會顯示給預約人。
      </DialogContentText>
      <TextField
        label="拒絕原因"
        value={reason}
        onChange={(e) => onReasonChange(e.target.value)}
        required
        autoFocus
        fullWidth
        multiline
        minRows={3}
        disabled={isLoading}
        error={Boolean(errorMessage)}
        helperText={errorMessage || `${reason.length}/${REJECT_REASON_MAX_LENGTH}`}
        inputProps={{ maxLength: REJECT_REASON_MAX_LENGTH }}
      />
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button onClick={onClose} disabled={isLoading} sx={{ color: "var(--text-secondary)" }}>
        取消
      </Button>
      <Button onClick={onConfirm} disabled={isLoading} variant="contained" color="error" disableElevation>
        {isLoading ? "送出中…" : "確認拒絕"}
      </Button>
    </DialogActions>
  </Dialog>
);

export default RejectBookingDialog;
