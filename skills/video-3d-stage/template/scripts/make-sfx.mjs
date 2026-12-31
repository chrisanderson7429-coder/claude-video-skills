// Tự tổng hợp bộ tiếng động (không cần tải, không vướng bản quyền) → public/sfx/*.mp3
// Usage: node scripts/make-sfx.mjs [ffmpeg]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const SR = 48000, ff = process.argv[2] || "ffmpeg", TAU = Math.PI * 2;
let seed = 7;
const noise = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };
const make = (dur, fn) => { const n = Math.round(dur * SR), out = new Float32Array(n); for (let i = 0; i < n; i++) out[i] = fn(i / SR, i); return out; };
// lọc thông dải đơn giản, tần số đổi theo thời gian
const band = (dur, freq, q, env) => { let lo = 0, bp = 0; return make(dur, (t) => { const g = 2 * Math.sin(Math.PI * Math.min(freq(t), 11000) / SR), hp = noise() - lo - bp / q; bp += g * hp; lo += g * bp; return bp * env(t); }); };
const add = (...xs) => { const o = new Float32Array(Math.max(...xs.map((x) => x.length))); xs.forEach((x) => x.forEach((v, i) => (o[i] += v))); return o; };
const sweep = (dur, f0, f1, env, k = 1) => { let ph = 0; return make(dur, (t) => { ph += (TAU * (f0 * Math.pow(f1 / f0, Math.min(1, (t / dur) * k)))) / SR; return Math.sin(ph) * env(t); }); };
const dec = (a) => (t) => Math.exp(-t * a);
const bell = (f, a, v = 1) => make(0.9, (t) => v * Math.min(1, t * 400) * Math.exp(-t * a) * (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t * 9)));
const delay = (x, s) => { const o = new Float32Array(x.length + Math.round(s * SR)); o.set(x, Math.round(s * SR)); return o; };
const hump = (d, p = 0.45) => (t) => { const x = t / d; return x >= 1 ? 0 : x < p ? Math.pow(x / p, 2) : Math.pow(1 - (x - p) / (1 - p), 1.6); };

const S = {
  whoosh: band(0.45, (t) => 500 + 3200 * Math.sin((Math.PI * t) / 0.45), 1.4, hump(0.45)),
  thud: add(sweep(0.5, 130, 38, dec(9), 3), band(0.12, () => 900, 0.8, (t) => 0.6 * Math.exp(-t * 45)), bell(420, 16, 0.12)),
  snap: add(band(0.06, () => 3200, 1.2, dec(90)), sweep(0.09, 420, 160, (t) => 0.7 * Math.exp(-t * 45))),
  pop: sweep(0.13, 320, 980, (t) => Math.min(1, t * 300) * Math.exp(-t * 32)),
  tick: add(band(0.03, () => 4200, 1.5, dec(170)), sweep(0.03, 1500, 900, (t) => 0.3 * Math.exp(-t * 160))),
  ding: add(bell(1175, 7), delay(bell(1760, 6, 0.8), 0.07)),
  sparkle: add(...[1568, 1976, 2349, 2637, 3136].map((f, i) => delay(bell(f, 10, 0.4), i * 0.045))),
  ignite: add(band(0.7, (t) => 250 + 900 * Math.exp(-t * 5), 0.9, (t) => Math.min(1, t * 60) * Math.exp(-t * 5)), sweep(0.4, 70, 110, dec(8))),
  powerdown: add(sweep(0.7, 420, 45, (t) => 0.5 * Math.exp(-t * 3)), band(0.5, (t) => 1400 * Math.exp(-t * 5) + 120, 1, (t) => 0.4 * Math.exp(-t * 6))),
  chain: add(...Array.from({ length: 11 }, (_, i) => delay(add(band(0.05, () => 3000 + (i % 3) * 700, 5, dec(75)), bell(2100 + (i % 4) * 260, 55, 0.12)), i * 0.075))),
  alert: add(...[0, 0.11].map((s) => delay(make(0.08, (t) => 0.5 * Math.sign(Math.sin(TAU * 740 * t)) * Math.min(1, t * 300) * (1 - t / 0.08)), s))),
  pixel: (() => { let h = 0; return make(0.5, (t, i) => { if (i % 220 === 0) h = noise() * 0.7 + Math.sign(Math.sin(TAU * (180 + 1500 * t) * t)) * 0.5; return h * hump(0.5, 0.35)(t); }); })(),
};
fs.mkdirSync("public/sfx", { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sfx-"));
for (const [name, x] of Object.entries(S)) {
  const peak = x.reduce((a, v) => Math.max(a, Math.abs(v)), 0), b = Buffer.alloc(44 + x.length * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(x.length * 2, 40);
  x.forEach((v, i) => b.writeInt16LE(Math.round((v / peak) * 0.8 * 32767), 44 + i * 2));
  const wav = path.join(tmp, `${name}.wav`); fs.writeFileSync(wav, b);
  execFileSync(ff, ["-hide_banner", "-loglevel", "error", "-y", "-i", wav, "-b:a", "128k", `public/sfx/${name}.mp3`]);
}
fs.rmSync(tmp, { recursive: true });
console.log("Đã tạo:", Object.keys(S).join(", "));
