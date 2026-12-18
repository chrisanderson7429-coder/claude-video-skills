import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

export type Word = { i: number; t: string; p: number; s: number; e: number; em: boolean };
/** Mốc thời gian từng từ của video đang dựng (mỗi video gọi setTimeline trước khi vẽ). */
export let WORDS: Word[] = [];
export let LOUD: number[] = [];
export const setTimeline = (words: Word[], loud: number[]) => { WORDS = words; LOUD = loud; };
export const msToF = (ms: number) => Math.round((ms / 1000) * FPS);

export const norm = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/** Start/end frame of paragraph p (absolute). */
export const paraStart = (p: number) => msToF(WORDS.find((w) => w.p === p)!.s);
export const paraEnd = (p: number) => {
  const ws = WORDS.filter((w) => w.p === p);
  return msToF(ws[ws.length - 1].e);
};

/** Vị trí (chỉ số trong WORDS) các lần xuất hiện của một cụm từ. */
export const findPhrase = (phrase: string, p?: number) => {
  const parts = phrase.split(/\s+/).map(norm).filter(Boolean);
  const hits: number[] = [];
  for (let i = 0; i + parts.length <= WORDS.length; i++) {
    if (p !== undefined && WORDS[i].p !== p) continue;
    if (parts.every((x, k) => norm(WORDS[i + k].t) === x)) hits.push(i);
  }
  return { hits, len: parts.length };
};

/** Absolute frame where `phrase` starts inside paragraph p (nth occurrence, 0-based). */
export const phraseFrame = (p: number, phrase: string, nth = 0) => {
  const { hits } = findPhrase(phrase, p);
  if (hits[nth] === undefined) throw new Error(`phrase not found in P${p + 1}: ${phrase}`);
  return msToF(WORDS[hits[nth]].s);
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);

/** Spring-based pop-in (0→1). */
export const popIn = (frame: number, at: number, damping = 12) =>
  spring({ frame: frame - at, fps: FPS, config: { damping, stiffness: 170, mass: 0.7 } });

export const fadeIn = (frame: number, at: number, dur = 8) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: OUT });

export const between = (frame: number, a: number, b: number, from: number, to: number) =>
  interpolate(frame, [a, b], [from, to], { ...clamp, easing: OUT });

/** Nội suy nhiều mốc: keys = [[frame, value], ...], có easing mượt giữa các mốc. */
export const track = (frame: number, keys: [number, number][]) => {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let k = 1; k < keys.length; k++) {
    const [a, va] = keys[k - 1], [b, vb] = keys[k];
    if (frame < b) return interpolate(frame, [a, b], [va, vb], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  }
  return keys[keys.length - 1][1];
};

/** Hiệu ứng vào cảnh kiểu video gốc: nảy (spring) + mờ → rõ + nhoè → nét. */
export const enter = (frame: number, at: number) => {
  const s = popIn(frame, at, 13);
  const o = fadeIn(frame, at, 6);
  return { s, o, blur: (1 - o) * 14, style: { opacity: o, scale: String(0.6 + 0.4 * s), filter: o < 1 ? `blur(${(1 - o) * 14}px)` : undefined } };
};

/** Giả ngẫu nhiên ổn định theo số (cho hạt, ô pixel…). */
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
