import dayjs from "dayjs";
import { describeDiscount, formatUtcDateTime, toUtcApiDateTime, validateCouponForm } from "@/utils/coupon";

const futureLocal = () => dayjs().add(1, "day").format("YYYY-MM-DDTHH:mm");
const validValues = () => ({ code: "SPRING20", type: "percent" as const, value: "20", maxUses: "100", expiresAt: futureLocal() });

describe("coupon utils", () => {
  it("本地時間轉成 UTC 字串再轉回來，顯示時間不變", () => {
    const local = "2030-05-01T10:30";
    const utc = toUtcApiDateTime(local);
    expect(utc).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    expect(formatUtcDateTime(utc as string)).toBe("2030-05-01 10:30");
  });

  it("空字串無法轉換", () => {
    expect(toUtcApiDateTime("")).toBeNull();
  });

  it("描述折扣", () => {
    expect(describeDiscount("percent", 20)).toBe("折抵 20%");
    expect(describeDiscount("fixed", 100)).toBe("折抵 NT$ 100");
  });

  it("合法表單沒有錯誤", () => {
    expect(validateCouponForm(validValues())).toEqual({});
  });

  it("空表單每個欄位都有錯誤", () => {
    const errors = validateCouponForm({ code: " ", type: "percent", value: "", maxUses: "", expiresAt: "" });
    expect(Object.keys(errors).sort()).toEqual(["code", "expiresAt", "maxUses", "value"]);
  });

  it("百分比超過 100、非整數、過期時間都會被擋", () => {
    expect(validateCouponForm({ ...validValues(), value: "101" }).value).toBeDefined();
    expect(validateCouponForm({ ...validValues(), type: "fixed", value: "101" }).value).toBeUndefined();
    expect(validateCouponForm({ ...validValues(), maxUses: "1.5" }).maxUses).toBeDefined();
    expect(validateCouponForm({ ...validValues(), code: "a b" }).code).toBeDefined();
    expect(validateCouponForm({ ...validValues(), expiresAt: "2000-01-01T00:00" }).expiresAt).toBeDefined();
  });
});
