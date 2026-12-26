// Tìm khung Chrome vẽ thiếu (vật biến mất, bị cắt đúng 1–2 khung): so hai bản render của CÙNG một đoạn, khung nào lệch là có lỗi vẽ.
// Usage: node scripts/flicker.mjs <a.mp4> <b.mp4> [từ giây=0] [số giây=hết]
import { spawn } from "node:child_process";
const [, , A, Bv, from = "0", dur] = process.argv;
if (!A || !Bv) { console.error("Usage: node scripts/flicker.mjs <a.mp4> <b.mp4> [from] [dur]"); process.exit(1); }
const W = 180, H = 320, B = 10, N = W * H;
const read = (v) => new Promise((ok, no) => { const c = [], p = spawn("ffmpeg", ["-v", "error", "-ss", from, ...(dur ? ["-t", dur] : []), "-i", v, "-vf", `scale=${W}:${H}`, "-pix_fmt", "gray", "-f", "rawvideo", "-"]); p.stdout.on("data", (x) => c.push(x)); p.on("close", (k) => (k ? no(new Error(`ffmpeg lỗi với ${v}`)) : ok(Buffer.concat(c)))); });
const [a, b] = await Promise.all([read(A), read(Bv)]);
const n = Math.min(a.length, b.length) / N, bad = [];
if (n < 1) { console.error("Không đọc được khung nào"); process.exit(1); }
for (let f = 0; f < n; f++) {
  const s = new Float32Array((W / B) * (H / B));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) s[Math.floor(y / B) * (W / B) + Math.floor(x / B)] += Math.abs(a[f * N + y * W + x] - b[f * N + y * W + x]) / (B * B);
  const c = s.filter((v) => v > 8).length;
  if (c) bad.push(`${f} (${(+from + f / 30).toFixed(2)}s, ${c} ô)`);
}
console.log(bad.length ? `LỆCH ${bad.length}/${n} khung: ${bad.join(", ")}` : `SẠCH: ${n} khung giống nhau`);
process.exit(bad.length ? 2 : 0);
