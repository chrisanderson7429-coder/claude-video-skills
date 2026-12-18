import { loadFont as loadSans } from "@remotion/google-fonts/InterTight";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

// Video gốc dùng chữ không chân rất đậm, khoảng chữ âm. Inter Tight có đủ dấu tiếng Việt.
export const SANS = loadSans("normal", { weights: ["600", "800", "900"], subsets: ["latin", "latin-ext", "vietnamese"] }).fontFamily;
export const MONO = loadMono("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext", "vietnamese"] }).fontFamily;

export type Mode = "dark" | "light";

/** Bảng màu. Màu nhấn đổi được bằng props `mauNhan` (applyTheme). */
export const C = {
  // nền tối
  darkBg: "#1F1916",
  darkBg2: "#2B211D",
  darkInk: "#FFFFFF",
  // nền sáng
  lightBg: "#F2EEE9",
  lightBg2: "#E9E2DB",
  lightInk: "#1A1614",
  // màu nhấn san hô / đất nung
  accent: "#E07A5F",
  accentDeep: "#C2553C",
  accentSoft: "#F4C3B2",
  accentGlow: "rgba(224,122,95,0.55)",
  // vật liệu
  metal: "#2A2420",
  metal2: "#3A322D",
  cream: "#FBF8F4",
  creamShade: "#DCD3CA",
  muted: "#9A8F87",
  ok: "#6BBF8A",
};

/** Làm tối/sáng một màu hex theo hệ số (âm = tối hơn). */
export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k));
  return "#" + ch.map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0")).join("");
};

export const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/** Áp màu nhấn do người dùng chọn (gọi ở đầu mỗi lần render). */
export const applyTheme = (accent: string) => {
  C.accent = accent;
  C.accentDeep = shade(accent, -0.18);
  C.accentSoft = shade(accent, 0.55);
  C.accentGlow = rgba(accent, 0.55);
};

/** Chữ chính theo nền. */
export const ink = (m: Mode) => (m === "dark" ? C.darkInk : C.lightInk);

export const FPS = 30;
export const W = 1080;
export const H = 1920;
