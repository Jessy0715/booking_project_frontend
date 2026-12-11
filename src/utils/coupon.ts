import dayjs from "dayjs";
import { formatPrice } from "./priceEstimate";

export type CouponType = "percent" | "fixed";

/** 後台優惠碼物件（契約 §5.25／§5.26） */
export type Coupon = {
  id: number;
  code: string;
  type: CouponType;
  value: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  createdAt: string;
};

export type CouponFormValues = {
  code: string;
  type: CouponType;
  value: string;
  maxUses: string;
  expiresAt: string;
};

export type CouponFormErrors = Partial<Record<keyof CouponFormValues, string>>;

const CODE_PATTERN = /^[A-Za-z0-9_-]{3,32}$/;
const POSITIVE_INTEGER_PATTERN = /^[1-9]\d*$/;

/** 把 datetime-local 的本地時間轉成後端要的 UTC `yyyy-MM-dd HH:mm:ss`；無法解析回 null。 */
export const toUtcApiDateTime = (localValue: string): string | null => {
  const parsed = dayjs(localValue);
  if (!localValue || !parsed.isValid()) return null;
  return parsed.toISOString().slice(0, 19).replace("T", " ");
};

/** 後端的 UTC 時間字串，顯示成使用者本地時間。 */
export const formatUtcDateTime = (utcValue: string): string => {
  const parsed = dayjs(`${utcValue.replace(" ", "T")}Z`);
  return parsed.isValid() ? parsed.format("YYYY-MM-DD HH:mm") : utcValue;
};

export const describeDiscount = (type: CouponType, value: number): string =>
  type === "percent" ? `折抵 ${value}%` : `折抵 ${formatPrice(value)}`;

export const validateCouponForm = (values: CouponFormValues): CouponFormErrors => {
  const errors: CouponFormErrors = {};
  const code = values.code.trim();

  if (!code) errors.code = "請輸入優惠碼";
  else if (!CODE_PATTERN.test(code)) errors.code = "需為 3–32 個英數字、_ 或 -";

  if (!POSITIVE_INTEGER_PATTERN.test(values.value.trim())) errors.value = "請輸入正整數";
  else if (values.type === "percent" && Number(values.value) > 100) errors.value = "百分比需介於 1 到 100";

  if (!POSITIVE_INTEGER_PATTERN.test(values.maxUses.trim())) errors.maxUses = "請輸入正整數";

  const expiresAt = toUtcApiDateTime(values.expiresAt);
  if (!expiresAt) errors.expiresAt = "請選擇到期時間";
  else if (!dayjs(values.expiresAt).isAfter(dayjs())) errors.expiresAt = "到期時間必須晚於現在";

  return errors;
};
