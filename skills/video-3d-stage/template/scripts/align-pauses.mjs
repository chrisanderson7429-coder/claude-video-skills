// Căn chữ theo giọng mà KHÔNG cần Whisper: dùng khi giọng đọc đúng nguyên văn kịch bản và ngắt nghỉ rõ (giọng AI, giọng thu kỹ).
// Tìm các quãng nghỉ, ghép với dấu câu bằng quy hoạch động, rồi chia từ trong mỗi cụm theo số âm tiết và chỗ trũng âm lượng.
// Usage: node scripts/align-pauses.mjs <voice> <script.ts> <out-words.json> [ffmpeg] [ngưỡng dB=-38]
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const [, , voice, scriptPath, out, ff = "ffmpeg", thr = "-38"] = process.argv;
const src = fs.readFileSync(scriptPath, "utf8");
const grab = (n) => new Function("return " + src.split(`export const ${n}: string[] =`)[1].split("];")[0] + "]")();
const PAR = grab("PARAGRAPHS"), EMP = grab("EMPHASIS");
// SPOKEN (tuỳ chọn trong script.ts): tên viết hoa được đọc thành tiếng chứ không đánh vần, vd ["NOCA"]
const SPOKEN = src.includes("export const SPOKEN: string[] =") ? grab("SPOKEN") : [];
const norm = (s) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

// âm lượng mỗi 10 ms
const pcm = spawnSync(ff, ["-v", "error", "-i", voice, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], { maxBuffer: 1 << 30 }).stdout;
const n10 = Math.floor(pcm.length / 320), db = new Float32Array(n10);
for (let i = 0; i < n10; i++) { let e = 0; for (let k = 0; k < 160; k++) { const v = pcm.readInt16LE(i * 320 + k * 2) / 32768; e += v * v; } db[i] = 10 * Math.log10(e / 160 + 1e-9); }
const quiet = Array.from(db, (_, i) => Math.max(db[Math.max(0, i - 1)], db[i], db[Math.min(n10 - 1, i + 1)]) < +thr);
const gaps = []; for (let i = 0, s = -1; i <= n10; i++) { if (i < n10 && quiet[i]) { if (s < 0) s = i; } else if (s >= 0) { if (i - s >= 12) gaps.push([s * 10, i * 10]); s = -1; } }
const t0 = gaps[0]?.[0] === 0 ? gaps.shift()[1] : 0, tEnd = gaps.length && gaps[gaps.length - 1][1] >= n10 * 10 - 20 ? gaps.pop()[0] : n10 * 10;

// số âm tiết khi đọc
const num = (d) => { const v = +d; return v < 11 ? 1 : v < 20 ? 2 : v < 100 ? (v % 10 ? 3 : 2) : d.length + 1; };
const syl = (t) => (t.match(/\p{Lu}{2,}|\d+|\p{Lu}(?!\p{L})|\p{L}+|(?<=\d)\.(?=\d)/gu) || [""]).reduce((a, x) => a + (x === "." ? 1 : /^\d/.test(x) ? num(x) : /^\p{Lu}+$/u.test(x) ? x.length : Math.max(1, (x.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().match(/[aeiouy]+/g) || []).length)), 0);
const S = []; PAR.forEach((p, pi) => p.split(/\s+/).forEach((t, i, a) => S.push({ t, p: pi, w: syl(SPOKEN.reduce((x, n) => x.replace(n, n.toLowerCase()), t)), stop: i === a.length - 1 ? 3 : /[.?!:]["”]?$/.test(t) ? 2 : /[,;]["”]?$/.test(t) ? 1 : 0 })));
const N = S.length, G = gaps.length, cum = [0]; S.forEach((s) => cum.push(cum[cum.length - 1] + s.w));
const speech = tEnd - t0 - gaps.reduce((a, g) => a + g[1] - g[0], 0), rate = speech / cum[N];
const st = (k) => (k === 0 ? t0 : gaps[k - 1][1]), en = (k) => (k === G ? tEnd : gaps[k][0]);
const stopCum = [0]; S.forEach((s) => stopCum.push(stopCum[stopCum.length - 1] + s.stop));
const best = Array.from({ length: G + 2 }, () => new Float64Array(N + 1).fill(Infinity)), from = Array.from({ length: G + 2 }, () => new Int32Array(N + 1));
best[0][0] = 0;
for (let k = 0; k <= G; k++) for (let j = 1; j <= N; j++) for (let i = Math.max(0, j - 40); i < j; i++) {
  if (best[k][i] === Infinity) continue;
  const d = en(k) - st(k), x = (cum[j] - cum[i]) * rate, stop = S[j - 1].stop, len = k < G ? gaps[k][1] - gaps[k][0] : 1000;
  const want = [0, 300, 520, 1050][stop];
  const c = best[k][i] + ((d - x) / (150 + 0.12 * x)) ** 2 + (stop ? Math.abs(len - want) / 160 : 2.5 + Math.max(0, len - 200) / 60) + (stopCum[j - 1] - stopCum[i]) * 4;
  if (c < best[k + 1][j]) { best[k + 1][j] = c; from[k + 1][j] = i; }
}
for (let k = G, j = N; k >= 0; k--) {
  const i = from[k + 1][j], a = st(k), b = en(k), W = cum[j] - cum[i];
  let prev = a;
  for (let q = i; q < j; q++) {
    let e = q === j - 1 ? b : a + ((b - a) * (cum[q + 1] - cum[i])) / W;
    if (q < j - 1) { let m = Infinity, at = e; for (let z = Math.round(e / 10) - 7; z <= Math.round(e / 10) + 7; z++) { const v = db[z] + Math.abs(z * 10 - e) * 0.12; if (v < m && z * 10 > prev + 60) { m = v; at = z * 10; } } e = at; }
    S[q].s = Math.round(prev); S[q].e = Math.round(e); prev = e;
  }
  console.log(`${(a / 1000).toFixed(2)}-${(b / 1000).toFixed(2)}  ${((b - a) / W).toFixed(0)}ms/âm  ${S.slice(i, j).map((s) => s.t).join(" ")}`);
  j = i;
}
const caps = (x, ph) => (/\p{Lu}{2}/u.test(ph) && ph === ph.toUpperCase() ? x.normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, "") : norm(x));
for (const ph of EMP) { const parts = ph.split(/\s+/); let hit = 0; for (let i = 0; i + parts.length <= N; i++) if (parts.every((x, k) => caps(S[i + k].t, ph) === caps(x, ph))) { hit++; for (let k = 0; k < parts.length; k++) S[i + k].em = true; } if (!hit) console.warn("KHÔNG THẤY cụm nhấn:", ph); }
fs.writeFileSync(out, JSON.stringify(S.map((w, i) => ({ i, t: w.t, p: w.p, s: w.s, e: w.e, em: !!w.em }))));
