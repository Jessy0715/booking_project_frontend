import { useRef, useState } from "react";
import GalleryLightbox from "./GalleryLightbox";

type Props = {
  images: string[];
  title: string;
  width: number | string;
  height: number;
};

/**
 * 場地卡片的相簿：多張圖時可左右滑動（CSS scroll-snap，手機原生手勢），點圖開燈箱。
 * 目前後端每個場地只有一張圖，元件吃陣列，之後有多張圖可直接輪播。
 */
const RoomGallery = ({ images, title, width, height }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const hasMultiple = images.length > 1;

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    const track = trackRef.current;
    if (track && typeof track.scrollTo === "function") {
      track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
    }
  };

  const frameStyle = { width, height, flexShrink: 0, borderRadius: 8, overflow: "hidden" } as const;

  if (images.length === 0) {
    return (
      <div style={{
        ...frameStyle, background: "var(--bg)", color: "var(--text-muted)", fontSize: 12,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        尚無照片
      </div>
    );
  }

  return (
    <div style={{ ...frameStyle, position: "relative", background: "var(--bg)" }}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="room-gallery-track"
        style={{
          display: "flex", width: "100%", height: "100%",
          overflowX: hasMultiple ? "auto" : "hidden", scrollSnapType: "x mandatory",
        }}
      >
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-label={`放大檢視 ${title} 照片 ${index + 1}`}
            onClick={() => setLightboxIndex(index)}
            style={{
              flex: "0 0 100%", height: "100%", padding: 0, border: "none",
              background: "none", cursor: "zoom-in", scrollSnapAlign: "start",
            }}
          >
            <img
              src={src}
              alt={`${title} 照片 ${index + 1}`}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </button>
        ))}
      </div>

      {hasMultiple && (
        <div style={{
          position: "absolute", bottom: 8, left: 0, right: 0,
          display: "flex", justifyContent: "center", gap: 6,
        }}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`第 ${index + 1} 張`}
              aria-current={index === activeIndex}
              onClick={() => handleDotClick(index)}
              style={{
                width: 8, height: 8, padding: 0, border: "none", borderRadius: "50%", cursor: "pointer",
                background: "var(--surface)", opacity: index === activeIndex ? 0.95 : 0.5,
              }}
            />
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={images}
          title={title}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
};

export default RoomGallery;
