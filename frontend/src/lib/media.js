import { API_BASE } from "./api.js";

export function resolveMediaUrl(src) {
  if (!src) {
    return "";
  }

  const value = String(src).trim();
  if (!value) {
    return "";
  }

  if (/^(https?:)?\/\//i.test(value) || /^(data:|blob:)/i.test(value)) {
    return value;
  }

  if (value.startsWith("/uploads/")) {
    return `${API_BASE}${value}`;
  }

  if (value.startsWith("uploads/")) {
    return `${API_BASE}/${value}`;
  }

  if (value.startsWith("/")) {
    return value;
  }

  return `${API_BASE}/uploads/${value}`;
}
