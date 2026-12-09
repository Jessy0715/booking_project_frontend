import { useNavigate } from "react-router-dom";
import FavoriteButton from "@/components/FavoriteButton";
import RatingSummary from "@/components/RatingSummary";
import type { RoomResponse } from "@/services/bookingApi.generated";

type Props = {
  room: RoomResponse;
  isDisabled: boolean;
  onRemove: (roomId: number) => void;
};

const FavoriteRoomCard = ({ room, isDisabled, onRemove }: Props) => {
  const navigate = useNavigate();
  const { id, roomImg, title, desc, area, floor, capacity, averageRating, reviewCount } = room;

  return (
    <li style={{
      listStyle: "none", background: "var(--surface)",
      border: "1px solid var(--border-light)", borderRadius: "var(--r)",
      boxShadow: "var(--shadow-sm)", padding: 14, marginBottom: 16,
      display: "flex", flexWrap: "wrap", gap: 16,
    }}>
      {roomImg ? (
        <img
          src={roomImg}
          alt={title}
          style={{ width: 160, maxWidth: "100%", height: 120, objectFit: "cover", borderRadius: 8, flexShrink: 0 }}
        />
      ) : null}
      <div style={{ flex: "1 1 220px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span style={{
            fontFamily: "var(--font-serif)", fontSize: 15, fontWeight: 500,
            color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>
            {title}
          </span>
          <FavoriteButton title={title} isFavorite isDisabled={isDisabled} onToggle={() => onRemove(id)} />
        </div>
        <p style={{ fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>{desc}</p>
        <RatingSummary averageRating={averageRating} reviewCount={reviewCount} />
        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
          {area} 坪 · {floor} · 容納 {capacity} 人
        </span>
        <div>
          <button
            type="button"
            className="room-book-btn"
            onClick={() => navigate("/roomReserve", { state: { roomId: id } })}
          >
            前往預約
          </button>
        </div>
      </div>
    </li>
  );
};

export default FavoriteRoomCard;
