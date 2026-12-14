import { useState } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { Spin, Upload } from "antd";
import { ACCEPTED_IMAGE_TYPES } from "./imageFile";
import { MAX_EXTRA_PHOTOS } from "./useExtraPhotoUpload";

type Props = {
  urls: string[];
  uploadingCount: number;
  onAddFiles: (files: File[]) => void;
  onRemove: (url: string) => void;
};

const tileSx = {
  width: "100%",
  height: 80,
  borderRadius: "8px",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--bg)",
  color: "var(--text-muted)",
  fontSize: 12,
} as const;

/** 場地表單的「其他照片」區塊：預覽、新增、刪除單張（儲存後才寫入場地）。 */
const RoomExtraPhotos = ({ urls, uploadingCount, onAddFiles, onRemove }: Props) => {
  const [urlToRemove, setUrlToRemove] = useState<string | null>(null);
  const canAdd = urls.length + uploadingCount < MAX_EXTRA_PHOTOS;

  const handleCancelRemove = () => setUrlToRemove(null);
  const handleConfirmRemove = () => {
    if (urlToRemove) onRemove(urlToRemove);
    setUrlToRemove(null);
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 6 }}>
        其他照片（{urls.length}/{MAX_EXTRA_PHOTOS}）
      </div>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 1 }}>
        {urls.map((url, index) => (
          <Box key={url} sx={{ position: "relative" }}>
            <Box sx={tileSx}>
              <img
                src={url}
                alt={`其他照片 ${index + 1}`}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </Box>
            <IconButton
              size="small"
              aria-label={`刪除其他照片 ${index + 1}`}
              onClick={() => setUrlToRemove(url)}
              sx={{
                position: "absolute", top: 4, right: 4, width: 28, height: 28,
                background: "var(--surface)", color: "var(--text)", border: "1px solid var(--border)",
                "&:hover": { background: "var(--accent-light)" },
              }}
            >
              ×
            </IconButton>
          </Box>
        ))}

        {Array.from({ length: uploadingCount }, (_, slot) => (
          <Box key={`uploading-${slot}`} role="status" aria-label="照片上傳中" sx={tileSx}>
            <Spin size="small" />
          </Box>
        ))}

        {canAdd && (
          <Upload
            multiple
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            showUploadList={false}
            rootClassName="room-img-upload"
            beforeUpload={(file, fileList) => {
              // antd 每個檔案各呼叫一次，整批只處理一次
              if (file === fileList[0]) onAddFiles(fileList);
              return Upload.LIST_IGNORE;
            }}
          >
            <Box sx={{ ...tileSx, border: "1.5px dashed var(--border)", cursor: "pointer" }}>
              ＋ 新增照片
            </Box>
          </Upload>
        )}
      </Box>

      <Dialog open={urlToRemove !== null} onClose={handleCancelRemove} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>刪除這張照片？</DialogTitle>
        <DialogContent sx={{ fontSize: 13, color: "var(--text-secondary)" }}>
          按下場地表單的「儲存」後才會生效。
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelRemove} sx={{ color: "var(--text-secondary)" }}>保留</Button>
          <Button onClick={handleConfirmRemove} color="error">刪除</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default RoomExtraPhotos;
