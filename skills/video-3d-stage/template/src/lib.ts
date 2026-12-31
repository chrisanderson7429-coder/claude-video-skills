import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

export type Word = { i: number; t: string; p: number; s: number; e: number; em: boolean };
export let WORDS: Word[] = [];
export let LOUD: number[] = [];
export const setTimeline = (words: Word[], loud: number[]) => { WORDS = words; LOUD = loud; };
export const msToF = (ms: number) => Math.round((ms / 1000) * FPS);
export const norm = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/** Chỉ số từ đầu tiên của `phrase` trong đoạn p (nth = lần xuất hiện, từ 0). */
export const phraseIndex = (p: number, phrase: string, nth = 0) => {
  const ws = WORDS.filter((w) => w.p === p);
  const parts = phrase.split(/\s+/).map(norm);
  let seen = 0;
  for (let i = 0; i + parts.length <= ws.length; i++)
    if (parts.every((x, k) => norm(ws[i + k].t) === x) && seen++ === nth) return ws[i].i;
  throw new Error(`Không thấy cụm từ trong đoạn ${p + 1}: ${phrase}`);
};
/** Frame TUYỆT ĐỐI khi giọng bắt đầu nói `phrase`. Mọi cảnh trong template dùng frame tuyệt đối. */
export const at = (p: number, phrase: string, off = 0, nth = 0) => msToF(WORDS[phraseIndex(p, phrase, nth)].s) + off;
export const paraEnd = (p: number) => msToF(WORDS.filter((w) => w.p === p).slice(-1)[0].e);

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
/** 0→1 trong `d` frame, bắt đầu ở `a`. */
export const go = (f: number, a: number, d = 8, easing: (n: number) => number = EASE_OUT) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const pop = (f: number, a: number, damping = 11) => spring({ frame: f - a, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } });
/** Số giả ngẫu nhiên cố định theo hạt giống (render lại luôn giống nhau). */
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Nội suy mốc: keys = [[frame, giá trị], ...], mượt vào/ra giữa từng cặp. */
export const track = (f: number, keys: [number, number[]][], easing = EASE_IO): number[] => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) {
    const t = easing((f - keys[i - 1][0]) / Math.max(1, keys[i][0] - keys[i - 1][0]));
    return keys[i][1].map((v, k) => mix(keys[i - 1][1][k], v, t));
  }
  return keys[keys.length - 1][1];
};
