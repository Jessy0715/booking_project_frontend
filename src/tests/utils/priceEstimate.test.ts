import { calcTotalPrice, formatPrice, getSlotPrice } from "@/utils/priceEstimate";

const price = { morning: "1000", afternoon: "1500", night: "2000" };

describe("priceEstimate", () => {
  it("gets price for a slot", () => {
    expect(getSlotPrice(price, "afternoon")).toBe(1500);
  });

  it("returns null for missing or invalid values", () => {
    expect(getSlotPrice(undefined, "morning")).toBeNull();
    expect(getSlotPrice(price, undefined)).toBeNull();
    expect(getSlotPrice({ morning: "abc" }, "morning")).toBeNull();
    expect(getSlotPrice({ morning: "" }, "morning")).toBeNull();
  });

  it("sums multiple slots", () => {
    expect(calcTotalPrice(price, ["morning", "night"])).toBe(3000);
  });

  it("returns 0 with no slots and null when any price is missing", () => {
    expect(calcTotalPrice(price, [])).toBe(0);
    expect(calcTotalPrice({ morning: "1000" }, ["morning", "night"])).toBeNull();
  });

  it("formats amount", () => {
    expect(formatPrice(12000)).toBe("NT$ 12,000");
    expect(formatPrice(0)).toBe("NT$ 0");
  });
});
