import { staticFile } from "remotion";

export const SANS = "Inter Stage";
export const MONO = "JetBrains Mono Stage";
// Font nằm sẵn trong public/fonts (giấy phép OFL), render không cần mạng.
const RANGES: Record<string, string> = {
  "latin": "U+0, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF",
  "latin-ext": "U+0, U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-1C3, U+1C5-254, U+256-27B, U+27E-284, U+286-290, U+292-2A4, U+2A6-2BA, U+2BC-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-301, U+303-304, U+306-309, U+30C, U+30F, U+31B, U+323, U+326, U+328, U+1D00, U+1D0D, U+1D1B, U+1D43, U+1D47-1D49, U+1D4D, U+1D4F-1D50, U+1D52, U+1D56-1D58, U+1D5B, U+1D62-1D65, U+1D9C, U+1DA0, U+1DBB, U+1DBF, U+1E00-1E9B, U+1E9D-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20AF, U+20B1-20B5, U+20B8-20BA, U+20BC-20BF, U+2113, U+2C7C, U+2C7F, U+A7FF",
  "vietnamese": "U+0, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB",
};
let loading: Promise<unknown> | null = null;
/** Chờ font xong mới đo chữ / vẽ texture 3D. */
export const fontsReady = () => (loading ??= Promise.all(
  ([[SANS, "inter", "100 900"], [MONO, "jetbrains-mono", "100 800"]] as const).flatMap(([family, file, weight]) =>
    Object.entries(RANGES).map(async ([sub, unicodeRange]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}-${sub}-wght-normal.woff2`)}) format("woff2")`, { weight, unicodeRange });
      (document.fonts as unknown as Set<FontFace>).add(await face.load());
    })),
));

export const FPS = 30;
export const W = 1080;
export const H = 1920;

/** Khung bố cục cố định, đo từ video mẫu (quy về 1080×1920). KHÔNG đổi theo cảnh. */
export const L = {
  headY: 324, // tâm khối chữ dẫn
  win: { x: 88, y: 455, w: 904, h: 880, r: 22 },
  bar: 58,
  slotY: 1420, slot: 114, slotGap: 16,
  countY: 1569,
  cell: 60, // ô lưới nền = ô vuông của hiệu ứng chuyển cảnh pixel
};

export type Mode = "dark" | "light";
type Palette = {
  name: string;
  /** Thân nhân vật (khối màu bão hoà nhất khung hình) và phụ kiện. */
  hero: string; gear: string;
  /** Màu "đang chọn": khung chữ, ô sắp lắp, bản vẽ khung dây. Nền sáng cần tông đậm hơn. */
  accent: string; accentLight: string;
  /** Nền tối, nền sáng; đèn ám hai bên sân khấu. */
  dark: string; light: string; lampL: string; lampR: string;
};
/** Xanh lá = xong và đỏ = lỗi giữ nguyên ở mọi bộ màu, nên màu nhấn tránh hai tông này. */
export const PALETTES = {
  cam: { name: "Cam gốc", hero: "#FFA91F", gear: "#1FD6C4", accent: "#6183F2", accentLight: "#6183F2", dark: "#080808", light: "#EBECE4", lampL: "#4C6BFF", lampR: "#FFA060" },
  tim: { name: "Tím điện", hero: "#7C4DFF", gear: "#D8F545", accent: "#D8F545", accentLight: "#6B3DF0", dark: "#0A0711", light: "#EEEAF7", lampL: "#6A3DFF", lampR: "#FF6FC8" },
  bien: { name: "Xanh biển", hero: "#0FB9D1", gear: "#FFC542", accent: "#FF8A4C", accentLight: "#E8642A", dark: "#050B0E", light: "#E5EFEE", lampL: "#0E8CFF", lampR: "#FF9A5C" },
  hong: { name: "Hồng san hô", hero: "#FF5E8E", gear: "#FFC24A", accent: "#63CBFF", accentLight: "#1E8FD6", dark: "#0E070B", light: "#F7ECEB", lampL: "#5A6BFF", lampR: "#FF7A6B" },
  gold: { name: "Vàng gold", hero: "#E9AE2B", gear: "#0E8F72", accent: "#E8BC5A", accentLight: "#A87A1C", dark: "#0C0A07", light: "#F3EDDF", lampL: "#B07A2A", lampR: "#FFB65C" },
  duong: { name: "Xanh dương", hero: "#2F6BFF", gear: "#FFB52E", accent: "#FFB52E", accentLight: "#2F6BFF", dark: "#060A14", light: "#E8EDF6", lampL: "#2E5BFF", lampR: "#FFB060" },
} satisfies Record<string, Palette>;
export type PaletteId = keyof typeof PALETTES;

/** Trộn hai màu hex, t = phần của b. */
export const blend = (a: string, b: string, t: number) => {
  const n = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(n(a, i) * (1 - t) + n(b, i) * t).toString(16).padStart(2, "0")).join("");
};
const build = (p: Palette) => ({
  dark: {
    bg: p.dark, grid: blend(p.dark, "#FFFFFF", 0.04), ink: "#FFFFFF", dim: blend("#8A8A8A", p.dark, 0.05),
    selBg: blend(p.dark, p.accent, 0.17), selLine: p.accent, selInk: blend("#FFFFFF", p.accent, 0.12),
    win: blend(p.dark, "#FFFFFF", 0.07), bar: blend(p.dark, "#FFFFFF", 0.115), barLine: blend(p.dark, "#FFFFFF", 0.19), pill: blend(p.dark, "#FFFFFF", 0.19), barInk: "#B9B9BE",
    slot: blend(p.dark, "#FFFFFF", 0.045), slotLine: blend(p.dark, "#FFFFFF", 0.14), slotInk: "#75757B", shadow: "0 30px 90px rgba(0,0,0,.65)",
  },
  light: {
    bg: p.light, grid: blend(p.light, "#000000", 0.045), ink: "#0B0B0C", dim: blend(p.light, "#000000", 0.42),
    selBg: blend(p.light, p.accentLight, 0.22), selLine: p.accentLight, selInk: blend("#0B0B0C", p.accentLight, 0.12),
    win: "#FFFFFF", bar: "#F5F5F5", barLine: "#E3E3E0", pill: "#E6E6E4", barInk: "#55555A",
    slot: "#FFFFFF", slotLine: blend(p.light, "#000000", 0.04), slotInk: "#8B8C86", shadow: "0 30px 80px rgba(60,60,40,.18)",
  },
});
export let P: Palette = PALETTES.cam;
export let T = build(P);
/** Gọi trước khi vẽ (component gốc của video gọi sẵn). */
export const setPalette = (id: PaletteId) => { if (P !== PALETTES[id]) { P = PALETTES[id]; T = build(P); } };

/** Các chi tiết nhận diện, đổi độc lập với màu. */
export type Skin = {
  /** Nền ngoài cửa sổ. */
  bg: "grid" | "glow" | "dots" | "echo" | "contour" | "blueprint";
  /** Cụm nhấn: khung chọn hai chấm / nhãn tô đặc / ngoặc góc. */
  mark: "select" | "fill" | "bracket";
  /** Hình của hiệu ứng đổi nền: ô vuông / chấm tròn / nan dọc. */
  wipe: "square" | "dot" | "slat";
  /** Ô tiến độ: gạch bo góc / ổ cắm tròn viền đứt. */
  slot: "tile" | "socket";
};
export const SKIN_BASE: Skin = { bg: "grid", mark: "select", wipe: "square", slot: "tile" };
export let SK: Skin = SKIN_BASE;
export const setSkin = (s: Partial<Skin> = {}) => { SK = { ...SKIN_BASE, ...s }; };
/** Màu chữ đọc được trên nền `bg`. */
export const inkOn = (bg: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16)); return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#0B0B0C" : "#FFFFFF"; };

export const C = { ok: "#33C75A", bad: "#FF5A62" };
