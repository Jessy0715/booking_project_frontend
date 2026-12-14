import { Alert, Button, Skeleton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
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
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              action={<Button color="inherit" size="small" onClick={refetch}>重試</Button>}
            >
              無法取得收藏清單，請稍後再試。
            </Alert>
          )}
          {actionError && <Alert severity="error" sx={{ mb: 2 }}>{actionError}</Alert>}

          {isLoading && (
            <div role="status" aria-label="載入中">
              {[1, 2].map((i) => <Skeleton key={i} variant="rectangular" height={120} sx={{ mb: 2, borderRadius: 1 }} />)}
            </div>
          )}

          {!isLoading && !isError && rooms.length === 0 && (
            <div style={{
              textAlign: "center", padding: "52px 0", background: "var(--surface)",
              border: "1px solid var(--border-light)", borderRadius: "var(--r)",
              color: "var(--text-muted)", fontSize: 13,
            }}>
              還沒有收藏的場地
              <div style={{ marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => navigate("/roomInfo")}
                  style={{ fontSize: 12, color: "var(--accent)", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}
                >
                  去逛逛精選空間
                </button>
              </div>
            </div>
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
