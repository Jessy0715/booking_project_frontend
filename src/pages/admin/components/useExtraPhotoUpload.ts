import { useRef, useState } from "react";
import { message } from "antd";
import { useUploadImageMutation, UploadImageApiArg } from "@/services/bookingApi.generated";
import { getImageFileError } from "./imageFile";

export const MAX_EXTRA_PHOTOS = 10;

/** 其他照片的上傳：選檔後立即逐張上傳，成功一張就回報一個網址。 */
export const useExtraPhotoUpload = (photoCount: number, onUploaded: (url: string) => void) => {
  const [uploadImage] = useUploadImageMutation();
  const [uploadingCount, setUploadingCount] = useState(0);
  // 每次開啟表單換一個場次，避免上一個場地還沒傳完的照片跑進目前的表單
  const sessionRef = useRef(0);

  const resetUploads = () => {
    sessionRef.current += 1;
    setUploadingCount(0);
  };

  const uploadOne = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    // generated 型別把 multipart body 描述成物件，實際送出必須是 FormData
    const body = formData as unknown as UploadImageApiArg["body"];
    // 回應型別也被 codegen 標成 Blob，這裡補上實際形狀
    const res = (await uploadImage({ body }).unwrap()) as unknown as { data?: { url?: string } };
    if (!res.data?.url) throw new Error();
    return res.data.url;
  };

  const addFiles = async (files: File[]) => {
    const validFiles = files.filter((file) => {
      const error = getImageFileError(file);
      if (error) message.error(error);
      return !error;
    });
    const remaining = Math.max(MAX_EXTRA_PHOTOS - photoCount - uploadingCount, 0);
    if (validFiles.length > remaining) message.warning(`其他照片最多 ${MAX_EXTRA_PHOTOS} 張`);
    const accepted = validFiles.slice(0, remaining);
    if (accepted.length === 0) return;

    const session = sessionRef.current;
    setUploadingCount((count) => count + accepted.length);
    for (const file of accepted) {
      try {
        const url = await uploadOne(file);
        if (session !== sessionRef.current) return;
        onUploaded(url);
      } catch (err) {
        if (session !== sessionRef.current) return;
        const serverMessage = (err as { data?: { message?: string } }).data?.message;
        message.error(serverMessage || `${file.name}：上傳失敗`);
      }
      setUploadingCount((count) => count - 1);
    }
  };

  return { uploadingCount, addFiles, resetUploads };
};
