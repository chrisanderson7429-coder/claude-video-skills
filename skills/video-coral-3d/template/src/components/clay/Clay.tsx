import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade, rgba } from "../../theme";
import { between, enter, popIn, rnd } from "../../lib";
import { Icon, IconName } from "./Icon";

/*
 * Bộ vật thể "đất sét 3D" (clay): mọi vật có gradient sáng ở mép trên, bóng mềm bên dưới,
 * viền sáng mảnh, bo góc lớn. Vật đặt bằng <Place x y at> (x, y = tâm vật, khung 1080×1920).
 * Mọi tham số thời gian (at, on, press…) là frame TƯƠNG ĐỐI trong cảnh (lấy bằng q("cụm từ")).
 */

// ───────────── chất liệu ─────────────
export const clay = (color: string, r = 28): React.CSSProperties => ({
  borderRadius: r,
  background: `linear-gradient(180deg, ${shade(color, 0.22)} 0%, ${color} 38%, ${shade(color, -0.2)} 100%)`,
  boxShadow: `inset 0 3px 0 rgba(255,255,255,0.35), inset 0 -8px 16px rgba(0,0,0,0.22), 0 26px 50px rgba(0,0,0,0.35)`,
});
export const metal = (r = 24): React.CSSProperties => ({
  borderRadius: r,
  background: `linear-gradient(180deg, #3B322D 0%, #241D1A 60%, #1B1513 100%)`,
  boxShadow: `inset 0 2px 0 rgba(255,255,255,0.12), inset 0 -6px 14px rgba(0,0,0,0.45), 0 30px 60px rgba(0,0,0,0.45)`,
});
export const cream = (r = 24): React.CSSProperties => ({
  borderRadius: r,
  background: `linear-gradient(180deg, #FFFFFF 0%, ${C.cream} 45%, ${C.creamShade} 100%)`,
  boxShadow: `inset 0 3px 0 #fff, inset 0 -8px 14px rgba(120,90,70,0.18), 0 24px 44px rgba(0,0,0,0.28)`,
});
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({ fontFamily: MONO, fontSize: size, fontWeight: weight, color, letterSpacing: "0.08em" });

// ───────────── đặt vật ─────────────
type PlaceProps = {
  x: number; y: number; at?: number; out?: number; s?: number; rot?: number; float?: boolean; z?: number;
  /** Di chuyển theo thời gian: hàm nhận frame trả về {x, y, s, rot} để ghi đè. */
  move?: (f: number) => Partial<{ x: number; y: number; s: number; rot: number; o: number }>;
  children: React.ReactNode;
};
/** Đặt vật tại tâm (x, y). Vào cảnh bằng nảy + mờ → rõ; `out` = frame rời cảnh (thu nhỏ, nhoè). */
export const Place: React.FC<PlaceProps> = ({ x, y, at = 0, out, s = 1, rot = 0, float, z, move, children }) => {
  const f = useCurrentFrame();
  const e = enter(f, at);
  const m = move ? move(f) : {};
  const o2 = out !== undefined ? between(f, out, out + 8, 1, 0) : 1;
  if (f < at - 1 || o2 <= 0) return null;
  const bob = float ? Math.sin(f / 18 + x) * 8 : 0;
  const sc = (m.s ?? s) * (0.6 + 0.4 * e.s) * (0.7 + 0.3 * o2);
  return (
    <div
      style={{
        position: "absolute", left: m.x ?? x, top: (m.y ?? y) + bob, zIndex: z,
        transform: `translate(-50%, -50%) scale(${sc}) rotate(${m.rot ?? rot}deg)`,
        opacity: e.o * o2 * (m.o ?? 1),
        filter: e.blur + (1 - o2) * 12 > 0.3 ? `blur(${e.blur + (1 - o2) * 12}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

/** Bóng đổ mềm dưới chân vật. */
export const FloorShadow: React.FC<{ w: number; dark?: boolean }> = ({ w, dark = true }) => (
  <div style={{ width: w, height: w * 0.12, borderRadius: "50%", background: dark ? "rgba(0,0,0,0.55)" : "rgba(110,70,50,0.22)", filter: "blur(14px)" }} />
);

// ───────────── quạt ─────────────
export const Fan: React.FC<{ d: number; speed?: number; glow?: number }> = ({ d, speed = 4, glow = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: d, height: d, borderRadius: d * 0.22, background: "#16110F", boxShadow: `inset 0 2px 6px rgba(0,0,0,0.8), 0 0 ${glow * 40}px ${C.accentGlow}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={d * 0.86} height={d * 0.86} viewBox="-50 -50 100 100" style={{ rotate: `${f * speed}deg` }}>
        {Array.from({ length: 7 }, (_, k) => (
          <path key={k} transform={`rotate(${(k * 360) / 7})`} d="M0 -6 C 10 -20, 22 -36, 6 -44 C 0 -30, -4 -18, 0 -6Z" fill={glow > 0.5 ? C.accentSoft : C.accent} />
        ))}
        <circle r={9} fill="#2A211D" stroke={C.accent} strokeWidth={3} />
      </svg>
    </div>
  );
};

// ───────────── case máy tính ─────────────
export type TowerProps = {
  /** nhãn trên card đồ hoạ (vd "12 GB", "BẬN") */ gpuLabel?: string;
  /** 0..1 độ sáng RAM / GPU / CPU (dùng between(f,…) để làm sáng dần) */ ram?: number; gpu?: number; cpu?: number;
  fanSpeed?: number; brand?: string; ssd?: number;
};
/** Case máy tính đặt đứng, nắp kính, quạt CPU quay, 4 thanh RAM, khe card đồ hoạ, ổ SSD. Kích thước 420×580. */
export const Tower: React.FC<TowerProps> = ({ gpuLabel = "12 GB", ram = 0, gpu = 0, cpu = 0, fanSpeed = 4, brand = "* local", ssd = 0.3 }) => (
  <div style={{ position: "relative", width: 420, height: 580 }}>
    {/* thành bên (khối 3D) */}
    <div style={{ ...abs(360, 26, 70, 540), ...clay(C.accent, 18), transform: "skewY(-8deg)", transformOrigin: "0 0" }}>
      {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(18, 110 + k * 120, 34, 34), borderRadius: 17, background: shade(C.accent, -0.15), boxShadow: "inset 0 3px 6px rgba(0,0,0,0.35)" }} />)}
    </div>
    {/* mặt trước */}
    <div style={{ ...abs(0, 20, 370, 560), ...metal(26), border: `3px solid ${shade(C.accent, -0.1)}` }}>
      <div style={{ ...abs(22, 22, 320, 512), borderRadius: 16, border: "2px solid rgba(255,255,255,0.08)", background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 35%)" }} />
      <div style={{ ...abs(60, 46, 80, 20), ...mono(17, C.accentSoft) }}>CPU</div>
      <div style={{ ...abs(70, 72, 140, 140) }}><Fan d={140} speed={fanSpeed + cpu * 14} glow={cpu} /></div>
      <div style={{ ...abs(246, 46, 80, 20), ...mono(17, C.accentSoft) }}>RAM</div>
      <div style={{ ...abs(240, 72, 92, 150), borderRadius: 10, border: `2px solid ${ram > 0.3 ? C.accentSoft : "transparent"}`, display: "flex", gap: 7, padding: 8, boxShadow: ram > 0.3 ? `0 0 ${ram * 30}px ${C.accentGlow}` : undefined }}>
        {[0, 1, 2, 3].map((k) => <div key={k} style={{ flex: 1, borderRadius: 6, background: ram > 0.3 ? `linear-gradient(180deg, ${C.accentSoft}, ${C.accent})` : `linear-gradient(180deg, ${C.accent}, ${C.accentDeep})`, opacity: 0.8 + 0.2 * ram }} />)}
      </div>
      <div style={{ ...abs(40, 250, 80, 20), ...mono(17, C.accentSoft) }}>GPU</div>
      <div style={{ ...abs(34, 276, 300, 104), borderRadius: 16, background: "#181210", border: `2px solid ${gpu > 0.3 ? "#FFE7DD" : "rgba(255,255,255,0.1)"}`, boxShadow: gpu > 0.3 ? `0 0 ${gpu * 40}px ${C.accentGlow}` : undefined, display: "flex", alignItems: "center", gap: 14, padding: "0 16px" }}>
        <Fan d={70} speed={fanSpeed + gpu * 12} glow={gpu} /><Fan d={70} speed={fanSpeed + gpu * 12} glow={gpu} />
        <div style={{ marginLeft: "auto", ...mono(22, "#fff"), border: `2px solid ${C.accent}`, borderRadius: 10, padding: "8px 10px", background: gpu > 0.5 ? rgba(C.accent, 0.35) : "transparent" }}>{gpuLabel}</div>
      </div>
      <div style={{ ...abs(46, 410, 200, 34), borderRadius: 10, background: "linear-gradient(180deg,#F4EEE8,#D8CEC5)", padding: 7 }}>
        <div style={{ width: `${ssd * 100}%`, height: "100%", borderRadius: 6, background: C.accent }} />
      </div>
      <div style={{ ...abs(258, 418, 60, 20), ...mono(16, C.accentSoft) }}>SSD</div>
      <div style={{ ...abs(40, 470, 140, 40), display: "flex", gap: 9 }}>{Array.from({ length: 8 }, (_, k) => <div key={k} style={{ width: 9, borderRadius: 4, background: "#0F0B0A" }} />)}</div>
      <div style={{ ...abs(200, 478, 160, 24), ...mono(18, C.accentSoft, 500) }}>{brand}</div>
    </div>
  </div>
);

// ───────────── màn hình + terminal ─────────────
export type TermLine = { at: number; text: string; color?: string };
/** Màn hình viền màu nhấn, terminal gõ chữ theo frame. Kích thước 540×470. */
export const Monitor: React.FC<{ title?: string; badge?: string; lines?: TermLine[]; children?: React.ReactNode }> = ({ title = "terminal", badge = "LOCAL", lines = [], children }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 540, height: 470 }}>
      <div style={{ ...abs(0, 0, 540, 360), ...clay(C.accent, 30), padding: 18 }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 16, background: "linear-gradient(180deg,#1C1513,#120D0C)", boxShadow: "inset 0 4px 16px rgba(0,0,0,0.7)", padding: "18px 22px", overflow: "hidden", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: C.accent }} />
            <div style={{ ...mono(22, "#F4ECE6"), letterSpacing: "0.02em" }}>{title}</div>
            <div style={{ marginLeft: "auto", ...mono(16, C.accentDeep), background: C.accentSoft, borderRadius: 6, padding: "3px 10px" }}>{badge}</div>
          </div>
          {lines.map((l, k) => {
            const n = Math.max(0, Math.min(l.text.length, Math.floor((f - l.at) * 1.6)));
            if (f < l.at) return null;
            return <div key={k} style={{ ...mono(20, l.color ?? "#E9DDD5", 500), letterSpacing: "0.01em", lineHeight: 1.6, whiteSpace: "pre" }}>{l.text.slice(0, n)}{n < l.text.length && f % 10 < 5 ? "▍" : ""}</div>;
          })}
          {children}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,0.07) 0%, transparent 30%)" }} />
        </div>
      </div>
      <div style={{ ...abs(235, 360, 70, 60), background: `linear-gradient(90deg, ${C.accentDeep}, ${C.accent}, ${C.accentDeep})` }} />
      <div style={{ ...abs(150, 410, 240, 40), ...clay(C.accent, 20) }} />
    </div>
  );
};

// ───────────── phím bấm ─────────────
/** Phím kem 3D. `press` = frame bấm (phím lún xuống 6 frame). */
export const Keycap: React.FC<{ label?: string; w?: number; press?: number; accent?: boolean }> = ({ label = "ENTER ↵", w = 220, press, accent }) => {
  const f = useCurrentFrame();
  const d = press !== undefined && f >= press && f < press + 8 ? Math.sin(((f - press) / 8) * Math.PI) : 0;
  return (
    <div style={{ position: "relative", width: w, height: 140 }}>
      <div style={{ ...abs(0, 28, w, 110), borderRadius: 26, background: accent ? C.accentDeep : "#BDB2A8" }} />
      <div style={{ ...abs(0, 10 + d * 16, w, 112), ...(accent ? clay(C.accent, 26) : cream(26)), display: "flex", alignItems: "center", justifyContent: "center", ...(label.length <= 2 ? { fontFamily: SANS, fontWeight: 900, fontSize: 70, color: accent ? "#fff" : "#2A211D" } : mono(30, accent ? "#fff" : "#2A211D")) }}>{label}</div>
    </div>
  );
};

// ───────────── thẻ giá ─────────────
/** Thẻ giá treo dây. `cut` = frame bị cắt (rơi xuống, xoay). Kích thước 250×330. */
export const PriceTag: React.FC<{ big?: string; small?: string; cut?: number }> = ({ big = "$$$", small = "MỖI THÁNG", cut }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 9) * 4;
  const fall = cut !== undefined ? Math.max(0, f - cut) : 0;
  return (
    <div style={{ position: "relative", width: 250, height: 330, translate: `0px ${fall * fall * 1.4}px`, rotate: `${sway + fall * 2.5}deg`, transformOrigin: "50% 0%", opacity: fall > 18 ? 0 : 1 }}>
      {fall === 0 && <div style={{ ...abs(123, -160, 4, 170), background: "rgba(255,255,255,0.7)" }} />}
      <div style={{ ...abs(0, 0, 250, 330), ...cream(22), clipPath: "polygon(30% 0, 70% 0, 100% 16%, 100% 100%, 0 100%, 0 16%)" }} />
      <div style={{ ...abs(108, 26, 34, 34), borderRadius: 17, background: "#3A2F2A", boxShadow: "inset 0 3px 4px rgba(0,0,0,0.6)" }} />
      <div style={{ ...abs(30, 82, 190, 8), borderRadius: 4, background: C.accent }} />
      <div style={{ ...abs(0, 110, 250, 120), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 96, color: "#1A1614", letterSpacing: "-0.04em" }}>{big}</div>
      <div style={{ ...abs(0, 240, 250, 40), textAlign: "center", ...mono(24, C.accentDeep) }}>{small}</div>
    </div>
  );
};

// ───────────── khối mô hình (lưới viên vuông) ─────────────
export type BrickProps = {
  cols?: number; rows?: number; cell?: number;
  /** 0..1 mức nứt (vệt sáng trắng) */ crack?: number;
  /** 0..1 mức vỡ ra thành hạt bay tung */ burst?: number;
  /** danh sách ô đang sáng (chỉ số) */ lit?: number[];
  color?: string;
};
/** Khối mô hình AI: lưới viên vuông bo tròn, có thể nứt, vỡ tung, sáng từng ô. */
export const Brick: React.FC<BrickProps> = ({ cols = 6, rows = 8, cell = 52, crack = 0, burst = 0, lit = [], color }) => {
  const col = color ?? C.accent;
  const W = cols * cell + 24, H = rows * cell + 24;
  return (
    <div style={{ position: "relative", width: W, height: H }}>
      {burst < 0.05 && <div style={{ ...abs(0, 0, W, H), ...clay(shade(col, -0.1), 34) }} />}
      {Array.from({ length: cols * rows }, (_, k) => {
        const cx = k % cols, cy = Math.floor(k / cols);
        const ang = rnd(k) * Math.PI * 2, dist = 200 + rnd(k + 9) * 520;
        const bx = Math.cos(ang) * dist * burst, by = Math.sin(ang) * dist * burst * 0.7;
        const on = lit.includes(k);
        return (
          <div
            key={k}
            style={{
              ...abs(12 + cx * cell + 3 + bx, 12 + cy * cell + 3 + by, cell - 6, cell - 6), borderRadius: cell * 0.24,
              background: on ? "linear-gradient(180deg,#FFFFFF,#FFE3D8)" : `linear-gradient(180deg, ${shade(col, 0.25)} 0%, ${col} 50%, ${shade(col, -0.15)} 100%)`,
              boxShadow: on ? `0 0 26px ${C.accentGlow}, 0 0 8px #fff` : `inset 0 3px 0 rgba(255,255,255,0.3), inset 0 -4px 6px rgba(0,0,0,0.18)`,
              rotate: `${burst * (rnd(k + 4) - 0.5) * 220}deg`, opacity: 1 - burst * 0.4,
            }}
          />
        );
      })}
      {crack > 0 && (
        <svg style={{ ...abs(0, 0, W, H), overflow: "visible" }} viewBox={`0 0 ${W} ${H}`}>
          <path d={`M${W * 0.45} 0 L${W * 0.55} ${H * 0.25} L${W * 0.4} ${H * 0.38} L${W * 0.58} ${H * 0.55} L${W * 0.5} ${H * 0.75} M${W * 0.4} ${H * 0.38} L${W * 0.12} ${H * 0.46} M${W * 0.58} ${H * 0.55} L${W * 0.85} ${H * 0.5}`}
            stroke="#FFF6F1" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack}
            style={{ filter: `drop-shadow(0 0 10px ${C.accentSoft})` }} />
        </svg>
      )}
    </div>
  );
};

/** Bầy hạt: rất nhiều viên vuông nhỏ hiện dần từ tâm thành một lưới rộng (minh hoạ "hàng nghìn mảnh"). */
export const Swarm: React.FC<{ at: number; cols?: number; rows?: number; cell?: number; lit?: number[]; litAt?: number }> = ({ at, cols = 30, rows = 18, cell = 26, lit = [], litAt = 9e9 }) => {
  const f = useCurrentFrame();
  const W = cols * cell, H = rows * cell;
  return (
    <div style={{ position: "relative", width: W, height: H }}>
      {Array.from({ length: cols * rows }, (_, k) => {
        const cx = k % cols, cy = Math.floor(k / cols);
        const dc = Math.hypot(cx - cols / 2, (cy - rows / 2) * 1.4) / (cols / 2);
        const t = popIn(f, at + dc * 14 + rnd(k) * 5, 14);
        const on = f >= litAt && lit.includes(k);
        const dim = f >= litAt && !on ? 0.45 : 1;
        return (
          <div key={k} style={{
            ...abs(cx * cell + 2, cy * cell + 2, cell - 4, cell - 4), borderRadius: 5,
            background: on ? "#FFFFFF" : `linear-gradient(180deg, ${shade(C.accent, 0.25)}, ${C.accent})`,
            boxShadow: on ? `0 0 18px ${C.accent}, 0 0 6px #fff` : undefined,
            opacity: Math.min(1, t) * dim, scale: String(on ? 1.25 : t),
          }} />
        );
      })}
    </div>
  );
};

// ───────────── đồng hồ đo ─────────────
/** Đồng hồ bán nguyệt: `value` 0..1 vị trí kim, `label` chữ nhỏ dưới tâm, `unit` chữ trong mặt. Rộng 380. */
export const Gauge: React.FC<{ value: number; label?: string; unit?: string; readout?: string; dark?: boolean }> = ({ value, label = "", unit = "", readout, dark }) => {
  const a = -90 + 180 * Math.max(0, Math.min(1.05, value));
  return (
    <div style={{ position: "relative", width: 380, height: 260 }}>
      <div style={{ ...abs(0, 0, 380, 260), ...(dark ? metal(190) : cream(190)), borderRadius: "190px 190px 40px 40px" }} />
      <svg viewBox="-190 -190 380 260" style={abs(0, 0, 380, 260)}>
        <path d={describeArc(150, -90, -90 + 180 * value)} stroke={C.accent} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.9} />
        {Array.from({ length: 11 }, (_, k) => {
          const r = ((-180 + k * 18) * Math.PI) / 180;
          return <line key={k} x1={Math.cos(r) * 128} y1={Math.sin(r) * 128} x2={Math.cos(r) * (k % 5 === 0 ? 104 : 114)} y2={Math.sin(r) * (k % 5 === 0 ? 104 : 114)} stroke={dark ? "#E8DCD4" : "#3A2F2A"} strokeWidth={k % 5 === 0 ? 6 : 3} strokeLinecap="round" />;
        })}
        <g transform={`rotate(${a})`}>
          <path d="M-9 0 L0 -120 L9 0Z" fill={C.accentDeep} />
        </g>
        <circle r={20} fill="#2A211D" />
        {unit && <text y={-52} textAnchor="middle" style={{ ...mono(30, dark ? "#fff" : "#2A211D", 700) }} fill={dark ? "#fff" : "#2A211D"}>{unit}</text>}
        {readout && <text y={50} textAnchor="middle" fill={C.accentDeep} style={{ fontFamily: MONO, fontSize: 30, fontWeight: 700 }}>{readout}</text>}
      </svg>
      {label && <div style={{ ...abs(0, 214, 380, 30), textAlign: "center", ...mono(18, dark ? "#E8DCD4" : "#5A4C44") }}>{label}</div>}
    </div>
  );
};
function describeArc(r: number, a0: number, a1: number) {
  const p = (a: number) => [Math.cos(((a - 90) * Math.PI) / 180) * r, Math.sin(((a - 90) * Math.PI) / 180) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(Math.max(a0 + 0.1, a1));
  return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

// ───────────── card đồ hoạ ─────────────
/** Card đồ hoạ nằm ngang, 3 quạt, nhãn dung lượng. Kích thước 620×200. `glow` 0..1. */
export const Gpu: React.FC<{ label?: string; glow?: number; fanSpeed?: number }> = ({ label = "12 GB", glow = 0, fanSpeed = 5 }) => (
  <div style={{ position: "relative", width: 620, height: 200 }}>
    <div style={{ ...abs(0, 0, 620, 170), ...metal(26), border: `3px solid ${glow > 0.3 ? C.accentSoft : shade(C.accent, -0.2)}`, boxShadow: `0 30px 60px rgba(0,0,0,0.45), 0 0 ${glow * 60}px ${C.accentGlow}`, display: "flex", alignItems: "center", gap: 18, padding: "0 22px" }}>
      <Fan d={124} speed={fanSpeed} glow={glow} /><Fan d={124} speed={fanSpeed} glow={glow} />
      <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div style={{ ...mono(34, "#fff"), border: `3px solid ${C.accent}`, borderRadius: 14, padding: "10px 14px", background: rgba(C.accent, 0.25 + glow * 0.3) }}>{label}</div>
        <div style={{ ...mono(16, C.accentSoft, 500) }}>VRAM</div>
      </div>
    </div>
    <div style={{ ...abs(40, 168, 540, 22), borderRadius: "0 0 10px 10px", background: `repeating-linear-gradient(90deg, ${C.accent} 0 14px, ${C.accentDeep} 14px 20px)` }} />
  </div>
);

// ───────────── tủ máy chủ ─────────────
/** Tủ máy chủ cao, các khay sáng dần theo `fill` 0..1. Kích thước 320×560. */
export const Server: React.FC<{ fill?: number; label?: string }> = ({ fill = 0, label = "MÁY CHỦ" }) => (
  <div style={{ position: "relative", width: 320, height: 560 }}>
    <div style={{ ...abs(0, 0, 320, 560), ...metal(22), border: `3px solid ${shade(C.accent, -0.2)}` }} />
    <div style={{ ...abs(0, 0, 320, 54), ...clay(C.accent, 20), borderRadius: "20px 20px 6px 6px", display: "flex", alignItems: "center", justifyContent: "center", ...mono(22, "#fff") }}>{label}</div>
    {Array.from({ length: 9 }, (_, k) => {
      const on = fill * 9 > 8 - k;
      return (
        <div key={k} style={{ ...abs(22, 74 + k * 52, 276, 40), borderRadius: 8, background: "#130E0C", display: "flex", gap: 7, alignItems: "center", padding: "0 12px" }}>
          {Array.from({ length: 10 }, (_, j) => <div key={j} style={{ flex: 1, height: 22, borderRadius: 3, background: on ? (j < 8 ? C.accentSoft : C.accent) : "#2A211D", boxShadow: on && j < 8 ? `0 0 8px ${C.accentGlow}` : undefined }} />)}
        </div>
      );
    })}
  </div>
);

// ───────────── điện thoại + bình luận ─────────────
export type Comment = { at: number; text: string; hot?: boolean };
/** Điện thoại kem, khung bình luận nổi lên lần lượt. Kích thước 340×660. */
export const Phone: React.FC<{ comments: Comment[]; title?: string }> = ({ comments, title = "Bình luận" }) => {
  const f = useCurrentFrame();
  const shown = comments.filter((c) => f >= c.at);
  return (
    <div style={{ position: "relative", width: 340, height: 660 }}>
      <div style={{ ...abs(0, 0, 340, 660), ...cream(54), border: `6px solid ${C.accent}` }} />
      <div style={{ ...abs(130, 22, 80, 22), borderRadius: 11, background: "#2A211D" }} />
      <div style={{ ...abs(28, 70, 284, 40), fontFamily: SANS, fontWeight: 800, fontSize: 28, color: "#2A211D" }}>{title}</div>
      <div style={{ ...abs(20, 120, 300, 500), overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12 }}>
        {shown.map((c, k) => {
          const p = popIn(f, c.at, 12);
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 18, background: c.hot ? rgba(C.accent, 0.14) : "#fff", border: c.hot ? `2px solid ${C.accent}` : "2px solid #EFE7E1", scale: String(0.6 + 0.4 * p), opacity: p, transformOrigin: "0 100%" }}>
              <div style={{ width: 38, height: 38, borderRadius: 19, background: `hsl(${(k * 47) % 360} 55% 72%)`, flexShrink: 0 }} />
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: c.hot ? C.accentDeep : "#2A211D" }}>{c.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ───────────── nhãn / thẻ nhỏ ─────────────
/** Nhãn viên thuốc nổi: tone = dark | light | accent. */
export const Pill: React.FC<{ text: string; icon?: IconName; tone?: "dark" | "light" | "accent"; size?: number }> = ({ text, icon, tone = "light", size = 26 }) => {
  const st = tone === "dark" ? metal(999) : tone === "accent" ? clay(C.accent, 999) : cream(999);
  const color = tone === "light" ? "#2A211D" : "#fff";
  return (
    <div style={{ ...st, display: "inline-flex", alignItems: "center", gap: 12, padding: `${size * 0.5}px ${size * 0.9}px`, ...mono(size, color), whiteSpace: "nowrap" }}>
      {icon && <Icon name={icon} size={size * 1.3} color={tone === "light" ? C.accent : "#fff"} stroke={2.6} />}
      {text}
    </div>
  );
};

/** Ô chữ (token) dùng cho dây chuyền từ: viền nét đứt khi là "đoán", nền đặc khi đã "duyệt". */
export const Token: React.FC<{ text: string; state?: "guess" | "ok" | "solid" }> = ({ text, state = "solid" }) => (
  <div style={{
    padding: "12px 20px", borderRadius: 14, ...mono(34, state === "solid" ? "#fff" : C.accentDeep),
    background: state === "solid" ? `linear-gradient(180deg, ${shade(C.accent, 0.15)}, ${C.accentDeep})` : state === "ok" ? "#FFF4EF" : "rgba(255,255,255,0.6)",
    border: state === "guess" ? `3px dashed ${C.accent}` : `3px solid ${state === "ok" ? C.accent : shade(C.accent, 0.2)}`,
    boxShadow: state === "solid" ? `0 8px 18px ${C.accentGlow}` : "0 6px 14px rgba(0,0,0,0.08)", whiteSpace: "nowrap",
  }}>{text}</div>
);

/** Số chạy từ `from` tới `to` trong khoảng [at, at+dur], định dạng kiểu Việt Nam (1.234). */
export const Counter: React.FC<{ from?: number; to: number; at: number; dur?: number; size?: number; color?: string; suffix?: string }> = ({ from = 0, to, at, dur = 24, size = 80, color, suffix = "" }) => {
  const f = useCurrentFrame();
  const v = Math.round(between(f, at, at + dur, from, to));
  return <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.04em", color: color ?? "#2A211D", fontVariantNumeric: "tabular-nums" }}>{v.toLocaleString("vi-VN")}{suffix}</div>;
};

/** Thanh so sánh ngang có nhãn: value 0..1. */
export const Meter: React.FC<{ label: string; value: number; w?: number; hot?: boolean }> = ({ label, value, w = 520, hot }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 150, textAlign: "right", ...mono(22, hot ? C.accentDeep : "#7A6C63") }}>{label}</div>
    <div style={{ width: w, height: 38, borderRadius: 19, ...metal(19), padding: 6 }}>
      <div style={{ width: `${Math.max(0.06, value) * 100}%`, height: "100%", borderRadius: 13, background: hot ? `linear-gradient(90deg, ${C.accent}, ${C.accentSoft})` : "linear-gradient(90deg,#8D817A,#B8ADA6)", boxShadow: hot ? `0 0 16px ${C.accentGlow}` : undefined }} />
    </div>
  </div>
);

/** Huy hiệu khiên + dấu tick (an toàn, đã xong). Rộng 200. `at` = lúc tick tự vẽ. */
export const CheckBadge: React.FC<{ at: number; size?: number }> = ({ at, size = 200 }) => {
  const f = useCurrentFrame();
  const d = between(f, at + 4, at + 14, 0, 1);
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 100 110" style={{ filter: `drop-shadow(0 16px 30px ${C.accentGlow})` }}>
      <defs><linearGradient id="shieldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shade(C.accent, 0.3)} /><stop offset="1" stopColor={C.accentDeep} /></linearGradient></defs>
      <path d="M50 4l40 14v30c0 28-18 48-40 58C28 96 10 76 10 48V18z" fill="url(#shieldG)" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
      <path d="M30 54l14 14 28-30" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
    </svg>
  );
};

/** Bong bóng chat. side = left (máy) | right (người dùng). */
export const Bubble: React.FC<{ text: string; side?: "left" | "right" }> = ({ text, side = "left" }) => (
  <div style={{ maxWidth: 520, padding: "18px 24px", borderRadius: 26, borderBottomLeftRadius: side === "left" ? 6 : 26, borderBottomRightRadius: side === "right" ? 6 : 26, ...(side === "right" ? clay(C.accent, 26) : cream(26)), fontFamily: SANS, fontWeight: 700, fontSize: 32, color: side === "right" ? "#fff" : "#2A211D", lineHeight: 1.3 }}>{text}</div>
);

/** Hộp phần mềm (gói cài đặt) có nắp. Kích thước 300×280. `open` = frame mở nắp. */
export const Box: React.FC<{ label?: string; open?: number }> = ({ label = "APP", open }) => {
  const f = useCurrentFrame();
  const o = open !== undefined ? popIn(f, open, 10) : 0;
  return (
    <div style={{ position: "relative", width: 300, height: 280 }}>
      <div style={{ ...abs(10, 80, 280, 200), ...clay(C.accent, 22), display: "flex", alignItems: "center", justifyContent: "center", ...mono(34, "#fff") }}>{label}</div>
      <div style={{ ...abs(120, 80, 60, 200), background: "rgba(255,255,255,0.85)" }} />
      <div style={{ ...abs(0, 40, 300, 60), ...clay(shade(C.accent, 0.1), 18), translate: `${o * 40}px ${-o * 80}px`, rotate: `${o * 24}deg` }} />
    </div>
  );
};

/** Máy bay giấy (gửi link). */
export const Plane: React.FC<{ size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.25))" }}>
    <path d="M4 46L96 8 62 92 46 60z" fill="#FFFFFF" />
    <path d="M46 60L96 8 36 54z" fill="#E6DED7" />
    <path d="M46 60l2 22 10-14z" fill="#CFC5BC" />
  </svg>
);

// ───────────── hiệu ứng ─────────────
/** Vòng sóng xung kích mảnh lan ra tại frame `at`. Đặt trong khung 1080×1920 (x, y là tâm). */
export const Ring: React.FC<{ at: number; x: number; y: number; r?: number; color?: string; dur?: number }> = ({ at, x, y, r = 380, color, dur = 18 }) => {
  const f = useCurrentFrame();
  const t = (f - at) / dur;
  if (t < 0 || t > 1) return null;
  const e = 1 - Math.pow(1 - t, 3);
  const rr = 40 + e * r;
  return <div style={{ position: "absolute", left: x - rr, top: y - rr, width: rr * 2, height: rr * 2, borderRadius: "50%", border: `${4 * (1 - t) + 1.5}px solid ${color ?? C.accent}`, opacity: 1 - t }} />;
};

/** Sao/confetti bung ra từ (x, y) tại frame `at`. */
export const Stars: React.FC<{ at: number; x: number; y: number; n?: number; spread?: number }> = ({ at, x, y, n = 18, spread = 340 }) => {
  const f = useCurrentFrame();
  const t = (f - at) / 30;
  if (t < 0 || t > 1) return null;
  const e = 1 - Math.pow(1 - t, 2.4);
  return (
    <>
      {Array.from({ length: n }, (_, k) => {
        const a = rnd(k + at) * Math.PI * 2, d = spread * (0.4 + rnd(k * 3 + at) * 0.6) * e;
        const s = 18 + rnd(k * 7) * 22;
        return (
          <div key={k} style={{ position: "absolute", left: x + Math.cos(a) * d - s / 2, top: y + Math.sin(a) * d - s / 2 + t * t * 120, width: s, height: s, opacity: 1 - t, rotate: `${t * 300 * (rnd(k) - 0.5)}deg` }}>
            {k % 3 === 0 ? <div style={{ width: s * 0.6, height: s * 0.6, borderRadius: 3, background: C.accentSoft }} /> : <Icon name="star" size={s} color={C.accent} fill={k % 2 ? C.accent : C.accentSoft} stroke={1} />}
          </div>
        );
      })}
    </>
  );
};

/** Chớp sáng toàn màn hình ngắn (6 frame). */
export const Flash: React.FC<{ at: number; color?: string }> = ({ at, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const t = (f - at) / 6;
  if (t < 0 || t > 1) return null;
  return <div style={{ position: "absolute", inset: 0, background: color, opacity: (1 - t) * 0.35 }} />;
};

/** Gạch chéo (X) tự vẽ đè lên vật — "không còn nữa". */
export const Slash: React.FC<{ at: number; w: number; h: number }> = ({ at, w, h }) => {
  const f = useCurrentFrame();
  const d = between(f, at, at + 8, 0, 1);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={w * 0.1} y1={h * 0.1} x2={w * 0.9} y2={h * 0.9} stroke={C.accent} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
    </svg>
  );
};

/** Một đàn viên vuông bay theo đường cong từ (x0, y0) tới (x1, y1), lần lượt trong [at, at + dur]. Toạ độ khung 1080×1920. */
export const FlyCubes: React.FC<{ at: number; x0: number; y0: number; x1: number; y1: number; n?: number; dur?: number; size?: number; lift?: number }> = ({ at, x0, y0, x1, y1, n = 10, dur = 18, size = 30, lift = 160 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: n }, (_, k) => {
        const st = at + (k * dur) / n * 0.8;
        const t = Math.max(0, Math.min(1, (f - st) / 12));
        if (t <= 0 || t >= 1) return null;
        const e = t * t * (3 - 2 * t);
        const jx = (rnd(k + at) - 0.5) * 60, jy = (rnd(k * 5 + at) - 0.5) * 60;
        const x = x0 + jx + (x1 - x0 - jx) * e, y = y0 + jy + (y1 - y0 - jy) * e - Math.sin(t * Math.PI) * lift;
        return <div key={k} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * 0.25, background: `linear-gradient(180deg, ${shade(C.accent, 0.3)}, ${C.accent})`, boxShadow: `0 0 14px ${C.accentGlow}`, rotate: `${t * 180}deg`, scale: String(1 - t * 0.5) }} />;
      })}
    </>
  );
};

// ───────────── thẻ tên sản phẩm, repo, huy hiệu ─────────────
/** Thẻ tên sản phẩm tối, có biểu tượng lớp xếp chồng và tên in hoa giãn chữ. Kích thước 420×250. */
export const NameCard: React.FC<{ name: string; sub?: string }> = ({ name, sub }) => (
  <div style={{ width: 420, height: 250, ...metal(34), border: `3px solid ${shade(C.accent, -0.2)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
      {[0.6, 1, 0.75].map((w, k) => <div key={k} style={{ width: 180 * w, height: 22, borderRadius: 11, ...(k === 1 ? clay(C.accent, 11) : cream(11)), boxShadow: "none" }} />)}
    </div>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: name.length > 7 ? Math.min(52, 560 / name.length) : 52, color: "#fff", letterSpacing: name.length > 7 ? "0.12em" : "0.28em", marginRight: name.length > 7 ? "-0.12em" : "-0.28em", whiteSpace: "nowrap" }}>{name}</div>
    {sub && <div style={{ ...mono(16, C.accentSoft, 500) }}>{sub}</div>}
  </div>
);

/** Thẻ repo kiểu GitHub: tên, mô tả ngắn, nút sao với số chạy, nhãn giấy phép. Rộng 640. */
export const RepoCard: React.FC<{ name: string; desc: string; stars: number; starsAt: number; license?: string }> = ({ name, desc, stars, starsAt, license = "MIT" }) => (
  <div style={{ width: 640, ...metal(30), padding: 30, border: "2px solid rgba(255,255,255,0.08)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Icon name="layers" size={40} color={C.accentSoft} />
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, color: "#fff" }}>{name}</div>
      <div style={{ marginLeft: "auto", ...mono(18, "#C9BCB3", 500), border: "2px solid #5A4C44", borderRadius: 999, padding: "4px 14px" }}>Public</div>
    </div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#C9BCB3", margin: "16px 0 24px" }}>{desc}</div>
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div style={{ ...clay(C.accent, 18), display: "flex", alignItems: "center", gap: 12, padding: "14px 22px" }}>
        <Icon name="star" size={34} color="#fff" fill="#fff" stroke={1} />
        <Counter to={stars} at={starsAt} dur={26} size={46} color="#fff" />
      </div>
      <div style={{ ...cream(16), padding: "16px 20px", ...mono(26, "#2A211D") }}>{license}</div>
    </div>
  </div>
);

/** Đồng xu / huy hiệu tròn có chữ (vd "MIT", "0đ"). */
export const Coin: React.FC<{ text: string; sub?: string; d?: number }> = ({ text, sub, d = 220 }) => (
  <div style={{ width: d, height: d, borderRadius: "50%", ...clay(C.accent, d / 2), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: `6px solid ${shade(C.accent, 0.35)}` }}>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: d * 0.3, color: "#fff", letterSpacing: "-0.03em" }}>{text}</div>
    {sub && <div style={{ ...mono(d * 0.08, "#FFE9E1") }}>{sub}</div>}
  </div>
);

/** Thẻ nền tảng phần cứng: icon + tên + dấu tick khi `ok` (frame). Kích thước 360×150. */
export const Platform: React.FC<{ name: string; icon: IconName; ok: number }> = ({ name, icon, ok }) => {
  const f = useCurrentFrame();
  const t = popIn(f, ok, 10);
  return (
    <div style={{ position: "relative", width: 360, height: 150, ...cream(30), display: "flex", alignItems: "center", gap: 20, padding: "0 28px" }}>
      <div style={{ width: 86, height: 86, borderRadius: 22, ...metal(22), display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={52} color={C.accent} /></div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 46, color: "#1A1614", letterSpacing: "-0.03em" }}>{name}</div>
      <div style={{ position: "absolute", right: -18, top: -18, width: 60, height: 60, borderRadius: 30, ...clay(C.accent, 30), display: "flex", alignItems: "center", justifyContent: "center", scale: String(t), opacity: Math.min(1, t) }}>
        <Icon name="check" size={36} color="#fff" stroke={3.4} />
      </div>
    </div>
  );
};

/** Biển cảnh báo tam giác màu nhấn. */
export const WarnSign: React.FC<{ size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 100 90" style={{ filter: `drop-shadow(0 16px 30px ${C.accentGlow})` }}>
    <defs><linearGradient id="warnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shade(C.accent, 0.3)} /><stop offset="1" stopColor={C.accentDeep} /></linearGradient></defs>
    <path d="M50 4 L96 84 Q98 88 94 88 L6 88 Q2 88 4 84 Z" fill="url(#warnG)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} strokeLinejoin="round" />
    <rect x="45" y="30" width="10" height="32" rx="5" fill="#fff" />
    <circle cx="50" cy="74" r="6" fill="#fff" />
  </svg>
);

/** Thanh RAM dựng đứng, nhãn dung lượng. Kích thước 110×420. `glow` 0..1. */
export const RamStick: React.FC<{ label?: string; glow?: number }> = ({ label = "16 GB", glow = 0 }) => (
  <div style={{ position: "relative", width: 110, height: 420 }}>
    <div style={{ ...abs(0, 0, 110, 390), ...clay(C.accent, 14), boxShadow: `0 20px 40px rgba(0,0,0,0.3), 0 0 ${glow * 40}px ${C.accentGlow}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, paddingTop: 24 }}>
      {Array.from({ length: 6 }, (_, k) => <div key={k} style={{ width: 70, height: 38, borderRadius: 6, background: "#1E1714", boxShadow: glow > 0.3 ? `inset 0 0 10px ${C.accentGlow}` : undefined }} />)}
    </div>
    <div style={{ ...abs(10, 388, 90, 30), background: `repeating-linear-gradient(90deg, #E9C9A0 0 6px, transparent 6px 10px)` }} />
    <div style={{ ...abs(-30, 150, 170, 50), display: "flex", justifyContent: "center" }}>
      <div style={{ ...cream(12), padding: "6px 12px", ...mono(24, "#2A211D"), whiteSpace: "nowrap" }}>{label}</div>
    </div>
  </div>
);
