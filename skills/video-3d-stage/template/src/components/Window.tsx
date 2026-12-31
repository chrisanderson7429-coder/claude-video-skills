import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, C, L, Mode, P, SANS, T } from "../theme";
import { go, pop } from "../lib";

/** Cửa sổ ứng dụng / trình duyệt: khung cố định suốt video, chỉ ruột thay đổi. */
export const Window: React.FC<{ mode: Mode; title?: string; url?: string; icon?: React.ReactNode; bounceAt?: number; children: React.ReactNode }> = ({ mode, title, url, icon, bounceAt, children }) => {
  const f = useCurrentFrame();
  const c = T[mode], { x, y, w, h, r } = L.win;
  const s = bounceAt === undefined || f < bounceAt ? 1 : 0.9 + 0.1 * pop(f, bounceAt, 13);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, overflow: "hidden", background: c.win, boxShadow: `0 0 0 2px ${c.barLine}, ${c.shadow}`, scale: String(s) }}>
      <div style={{ position: "absolute", inset: `${L.bar}px 0 0 0`, overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: L.bar, background: c.bar, borderBottom: `2px solid ${c.barLine}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 600, fontSize: 23, color: c.barInk }}>
        <div style={{ position: "absolute", left: 24, display: "flex", gap: 11 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((k) => <div key={k} style={{ width: 16, height: 16, borderRadius: 8, background: k }} />)}
        </div>
        {url ? (
          <div style={{ width: 540, height: 40, borderRadius: 13, background: c.pill, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: 500 }}>
            <svg width="17" height="20" viewBox="0 0 17 20" fill="none" stroke={c.barInk} strokeWidth="2"><rect x="2" y="9" width="13" height="9" rx="2" /><path d="M5 9V6a3.5 3.5 0 0 1 7 0v3" /></svg>
            {url}
          </div>
        ) : <span style={{ display: "flex", alignItems: "center", gap: 10 }}>{icon}{title}</span>}
      </div>
    </div>
  );
};

/** Nhãn trạng thái nổi trong cửa sổ (đếm mất khách, "đã sửa", "không cần API"…). */
export const Toast: React.FC<{ at: number; until?: number; tone?: "ok" | "bad" | "plain"; x?: number; y?: number; children: React.ReactNode }> = ({ at, until = 1e6, tone = "plain", x, y = 730, children }) => {
  const f = useCurrentFrame();
  if (f < at || f > until + 5) return null;
  const s = pop(f, at), o = 1 - go(f, until, 5);
  const col = tone === "ok" ? ["#0E2A16", "#1F6A36", "#4BE07A"] : tone === "bad" ? ["#2A0E12", "#7A2630", "#FF7C85"] : ["#151517", "#2C2C30", "#F2F2F4"];
  return (
    <div style={{ position: "absolute", left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, s) * o }}>
      <div style={{ scale: String(0.8 + 0.2 * s), padding: "15px 30px", borderRadius: 15, background: col[0], border: `2px solid ${col[1]}`, color: col[2], fontFamily: SANS, fontWeight: 600, fontSize: 29, letterSpacing: "-0.4px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 14px 40px rgba(0,0,0,.4)" }}>
        {tone === "ok" && <CheckDot size={30} />}
        {children}
      </div>
    </div>
  );
};

export const CheckDot: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 30 30"><circle cx="15" cy="15" r="15" fill={C.ok} /><path d="M9 15.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Khung khoanh vùng phát hiện (đặt đè lên cảnh 3D). */
export const Detect: React.FC<{ at: number; until: number; x: number; y: number; w: number; h: number; label: string }> = ({ at, until, x, y, w, h, label }) => {
  const f = useCurrentFrame();
  if (f < at || f > until + 5) return null;
  const k = go(f, at, 7), blink = f - at < 8 && f % 4 < 2 ? 0.35 : 1, o = (1 - go(f, until, 5)) * blink, m = (1 - k) * 40;
  return (
    <div style={{ position: "absolute", left: x - m, top: y - m, width: w + 2 * m, height: h + 2 * m, border: `3px solid ${P.accent}`, borderRadius: 4, opacity: o, boxSizing: "border-box" }}>
      <div style={{ position: "absolute", left: -3, top: -54, padding: "6px 16px", borderRadius: 7, background: "#4A1219", color: "#FF8B93", fontFamily: SANS, fontWeight: 600, fontSize: 24, whiteSpace: "nowrap" }}>{label}</div>
      {[{ left: -9, top: -9 }, { right: -9, bottom: -9 }].map((s, i) => <div key={i} style={{ position: "absolute", ...s, width: 15, height: 15, borderRadius: 8, background: blend(P.accent, "#FFFFFF", 0.6) }} />)}
    </div>
  );
};

/** Con trỏ. keys = [[frame, [x, y]], ...] theo toạ độ khung cha; click = các frame bấm. */
export const Cursor: React.FC<{ x: number; y: number; press?: boolean; hand?: boolean }> = ({ x, y, press, hand }) => (
  <svg width="56" height="56" viewBox="0 0 28 28" style={{ position: "absolute", left: x - 10, top: y - 4, scale: press ? "0.8" : "1", filter: "drop-shadow(0 4px 6px rgba(0,0,0,.35))" }}>
    {hand
      ? <path d="M9.5 3.6c1.2 0 2 .8 2 2v6l1-.2c1.1-.2 2 .3 2.3 1.1l.9-.1c1-.1 1.8.4 2.1 1.2l.6-.1c1.4-.1 2.4.9 2.4 2.3v3.4c0 3.6-2.300 5.800-5.900 5.800h-1.600c-2.200 0-3.600-.8-4.800-2.600l-3.700-5.700c-.6-1-.4-2 .4-2.600.8-.500 1.700-.300 2.300.5V5.600c0-1.200.8-2 2-2z" fill="#0b0b0c" stroke="#fff" strokeWidth="1.500" />
      : <path d="M6 3l16 11-7 1.200 4 7.300-3.600 1.900-3.900-7.400L6 22z" fill="#0b0b0c" stroke="#fff" strokeWidth="1.600" strokeLinejoin="round" />}
  </svg>
);
