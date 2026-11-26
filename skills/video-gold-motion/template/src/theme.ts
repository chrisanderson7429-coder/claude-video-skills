import { loadLocalFonts, MONO_FAMILY } from "./fonts";

loadLocalFonts();

/** Font chữ đơn cách (link, code, nhãn nhỏ). Font chính Be Vietnam Pro dùng qua FONT trong components/motion/kit.tsx. */
export const MONO = `"${MONO_FAMILY}", monospace`;

export const FPS = 30;
export const W = 1080;
export const H = 1920;
