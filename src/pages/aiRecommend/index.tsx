import { Alert, Button, CircularProgress, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { MAX_REQUIREMENT_LENGTH, useRoomRecommend } from "./useRoomRecommend";

const AiRecommend = () => {
  const navigate = useNavigate();
  const { requirement, setRequirement, recommendations, errorMessage, isLoading, submit, reset, canReset } = useRoomRecommend();

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Header />
      <main>
        <div style={{ maxWidth: 880, margin: "0 auto", padding: "32px 16px 64px" }}>
          <h1 style={{
            fontFamily: "var(--font-serif)", fontSize: 17, fontWeight: 500,
            color: "var(--text)", margin: "0 0 16px",
          }}>
            AI 場地推薦
          </h1>

          <form
            onSubmit={(event) => { event.preventDefault(); submit(); }}
            style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}
          >
            <TextField
              label="拍攝需求"
              placeholder="例如：6 人服裝外拍、要自然光"
              value={requirement}
              onChange={(event) => setRequirement(event.target.value)}
              multiline
              minRows={3}
              disabled={isLoading}
              helperText={`${requirement.length} / ${MAX_REQUIREMENT_LENGTH}`}
              fullWidth
            />
            <div style={{ display: "flex", gap: 8 }}>
              <Button
                type="submit"
                variant="contained"
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={16} color="inherit" aria-hidden /> : undefined}
              >
                {isLoading ? "推薦中…" : "推薦場地"}
              </Button>
              <Button type="button" variant="outlined" onClick={reset} disabled={isLoading || !canReset}>
                重置
              </Button>
            </div>
          </form>

          {errorMessage && <Alert severity="error" sx={{ mb: 2 }}>{errorMessage}</Alert>}

          {recommendations && recommendations.length === 0 && (
            <div style={{
              textAlign: "center", padding: "40px 0", background: "var(--surface)",
              border: "1px solid var(--border-light)", borderRadius: "var(--r)",
              color: "var(--text-muted)", fontSize: 13,
            }}>
              目前沒有適合的推薦，請換個說法再試一次
            </div>
          )}

          {recommendations && recommendations.length > 0 && (
            <ul style={{ margin: 0, padding: 0 }}>
              {recommendations.map((item) => (
                <li key={item.roomId} style={{
                  listStyle: "none", background: "var(--surface)",
                  border: "1px solid var(--border-light)", borderRadius: "var(--r)",
                  boxShadow: "var(--shadow-sm)", padding: 14, marginBottom: 16,
                  display: "flex", flexDirection: "column", gap: 8,
                }}>
                  <span style={{ fontFamily: "var(--font-serif)", fontSize: 15, fontWeight: 500, color: "var(--text)" }}>
                    {item.title}
                  </span>
                  <p style={{ fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                    {item.reason}
                  </p>
                  <div>
                    <button
                      type="button"
                      className="room-book-btn"
                      onClick={() => navigate("/roomReserve", { state: { roomId: item.roomId } })}
                    >
                      前往預約
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default AiRecommend;
