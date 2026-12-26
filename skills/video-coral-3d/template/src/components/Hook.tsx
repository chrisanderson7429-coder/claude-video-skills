import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, shade } from "../theme";
import { popIn, rnd } from "../lib";

/**
 * Máy quay cho cảnh mở đầu: luôn trôi và nghiêng 3D, đẩy vào / lia theo từng nhịp lời đọc, giật khi có va chạm.
 * Khai báo trong DEF: hook: () => ({ shots: [{ at, x, y, z, rot }], hits: [frame…] }).
 * x, y = độ lia (px, dương = vật dịch sang phải / xuống); z = phóng (0.95–1.12, quá 1.12 vật chạm phụ đề); rot = độ nghiêng.
 */
export type HookShot = { at: number; x?: number; y?: number; z?: number; rot?: number };
export type HookDef = { shots: HookShot[]; hits: number[] };

export const HookCam: React.FC<{ def: HookDef; children: React.ReactNode }> = ({ def, children }) => {
  const f = useCurrentFrame();
  let x = 0, y = 0, z = 1, rot = 0;
  for (const s of [...def.shots].sort((a, b) => a.at - b.at)) {
    const p = popIn(f, s.at, 15);
    x += ((s.x ?? 0) - x) * p; y += ((s.y ?? 0) - y) * p; z += ((s.z ?? 1) - z) * p; rot += ((s.rot ?? 0) - rot) * p;
  }
  let kick = 0, sx = 0, sy = 0;
  for (const h of def.hits) if (f >= h && f < h + 18) { const d = Math.exp(-(f - h) / 5); kick += 0.05 * d; sx += Math.sin((f - h) * 2.3) * 20 * d; sy += Math.cos((f - h) * 2.9) * 14 * d; }
  const dx = Math.sin(f / 17) * 16 + x + sx, dy = Math.cos(f / 23) * 11 + y + sy;
  return (
    <AbsoluteFill>
      <Cubes hits={def.hits} />
      <AbsoluteFill style={{ transformOrigin: "540px 920px", transform: `perspective(1700px) translate(${dx}px, ${dy}px) scale(${z + kick + Math.sin(f / 29) * 0.012}) rotateX(${Math.cos(f / 21) * 4}deg) rotateY(${Math.sin(f / 15) * 8}deg) rotate(${rot + Math.sin(f / 33) * 0.9}deg)` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Khối vuông bay chéo sau vật chính, tăng tốc mỗi khi có va chạm. Nằm dưới vùng phụ đề. */
const Cubes: React.FC<{ hits: number[] }> = ({ hits }) => {
  const f = useCurrentFrame();
  const boost = hits.reduce((s, h) => s + (f >= h ? 170 * (1 - Math.exp(-(f - h) / 7)) : 0), 0);
  return (
    <>
      {Array.from({ length: 16 }, (_, k) => {
        const depth = 0.4 + rnd(k * 5 + 1) * 1.2, size = 26 + depth * 44, span = 1000;
        const t = (rnd(k * 7 + 2) * span + (f * 7 + boost) * depth) % span, col = k % 3 ? C.accent : shade(C.accent, 0.4);
        const edge = Math.min(1, t / 140, (span - t) / 140);
        return <div key={k} style={{ position: "absolute", left: rnd(k * 11 + 3) * 1080 + (t - span / 2) * 0.35 - size / 2, top: 1540 - t, width: size, height: size, borderRadius: size * 0.24, background: `linear-gradient(145deg, ${shade(col, 0.2)}, ${shade(col, -0.25)})`, opacity: 0.6 * edge, rotate: `${f * (2 + depth * 2) * (k % 2 ? 1 : -1)}deg`, filter: depth > 1.25 ? "blur(5px)" : undefined }} />;
      })}
    </>
  );
};
