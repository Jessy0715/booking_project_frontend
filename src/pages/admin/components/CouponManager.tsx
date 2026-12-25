import { Alert, Box, Button, CircularProgress, MenuItem, TextField } from "@mui/material";
import EmptyState from "@/components/states/EmptyState";
import ErrorState from "@/components/states/ErrorState";
import LoadingState from "@/components/states/LoadingState";
import { describeDiscount, formatUtcDateTime } from "@/utils/coupon";
import { useCouponManager } from "./useCouponManager";

const cellSx = { p: "10px 12px", textAlign: "left", whiteSpace: "nowrap", borderBottom: "1px solid var(--border-light)" } as const;

const CouponManager = () => {
  const {
    coupons, isLoading, isError, refetch,
    values, fieldErrors, submitError, successCode, isCreating,
    handleFieldChange, handleTypeChange, handleSubmit,
  } = useCouponManager();

  return (
    <section aria-labelledby="coupon-manager-title">
      <h2 id="coupon-manager-title" style={{ fontFamily: "var(--font-serif)", fontSize: 18, fontWeight: 500, margin: "0 0 16px" }}>
        建立優惠碼
      </h2>

      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{
          display: "grid", gap: 2, p: 2, mb: 4,
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          background: "var(--surface)", border: "1px solid var(--border-light)",
          borderRadius: "var(--r)", boxShadow: "var(--shadow-sm)",
        }}
      >
        <TextField
          label="優惠碼" required size="small" value={values.code} onChange={handleFieldChange("code")}
          error={Boolean(fieldErrors.code)} helperText={fieldErrors.code || "3–32 個英數字、_ 或 -，不分大小寫"}
          inputProps={{ maxLength: 32 }} disabled={isCreating}
        />
        <TextField
          select label="折扣方式" required size="small" value={values.type} onChange={handleTypeChange} disabled={isCreating}
        >
          <MenuItem value="percent">百分比折抵</MenuItem>
          <MenuItem value="fixed">固定金額折抵</MenuItem>
        </TextField>
        <TextField
          label={values.type === "percent" ? "折扣百分比（1–100）" : "折抵金額（元）"} required size="small"
          value={values.value} onChange={handleFieldChange("value")}
          error={Boolean(fieldErrors.value)} helperText={fieldErrors.value}
          inputProps={{ inputMode: "numeric" }} disabled={isCreating}
        />
        <TextField
          label="使用次數上限" required size="small" value={values.maxUses} onChange={handleFieldChange("maxUses")}
          error={Boolean(fieldErrors.maxUses)} helperText={fieldErrors.maxUses}
          inputProps={{ inputMode: "numeric" }} disabled={isCreating}
        />
        <TextField
          type="datetime-local" label="到期時間" required size="small" value={values.expiresAt}
          onChange={handleFieldChange("expiresAt")}
          error={Boolean(fieldErrors.expiresAt)} helperText={fieldErrors.expiresAt}
          InputLabelProps={{ shrink: true }} disabled={isCreating}
        />
        <Box sx={{ display: "flex", alignItems: "flex-start" }}>
          <Button
            type="submit" variant="contained" disableElevation disabled={isCreating}
            sx={{ minHeight: 40, width: { xs: "100%", md: "auto" }, background: "var(--accent)" }}
          >
            {isCreating ? "建立中…" : "建立優惠碼"}
          </Button>
        </Box>
        {submitError && <Alert severity="error" sx={{ gridColumn: "1 / -1" }}>{submitError}</Alert>}
        {successCode && <Alert severity="success" sx={{ gridColumn: "1 / -1" }}>已建立優惠碼 {successCode}</Alert>}
      </Box>

      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 18, fontWeight: 500, margin: "0 0 16px" }}>優惠碼列表</h2>

      {isLoading ? (
        <LoadingState label="載入中">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "var(--text-muted)" }}>
            <CircularProgress size={18} /> 載入中…
          </Box>
        </LoadingState>
      ) : isError ? (
        <ErrorState message="優惠碼載入失敗，請稍後再試" onRetry={refetch} />
      ) : coupons.length === 0 ? (
        <EmptyState message="尚未建立任何優惠碼" />
      ) : (
        <Box sx={{ overflowX: "auto", border: "1px solid var(--border-light)", borderRadius: "var(--r)", background: "var(--surface)" }}>
          <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr>
                {["優惠碼", "折扣", "已使用／上限", "到期時間"].map((h) => (
                  <Box component="th" key={h} sx={{ ...cellSx, color: "var(--text-muted)", fontWeight: 500 }}>{h}</Box>
                ))}
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <Box component="td" sx={{ ...cellSx, fontWeight: 500 }}>{c.code}</Box>
                  <Box component="td" sx={cellSx}>{describeDiscount(c.type, c.value)}</Box>
                  <Box component="td" sx={cellSx}>{c.usedCount} / {c.maxUses}</Box>
                  <Box component="td" sx={cellSx}>{formatUtcDateTime(c.expiresAt)}</Box>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      )}
    </section>
  );
};

export default CouponManager;
