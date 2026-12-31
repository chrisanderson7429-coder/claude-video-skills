import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { H, L, SK, W } from "../theme";
import { go, rnd } from "../lib";

const COLS = Math.ceil(W / L.cell), ROWS = Math.ceil(H / L.cell);
export const WIPE = 14;

/** Chuyển cảnh pixel: ô vuông trên lưới nền nở ra từ tâm (cx, cy), lộ cảnh mới. Dùng khi đổi nền tối ↔ sáng. */
export const PixelWipe: React.FC<{ at: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ at, cx = W / 2, cy = 900, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  if (f >= at + WIPE + 2) return <AbsoluteFill>{children}</AbsoluteFill>;
  const t = (f - at + 1) / WIPE;
  const far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
  let d = "";
  if (SK.wipe === "slat") {
    const n = 12, sw = W / n;
    for (let i = 0; i < n; i++) {
      const k = Math.max(0, Math.min(1, (t - (Math.abs((i + 0.5) * sw - cx) / W) * 0.55) / 0.42)), h = (1 - Math.pow(1 - k, 3)) * H;
      if (h > 1) d += `M${(i * sw).toFixed(1)} ${(i % 2 ? H - h : 0).toFixed(1)}h${(sw + 1).toFixed(1)}v${h.toFixed(1)}h${(-sw - 1).toFixed(1)}z`;
    }
    return <AbsoluteFill style={{ clipPath: `path("${d || "M0 0h0z"}")` }}>{children}</AbsoluteFill>;
  }
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = (c + 0.5) * L.cell, y = (r + 0.5) * L.cell;
    const delay = (Math.hypot(x - cx, y - cy) / far) * 0.62 + rnd(r * 53 + c) * 0.1;
    const s = Math.max(0, Math.min(1, (t - delay) / 0.3)) * (L.cell + 1);
    if (s > 2 && SK.wipe === "dot") { const R = (s * 0.72).toFixed(1); d += `M${(x - s * 0.72).toFixed(1)} ${y}a${R} ${R} 0 1 0 ${(s * 1.44).toFixed(1)} 0a${R} ${R} 0 1 0 ${(-s * 1.44).toFixed(1)} 0z`; }
    else if (s > 2) d += `M${(x - s / 2).toFixed(1)} ${(y - s / 2).toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`;
  }
  return <AbsoluteFill style={{ clipPath: `path("${d || "M0 0h0z"}")` }}>{children}</AbsoluteFill>;
};

/** Vòng sóng pixel lan ra (ăn mừng khi hoàn thành). */
export const PixelRing: React.FC<{ at: number; color: string; cx?: number; cy?: number; dur?: number }> = ({ at, color, cx = W / 2, cy = 895, dur = 20 }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + dur) return null;
  const t = go(f, at, dur), R = t * 1050, fade = 1 - go(f, at + dur * 0.35, dur * 0.65, (x) => x);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const o = Math.max(0, 1 - Math.abs(Math.hypot((c + 0.5) * L.cell - cx, (r + 0.5) * L.cell - cy) - R) / 150) * fade * (0.6 + 0.4 * rnd(r * 31 + c)) * 0.5;
    if (o > 0.02) cells.push(<rect key={`${r}-${c}`} x={c * L.cell + 1} y={r * L.cell + 1} width={L.cell - 2} height={L.cell - 2} rx={SK.wipe === "dot" ? L.cell / 2 : 0} fill={color} opacity={o} />);
  }
  return <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>{cells}</svg>;
};
