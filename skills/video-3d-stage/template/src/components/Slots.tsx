import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, L, Mode, MONO, SANS, SK, T, W } from "../theme";
import { EASE_IO, go, mix, pop } from "../lib";
import { CheckDot } from "./Window";

export type SlotDef = {
  icon: React.ReactNode;
  /** Ô sáng viền xanh: "sắp lắp món này". */
  focus: number;
  /** Thẻ icon bật ra trong cửa sổ rồi bay xuống ô (đáp sau 15 frame). */
  fly: number;
  /** Vị trí thẻ bật ra (toạ độ màn hình). */
  from: [number, number];
};
export const FLY = 15;

const Tile: React.FC<{ size: number; mode: Mode; children: React.ReactNode; style?: React.CSSProperties }> = ({ size, mode, children, style }) => (
  <div style={{ position: "absolute", width: size, height: size, borderRadius: SK.slot === "socket" ? size / 2 : size * 0.235, background: T[mode].slot, border: `2px solid ${T[mode].slotLine}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 600, fontSize: size * 0.33, color: T[mode].slotInk, ...style }}>{children}</div>
);

/** Thanh tiến độ: 3–7 ô "?" được lấp dần. Đây là sợi chỉ giữ người xem tới món cuối. */
export const Slots: React.FC<{ mode: Mode; slots: SlotDef[]; intro: number; outro?: number; unit: string }> = ({ mode, slots, intro, outro = 1e6, unit }) => {
  const f = useCurrentFrame();
  if (f < intro || f > outro + 12) return null;
  const n = slots.length, c = T[mode];
  const x0 = (W - (n * L.slot + (n - 1) * L.slotGap)) / 2;
  const done = slots.filter((s) => f >= s.fly + FLY).length;
  const deal = 5, big = 330, dealt = intro + n * deal + 6; // chia bài: ô lớn trong suốt lướt ngang, để lại từng ô nhỏ
  const down = go(f, dealt + 6, 10, EASE_IO);
  const out = go(f, outro, 12);
  const midS = Math.min(150, (W - 60 - (n - 1) * 22) / n), midX0 = (W - (n * midS + (n - 1) * 22)) / 2, midY = 1020;
  const sweep = go(f, intro, n * deal + 4, (t) => t);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - out, translate: `0 ${out * 60}px` }}>
      {f < dealt + 2 && (
        <Tile size={big} mode={mode} style={{ left: mix(60, W - big - 60, sweep), top: midY - 95, opacity: 0.86 * go(f, intro, 4) * (1 - go(f, dealt - 4, 6)), boxShadow: "0 30px 80px rgba(0,0,0,.5)" }}>?</Tile>
      )}
      {slots.map((s, i) => {
        const inn = go(f, intro + i * deal + 3, 6);
        const size = mix(midS, L.slot, down);
        const x = mix(midX0 + i * (midS + 22), x0 + i * (L.slot + L.slotGap), down), y = mix(midY, L.slotY, down);
        const landed = f >= s.fly + FLY, focus = f >= s.focus && !landed;
        const hop = landed ? -18 * Math.sin(Math.PI * go(f, s.fly + FLY + 1, 11, (t) => t)) : 0;
        return (
          <React.Fragment key={i}>
            <Tile size={size} mode={mode} style={{ left: x, top: y + hop, opacity: inn, ...(SK.slot === "socket" && !landed ? { border: `3px dashed ${blend(c.slotLine, c.ink, 0.3)}` } : {}), ...(focus ? { border: `4px solid ${c.selLine}`, color: c.ink, boxShadow: `0 0 34px ${c.selLine}77` } : {}) }}>
              {landed ? <div style={{ width: size * 0.58, height: size * 0.58 }}>{s.icon}</div> : "?"}
            </Tile>
            {landed && <div style={{ position: "absolute", left: x + size - 27, top: y - 13 + hop, scale: String(pop(f, s.fly + FLY + 4)) }}><CheckDot size={38} /></div>}
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: W, top: L.countY - 18, textAlign: "center", fontFamily: MONO, fontWeight: 500, fontSize: 26, color: c.dim, opacity: go(f, dealt + 14, 6) }}>{done} / {n} {unit}</div>
      {slots.map((s, i) => {
        if (f < s.fly || f >= s.fly + FLY) return null;
        const t = go(f, s.fly + 4, FLY - 4, EASE_IO), up = pop(f, s.fly, 14);
        const tx = x0 + i * (L.slot + L.slotGap) + L.slot / 2, ty = L.slotY + L.slot / 2;
        const size = mix(200, L.slot, t) * Math.min(1.05, up);
        return (
          <Tile key={i} size={size} mode={mode} style={{ left: mix(s.from[0], tx, t) - size / 2, top: mix(s.from[1], ty, t) - size / 2 - Math.sin(Math.PI * t) * 60, boxShadow: "0 24px 60px rgba(0,0,0,.45)" }}>
            <div style={{ width: size * 0.58, height: size * 0.58 }}>{s.icon}</div>
          </Tile>
        );
      })}
    </div>
  );
};

/** Nhãn "lời hứa" dưới cửa sổ ở đoạn mở đầu, trước khi thanh ô xuất hiện. */
export const HookLabel: React.FC<{ mode: Mode; until: number; children: React.ReactNode }> = ({ mode, until, children }) => {
  const f = useCurrentFrame(), o = go(f, until, 7);
  if (o >= 1) return null;
  return <div style={{ position: "absolute", left: 0, width: W, top: 1388, display: "flex", gap: 18, alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 600, fontSize: 50, letterSpacing: "-1.6px", color: T[mode].ink, opacity: 1 - o, filter: o ? `blur(${o * 14}px)` : undefined }}>{children}</div>;
};
