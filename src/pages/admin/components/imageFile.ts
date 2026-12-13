export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** 回傳檔案不能上傳的原因；可以上傳則回傳 null。限制與後端上傳端點一致。 */
export const getImageFileError = (file: File): string | null => {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return `${file.name}：只接受 JPG、PNG、WebP 圖片`;
  if (file.size > MAX_IMAGE_BYTES) return `${file.name}：圖片不可超過 5MB`;
  return null;
};
