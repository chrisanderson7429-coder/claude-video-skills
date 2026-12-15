// Hiệu ứng động bổ sung để cảnh không giống slide: chú thích có đường chỉ, so sánh trước/sau,
// vạch quét, tia lửa bung, rung màn hình, dấu mộc, nhiễu glitch, chữ đập, logo tự vẽ, băng chuyền 3D.
// Mọi chuyển động đều tính theo frame.
import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { evolvePath } from "@remotion/paths";
import { K, FONT, isCalm, lerp, spr } from "./kit";

/** Rung khung (camera shake) quanh frame `at`, tắt dần trong `dur` frame. */
export const Shake: React.FC<{ at: number; amp?: number; dur?: number; children: React.ReactNode }> = ({ at, amp = 16, dur = 12, children }) => {
  const f = useCurrentFrame();
  const k = f >= at && f < at + dur ? 1 - (f - at) / dur : 0;
  // Chế độ êm: lắc mượt dạng sin, biên độ nhỏ, thay cho giật ngẫu nhiên từng frame.
  const calm = isCalm();
  const dx = k ? (calm ? Math.sin((f - at) * 1.3) * amp * 0.35 * k : (random(`sx${f}`) - 0.5) * 2 * amp * k) : 0;
  const dy = k ? (calm ? Math.cos((f - at) * 1.1) * amp * 0.2 * k : (random(`sy${f}`) - 0.5) * 2 * amp * k) : 0;
  return <AbsoluteFill style={{ translate: `${dx}px ${dy}px` }}>{children}</AbsoluteFill>;
};

/** Tia lửa vàng bung ra từ (x, y) tại frame `at`. */
export const Burst: React.FC<{ at: number; x: number; y: number; n?: number; r?: number; color?: string }> = ({ at, x, y, n = 18, r = 220, color = K.accentHi }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 26) return null;
  const p = lerp(f, at, at + 24, 0, 1);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      <circle cx={x} cy={y} r={r * 0.55 * p} fill="none" stroke={color} strokeOpacity={0.6 * (1 - p)} strokeWidth={6 * (1 - p) + 1} />
      {Array.from({ length: n }).map((_, k) => {
        const ang = (k / n) * Math.PI * 2 + random(`ba${at}${k}`) * 0.4;
        const len = r * (0.6 + random(`bl${at}${k}`) * 0.6);
        const d0 = len * p * 0.55, d1 = len * p;
        return <line key={k} x1={x + Math.cos(ang) * d0} y1={y + Math.sin(ang) * d0} x2={x + Math.cos(ang) * d1} y2={y + Math.sin(ang) * d1} stroke={color} strokeWidth={5 * (1 - p) + 1} strokeLinecap="round" opacity={1 - p} />;
      })}
    </svg>
  );
};

/** Vạch sáng quét từ trên xuống trong khung (x, y, w, h). */
export const ScanLine: React.FC<{ at: number; x: number; y: number; w: number; h: number; dur?: number; loops?: number }> = ({ at, x, y, w, h, dur = 40, loops = 1 }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > dur * loops) return null;
  const p = (t % dur) / dur;
  const yy = y + h * p;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, top: yy - y - 160, width: w, height: 160, background: "linear-gradient(180deg, transparent, rgba(212,168,67,0.22))" }} />
      <div style={{ position: "absolute", left: 0, top: yy - y, width: w, height: 4, background: K.accentHi, boxShadow: `0 0 24px ${K.accent}, 0 0 60px ${K.accent}` }} />
    </div>
  );
};

/** Chú thích: chấm nhấp nháy tại điểm (tx, ty), đường tự vẽ tới nhãn ở (lx, ly). */
export const Callout: React.FC<{ at: number; tx: number; ty: number; lx: number; ly: number; text: string; tone?: "warn" | "accent" }> = ({ at, tx, ty, lx, ly, text, tone = "warn" }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const c = tone === "warn" ? K.warn : K.accent;
  const d = `M${tx} ${ty} L${lx} ${ly}`;
  const ev = evolvePath(lerp(f, at, at + 10, 0, 1), d);
  const pulse = 1 + 0.35 * Math.abs(Math.sin((f - at) / 6));
  const s = spr(f, at + 8, 11, 160);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
        <circle cx={tx} cy={ty} r={22 * pulse} fill={c} opacity={0.25} />
        <circle cx={tx} cy={ty} r={10} fill={c} />
        <path d={d} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
      </svg>
      <div style={{ position: "absolute", left: lx, top: ly, translate: "-50% -50%", scale: String(0.4 + 0.6 * s), opacity: Math.min(1, s * 1.5), padding: "14px 24px", borderRadius: 999, fontFamily: FONT, fontWeight: 800, fontSize: 32, whiteSpace: "nowrap", color: tone === "warn" ? "#FFE1E1" : "#1A1306", background: tone === "warn" ? "rgba(120,20,20,0.92)" : K.accent, border: `2px solid ${c}`, boxShadow: `0 0 30px ${tone === "warn" ? "rgba(255,77,77,0.5)" : K.accentGlow}` }}>{text}</div>
    </>
  );
};

/**
 * So sánh trước/sau: ảnh "sau" được lộ ra bằng thanh gạt từ trái sang phải trong [from, to].
 * mode="bands": lộ ra từng dải ngang lần lượt (sửa "từng phần").
 */
export const WipeCompare: React.FC<{ at: number; before: string; after: string; x: number; y: number; w: number; h: number; from: number; to: number; mode?: "wipe" | "bands"; bands?: number; labels?: boolean }> = ({ at, before, after, x, y, w, h, from, to, mode = "wipe", bands = 5, labels = true }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = lerp(f, from, to, 0, 1);
  const img: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: w, height: h, objectFit: "cover" };
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 28, overflow: "hidden", border: `2.5px solid ${K.accent}`, boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 50px ${K.accentGlow}` }}>
      <Img src={staticFile(before)} style={img} />
      {mode === "wipe" ? (
        <Img src={staticFile(after)} style={{ ...img, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} />
      ) : (
        Array.from({ length: bands }).map((_, k) => {
          const q = lerp(f, from + (k * (to - from)) / bands, from + ((k + 1) * (to - from)) / bands, 0, 1);
          return <Img key={k} src={staticFile(after)} style={{ ...img, clipPath: `inset(${(k / bands) * 100}% ${(1 - q) * 100}% ${(1 - (k + 1) / bands) * 100}% 0)` }} />;
        })
      )}
      {mode === "wipe" && p > 0 && p < 1 && (
        <div style={{ position: "absolute", left: `${p * 100}%`, top: 0, bottom: 0, width: 5, translate: "-50% 0", background: K.accentHi, boxShadow: `0 0 30px ${K.accent}` }}>
          <div style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", width: 64, height: 64, borderRadius: 32, background: K.accent, border: "4px solid #FFF5D9", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#1A1306" }}>⇆</div>
        </div>
      )}
      {labels && (
        <>
          <div style={{ position: "absolute", left: 18, top: 18, padding: "8px 18px", borderRadius: 999, background: "rgba(120,20,20,0.9)", color: "#FFE1E1", fontFamily: FONT, fontWeight: 800, fontSize: 24, opacity: 1 - p }}>TRƯỚC</div>
          <div style={{ position: "absolute", right: 18, top: 18, padding: "8px 18px", borderRadius: 999, background: K.accent, color: "#1A1306", fontFamily: FONT, fontWeight: 800, fontSize: 24, opacity: p }}>SAU</div>
        </>
      )}
    </div>
  );
};

/** Dấu mộc đập xuống: phóng to → đúng cỡ, xoay, kèm vòng sáng. */
export const Stamp: React.FC<{ at: number; x: number; y: number; text: string; tone?: "warn" | "accent" | "ok"; size?: number; rot?: number }> = ({ at, x, y, text, tone = "warn", size = 70, rot = -8 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = spr(f, at, 9, 220);
  const c = tone === "warn" ? K.warn : tone === "ok" ? K.ok : K.accent;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2.6 - 1.6 * s), opacity: Math.min(1, s * 2), padding: `${size * 0.22}px ${size * 0.5}px`, border: `${size * 0.09}px solid ${c}`, borderRadius: size * 0.22, fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: size * 0.06, color: c, background: "rgba(12,10,7,0.55)", textShadow: `0 0 30px ${c}`, boxShadow: `0 0 50px ${c}55`, whiteSpace: "nowrap" }}>{text}</div>
  );
};

/** Nhiễu glitch (lệch kênh màu + giật ngang) trong khoảng [from, to). */
export const Glitch: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const on = !isCalm() && f >= from && f < to && random(`g${Math.floor(f / 3)}`) > 0.45;
  const dx = on ? (random(`gx${f}`) - 0.5) * 24 : 0;
  return <AbsoluteFill style={{ translate: `${dx}px 0px`, filter: on ? "drop-shadow(5px 0 0 rgba(255,0,80,0.7)) drop-shadow(-5px 0 0 rgba(0,220,255,0.7))" : undefined }}>{children}</AbsoluteFill>;
};

/** Chữ lớn đập vào màn hình (phóng to → đúng cỡ, nhòe → nét). Có đệm trên/dưới để dấu tiếng Việt chồng (Ố, Ể, Ữ) không bị cắt khi tô chữ gradient. */
export const PunchText: React.FC<{ at: number; y: number; text: string; size?: number; color?: string; gold?: boolean }> = ({ at, y, text, size = 140, color = K.text, gold }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = spr(f, at, 10, 200);
  return (
    <div style={{ position: "absolute", left: 0, top: y - size * 0.3, paddingTop: size * 0.3, paddingBottom: size * 0.12, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.2, textTransform: "uppercase", letterSpacing: -size * 0.01, // Chế độ êm: phóng nhẹ (1.35→1) và không blur — blur trên chữ phóng ×3 gây lỗi khung lặp ô khi render.
    scale: String(isCalm() ? 1.35 - 0.35 * s : 3 - 2 * s), opacity: Math.min(1, s * 1.6), filter: isCalm() ? undefined : `blur(${(1 - Math.min(1, s * 1.3)) * 20}px)`, ...(gold ? { background: "linear-gradient(180deg, #FFF1CC 0%, #E6BE63 40%, #D4A843 65%, #7E5C17 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", textShadow: "none" } : { color, textShadow: `0 10px 40px rgba(0,0,0,0.6)` }) }}>{text}</div>
  );
};

/** Logo núi (vẽ riêng cho video, không phải logo thương hiệu): nét tự vẽ rồi tô đầy. */
export const MOUNTAIN = "M20 170 L110 40 L150 98 L178 66 L240 170 Z";
export const LogoDraw: React.FC<{ at: number; x: number; y: number; size: number; fillAt?: number; color?: string; bg?: string }> = ({ at, x, y, size, fillAt, color = "#1A1306", bg = "#F7F3EC" }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const ev = evolvePath(lerp(f, at, at + 26, 0, 1), MOUNTAIN);
  const fill = fillAt !== undefined ? lerp(f, fillAt, fillAt + 10, 0, 1) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: size * 0.16, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
      <svg width={size * 0.78} height={size * 0.78} viewBox="0 0 260 210">
        <path d={MOUNTAIN} fill={color} fillOpacity={fill} stroke={color} strokeWidth={8} strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
        <circle cx={205} cy={45} r={20 * Math.min(1, fill * 1.5)} fill={K.accent} />
      </svg>
    </div>
  );
};

/** Băng chuyền 3D: các thẻ xoay quanh trục dọc; thẻ `lit(k)` sáng. */
export const Carousel3D: React.FC<{ at: number; y: number; items: React.ReactNode[]; turn?: number; lit?: number }> = ({ at, y, items, turn = 0, lit = -1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = items.length;
  const base = -lerp(f, at, at + 20, 60, 0) + turn;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: 700, perspective: 1600 }}>
      <div style={{ position: "absolute", left: 540, top: 0, width: 0, height: 700, transformStyle: "preserve-3d", transform: `rotateY(${base}deg)` }}>
        {items.map((it, k) => (
          <div key={k} style={{ position: "absolute", left: -230, top: 0, width: 460, height: 640, transform: `rotateY(${(k * 360) / n}deg) translateZ(420px)`, backfaceVisibility: "hidden", borderRadius: 34, overflow: "hidden", border: `3px solid ${k === lit ? K.accent : "rgba(255,255,255,0.15)"}`, boxShadow: k === lit ? `0 0 60px ${K.accentGlow}` : "0 30px 70px rgba(0,0,0,0.6)", background: "#15120F" }}>{it}</div>
        ))}
      </div>
    </div>
  );
};
