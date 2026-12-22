// Soát nhanh: chỉ vẽ 1 trên N khung của một composition rồi ghép thành các tờ ảnh 8×2 (nhanh hơn nhiều so với render cả video nhẹ).
// Usage: node scripts/review-frames.mjs <CompositionId> <thư mục ra> [N=20] [đường dẫn trình duyệt] [thư mục bundle có sẵn]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";

const [, , id, out, nth = "20", browserExecutable, bundled] = process.argv;
if (!id || !out) { console.error("Usage: node scripts/review-frames.mjs <CompositionId> <outDir> [N] [browser] [bundleDir]"); process.exit(1); }
const serveUrl = bundled ?? await bundle({ entryPoint: path.resolve("src/index.ts") });
const common = { serveUrl, inputProps: {}, browserExecutable: browserExecutable || undefined, logLevel: "error" };
const composition = await selectComposition({ ...common, id });
const frames = path.join(out, "frames");
fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });
await renderFrames({ ...common, composition, outputDir: frames, imageFormat: "jpeg", scale: 0.25, everyNthFrame: +nth, muted: true, concurrency: 4, onStart: () => {}, onFrameUpdate: () => {} });
const files = fs.readdirSync(frames).filter((f) => f.endsWith(".jpeg")).sort();
files.forEach((f, i) => fs.renameSync(path.join(frames, f), path.join(frames, `r${String(i).padStart(4, "0")}.jpg`)));
for (let s = 0; s * 16 < files.length; s++)
  execFileSync("ffmpeg", ["-v", "error", "-y", "-start_number", String(s * 16), "-i", path.join(frames, "r%04d.jpg"), "-frames:v", "1", "-vf", "tile=8x2", path.join(out, `sheet${s}.jpg`)]);
console.log(`${files.length} khung (cứ ${nth} khung lấy 1), tờ sheet0..${Math.ceil(files.length / 16) - 1} trong ${out}`);
process.exit(0);
