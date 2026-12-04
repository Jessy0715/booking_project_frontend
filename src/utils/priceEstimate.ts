export type SlotKey = "morning" | "afternoon" | "night";

export type SlotPrices = Partial<Record<SlotKey, string | number | null>>;

const parsePrice = (value: string | number | null | undefined): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** 單一時段價格；缺值或無法解析時回 null。 */
export const getSlotPrice = (price: SlotPrices | undefined, slot: SlotKey | undefined): number | null =>
  price && slot ? parsePrice(price[slot]) : null;

/** 加總多個時段；任一時段價格缺值回 null，沒有時段回 0。 */
export const calcTotalPrice = (price: SlotPrices | undefined, slots: SlotKey[]): number | null => {
  let total = 0;
  for (const slot of slots) {
    const p = getSlotPrice(price, slot);
    if (p === null) return null;
    total += p;
  }
  return total;
};

export const formatPrice = (amount: number): string => `NT$ ${amount.toLocaleString("en-US")}`;
