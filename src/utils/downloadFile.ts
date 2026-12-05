// 部分行動瀏覽器在點擊後才非同步讀取檔案，太早釋放會下載失敗
const REVOKE_DELAY_MS = 40_000;

/** 讓瀏覽器把記憶體中的內容存成指定檔名的檔案 */
export const downloadFile = (content: BlobPart, fileName: string, mimeType: string) => {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), REVOKE_DELAY_MS);
};
