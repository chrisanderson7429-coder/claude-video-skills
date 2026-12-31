// Lót nhạc nền dưới giọng, không render lại hình.
// Usage: node scripts/mix-music.mjs <video.mp4> <nhạc.mp3> <giọng.mp3> <ra.mp4> [mức nhạc LUFS=-24] [bắt đầu nhạc từ giây=0] [ffmpeg]
// Nhạc được cắt trầm, khoét nhẹ dải tiếng nói và tự hạ khi có giọng; giọng không bị đụng tới tốc độ.
import { spawnSync } from "node:child_process";
const [, , video, music, voice, out, lufs = "-24", ss = "0", ff = "ffmpeg"] = process.argv;
const run = (a) => { const r = spawnSync(ff, ["-hide_banner", ...a], { encoding: "utf8", maxBuffer: 1 << 28 }); if (r.status) { console.error(r.stderr.slice(-1500)); process.exit(1); } return r.stderr; };
const [h, m, s] = run(["-i", video, "-f", "null", "-t", "0.1", "-"]).match(/Duration: (\d+):(\d+):([\d.]+)/).slice(1).map(Number);
const dur = h * 3600 + m * 60 + s, eq = "highpass=f=110,equalizer=f=1800:t=q:w=0.9:g=-4";
const I = +run(["-ss", ss, "-t", String(dur), "-i", music, "-af", `${eq},ebur128`, "-f", "null", "-"]).match(/I:\s+(-[\d.]+) LUFS/g).pop().match(/-[\d.]+/)[0];
run(["-y", "-v", "error", "-i", video, "-ss", ss, "-t", String(dur), "-i", music, "-i", voice, "-filter_complex",
  `[1:a]${eq},volume=${(+lufs - I).toFixed(2)}dB,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.6,afade=t=out:st=${(dur - 2.6).toFixed(2)}:d=2.6[m];` +
  `[2:a]aresample=48000,aformat=channel_layouts=stereo,apad[v];[m][v]sidechaincompress=threshold=0.03:ratio=2:attack=60:release=450[d];` +
  `[0:a]aresample=48000,volume=-1.2dB[a];[a][d]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.82:attack=2:release=60:level=false[o]`,
  "-map", "0:v", "-map", "[o]", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", out]);
console.log(`nhạc gốc ${I} LUFS → ${lufs} LUFS, dài ${dur}s`);
