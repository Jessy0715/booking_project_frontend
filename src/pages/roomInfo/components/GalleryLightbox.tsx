import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useBreakpoint } from "@/hooks/useBreakpoint";

type Props = {
  images: string[];
  title: string;
  startIndex: number;
  onClose: () => void;
};

const SWIPE_THRESHOLD = 50;

const navButtonSx = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  color: "common.white",
  bgcolor: "rgba(0, 0, 0, 0.35)",
  "&:hover": { bgcolor: "rgba(0, 0, 0, 0.55)" },
} as const;

/** 燈箱：放大看場地照片。左右鍵、按鈕、手機左右滑都能切換，Esc 或關閉鈕離開。 */
const GalleryLightbox = ({ images, title, startIndex, onClose }: Props) => {
  const { isMobile } = useBreakpoint();
  const [index, setIndex] = useState(startIndex);
  const touchStartX = useRef<number | null>(null);
  const hasMultiple = images.length > 1;

  const showPrev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const showNext = () => setIndex((i) => (i + 1) % images.length);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (deltaX > SWIPE_THRESHOLD) showPrev();
    if (deltaX < -SWIPE_THRESHOLD) showNext();
  };

  return (
    <Dialog
      open
      onClose={onClose}
      fullScreen={isMobile}
      maxWidth="lg"
      onKeyDown={handleKeyDown}
      PaperProps={{ "aria-label": `${title} 相簿`, sx: { bgcolor: "transparent", boxShadow: "none", m: isMobile ? 0 : 2, overflow: "hidden" } }}
      BackdropProps={{ sx: { bgcolor: "rgba(0, 0, 0, 0.88)" } }}
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
          width: isMobile ? "100vw" : "min(90vw, 1100px)", height: isMobile ? "100vh" : "80vh",
        }}
      >
        <img
          src={images[index]}
          alt={`${title} 照片 ${index + 1}`}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", userSelect: "none" }}
          draggable={false}
        />

        <IconButton aria-label="關閉" onClick={onClose} sx={{ ...navButtonSx, top: 12, right: 12, transform: "none" }}>
          <CloseIcon />
        </IconButton>

        {hasMultiple && (
          <>
            <IconButton aria-label="上一張" onClick={showPrev} sx={{ ...navButtonSx, left: 12 }}>
              <ChevronLeftIcon />
            </IconButton>
            <IconButton aria-label="下一張" onClick={showNext} sx={{ ...navButtonSx, right: 12 }}>
              <ChevronRightIcon />
            </IconButton>
            <span style={{
              position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)",
              color: "white", fontSize: 13, fontFamily: "var(--font-sans)", letterSpacing: "0.08em",
            }}>
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>
    </Dialog>
  );
};

export default GalleryLightbox;
