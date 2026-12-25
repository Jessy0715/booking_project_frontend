import { Skeleton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import EmptyState from "@/components/states/EmptyState";
import ErrorState from "@/components/states/ErrorState";
import LoadingState from "@/components/states/LoadingState";
import { useFavorites } from "@/hooks/useFavorites";
import FavoriteRoomCard from "./components/FavoriteRoomCard";

const Favorites = () => {
  const navigate = useNavigate();
  const { rooms, isLoading, isError, refetch, isPending, actionError, toggleFavorite } = useFavorites();

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Header />
      <main>
        <div style={{ maxWidth: 880, margin: "0 auto", padding: "32px 16px 64px" }}>
          <h1 style={{
            fontFamily: "var(--font-serif)", fontSize: 17, fontWeight: 500,
            color: "var(--text)", margin: "0 0 16px",
          }}>
            我的收藏
          </h1>

          {isError && (
            <ErrorState message="無法取得收藏清單，請稍後再試。" onRetry={refetch} sx={{ mb: 2 }} />
          )}
          {actionError && <ErrorState message={actionError} sx={{ mb: 2 }} />}

          {isLoading && (
            <LoadingState label="載入中">
              {[1, 2].map((i) => <Skeleton key={i} variant="rectangular" height={120} sx={{ mb: 2, borderRadius: 1 }} />)}
            </LoadingState>
          )}

          {!isLoading && !isError && rooms.length === 0 && (
            <EmptyState
              message="還沒有收藏的場地"
              action={{ label: "去逛逛精選空間", onClick: () => navigate("/roomInfo"), variant: "link" }}
            />
          )}

          {rooms.length > 0 && (
            <ul style={{ margin: 0, padding: 0 }}>
              {rooms.map((room) => (
                <FavoriteRoomCard key={room.id} room={room} isDisabled={isPending} onRemove={toggleFavorite} />
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default Favorites;
