import { paraStart, phraseFrame } from "../lib";
import type { Mode } from "../theme";

export const LEAD = 6; // cảnh xuất hiện sớm hơn giọng đọc 6 frame

export const sceneStart = (p: number) => (p === 0 ? 0 : Math.max(0, paraStart(p) - LEAD));

/** q(phrase) = frame (tương đối trong cảnh) khi giọng đọc bắt đầu nói cụm từ đó. */
export const cues = (p: number) => {
  const st = sceneStart(p);
  return (phrase: string, nth = 0, offset = 0) => phraseFrame(p, phrase, nth) - st + offset;
};

/** Mỗi cảnh nhận chế độ nền để chọn màu chữ/vật liệu. */
export type SceneProps = { mode: Mode; dur: number };

// ---- Lịch đổi nền (do Video.tsx nạp từ THEMES) ----
export const WIPE = 12; // số frame của cảnh chuyển "vỡ pixel"
let MODES: Mode[] = [];
export const setModes = (m: Mode[]) => { MODES = m; };
export const modeOf = (p: number): Mode => MODES[p] ?? "dark";

/** Trạng thái nền tại frame tuyệt đối f: nền cũ, nền mới, tiến độ chuyển 0..1. */
export const themeAt = (f: number) => {
  let from: Mode = modeOf(0), to: Mode = modeOf(0), t = 1, dir = 1;
  for (let p = 1; p < MODES.length; p++) {
    const a = sceneStart(p) - 3;
    if (f < a) break;
    if (modeOf(p) !== modeOf(p - 1)) {
      from = modeOf(p - 1); to = modeOf(p); t = Math.min(1, (f - a) / WIPE); dir = p % 2 ? 1 : -1;
    } else { from = to = modeOf(p); t = 1; }
  }
  /** Chế độ dùng cho chữ/HUD: đổi ở giữa cảnh chuyển. */
  const ui: Mode = t >= 0.5 ? to : from;
  return { from, to, t, ui, dir };
};
