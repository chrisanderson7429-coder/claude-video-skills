import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { popIn } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { Icon, IconName } from "./Icon";

/*
 * Thiết bị ngoại vi + giao diện máy tính, cùng chất liệu đất sét.
 * Màu trạng thái pin: đỏ = pin yếu, xanh = đang sạc (chỉ dùng cho pin, ngoài ra giữ bảng màu chính).
 */
export const LOW = "#E5484D";
export const CHARGE = "#4CC38A";
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });

export type BatState = "ok" | "low" | "charge" | "dead";
const batColor = (s: BatState) => (s === "low" || s === "dead" ? LOW : s === "charge" ? CHARGE : C.accent);

/** Viên pin nằm ngang: `pct` 0..100, trạng thái đổi màu, đang sạc có tia sét. Kích thước 230×110. */
export const Battery: React.FC<{ pct: number; state?: BatState; label?: boolean }> = ({ pct, state = "ok", label = true }) => {
  const f = useCurrentFrame();
  const col = batColor(state);
  const blink = state === "low" || state === "dead" ? 0.55 + 0.45 * Math.abs(Math.sin(f / 6)) : 1;
  return (
    <div style={{ position: "relative", width: 230, height: 110 }}>
      <div style={{ ...abs(0, 0, 210, 110), ...metal(26), padding: 12 }}>
        <div style={{ width: `${Math.max(4, pct)}%`, height: "100%", borderRadius: 16, background: `linear-gradient(180deg, ${shade(col, 0.3)}, ${col})`, opacity: blink, boxShadow: `0 0 20px ${col}88` }} />
      </div>
      <div style={{ ...abs(212, 36, 18, 38), borderRadius: "0 8px 8px 0", background: "#3A2F2A" }} />
      {state === "charge" && <div style={{ ...abs(70, 12, 70, 86), display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="bolt" size={74} color="#fff" fill="#fff" stroke={1} /></div>}
      {label && state !== "charge" && <div style={{ ...abs(0, 0, 210, 110), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 48, color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>{Math.round(pct)}%</div>}
    </div>
  );
};

/** Chuột không dây. `off` 0..1 = tắt dần (xám đi, đèn tắt). Kích thước 240×360. */
export const Mouse: React.FC<{ off?: number }> = ({ off = 0 }) => (
  <div style={{ position: "relative", width: 240, height: 360, filter: off > 0 ? `grayscale(${off}) brightness(${1 - off * 0.35})` : undefined }}>
    <div style={{ ...abs(0, 0, 240, 360), ...metal(120), borderRadius: "120px 120px 110px 110px", border: `3px solid ${shade(C.accent, -0.15)}` }} />
    <div style={{ ...abs(118, 10, 4, 140), background: "rgba(255,255,255,0.12)" }} />
    <div style={{ ...abs(104, 56, 32, 64), ...clay(C.accent, 16) }} />
    <div style={{ ...abs(20, 230, 200, 12), borderRadius: 6, background: C.accent, opacity: 1 - off, boxShadow: `0 0 ${24 * (1 - off)}px ${C.accentGlow}` }} />
    <div style={{ ...abs(0, 0, 240, 360), borderRadius: "120px 120px 110px 110px", background: "linear-gradient(120deg, rgba(255,255,255,0.12), transparent 40%)" }} />
  </div>
);

/** Tai nghe chụp tai. `off` 0..1 như chuột. Kích thước 340×330. */
export const Headset: React.FC<{ off?: number }> = ({ off = 0 }) => (
  <div style={{ position: "relative", width: 340, height: 330, filter: off > 0 ? `grayscale(${off}) brightness(${1 - off * 0.35})` : undefined }}>
    <svg style={abs(0, 0, 340, 330)} viewBox="0 0 340 330">
      <path d="M50 200 V150 A120 120 0 0 1 290 150 V200" fill="none" stroke="#2A211D" strokeWidth={34} strokeLinecap="round" />
      <path d="M50 200 V150 A120 120 0 0 1 290 150 V200" fill="none" stroke={C.accent} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
    </svg>
    {[0, 1].map((k) => (
      <div key={k} style={{ ...abs(k ? 230 : 0, 160, 110, 160), ...metal(46), border: `3px solid ${shade(C.accent, -0.15)}` }}>
        <div style={{ ...abs(22, 30, 66, 100), ...clay(C.accent, 30), opacity: 0.9 }} />
      </div>
    ))}
  </div>
);

/** Bàn phím cơ dẹt, phím kem. Kích thước 560×220. */
export const KeyboardBoard: React.FC = () => (
  <div style={{ width: 560, height: 220, ...metal(30), padding: 22, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
    {Array.from({ length: 30 }, (_, k) => <div key={k} style={{ ...(k === 23 || k === 24 ? clay(C.accent, 8) : cream(8)), boxShadow: "inset 0 -4px 0 rgba(0,0,0,0.15)", gridColumn: k === 25 ? "span 1" : undefined }} />)}
  </div>
);

/** Tay cầm chơi game. Kích thước 420×280. */
export const Gamepad: React.FC = () => (
  <div style={{ position: "relative", width: 420, height: 280 }}>
    <svg style={abs(0, 0, 420, 280)} viewBox="0 0 420 280">
      <defs><linearGradient id="padG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B322D" /><stop offset="1" stopColor="#1B1513" /></linearGradient></defs>
      <path d="M110 40 H310 C380 40 410 110 410 170 C410 250 350 275 315 240 L270 200 H150 L105 240 C70 275 10 250 10 170 C10 110 40 40 110 40Z" fill="url(#padG)" stroke={shade(C.accent, -0.15)} strokeWidth={5} />
    </svg>
    <div style={{ ...abs(70, 100, 26, 80), borderRadius: 6, background: C.accentSoft }} />
    <div style={{ ...abs(43, 127, 80, 26), borderRadius: 6, background: C.accentSoft }} />
    {[[310, 92], [350, 132], [270, 132], [310, 172]].map(([x, y], k) => <div key={k} style={{ ...abs(x - 4, y - 4, 34, 34), ...clay(C.accent, 17) }} />)}
    <div style={{ ...abs(150, 150, 50, 50), borderRadius: 25, background: "#120D0C", boxShadow: "inset 0 3px 6px rgba(0,0,0,0.7)" }} />
    <div style={{ ...abs(220, 150, 50, 50), borderRadius: 25, background: "#120D0C", boxShadow: "inset 0 3px 6px rgba(0,0,0,0.7)" }} />
  </div>
);

export type TrayItem = { icon: IconName; pct: number; state?: BatState; at: number };
/** Thanh taskbar: nút bắt đầu, ô tìm kiếm, vài ứng dụng, khay pin bên phải (số % theo màu trạng thái). Rộng 960. */
export const Taskbar: React.FC<{ items: TrayItem[]; clock?: string }> = ({ items, clock = "21:30" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 960, height: 120, borderRadius: 28, ...metal(28), border: "2px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", padding: "0 22px", gap: 16 }}>
      <div style={{ width: 66, height: 66, borderRadius: 18, ...clay(C.accent, 18), display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="layers" size={36} color="#fff" /></div>
      <div style={{ width: 170, height: 56, borderRadius: 28, background: "#120D0C", display: "flex", alignItems: "center", gap: 10, paddingLeft: 18 }}><Icon name="search" size={26} color="#8C7F77" /><div style={{ fontFamily: MONO, fontSize: 20, color: "#8C7F77" }}>Tìm</div></div>
      {[0, 1].map((k) => <div key={k} style={{ width: 56, height: 56, borderRadius: 14, background: k ? "#4A3D37" : "#3A302B" }} />)}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
        {items.map((it, k) => {
          const p = popIn(f, it.at, 11);
          if (f < it.at) return null;
          const col = it.state === "low" || it.state === "dead" ? LOW : it.state === "charge" ? CHARGE : "#FFFFFF";
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderRadius: 16, background: "rgba(255,255,255,0.06)", scale: String(0.5 + 0.5 * p), opacity: Math.min(1, p) }}>
              <Icon name={it.icon} size={34} color="#E9DDD5" />
              {it.state === "charge" && <Icon name="bolt" size={26} color={CHARGE} fill={CHARGE} stroke={1} />}
              <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 32, color: col, fontVariantNumeric: "tabular-nums" }}>{Math.round(it.pct)}</div>
            </div>
          );
        })}
        <div style={{ fontFamily: MONO, fontSize: 22, color: "#C9BCB3", marginLeft: 6 }}>{clock}</div>
      </div>
    </div>
  );
};

/** Cửa sổ phần mềm (vd phần mềm của hãng): thanh tiêu đề, vòng xoay "đang tải", thanh RAM. Kích thước 460×320. */
export const AppWindow: React.FC<{ title: string; heavy?: boolean; note?: string }> = ({ title, heavy = true, note = "Đang tải…" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 460, height: 320, ...cream(24), overflow: "hidden" }}>
      <div style={{ height: 54, background: "#2A211D", display: "flex", alignItems: "center", padding: "0 18px", gap: 10 }}>
        {[LOW, "#F2C14E", CHARGE].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: "#fff", marginLeft: 10, whiteSpace: "nowrap" }}>{title}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 34 }}>
        <svg width={90} height={90} viewBox="-50 -50 100 100" style={{ rotate: `${f * 9}deg` }}>
          <circle r={38} fill="none" stroke="#E2D8CF" strokeWidth={12} />
          <path d="M0 -38 A38 38 0 0 1 38 0" fill="none" stroke={C.accent} strokeWidth={12} strokeLinecap="round" />
        </svg>
        <div style={{ fontFamily: MONO, fontSize: 24, color: "#5A4C44" }}>{note}</div>
        {heavy && <div style={{ width: 360, height: 26, borderRadius: 13, background: "#E2D8CF", overflow: "hidden" }}><div style={{ width: "88%", height: "100%", background: `repeating-linear-gradient(45deg, ${C.accent} 0 14px, ${C.accentDeep} 14px 28px)` }} /></div>}
      </div>
    </div>
  );
};

/** Hộp thoại cảnh báo chung (không mô phỏng giao diện thật của hãng nào). Kích thước 620×330. */
export const WarnDialog: React.FC<{ title: string; body: string }> = ({ title, body }) => (
  <div style={{ width: 620, height: 330, ...metal(28), border: `3px solid ${shade(C.accent, -0.1)}`, padding: 30, display: "flex", flexDirection: "column", gap: 18 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 64, height: 64, borderRadius: 18, ...clay(C.accent, 18), display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="warn" size={40} color="#fff" /></div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 38, color: "#fff" }}>{title}</div>
    </div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#C9BCB3", lineHeight: 1.35 }}>{body}</div>
    <div style={{ marginTop: "auto", display: "flex", gap: 14, justifyContent: "flex-end" }}>
      <div style={{ ...cream(14), padding: "12px 22px", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#2A211D" }}>Thêm thông tin</div>
      <div style={{ ...clay(C.accent, 14), padding: "12px 22px", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#fff" }}>Đóng</div>
    </div>
  </div>
);
