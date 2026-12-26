// Đo độ chuyển động ở vùng vật thể (giữa khung) của đoạn mở đầu, so với ngưỡng. Dùng tệp mp4 đã render.
// Usage: node scripts/motion.mjs <video.mp4> [giây bắt đầu=0] [số giây=5]
import { spawnSync } from "node:child_process";
const [, , video, from = "0", dur = "5"] = process.argv;
if (!video) { console.error("Usage: node scripts/motion.mjs <video.mp4> [from] [dur]"); process.exit(1); }
const r = spawnSync("ffmpeg", ["-v", "error", "-ss", from, "-t", dur, "-i", video, "-vf", "scale=270:480,crop=270:200:0:140,fps=15,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-", "-f", "null", "-"], { encoding: "utf8" });
const v = [...r.stdout.matchAll(/YAVG=([\d.]+)/g)].map((m) => +m[1]);
if (!v.length) { console.error("Không đo được:", r.stderr); process.exit(1); }
const mean = v.reduce((a, b) => a + b, 0) / v.length, still = v.filter((x) => x < 0.35).length / v.length;
let run = 0, longest = 0; for (const x of v) { run = x < 0.35 ? run + 1 : 0; longest = Math.max(longest, run); }
const ok = still <= 0.1 && longest / 15 <= 0.4;
console.log(`${ok ? "ĐẠT" : "CÒN TĨNH"}: khung gần như đứng yên ${Math.round(still * 100)}% (cần ≤ 10%), đứng yên lâu nhất ${(longest / 15).toFixed(1)}s (cần ≤ 0.4s), chuyển động trung bình ${mean.toFixed(2)}`);
process.exit(ok ? 0 : 2);
