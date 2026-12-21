import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, shade } from "../../theme";
import { between, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { Icon } from "./Icon";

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
