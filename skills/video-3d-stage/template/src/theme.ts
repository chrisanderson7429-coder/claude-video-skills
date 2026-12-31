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
export const T = {
  dark: {
    bg: "#080808", grid: "#121212", ink: "#FFFFFF", dim: "#8A8A8A",
    selBg: "#171D32", selLine: "#6183F2", selInk: "#E6EBFF",
    win: "#1A1A1C", bar: "#242326", barLine: "#38383B", pill: "#37363A", barInk: "#B9B9BE",
    slot: "#131314", slotLine: "#2B2B2E", slotInk: "#6D6D72", shadow: "0 30px 90px rgba(0,0,0,.65)",
  },
  light: {
    bg: "#EBECE4", grid: "#E1E2D9", ink: "#0B0B0C", dim: "#8B8C86",
    selBg: "#CFDAF9", selLine: "#6183F2", selInk: "#0B1026",
    win: "#FFFFFF", bar: "#F5F5F5", barLine: "#E3E3E0", pill: "#E6E6E4", barInk: "#55555A",
    slot: "#FFFFFF", slotLine: "#E6E6E0", slotInk: "#8B8C86", shadow: "0 30px 80px rgba(60,60,40,.18)",
  },
} as const;

export const C = { blue: "#6183F2", ok: "#33C75A", bad: "#FF5A62", amber: "#F5A623" };
