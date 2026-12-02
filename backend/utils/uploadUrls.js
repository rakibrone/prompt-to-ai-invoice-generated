import path from "path";

const API_BASE = (
  process.env.API_BASE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  `http://localhost:${process.env.PORT || 4000}`
).replace(/\/+$/, "");

export function uploadedFileUrl(file) {
  if (file?.buffer && file.mimetype) {
    return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
  }

  const filename = file?.filename || (file?.path && path.basename(file.path));
  return filename ? `${API_BASE}/uploads/${encodeURIComponent(filename)}` : null;
}
