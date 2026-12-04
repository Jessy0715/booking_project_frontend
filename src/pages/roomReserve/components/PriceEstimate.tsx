import { calcTotalPrice, formatPrice } from "@/utils/priceEstimate";
import type { SlotKey, SlotPrices } from "@/utils/priceEstimate";

interface PriceEstimateProps {
  price?: SlotPrices;
  timeSlot?: SlotKey;
  isLoading: boolean;
  isError: boolean;
}

const PriceEstimate = ({ price, timeSlot, isLoading, isError }: PriceEstimateProps) => {
  const total = timeSlot ? calcTotalPrice(price, [timeSlot]) : null;

  let content: string;
  if (isLoading) content = "價格載入中…";
  else if (isError) content = "價格載入失敗，請稍後再試";
  else if (!timeSlot) content = "請選擇時段以試算價格";
  else if (total === null) content = "此時段尚未設定價格";
  else content = formatPrice(total);

  const isAmount = !isLoading && !isError && timeSlot && total !== null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap",
        padding: "10px 12px", marginBottom: 20,
        background: "var(--accent-light)", borderRadius: "var(--r)",
      }}
    >
      <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500 }}>預估總價</span>
      <span style={{
        fontSize: isAmount ? 18 : 12, fontWeight: isAmount ? 600 : 400,
        color: isAmount ? "var(--accent)" : "var(--text-muted)",
      }}>
        {content}
      </span>
    </div>
  );
};

export default PriceEstimate;
