import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, shade } from "../../theme";
import { between, popIn, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { Icon, IconName } from "./Icon";

/*
 * Logo thật và ảnh chụp màn hình thật (đặt trong public/<video>/).
 * Dùng khi kịch bản nhắc tên repo / công cụ: ưu tiên logo chính thức, không có thì chụp trang GitHub.
 */

/** Ô vuông bo góc đựng logo. `tone`: dark | light. */
export const LogoTile: React.FC<{ src: string; size?: number; tone?: "dark" | "light"; label?: string }> = ({ src, size = 220, tone = "light", label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ width: size, height: size, ...(tone === "dark" ? metal(size * 0.24) : cream(size * 0.24)), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile(src)} style={{ width: size * 0.68, height: size * 0.68, objectFit: "contain" }} />
    </div>
    {label && <div style={{ ...cream(14), padding: "6px 16px", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#2A211D" }}>{label}</div>}
  </div>
);

export type Focus = { at: number; x: number; y: number; w: number };
export type Mark = { from: number; to?: number; x: number; y: number; w: number; h: number };

/**
 * Khung trình duyệt hiển thị ảnh chụp. `focus` = các mốc khung nhìn (toạ độ theo pixel ảnh gốc: góc trên trái x, y và bề rộng w),
 * camera trượt mượt giữa các mốc. `marks` = khung khoanh vùng màu nhấn (toạ độ ảnh gốc).
 */
export const BrowserShot: React.FC<{ src: string; url: string; imgW: number; imgH: number; w?: number; h?: number; focus: Focus[]; marks?: Mark[] }> = ({ src, url, imgW, imgH, w = 940, h = 620, focus, marks = [] }) => {
  const f = useCurrentFrame();
  const key = (k: keyof Focus) => track(f, focus.flatMap((p, i) => (i === 0 ? [[p.at, p[k]] as [number, number]] : [[p.at - 12, focus[i - 1][k]] as [number, number], [p.at + 4, p[k]] as [number, number]])));
  const fx = key("x"), fy = key("y"), fw = key("w");
  const vw = w - 24, vh = h - 84;
  const s = vw / fw;
  return (
    <div style={{ width: w, height: h, ...metal(30), border: `3px solid ${shade(C.accent, -0.15)}`, padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ height: 50, display: "flex", alignItems: "center", gap: 10, padding: "0 10px" }}>
        {["#E5484D", "#F2C14E", "#4CC38A"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        <div style={{ marginLeft: 14, flex: 1, height: 38, borderRadius: 19, background: "#120D0C", display: "flex", alignItems: "center", gap: 10, padding: "0 16px" }}>
          <Icon name="lock" size={20} color="#8C7F77" />
          <div style={{ fontFamily: MONO, fontSize: 21, color: "#D8CCC4" }}>{url}</div>
        </div>
      </div>
      <div style={{ position: "relative", width: vw, height: vh, overflow: "hidden", borderRadius: 16, background: "#0D1117" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: imgW, height: imgH, transformOrigin: "0 0", transform: `scale(${s}) translate(${-fx}px, ${-fy}px)` }}>
          <Img src={staticFile(src)} style={{ width: imgW, height: imgH }} />
          {marks.map((m, i) => {
            const o = between(f, m.from, m.from + 6, 0, 1) * (m.to !== undefined ? between(f, m.to, m.to + 6, 1, 0) : 1);
            if (o <= 0) return null;
            const pulse = 1 + 0.04 * Math.sin((f - m.from) / 4);
            return <div key={i} style={{ position: "absolute", left: m.x, top: m.y, width: m.w, height: m.h, borderRadius: 16 / s, border: `${6 / s}px solid ${C.accent}`, boxShadow: `0 0 ${30 / s}px ${C.accentGlow}`, opacity: o, scale: String(pulse) }} />;
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Dòng thời gian dựng video: sóng giọng nói + hàng ANIMATION + hàng PHỤ ĐỀ.
 * `animOff` / `subOff` = độ lệch (px) của từng hàng so với giọng; 0 = khớp (khối hiện màu nhấn), lệch = khối xám + vạch đỏ.
 */
export const Timeline: React.FC<{ animOff?: number; subOff?: number; synced?: boolean }> = ({ animOff = 0, subOff = 0, synced }) => {
  const f = useCurrentFrame();
  const beats = [60, 210, 380, 520, 690];
  const row = (label: string, off: number, y: number) => (
    <div style={{ position: "absolute", left: 24, top: y, width: 852, height: 66 }}>
      <div style={{ position: "absolute", left: 0, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: "#C9BCB3" }}>{label}</div>
      {beats.map((b, k) => {
        const bad = Math.abs(off) > 4;
        return <div key={k} style={{ position: "absolute", left: 150 + b * 0.85 + off * (k % 2 ? 1 : 0.6), top: 6, width: 92, height: 54, borderRadius: 12, ...(bad ? { background: "linear-gradient(180deg,#6A5C55,#4A3F3A)" } : clay(C.accent, 12)) }} />;
      })}
    </div>
  );
  return (
    <div style={{ position: "relative", width: 900, height: 330, ...metal(28) }}>
      <div style={{ position: "absolute", left: 24, top: 22, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: "#C9BCB3" }}>GIỌNG</div>
      <svg style={{ position: "absolute", left: 174, top: 14, width: 700, height: 60 }} viewBox="0 0 700 60">
        {Array.from({ length: 70 }, (_, k) => {
          const near = [60, 210, 380, 520, 690].some((b) => Math.abs(k * 10 - b * 0.85 - 40) < 40);
          const hgt = (near ? 46 : 10) * (0.6 + 0.4 * Math.abs(Math.sin(k * 1.7 + f / 5)));
          return <rect key={k} x={k * 10} y={30 - hgt / 2} width={6} height={hgt} rx={3} fill={C.accentSoft} />;
        })}
      </svg>
      {row("ANIMATION", animOff, 100)}
      {row("PHỤ ĐỀ", subOff, 190)}
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 174 + [60, 210, 380, 520, 690][k] * 0.85 + 46, top: 76, width: 3, height: 190, background: synced ? "rgba(76,195,138,0.7)" : "rgba(255,255,255,0.18)" }} />)}
      <div style={{ position: "absolute", left: 174 + ((f * 6) % 700), top: 10, width: 4, height: 300, background: "#fff", boxShadow: "0 0 10px #fff" }} />
    </div>
  );
};

/**
 * Khung cảnh 3D "điện ảnh" dựng bằng khối đất sét: quả cầu kính, khối lập phương, vòng xuyến, nền phản chiếu, đèn rọi.
 * `lit` 0..1: 0 = khung dây (chưa render), 1 = đã render đầy đủ ánh sáng. Kích thước w × w·0.62.
 */
export const RenderStage: React.FC<{ w?: number; lit?: number; label?: string }> = ({ w = 800, lit = 1, label }) => {
  const f = useCurrentFrame();
  const h = w * 0.62;
  const wire = 1 - lit;
  const rot = f * 1.2;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 28, overflow: "hidden", ...metal(28), border: `3px solid ${shade(C.accent, -0.15)}` }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 70% at 35% 20%, rgba(255,220,200,${0.25 * lit}), transparent 70%), linear-gradient(180deg, #2A211D 0%, #120D0C 100%)` }} />
      {/* sàn phản chiếu */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.32, background: `linear-gradient(180deg, rgba(224,122,95,${0.18 * lit}), rgba(0,0,0,0.4))`, borderTop: `2px solid rgba(255,255,255,${0.15 + 0.2 * wire})` }} />
      {/* lưới khung dây */}
      {wire > 0.02 && <div style={{ position: "absolute", inset: 0, opacity: wire, backgroundImage: "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />}
      {/* quả cầu */}
      <div style={{ position: "absolute", left: w * 0.12, top: h * 0.3, width: h * 0.46, height: h * 0.46, borderRadius: "50%",
        background: lit > 0.02 ? `radial-gradient(circle at 32% 28%, #FFFFFF ${4 * lit}%, ${C.accentSoft} 18%, ${C.accent} 52%, ${C.accentDeep} 78%, #3A1A12 100%)` : "transparent",
        border: `${3 * wire}px solid rgba(255,255,255,${wire})`, boxShadow: `0 ${30 * lit}px ${50 * lit}px rgba(0,0,0,${0.5 * lit})`, opacity: 0.4 + 0.6 * Math.max(lit, wire) }} />
      {/* khối lập phương xoay */}
      <div style={{ position: "absolute", left: w * 0.55, top: h * 0.36, width: h * 0.34, height: h * 0.34, rotate: `${12 + Math.sin(rot / 40) * 6}deg`,
        ...(lit > 0.02 ? cream(18) : {}), border: `${3 * wire}px solid rgba(255,255,255,${wire})`, opacity: 0.4 + 0.6 * Math.max(lit, wire) }} />
      {/* vòng xuyến */}
      <div style={{ position: "absolute", left: w * 0.72, top: h * 0.12, width: h * 0.26, height: h * 0.26, borderRadius: "50%", border: `${h * 0.06}px solid ${lit > 0.02 ? C.accent : "transparent"}`, outline: wire > 0.02 ? `3px solid rgba(255,255,255,${wire})` : undefined, rotate: `${rot}deg`, scale: "1 0.55", opacity: 0.5 + 0.5 * lit }} />
      {/* tia sáng điện ảnh */}
      <div style={{ position: "absolute", left: -w * 0.1, top: -h * 0.2, width: w * 0.6, height: h * 1.2, background: `linear-gradient(120deg, rgba(255,240,225,${0.12 * lit}), transparent 60%)`, rotate: "-8deg" }} />
      {label && <div style={{ position: "absolute", left: 18, top: 14, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: "#fff", background: lit > 0.5 ? C.accent : "#3A302B", borderRadius: 8, padding: "4px 10px" }}>{label}</div>}
      {/* thanh điện ảnh trên/dưới */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.07 * lit, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.07 * lit, background: "#000" }} />
    </div>
  );
};

/** Bầy chim: rất nhiều chim nhỏ bay theo đàn hình sóng. `n` số chim vẽ, `at` frame bắt đầu hiện. Kích thước w × h. */
export const Flock: React.FC<{ at: number; n?: number; w?: number; h?: number }> = ({ at, n = 420, w = 960, h = 560 }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0) return null;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      {Array.from({ length: n }, (_, k) => {
        const a = (k * 137.5) % 360, r = ((k * 53) % 100) / 100;
        const appear = Math.min(1, Math.max(0, (t - r * 20) / 10));
        const ph = t / 18 + k * 0.07;
        const x = w * 0.5 + Math.cos((a * Math.PI) / 180) * r * w * 0.45 + Math.sin(ph) * 40 + (t * 2.2) % 60 - 30;
        const y = h * 0.5 + Math.sin((a * Math.PI) / 180) * r * h * 0.42 + Math.sin(ph * 1.3 + x / 120) * 26;
        const flap = Math.sin(t / 2 + k) * 4;
        const s = 0.6 + ((k * 31) % 10) / 14;
        return <path key={k} d={`M${x - 7 * s} ${y + flap * s} L${x} ${y} L${x + 7 * s} ${y + flap * s}`} stroke={k % 9 === 0 ? "#fff" : C.accentSoft} strokeWidth={3.2 * s} fill="none" strokeLinecap="round" opacity={appear * (0.7 + 0.3 * ((k * 7) % 10) / 10)} />;
      })}
    </svg>
  );
};

/** Vòng lặp của agent: các nút quanh vòng tròn, nút đang làm sáng lên, mũi tên chạy theo vòng. `steps[i].at` = frame nút sáng. */
export const LoopRing: React.FC<{ steps: { label: string; icon: IconName; at: number }[]; r?: number }> = ({ steps, r = 280 }) => {
  const f = useCurrentFrame();
  let cur = -1;
  steps.forEach((s, i) => { if (f >= s.at) cur = i; });
  const D = r * 2 + 240;
  const arrowA = cur < 0 ? -90 : -90 + (cur / steps.length) * 360 + ((f % 30) / 30) * (360 / steps.length) * 0.6;
  return (
    <div style={{ position: "relative", width: D, height: D }}>
      <svg width={D} height={D} style={{ position: "absolute", inset: 0 }}>
        <circle cx={D / 2} cy={D / 2} r={r} fill="none" stroke="rgba(120,90,70,0.25)" strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" />
        <circle cx={D / 2 + Math.cos((arrowA * Math.PI) / 180) * r} cy={D / 2 + Math.sin((arrowA * Math.PI) / 180) * r} r={14} fill={C.accent} opacity={cur < 0 ? 0 : 1} />
      </svg>
      {steps.map((s, i) => {
        const a = ((-90 + (i * 360) / steps.length) * Math.PI) / 180;
        const on = i === cur, done = i < cur;
        const p = on ? popIn(f, s.at, 10) : 1;
        return (
          <div key={i} style={{ position: "absolute", left: D / 2 + Math.cos(a) * r - 120, top: D / 2 + Math.sin(a) * r - 60, width: 240, height: 120, ...(on ? clay(C.accent, 26) : cream(26)), opacity: done || on ? 1 : 0.55, scale: String(on ? 0.9 + 0.15 * p : 0.92), display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Icon name={s.icon} size={34} color={on ? "#fff" : C.accent} />
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: on ? "#fff" : "#2A211D" }}>{s.label}</div>
          </div>
        );
      })}
    </div>
  );
};
