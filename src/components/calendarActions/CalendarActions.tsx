import { Box, Button, Typography } from "@mui/material";
import { useCalendarDownload } from "./useCalendarDownload";

type Props = {
  bookingId: number;
  googleCalendarUrl?: string | null;
};

const buttonSx = {
  minHeight: { xs: 44, sm: 32 },
  fontSize: 12,
  fontFamily: "var(--font-sans)",
  textTransform: "none",
  borderRadius: "var(--r)",
  color: "var(--text-secondary)",
  borderColor: "var(--border)",
  "&:hover": { color: "var(--accent)", borderColor: "var(--accent)", background: "var(--accent-light)" },
} as const;

const CalendarActions = ({ bookingId, googleCalendarUrl }: Props) => {
  const { handleDownload, isDownloading, errorMessage } = useCalendarDownload(bookingId);

  return (
    <Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        <Button variant="outlined" size="small" onClick={handleDownload} disabled={isDownloading} sx={buttonSx}>
          {isDownloading ? "下載中…" : "下載行事曆檔 (.ics)"}
        </Button>
        {googleCalendarUrl && (
          <Button
            variant="outlined"
            size="small"
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            sx={buttonSx}
          >
            加到 Google 日曆
          </Button>
        )}
      </Box>
      {errorMessage && (
        <Typography role="alert" sx={{ mt: 0.75, fontSize: 12, fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
          {errorMessage}
        </Typography>
      )}
    </Box>
  );
};

export default CalendarActions;
