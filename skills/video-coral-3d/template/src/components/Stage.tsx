import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Mode, rgba } from "../theme";
import { rnd } from "../lib";
import { themeAt } from "../scenes/common";

const CELL = 60; // ô pixel 60px → lưới 18 × 32
const COLS = 18, ROWS = 32;

/** Nền một chế độ: chùm đèn sân khấu, lưới ô mờ, ô pixel nhấp nháy, quầng sàn, vignette. */
const Backdrop: React.FC<{ mode: Mode; f: number }> = ({ mode, f }) => {
  const dark = mode === "dark";
  const base = dark ? C.darkBg : C.lightBg;
  const pixels = Array.from({ length: 26 }, (_, k) => {
    const cx = Math.floor(rnd(k) * COLS), cy = Math.floor(rnd(k + 50) * ROWS);
    const tw = 0.5 + 0.5 * Math.sin(f / (9 + rnd(k + 9) * 14) + k * 2.1);
    const size = rnd(k + 3) > 0.7 ? CELL : CELL / 2;
    return { x: cx * CELL, y: cy * CELL, a: tw * (dark ? 0.09 : 0.07) * (0.4 + rnd(k + 7)), size };
  });
  return (
    <AbsoluteFill style={{ backgroundColor: base, overflow: "hidden" }}>
      {/* quầng ấm phía sau sân khấu */}
      <AbsoluteFill
        style={{
          background: dark
            ? `radial-gradient(ellipse 70% 38% at 50% 60%, ${rgba(C.accent, 0.22)} 0%, transparent 70%), linear-gradient(180deg, ${C.darkBg} 0%, ${C.darkBg2} 55%, ${C.darkBg} 100%)`
            : `radial-gradient(ellipse 65% 40% at 50% 48%, #FFFFFF 0%, transparent 70%), radial-gradient(ellipse 60% 30% at 50% 70%, ${rgba(C.accent, 0.10)} 0%, transparent 70%)`,
        }}
      />
      {/* lưới ô rất mờ */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${dark ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.025)"} 2px, transparent 2px), linear-gradient(90deg, ${dark ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.025)"} 2px, transparent 2px)`,
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      />
      {/* chùm đèn sân khấu từ trên xuống */}
      {dark && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, rgba(255,240,225,0.10) 0%, rgba(255,240,225,0.03) 60%, transparent 100%)`,
            clipPath: "polygon(36% 0%, 64% 0%, 86% 78%, 14% 78%)",
            filter: "blur(18px)",
            opacity: 0.9 + 0.1 * Math.sin(f / 40),
          }}
        />
      )}
      {/* ô pixel nhấp nháy */}
      {pixels.map((p, k) => (
        <div key={k} style={{ position: "absolute", left: p.x, top: p.y, width: p.size, height: p.size, background: dark ? `rgba(224,140,110,${p.a * 2.2})` : `rgba(194,85,60,${p.a})` }} />
      ))}
      {/* vignette */}
      <AbsoluteFill style={{ background: dark ? "radial-gradient(ellipse 85% 70% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" : "radial-gradient(ellipse 90% 75% at 50% 45%, transparent 60%, rgba(120,90,70,0.12) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Mỗi ô có thời điểm lật riêng: theo hàng (bậc thang từ dưới lên hoặc trên xuống) + nhiễu theo cột. */
const cellDelay = (cx: number, cy: number, dir: number) => {
  const row = dir > 0 ? ROWS - 1 - cy : cy;
  const colJitter = rnd(cx * 3.7) * 0.25 + rnd(cx * 11 + cy) * 0.12;
  return Math.min(0.92, (row / ROWS) * 0.6 + colJitter);
};

/** Nền + cảnh chuyển "vỡ pixel" giữa nền tối và nền sáng (tự chạy theo THEMES). */
export const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { from, to, t, dir } = themeAt(f);
  if (t >= 1 || from === to) return <Backdrop mode={to} f={f} />;
  const rects: React.ReactNode[] = [];
  for (let cx = 0; cx < COLS; cx++)
    for (let cy = 0; cy < ROWS; cy++)
      if (t >= cellDelay(cx, cy, dir)) rects.push(<rect key={`${cx}-${cy}`} x={cx * CELL} y={cy * CELL} width={CELL + 1} height={CELL + 1} />);
  return (
    <AbsoluteFill>
      <Backdrop mode={from} f={f} />
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden="true">
        <defs><clipPath id="wipeClip">{rects}</clipPath></defs>
      </svg>
      <AbsoluteFill style={{ clipPath: "url(#wipeClip)" }}><Backdrop mode={to} f={f} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Lớp ô pixel phủ lên trên nội dung ở mép cảnh chuyển (giống video gốc: khối vuông lởm chởm quét qua). */
export const WipeEdge: React.FC = () => {
  const f = useCurrentFrame();
  const { from, to, t, dir } = themeAt(f);
  if (t >= 1 || from === to) return null;
  const color = to === "dark" ? C.darkBg : C.lightBg;
  const cells: React.ReactNode[] = [];
  for (let cx = 0; cx < COLS; cx++)
    for (let cy = 0; cy < ROWS; cy++) {
      const d = cellDelay(cx, cy, dir);
      const k = (t - d) / 0.22; // 0..1 trong lúc ô đang lật
      if (k > 0 && k < 1) {
        const s = Math.sin(k * Math.PI);
        cells.push(<rect key={`${cx}-${cy}`} x={cx * CELL + (CELL * (1 - s)) / 2} y={cy * CELL + (CELL * (1 - s)) / 2} width={CELL * s} height={CELL * s} fill={rnd(cx + cy * 31) > 0.85 ? C.accent : color} />);
      }
    }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} aria-hidden="true">
      {cells}
    </svg>
  );
};
