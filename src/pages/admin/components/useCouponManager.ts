import { useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useCreateMutation, useListQuery } from "@/services/bookingApi.generated";
import "@/services/couponTags";
import { toUtcApiDateTime, validateCouponForm } from "@/utils/coupon";
import type { Coupon, CouponFormErrors, CouponFormValues } from "@/utils/coupon";

const EMPTY_FORM: CouponFormValues = { code: "", type: "percent", value: "", maxUses: "", expiresAt: "" };

// 後台優惠碼：列表資料、建立表單狀態與送出。
export const useCouponManager = () => {
  const { data, isLoading, isError, refetch } = useListQuery();
  const [createCoupon, { isLoading: isCreating }] = useCreateMutation();
  const [values, setValues] = useState<CouponFormValues>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<CouponFormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [successCode, setSuccessCode] = useState("");

  // 產生的型別把 data 標成 RoomResponse，實際是優惠碼陣列（契約 §5.26）
  const coupons = useMemo(() => (data?.data as unknown as Coupon[] | undefined) ?? [], [data]);

  const updateField = (field: keyof CouponFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitError("");
    setSuccessCode("");
  };

  const handleFieldChange = (field: Exclude<keyof CouponFormValues, "type">) =>
    (e: ChangeEvent<HTMLInputElement>) => updateField(field, e.target.value);

  const handleTypeChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateField("type", e.target.value === "fixed" ? "fixed" : "percent");
    setFieldErrors((prev) => ({ ...prev, value: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isCreating) return;
    const trimmed: CouponFormValues = {
      ...values,
      code: values.code.trim(),
      value: values.value.trim(),
      maxUses: values.maxUses.trim(),
    };
    const errors = validateCouponForm(trimmed);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      await createCoupon({
        couponCreateRequest: {
          code: trimmed.code,
          type: trimmed.type,
          value: Number(trimmed.value),
          maxUses: Number(trimmed.maxUses),
          expiresAt: toUtcApiDateTime(trimmed.expiresAt) ?? "",
        },
      }).unwrap();
      setSuccessCode(trimmed.code.toUpperCase());
      setSubmitError("");
      setValues(EMPTY_FORM);
    } catch (err) {
      const { data: errData } = err as { data?: { message?: string } };
      setSubmitError(errData?.message || "建立失敗，請稍後再試");
    }
  };

  return {
    coupons, isLoading, isError, refetch,
    values, fieldErrors, submitError, successCode, isCreating,
    handleFieldChange, handleTypeChange, handleSubmit,
  };
};
