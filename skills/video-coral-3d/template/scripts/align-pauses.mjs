// Căn chữ KHÔNG cần Whisper: dò khoảng lặng trong giọng đọc, khớp với dấu câu của kịch bản,
// rồi chia thời gian trong mỗi đoạn nói theo số âm tiết. Rất chính xác với giọng TTS (nghỉ đều ở dấu phẩy/chấm).
// Dùng khi không tải được model Whisper (máy không có mạng, mạng chặn huggingface…).
// Usage: node scripts/align-pauses.mjs <voice.mp3> <script.ts> <out-words.json> [ffmpeg]
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const [, , voice, scriptPath, outPath, ffmpeg = "ffmpeg"] = process.argv;
const src = fs.readFileSync(scriptPath, "utf8");
const grab = (name) => new Function("return " + src.split(`export const ${name}: string[] =`)[1].split("];")[0] + "]")();
const PARAGRAPHS = grab("PARAGRAPHS"), EMPHASIS = grab("EMPHASIS");
const norm = (s) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

// ── 1. khoảng lặng ──
const text = spawnSync(ffmpeg, ["-hide_banner", "-i", voice, "-af", "silencedetect=noise=-35dB:d=0.15", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const durM = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
const total = (+durM[1] * 3600 + +durM[2] * 60 + +durM[3]) * 1000;
const starts = [...text.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1] * 1000);
const ends = [...text.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1] * 1000);
let sil = starts.map((s, k) => ({ s, e: ends[k] ?? total })).filter((x, k, a) => a.findIndex((y) => Math.abs(y.s - x.s) < 1) === k);
// khoảng lặng đầu / cuối tệp
let speechStart = 0, speechEnd = total;
if (sil.length && sil[0].s < 50) { speechStart = sil[0].e; sil = sil.slice(1); }
if (sil.length && sil[sil.length - 1].e > total - 50) { speechEnd = sil[sil.length - 1].s; sil = sil.slice(0, -1); }

// ── 2. từ + trọng số âm tiết ──
// Từ tiếng Việt = 1 âm tiết. Chữ Latin / số: ước lượng theo cách đọc tiếng Việt (thêm vào SYL nếu cần).
const SYL = { "2800": 4, videos: 3, gemini: 3, vector: 2, "62": 3, "63": 3, x: 2, link: 1, chat: 1, gpt: 3, evolink: 3, astra: 2, gpt63: 6, awesome: 2, card: 1, mm: 3, npm: 3, mcp: 3, node: 1, "55": 3, haiku: 2, cad: 1, step: 1, stl: 3, forma: 2, sculta: 2, anything: 3, apianything: 6, maps: 1, youtube: 2, flights: 1, setup: 2, chromium: 3, linkedin: 3, cookie: 2, apple: 2, music: 2, iphone: 2, applemusicrust: 5, lossless: 2, "24bit": 4, "192": 5, khz: 3, bitperfect: 3, dac: 3, equalizer: 4, sped: 1, up: 1, slowed: 1, reverb: 2, automix: 3, "136": 5, "214": 5, alpha: 2, clianything: 6, clihub: 4, hkuds: 5, plugin: 2, gimp: 1, shotcut: 2, router: 2, wifi: 2, tivi: 2, smooth: 1, menu: 2, start: 1, alt: 1, v: 1, install: 2, quit: 1, restore: 2, try: 1, virus: 2, sellbird: 2, openstreetmap: 4, online: 2, email: 2, website: 2, python: 2, max: 1, chatgpt: 5, "311": 5,  ai: 2, gb: 2, mit: 3, cpu: 3, gpu: 3, amd: 3, nvidia: 3, intel: 2, github: 2, strata: 2, connect: 2, agent: 2, follow: 2, model: 2, claude: 1, code: 1, ram: 1, mac: 1, app: 1, api: 3, ok: 2, batteryhub: 4, wireless: 2, device: 2, battery: 3, monitor: 3, kb: 2, mb: 2, logitech: 3, g: 1, hub: 1, razer: 2, synapse: 2, corsair: 2, icue: 2, windows: 2, admin: 2, taskbar: 2, game: 1, remotion: 3, react: 2, animation: 4, skills: 1, skill: 1, coding: 2, typescript: 3, javascript: 4, nodejs: 3, cursor: 2, codex: 2, npx: 3, add: 1, markup: 2, video: 2, "1080p": 5, l4: 2, eevee: 2, blender: 2, vfx: 3, "3d": 2, token: 2, rust: 1, slang: 1, vulkan: 2, metal: 2, linux: 2, macos: 3, vork: 1, init: 2, render: 2, research: 2, preview: 2, engine: 2, taste: 1, impeccable: 4, unslop: 2, hallmark: 2, design: 2, guidelines: 2, ultron: 2, open: 2, openjarvis: 4, stanford: 2, google: 2, gmail: 2, pilot: 2, esc: 2, ollama: 3, uv: 2, android: 3, micro: 2, key: 1, repo: 2, gpui: 4, kit: 1, gpuikit: 5, panel: 2, tab: 1, web: 1, webassembly: 5, longbridge: 2, pro: 1, cargo: 2, file: 1, buildnvidiacom: 7, nvapi: 4, glm: 3, kimi: 2, nemotron: 3, openai: 4, proxy: 2 };
const numSyl = (n) => {
  // đọc số kiểu Việt: 65000 → sáu mươi lăm nghìn (4)
  let x = parseInt(n, 10); if (!isFinite(x)) return 2;
  let c = 0;
  const three = (v) => { const h = Math.floor(v / 100), t = Math.floor((v % 100) / 10), u = v % 10; let k = 0; if (h) k += 2; if (t > 1) k += 2; else if (t === 1) k += 1; else if (h && u) k += 1; if (u) k += 1; return k; };
  const groups = []; while (x > 0) { groups.push(x % 1000); x = Math.floor(x / 1000); }
  groups.forEach((g, i) => { if (g) c += three(g) + (i > 0 ? 1 : 0); });
  return Math.max(1, c);
};
const weight = (t) => {
  const n = norm(t);
  if (/^\d+,\d+[,.;:]?$/.test(t)) { const [a, b] = t.replace(/[^\d,]/g, "").split(","); return numSyl(a) + numSyl(b) + 1; } // 1,1 → một phẩy một
  if (SYL[n]) return SYL[n];
  if (/^\d+$/.test(n)) return numSyl(n);
  if (SYL[n]) return SYL[n];
  if (/^[a-z]+$/.test(n) && n.length > 5) return Math.round(n.length / 3);
  return 1;
};
const S = [];
PARAGRAPHS.forEach((p, pi) => p.split(/\s+/).filter(Boolean).forEach((t) => S.push({ t, p: pi, w: weight(t) })));
for (const ph of EMPHASIS) {
  const parts = ph.split(/\s+/);
  for (let i = 0; i + parts.length <= S.length; i++)
    if (parts.every((x, k) => norm(S[i + k].t) === norm(x))) for (let k = 0; k < parts.length; k++) S[i + k].em = true;
}

// ranh giới ứng viên sau mỗi từ: độ mạnh theo dấu câu
const strength = (k) => {
  if (k === S.length - 1) return 0;
  const t = S[k].t;
  if (S[k + 1].p !== S[k].p || /[.?!]["”]?$/.test(t)) return 2;
  if (/[,;:]["”]?$/.test(t)) return 1;
  return 0;
};
const B = [-1]; // chỉ số từ kết thúc ở mỗi ranh giới (−1 = trước từ đầu)
for (let k = 0; k < S.length - 1; k++) if (strength(k) > 0) B.push(k);
B.push(S.length - 1);
const cumW = [0]; S.forEach((w) => cumW.push(cumW[cumW.length - 1] + w.w));
const Wb = (a, b) => cumW[B[b] + 1] - cumW[B[a] + 1]; // trọng số giữa hai ranh giới

// ── 3. DP: khớp ranh giới dấu câu ↔ khoảng lặng ──
// điểm mốc thời gian: 0 = speechStart, 1..m = khoảng lặng, m+1 = speechEnd
const m = sil.length;
const T = [{ s: speechStart, e: speechStart }, ...sil, { s: speechEnd, e: speechEnd }];
const speechBetween = (a, b) => { let d = T[b].s - T[a].e; for (let j = a + 1; j < b; j++) d -= T[j].e - T[j].s; return d; };
const totalSpeech = speechBetween(0, m + 1);
const rate = totalSpeech / cumW[S.length]; // ms mỗi âm tiết
const silDur = (j) => T[j].e - T[j].s;
const nB = B.length;
const INF = 1e18;
const dp = Array.from({ length: nB }, () => new Float64Array(m + 2).fill(INF));
const bt = Array.from({ length: nB }, () => new Int32Array((m + 2) * 2).fill(-1));
dp[0][0] = 0;
const skipB = (i) => (strength(B[i]) === 2 ? 900 : 250); // bỏ qua dấu câu không có chỗ nghỉ
const skipS = (j) => Math.max(0, silDur(j) - 120) * 3; // bỏ qua khoảng lặng (nghỉ giữa câu)
for (let i = 1; i < nB; i++) {
  for (let j = 1; j <= m + 1; j++) {
    if ((i === nB - 1) !== (j === m + 1)) continue;
    for (let i0 = Math.max(0, i - 6); i0 < i; i0++) {
      let skB = 0; for (let x = i0 + 1; x < i; x++) skB += skipB(x);
      for (let j0 = Math.max(0, j - 6); j0 < j; j0++) {
        if (dp[i0][j0] >= INF) continue;
        let skS = 0; for (let x = j0 + 1; x < j; x++) skS += skipS(x);
        const exp = Wb(i0, i) * rate, got = speechBetween(j0, j);
        const c = dp[i0][j0] + Math.abs(got - exp) * (1 + 6 / Math.max(1, Wb(i0, i))) + skB + skS - (j < m + 1 ? Math.min(silDur(j), 600) * strength(B[i]) * 0.5 : 0);
        if (c < dp[i][j]) { dp[i][j] = c; bt[i][j * 2] = i0; bt[i][j * 2 + 1] = j0; }
      }
    }
  }
}
const pairs = [];
for (let i = nB - 1, j = m + 1; i >= 0 && j >= 0;) { pairs.unshift([i, j]); const i0 = bt[i][j * 2], j0 = bt[i][j * 2 + 1]; if (i0 < 0) break; i = i0; j = j0; }

// ── 4. chia thời gian trong mỗi đoạn theo âm tiết (bỏ qua khoảng lặng không khớp ở giữa) ──
const out = [];
for (let q = 1; q < pairs.length; q++) {
  const [i0, j0] = pairs[q - 1], [i1, j1] = pairs[q];
  const words = S.slice(B[i0] + 1, B[i1] + 1);
  const spans = []; // các đoạn nói
  let cur = T[j0].e;
  for (let j = j0 + 1; j < j1; j++) { spans.push([cur, T[j].s]); cur = T[j].e; }
  spans.push([cur, T[j1].s]);
  const len = spans.reduce((n, [a, b]) => n + (b - a), 0);
  const Wsum = words.reduce((n, w) => n + w.w, 0);
  const at = (u) => { // u = ms nói tính từ đầu đoạn → thời điểm thật
    for (const [a, b] of spans) { if (u <= b - a) return a + u; u -= b - a; }
    return spans[spans.length - 1][1];
  };
  let acc = 0;
  for (const w of words) {
    const s = at((acc / Wsum) * len), e = at(((acc + w.w) / Wsum) * len);
    acc += w.w;
    out.push({ i: out.length, t: w.t, p: w.p, s: Math.round(s), e: Math.round(Math.max(s + 60, e - 20)), em: !!w.em });
  }
}
fs.writeFileSync(outPath, JSON.stringify(out));
const used = pairs.length - 2, skipped = m - used;
console.log(`words ${out.length}, ${(total / 1000).toFixed(1)}s, khoảng lặng ${m} (khớp ${used}, nghỉ giữa câu ${skipped}), ${rate.toFixed(0)} ms/âm tiết`);
