import { useState } from "react";
import { Box, Button, CircularProgress, Popover, Typography } from "@mui/material";
import dayjs from "dayjs";
import CalendarActions from "@/components/calendarActions/CalendarActions";
import { useNotifications, type NotificationItem } from "@/hooks/useNotifications";

const textSx = { fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text)" } as const;

const NotificationRow = ({
  item,
  disabled,
  onRead,
}: {
  item: NotificationItem;
  disabled: boolean;
  onRead: (id: number) => void;
}) => (
  <Box component="li" sx={{ listStyle: "none", p: 1.5, borderBottom: "1px solid var(--border-light)" }}>
    <Box
      component="button"
      type="button"
      disabled={disabled && !item.read}
      onClick={() => {
        if (!item.read) onRead(item.id);
      }}
      aria-label={`${item.read ? "" : "未讀："}${item.message}`}
      sx={{
        all: "unset",
        display: "block",
        width: "100%",
        boxSizing: "border-box",
        cursor: item.read ? "default" : "pointer",
        "&:focus-visible": { outline: "2px solid var(--accent)" },
      }}
    >
      <Typography sx={{ ...textSx, fontWeight: item.read ? 400 : 600, display: "flex", gap: 1 }}>
        {!item.read && (
          <Box
            component="span"
            aria-hidden
            sx={{ mt: "6px", width: 8, height: 8, flexShrink: 0, borderRadius: "50%", background: "var(--accent)" }}
          />
        )}
        <span>{item.message}</span>
      </Typography>
      <Typography sx={{ ...textSx, fontSize: 11, color: "var(--text-secondary)", mt: 0.5 }}>
        {dayjs(item.createdAt).format("MM/DD HH:mm")}
      </Typography>
    </Box>
    {item.type === "booking_approved" && (
      <Box sx={{ mt: 1 }}>
        <CalendarActions bookingId={item.bookingId} googleCalendarUrl={item.googleCalendarUrl} />
      </Box>
    )}
  </Box>
);

/** Header 鈴鐺：未讀數徽章 + 通知下拉清單。未登入不顯示。 */
const NotificationBell = () => {
  const {
    isLoggedIn,
    notifications,
    unreadCount,
    isLoading,
    isError,
    refetch,
    isMarking,
    actionError,
    handleMarkRead,
    handleMarkAllRead,
  } = useNotifications();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  if (!isLoggedIn) return null;

  return (
    <>
      <Box
        component="button"
        type="button"
        onClick={(e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget)}
        aria-label={unreadCount > 0 ? `通知，${unreadCount} 則未讀` : "通知"}
        aria-haspopup="dialog"
        sx={{
          position: "relative",
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: "7px",
          width: 36,
          height: 36,
          cursor: "pointer",
          color: "var(--text-secondary)",
          fontSize: 16,
          "&:hover": { borderColor: "var(--accent)", color: "var(--accent)" },
        }}
      >
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", margin: "0 auto" }}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {unreadCount > 0 && (
          <Box
            component="span"
            aria-hidden
            sx={{
              position: "absolute",
              top: -6,
              right: -6,
              minWidth: 18,
              height: 18,
              px: "4px",
              boxSizing: "border-box",
              borderRadius: 9,
              background: "var(--accent)",
              color: "var(--surface)",
              fontSize: 11,
              lineHeight: "18px",
              fontFamily: "var(--font-sans)",
            }}
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </Box>
        )}
      </Box>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            role: "dialog",
            "aria-label": "通知",
            sx: {
              mt: 1,
              width: 360,
              maxWidth: "calc(100vw - 24px)",
              maxHeight: "70vh",
              background: "var(--surface)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--r)",
              boxShadow: "var(--shadow-md)",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 1.5, borderBottom: "1px solid var(--border-light)" }}>
          <Typography sx={{ ...textSx, fontWeight: 600 }}>通知</Typography>
          <Button
            size="small"
            onClick={handleMarkAllRead}
            disabled={isMarking || unreadCount === 0}
            sx={{ textTransform: "none", fontSize: 12, minHeight: 32, color: "var(--accent)" }}
          >
            全部標為已讀
          </Button>
        </Box>
        {actionError && (
          <Typography role="alert" sx={{ ...textSx, fontSize: 12, color: "var(--accent)", p: 1.5 }}>
            {actionError}
          </Typography>
        )}
        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
            <CircularProgress size={22} aria-label="載入中" />
          </Box>
        )}
        {isError && !isLoading && (
          <Box sx={{ p: 2 }}>
            <Typography role="alert" sx={textSx}>
              通知載入失敗
            </Typography>
            <Button size="small" onClick={refetch} sx={{ textTransform: "none", minHeight: 32 }}>
              重試
            </Button>
          </Box>
        )}
        {!isLoading && !isError && notifications.length === 0 && (
          <Typography sx={{ ...textSx, color: "var(--text-secondary)", p: 3, textAlign: "center" }}>
            目前沒有通知
          </Typography>
        )}
        {!isLoading && !isError && notifications.length > 0 && (
          <Box component="ul" sx={{ m: 0, p: 0 }}>
            {notifications.map((item) => (
              <NotificationRow key={item.id} item={item} disabled={isMarking} onRead={handleMarkRead} />
            ))}
          </Box>
        )}
      </Popover>
    </>
  );
};

export default NotificationBell;
