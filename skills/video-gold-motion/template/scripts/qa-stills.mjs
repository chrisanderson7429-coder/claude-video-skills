// Ảnh tĩnh để tự soát: mặc định chụp ở 75% mỗi cảnh ngắn (theo CUTS), scale 0.4.
// Usage: node scripts/qa-stills.mjs <ten-thu-muc-video> <CompositionId> <outDir> [auto|f1,f2,...]
// Đặt biến CHROME=<đường dẫn chrome-headless-shell> nếu máy cần (bỏ trống thì Remotion tự tải).
import fs from "fs"; import path from "path";
const [, , vdir, comp, out, framesArg = "auto"] = process.argv;
const proj = process.cwd();
const { bundle } = await import(path.join(proj, "node_modules/@remotion/bundler/dist/index.js"));
const { selectComposition, renderStill } = await import(path.join(proj, "node_modules/@remotion/renderer/dist/index.js"));
const dir = path.join(proj, "src/videos", vdir);
let frames;
if (framesArg === "auto") {
  const W = JSON.parse(fs.readFileSync(dir + "/words.json"));
  const norm = s => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const pf = (p, ph) => { const ws = W.filter(w => w.p === p), parts = ph.split(/\s+/).map(norm); for (let i = 0; i + parts.length <= ws.length; i++) if (parts.every((x, k) => norm(ws[i + k].t) === x)) return ws[i].s / 1000; };
  const vid = fs.readFileSync(dir + "/Video.tsx", "utf8"); const cuts = eval(vid.split("export const CUTS: string[][] =")[1].split("];")[0] + "]");
  frames = [];
  cuts.forEach((cs, p) => { const st = [W.find(w => w.p === p).s / 1000, ...cs.map(c => pf(p, c))]; st.push(p + 1 < cuts.length ? W.find(w => w.p === p + 1).s / 1000 : W.at(-1).e / 1000 + 1.5);
    for (let k = 0; k + 1 < st.length; k++) frames.push(Math.round((st[k] + 0.75 * (st[k + 1] - st[k])) * 30)); });
} else frames = framesArg.split(",").map(Number);
const be = process.env.CHROME || undefined;
const serveUrl = await bundle({ entryPoint: path.join(proj, "src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable: be });
fs.mkdirSync(out, { recursive: true });
for (const [i, frame] of frames.entries()) {
  await renderStill({ serveUrl, composition, frame, output: `${out}/${String(i).padStart(2, "0")}_f${frame}.png`, scale: 0.4, browserExecutable: be });
}
console.log("done", frames.length, "->", out);
