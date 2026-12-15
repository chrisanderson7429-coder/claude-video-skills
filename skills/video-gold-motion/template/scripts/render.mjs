// Xuất MP4 bằng API (dùng khi không có PowerShell). Usage: node scripts/render.mjs <CompositionId> [out.mp4]
// Biến CHROME=<đường dẫn chrome-headless-shell> nếu cần; CONC = số luồng (mặc định 4).
import path from "path";
const [, , comp, outArg] = process.argv;
const proj = process.cwd();
const out = outArg || `out/${comp}.mp4`;
const { bundle } = await import(path.join(proj, "node_modules/@remotion/bundler/dist/index.js"));
const { selectComposition, renderMedia } = await import(path.join(proj, "node_modules/@remotion/renderer/dist/index.js"));
const be = process.env.CHROME || undefined;
const serveUrl = await bundle({ entryPoint: path.join(proj, "src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable: be });
let last = -1;
await renderMedia({ serveUrl, composition, codec: "h264", crf: Number(process.env.CRF || 20), outputLocation: out, browserExecutable: be, concurrency: Number(process.env.CONC || 4), audioBitrate: "192k",
  onProgress: ({ progress }) => { const p = Math.floor(progress * 100); if (p % 5 === 0 && p !== last) { last = p; console.log("progress", p + "%"); } } });
console.log("DONE", out);
