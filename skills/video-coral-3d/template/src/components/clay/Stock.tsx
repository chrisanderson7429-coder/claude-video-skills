import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS } from "../../theme";
import { popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/*
 * Cổ phiếu / thử chiến lược: đám đông hô mua, nến quay đầu, khối luật, chạy thử theo năm, dây chuyền loại chiến lược gian lận,
 * tài khoản giả lập, bảng lưu ý. Mọi biểu đồ là đường giả định, không gắn con số lãi. Mốc thời gian là frame tương đối trong cảnh.
 */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const mid: React.CSSProperties = { ...row, justifyContent: "center" };
const INK = "#2A211D";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
const mono = (size: number, color = INK): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: "pre" });
const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
const push = (f: number, at: number) => (f >= at && f < at + 6 ? 0.9 : 1);
const shake = (f: number, at: number, a = 16) => (f >= at ? Math.sin((f - at) * 2.3) * a * Math.exp(-(f - at) / 6) : 0);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const Ico: React.FC<{ i: IconName; s: number; c?: string; w?: number }> = ({ i, s, c = "#fff", w = 2.6 }) => <div style={{ width: s, height: s, flexShrink: 0 }}><Icon name={i} size={s} color={c} stroke={w} /></div>;
/** Nhãn nhỏ gắn lên mọi biểu đồ minh hoạ. */
const Eg: React.FC<{ x: number; y: number }> = ({ x, y }) => <div style={{ ...abs(x, y, 300, 50), borderRadius: 25, background: "#F2C14E", ...mid, ...big(29, "#2A1C08"), letterSpacing: "0" }}>VÍ DỤ GIẢ ĐỊNH</div>;
const Stamp: React.FC<{ text: string; at: number; color?: string; size?: number; rot?: number }> = ({ text, at, color = LOW, size = 88, rot = -7 }) => {
  const f = useCurrentFrame(), t = clamp01((f - at + 3) / 4);
  return f < at - 3 ? null : <div style={{ display: "inline-block", border: `${size * 0.09}px solid ${color}`, borderRadius: size * 0.26, padding: `${size * 0.06}px ${size * 0.3}px`, background: "rgba(255,255,255,0.94)", ...big(size, color), rotate: `${rot}deg`, scale: String(2.2 - 1.2 * t), opacity: t }}>{text}</div>;
};

/** Nến: `v` = chuỗi giá 0..1, hiện `n` cây (lẻ = đang vẽ). */
const Candles: React.FC<{ v: number[]; n: number; w: number; h: number; pad?: number }> = ({ v, n, w, h, pad = 8 }) => {
  const step = w / (v.length - 1), y = (p: number) => h - p * h;
  return (
    <svg width={w} height={h} style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}>
      {v.slice(1).map((c, k) => {
        const g = clamp01(n - k); if (g <= 0) return null;
        const o = v[k], e = o + (c - o) * g, up = c >= o, col = up ? CHARGE : LOW, top = Math.min(y(o), y(e)), hh = Math.max(8, Math.abs(y(o) - y(e)));
        return <g key={k}><rect x={k * step + step / 2 - 3} y={top - 16} width={6} height={hh + 32} fill={col} /><rect x={k * step + pad / 2} y={top} width={step - pad} height={hh} rx={8} fill={col} /></g>;
      })}
    </svg>
  );
};
const path = (v: number[], w: number, h: number) => v.map((p, k) => `${k ? "L" : "M"}${((k * w) / (v.length - 1)).toFixed(1)} ${(h - p * h).toFixed(1)}`).join("");

// ───────────── demo mở đầu ─────────────
/** Bấm mua: nến chạy, con trỏ bấm MUA, phiếu "ĐÃ MUA" bật ra. 920×680. */
export const BuyTap: React.FC<{ buy: number }> = ({ buy }) => {
  const f = useCurrentFrame(), V = [0.2, 0.28, 0.24, 0.36, 0.44, 0.4, 0.55, 0.66, 0.78];
  const cx = track(f, [[buy - 12, 420], [buy - 1, 720]]), cy = track(f, [[buy - 12, 360], [buy - 1, 560]]);
  return (
    <div style={{ position: "relative", width: 920, height: 680 }}>
      <Win title="Mã XYZ" w={920} h={680} dark>
        <div style={abs(50, 90, 820, 300)}><Candles v={V} n={(f + 12) / 3.4} w={820} h={300} pad={26} /></div>
        <Eg x={40} y={20} />
        <div style={{ ...abs(50, 460, 390, 130), ...metal(40), ...mid, ...big(66, "#8C7F77") }}>BÁN</div>
        <div style={{ ...abs(480, 460, 390, 130), ...clay(CHARGE, 40), ...mid, ...big(76, "#fff"), scale: String(push(f, buy)) }}>MUA</div>
      </Win>
      {f >= buy + 3 && <div style={{ ...abs(170, 230, 580, 200), ...cream(48), ...mid, gap: 26, ...big(84), scale: String(popIn(f, buy + 3, 9)), rotate: "-4deg" }}><Ico i="check" s={96} c={CHARGE} w={3.6} />ĐÃ MUA</div>}
      <div style={{ position: "absolute", left: cx, top: cy }}><Cursor size={120} /></div>
    </div>
  );
};

/** Đám đông hô: tin nhắn dồn dập đẩy nhau lên. 940×740. */
export const ShoutChat: React.FC<{ at: number; every?: number; items: string[] }> = ({ at, every = 4, items }) => {
  const f = useCurrentFrame(), n = Math.floor((f - at) / every), p = popIn(f, at + n * every, 14);
  return (
    <div style={{ position: "relative", width: 940, height: 740 }}>
      <Win title="Nhóm phím hàng · 9.999 người" w={940} h={740} dark><div style={{ ...abs(0, 0, 940, 680), overflow: "hidden" }}>
        {items.map((t, k) => {
          if (k > n) return null;
          const back = n - k + (p - 1), left = k % 2 === 0, hot = k % 3 === 0;
          return <div key={k} style={{ position: "absolute", top: 500 - back * 158, ...(left ? { left: 30 } : { right: 30 }), ...row, gap: 20, scale: k === n ? String(0.5 + 0.5 * p) : "1", transformOrigin: left ? "0 100%" : "100% 100%" }}>
            {left && <div style={{ width: 96, height: 96, borderRadius: 48, background: `hsl(${(k * 67) % 360} 55% 62%)`, ...mid }}><Ico i="user" s={60} /></div>}
            <div style={{ height: 136, padding: "0 44px", ...(hot ? clay(C.accent, 48) : cream(48)), boxShadow: "none", ...mid, ...big(74, hot ? "#fff" : INK), rotate: `${Math.sin(f * 1.4 + k) * (back < 1 ? 2.4 : 0)}deg` }}>{t}</div>
          </div>;
        })}
      </div></Win>
    </div>
  );
};

/** Giá quay đầu: nến lên tới đỉnh rồi cắm xuống từ `turn`; nền đỏ dần. 960×700. */
export const PriceTurn: React.FC<{ at: number; turn: number; end: number }> = ({ at, turn, end }) => {
  const f = useCurrentFrame(), V = [0.42, 0.52, 0.6, 0.72, 0.86, 0.95, 0.74, 0.8, 0.52, 0.34, 0.38, 0.14, 0.05];
  const n = f < turn ? 3 + 2 * clamp01((f - at) / Math.max(1, turn - at)) : 5 + 7 * clamp01((f - turn) / (end - turn)), bad = f >= turn;
  const k = Math.min(11, Math.floor(n)), px = 60 + (k + 0.5) * 70, pv = V[k] + (V[k + 1] - V[k]) * (n - k);
  return (
    <div style={{ position: "relative", width: 960, height: 700, ...metal(52), translate: `${shake(f, turn, 14)}px 0`, overflow: "hidden" }}>
      {bad && <div style={{ ...abs(0, 0, 960, 700), background: LOW, opacity: 0.26 * clamp01((f - turn) / 10) }} />}
      {[0, 1, 2, 3].map((g) => <div key={g} style={{ ...abs(40, 130 + g * 150, 880, 3), background: "rgba(255,255,255,0.09)" }} />)}
      <div style={abs(60, 150, 840, 470)}><Candles v={V} n={n} w={840} h={470} pad={18} /></div>
      <Eg x={34} y={32} />
      <div style={{ ...abs(px - 60, 590 - pv * 470 + (bad ? 40 : -120), 120, 120), borderRadius: 60, background: bad ? LOW : CHARGE, ...mid, rotate: bad ? "180deg" : "0deg", boxShadow: "0 16px 30px rgba(0,0,0,0.5)" }}><svg width={76} height={76} viewBox="0 0 24 24"><path d="M12 20V5M5 11l7-7 7 7" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" /></svg></div>
    </div>
  );
};

/** Giữ hay cắt: con trỏ chạy qua chạy lại giữa hai nút, nút nào cũng bấm hụt. 960×560. */
export const HoldOrCut: React.FC<{ at: number; every?: number }> = ({ at, every = 7 }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor((f - at) / every)), u = Math.max(0, f - at) % every, side = n % 2;
  const X = [200, 690], cx = X[side ? 0 : 1] + (X[side] - X[side ? 0 : 1]) * clamp01(u / (every * 0.6));
  const B: [string, string, IconName][] = [["GIỮ", CHARGE, "lock"], ["CẮT", LOW, "bolt"]];
  return (
    <div style={{ position: "relative", width: 960, height: 560 }}>
      {B.map(([t, c, i], k) => { const on = k === side && u > every * 0.55; return <div key={t} style={{ ...abs(k * 495, 60, 465, 380), ...clay(on ? c : "#5A4E47", 64), display: "flex", flexDirection: "column", ...mid, gap: 14, ...big(130, "#fff"), scale: on ? "0.94" : "1", rotate: `${k === side ? (k ? 2 : -2) : 0}deg` }}><Ico i={i} s={110} />{t}</div>; })}
      <div style={{ ...abs(395, 165, 170, 170), borderRadius: 85, ...cream(85), ...mid, ...big(130, C.accentDeep), rotate: `${Math.sin(f * 0.7) * 16}deg` }}>?</div>
      <div style={{ position: "absolute", left: cx, top: 330 - Math.sin(clamp01(u / (every * 0.6)) * 3.14) * 90 }}><Cursor size={130} /></div>
    </div>
  );
};

/** Lắp chiến lược: ba khối luật lao vào khớp nhau. 940×660. */
export const RuleSnap: React.FC<{ at: number; every?: number; rules: [string, string][] }> = ({ at, every = 9, rules }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 940, height: 660 }}>
      {rules.map(([a, b], k) => { const t = at + k * every, p = popIn(f, t, 12); return f < t ? null : <div key={k} style={{ ...abs(0, k * 214, 940, 196), ...(k === 1 ? clay(C.accent, 44) : cream(44)), ...row, gap: 30, padding: "0 36px", boxSizing: "border-box", translate: `${(1 - p) * (k % 2 ? 1100 : -1100)}px ${shake(f, t + every, 10)}px` }}><div style={{ width: 176, height: 116, borderRadius: 34, background: k === 1 ? "#fff" : INK, ...mid, ...big(58, k === 1 ? C.accentDeep : "#fff"), flexShrink: 0 }}>{a}</div><div style={big(64, k === 1 ? "#fff" : INK)}>{b}</div></div>; })}
      {rules.slice(1).map((_, k) => { const t = at + (k + 1) * every + 3; return f < t ? null : <div key={k} style={{ ...abs(420, 184 + k * 214, 100, 44), borderRadius: 14, background: "#F2C14E", scale: String(popIn(f, t, 8)) }} />; })}
    </div>
  );
};

/** Bức tường code: chữ tuôn ra, số lỗi đỏ tăng. 940×700. */
export const CodeWall: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - at), n = t * 9 + 20;
  const L = ["import pandas as pd", "gia = doc_du_lieu(\"XYZ\")", "tb20 = gia.rolling(20).mean()", "mua = gia > tb20", "for ngay in gia.index:", "    if mua[ngay]: dat_lenh()", "    phi += lenh * 0.0015", "loi = tinh_lai(phi)", "bao_cao(loi)"];
  let left = n; const err = Math.min(17, Math.floor(t * 0.9));
  return (
    <div style={{ position: "relative", width: 940, height: 700 }}>
      <Win title="chien_luoc.py" w={940} h={700} dark>
        {L.map((c, k) => { const s = typed(c, left), e = [1, 4, 6].includes(k) && left > c.length + 4; left -= c.length; return <div key={k} style={{ ...abs(24, 18 + k * 66, 892, 60), borderRadius: 14, background: e ? "rgba(229,72,77,0.32)" : undefined, ...row, padding: "0 18px", boxSizing: "border-box", ...mono(39, e ? "#FFB3B0" : k % 3 ? "#EDE4DD" : C.accentSoft) }}>{s}</div>; })}
      </Win>
      <div style={{ ...abs(560, 470, 340, 180), ...clay(LOW, 48), ...mid, gap: 20, ...big(92, "#fff"), rotate: `${-4 + Math.sin(t * 1.6) * 3}deg`, scale: String(popIn(f, at + 4, 9)) }}><Ico i="warn" s={92} />{err}</div>
    </div>
  );
};

/** Gom dữ liệu: từng tệp năm bay vào hộp, hộp nảy, bộ đếm năm. 960×760. */
export const YearPile: React.FC<{ at: number; every?: number; from?: number; n?: number }> = ({ at, every = 3, from = 2015, n = 11 }) => {
  const f = useCurrentFrame(), done = Math.min(n, Math.max(0, Math.floor((f - at - 9) / every) + 1)), u = (f - at - 9) % every;
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      {Array.from({ length: n }, (_, k) => { const g = (f - at - k * every) / 9; if (g <= 0 || g >= 1) return null; const sx = [-60, 780, 340][k % 3], sy = [0, 60, -40][k % 3]; const x = sx + (370 - sx) * g, y = sy + (420 - sy) * g * g; return <div key={k} style={{ ...abs(x, y, 240, 190), ...cream(32), ...mid, flexDirection: "column", ...big(74), rotate: `${(1 - g) * (k % 2 ? 40 : -40)}deg` }}>{from + k}<div style={{ width: 160, height: 14, borderRadius: 7, background: C.accent }} /></div>; })}
      <div style={{ ...abs(120, 440, 720, 300), ...clay(C.accentDeep, 48), scale: `1 ${done > 0 && u < 2 && done < n ? 0.93 : 1}`, transformOrigin: "50% 100%" }}>
        <div style={{ ...abs(60, 26, 600, 30), borderRadius: 15, background: "rgba(0,0,0,0.42)" }} />
        <div style={{ ...abs(0, 70, 720, 210), ...mid, gap: 26, ...big(120, "#fff") }}><Ico i="disk" s={120} />{done} năm</div>
      </div>
    </div>
  );
};

/** Soi từng lệnh: danh sách trôi dưới kính lúp, bộ đếm chạy. 960×740. */
export const OrderScan: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - at), sc = t * 26, lx = 300 + Math.sin(t / 5) * 230;
  return (
    <div style={{ position: "relative", width: 960, height: 740 }}>
      <Win title={`Lệnh ${Math.min(1240, 12 + t * 31).toLocaleString("vi-VN")} / 1.240`} w={960} h={740} dark><div style={{ ...abs(0, 0, 960, 680), overflow: "hidden" }}>
        {Array.from({ length: 9 }, (_, k) => { const i = k + Math.floor(sc / 104), y = 10 + k * 104 - (sc % 104), buy = rnd(i * 3.1) > 0.45; return <div key={k} style={{ ...abs(26, y, 908, 90), borderRadius: 26, background: "#3A302B", ...row, gap: 34, padding: "0 30px", boxSizing: "border-box", ...mono(42, "#EDE4DD") }}><div style={{ width: 130, height: 60, borderRadius: 18, background: buy ? CHARGE : LOW, ...mid, ...big(38, "#fff") }}>{buy ? "MUA" : "BÁN"}</div>#{1000 + i}<div style={{ flex: 1 }} />{(20 + rnd(i) * 9).toFixed(2)}</div>; })}
      </div></Win>
      <div style={{ position: "absolute", left: lx, top: 260 }}><svg width={380} height={380} viewBox="0 0 38 38" style={{ filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.5))" }}><path d="M25 25l10 10" stroke={C.accent} strokeWidth={5} strokeLinecap="round" /><circle cx={16} cy={16} r={12.5} fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth={2.6} /></svg></div>
    </div>
  );
};

// ───────────── giao việc, tiền giả ─────────────
/** Ba việc nặng bay vào ô AI, AI nhả ra dấu tick. 960×760. */
export const HandOver: React.FC<{ logo: string; at: number; every?: number; items: [IconName, string][] }> = ({ logo, at, every = 7, items }) => {
  const f = useCurrentFrame(), last = at + items.length * every + 6;
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      <div style={{ ...abs(300, 360, 360, 360), ...cream(84), ...mid, scale: String(1 + items.reduce((a, _, k) => a + (f >= at + k * every + 9 ? 0.1 * Math.exp(-(f - at - k * every - 9) / 4) : 0), 0)) }}><Img src={staticFile(logo)} style={{ width: 230, height: 230 }} /></div>
      {items.map(([i, t], k) => { const g = clamp01((f - at - k * every) / 10), x0 = k * 325, p = popIn(f, 2 + k * 3, 12); if (g >= 1) return null; return <div key={t} style={{ ...abs(x0 + (325 - x0) * g, 0 + 420 * g * g, 310, 270), ...clay(C.accent, 48), ...mid, flexDirection: "column", gap: 14, ...big(46, "#fff"), scale: String(p * (1 - g * 0.75)), rotate: `${g * (k - 1) * -50}deg` }}><Ico i={i} s={120} />{t}</div>; })}
      {items.map(([, t], k) => { const a = last + k * 4; return f < a ? null : <div key={t} style={{ ...abs(k * 325, 60, 310, 200), ...cream(48), ...mid, gap: 12, ...big(46), scale: String(popIn(f, a, 10)) }}><Ico i="check" s={56} c={CHARGE} w={3.8} />{t}</div>; })}
    </div>
  );
};

const Note: React.FC<{ w?: number; fake?: boolean; tag?: number }> = ({ w = 420, fake, tag = 1 }) => (
  <div style={{ width: w, height: w * 0.5, borderRadius: w * 0.06, background: fake ? "linear-gradient(180deg,#F8D9CC,#EDB29C)" : "linear-gradient(180deg,#A7DDB9,#6BBF8A)", border: `${w * 0.018}px solid ${fake ? C.accentDeep : "#3E8F60"}`, boxSizing: "border-box", boxShadow: "0 16px 30px rgba(0,0,0,0.28)", ...mid, position: "relative" }}>
    <div style={{ width: w * 0.3, height: w * 0.3, borderRadius: w, background: "rgba(255,255,255,0.55)", ...mid, ...big(w * 0.2, fake ? C.accentDeep : "#2F7A50") }}>$</div>
    {fake && tag > 0 && <div style={{ position: "absolute", scale: String(2 - Math.min(1, tag)), ...big(w * 0.135, "#fff"), background: C.accentDeep, padding: `0 ${w * 0.05}px`, borderRadius: w * 0.05, rotate: "-9deg" }}>TIỀN GIẢ</div>}
  </div>
);

/** Kiểm tra ý tưởng: thẻ ý tưởng đi qua máy thử, tờ "TIỀN GIẢ" xoè ra từng tờ từ `fan`. 960×760. */
export const IdeaTest: React.FC<{ at: number; fan: number; tag: number }> = ({ at, fan, tag }) => {
  const f = useCurrentFrame(), g = clamp01((f - at - 6) / 26);
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      <div style={{ ...abs(30, 40, 900, 230), ...metal(56) }} />
      <div style={{ ...abs(80 + g * 500, 70, 300, 170), ...cream(40), ...mid, gap: 14, ...big(52) }}><Ico i="spark" s={64} c={C.accent} />Ý tưởng</div>
      <div style={{ ...abs(440, 20, 26, 270), borderRadius: 13, background: C.accent, boxShadow: `0 0 ${30 + Math.sin(f / 2) * 14}px ${C.accent}` }} />
      {[0, 1, 2, 3, 4].map((k) => { const t = fan - 6 + k * 4; if (f < t) return null; const p = popIn(f, t, 12); return <div key={k} style={{ position: "absolute", left: 270 + (k - 2) * 118 * p, top: 400 + Math.abs(k - 2) * 26 + (1 - p) * 400, rotate: `${(k - 2) * 9 * p}deg`, zIndex: k }}><Note fake tag={clamp01((f - tag - k * 3) / 4)} /></div>; })}
    </div>
  );
};

/** Máy in tiền: nhả tiền liên tục rồi bị gạch bỏ ở `stop`. 940×780. */
export const MoneyPrinter: React.FC<{ at: number; stop: number }> = ({ at, stop }) => {
  const f = useCurrentFrame(), g = Math.min(f, stop), d = clamp01((f - stop) / 6);
  return (
    <div style={{ position: "relative", width: 940, height: 780, translate: `${f < stop ? Math.sin(f * 2) * 4 : shake(f, stop, 18)}px 0` }}>
      {[0, 1, 2, 3, 4, 5].map((k) => { const t = g - at - k * 5 + 6; if (t < 0) return null; const y = Math.min(430, 230 + t * 17), x = 260 + (k % 2 ? 1 : -1) * Math.max(0, t - 12) * 8; return <div key={k} style={{ position: "absolute", left: Math.min(500, Math.max(20, x)), top: y + (k % 3) * 24, rotate: `${Math.max(0, t - 12) * (k % 2 ? 1.6 : -1.6)}deg` }}><Note /></div>; })}
      <div style={{ ...abs(150, 20, 640, 300), ...metal(56), ...mid, flexDirection: "column", gap: 10, ...big(72, "#fff") }}><Ico i="cpu" s={90} c={f < stop ? CHARGE : "#8C7F77"} />MÁY IN TIỀN</div>
      <div style={{ ...abs(210, 306, 520, 30), borderRadius: 15, background: "#0F0B0A" }} />
      {f >= stop && <svg width={940} height={780} style={{ position: "absolute", left: 0, top: 0 }}>{[[120, 60, 820, 700], [820, 60, 120, 700]].map((l, k) => { const q = clamp01(d * 2 - k); return q > 0 ? <line key={k} x1={l[0]} y1={l[1]} x2={l[0] + (l[2] - l[0]) * q} y2={l[1] + (l[3] - l[1]) * q} stroke={LOW} strokeWidth={46} strokeLinecap="round" /> : null; })}</svg>}
    </div>
  );
};

// ───────────── Codex ─────────────
/** Mở Codex → chọn mô hình → gõ /persistent → công tắc bật. 940×780. */
export const CodexSetup: React.FC<{ logo: string; open: number; pick: number; type: number; enter: number }> = ({ logo, open, pick, type, enter }) => {
  const f = useCurrentFrame(), M = ["GPT-6.3 Astra", "Mô hình khác", "Mô hình khác"], win = f >= open, on = f >= enter, mo = open + 12, menu = f >= mo;
  const cx = track(f, [[open - 10, 760], [open - 1, 520], [pick - 12, 560], [pick - 1, 640]]), cy = track(f, [[open - 10, 700], [open - 1, 440], [pick - 12, 520], [pick - 1, 250]]);
  if (!win) return (
    <div style={{ position: "relative", width: 940, height: 780 }}>
      <div style={{ ...abs(250, 120, 440, 440), ...cream(104), ...mid, scale: String(push(f, open - 3)) }}><Img src={staticFile(logo)} style={{ width: 290, height: 290 }} /></div>
      <div style={{ ...abs(0, 590, 940, 120), ...mid, ...big(100, "#fff") }}>Codex</div>
      <div style={{ position: "absolute", left: cx, top: cy }}><Cursor size={130} /></div>
    </div>
  );
  const p = popIn(f, open, 14), cmd = "/persistent";
  return (
    <div style={{ position: "relative", width: 940, height: 780, scale: String(0.6 + 0.4 * p) }}>
      <Win title="Codex" w={940} h={780} dark>
        <div style={{ ...abs(34, 30, 110, 110), ...cream(34), ...mid }}><Img src={staticFile(logo)} style={{ width: 78, height: 78 }} /></div>
        <div style={{ ...abs(170, 30, 736, 110), ...metal(34), border: `4px solid ${f >= pick ? C.accent : "#5A4E47"}`, boxSizing: "border-box", ...row, justifyContent: "space-between", padding: "0 34px", ...big(56, "#fff") }}>{f >= pick ? M[0] : "Chọn mô hình"}<Ico i={f >= pick ? "check" : "layers"} s={60} c={C.accentSoft} /></div>
        {menu && f < pick + 5 && M.map((m, k) => <div key={k} style={{ ...abs(170, 164 + k * 116, 736, 104), borderRadius: 32, background: k === 0 && f >= pick - 4 ? C.accent : "#4A3E38", ...row, padding: "0 34px", boxSizing: "border-box", ...big(54, k ? "#A89A90" : "#fff"), scale: String(popIn(f, mo + k * 3, 13)) }}>{m}</div>)}
        {f >= pick + 5 && <>
          <div style={{ ...abs(34, 180, 872, 150), borderRadius: 40, background: "#0F0B0A", border: `4px solid ${on ? CHARGE : "#5A4E47"}`, boxSizing: "border-box", ...row, padding: "0 40px", ...mono(74, "#fff") }}>{typed(cmd, (f - type) * 0.8)}{!on && f % 12 < 7 ? "▌" : ""}</div>
          <div style={{ ...abs(34, 366, 872, 300), ...(on ? clay(C.accent, 48) : metal(48)), scale: on ? String(0.9 + 0.1 * popIn(f, enter, 8)) : "1" }}>
            <div style={{ ...abs(44, 0, 540, 300), display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}><div style={big(70, on ? "#fff" : "#8C7F77")}>Persistent</div><div style={{ ...big(46, on ? "#FFE9E1" : "#6D615A") }}>làm một việc nhiều giờ</div></div>
            <div style={{ ...abs(610, 85, 220, 130), borderRadius: 65, background: on ? "#fff" : "#5A4E47" }}><div style={{ ...abs(on ? 102 : 12, 12, 106, 106), borderRadius: 53, background: on ? C.accentDeep : "#A89A90" }} /></div>
          </div>
        </>}
      </Win>
      {f < pick + 6 && <div style={{ position: "absolute", left: cx, top: cy }}><Cursor size={120} /></div>}
    </div>
  );
};

/** Chạy nhiều giờ: kim quay, bộ đếm giờ, việc xong tuôn ra. 960×780. */
export const HoursRun: React.FC<{ at: number; dur: number; to?: number; tasks: string[] }> = ({ at, dur, to = 9, tasks }) => {
  const f = useCurrentFrame(), g = clamp01((f - at) / dur), h = g * to, n = Math.floor(g * tasks.length * 1.05);
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 130, 470, 470), ...cream(235) }}>
        <svg width={470} height={470} viewBox="-100 -100 200 200" style={{ position: "absolute" }}>
          <path d={`M0 0L0 -84A84 84 0 ${(h / 12) * 360 > 180 ? 1 : 0} 1 ${84 * Math.sin((h / 12) * 6.283)} ${-84 * Math.cos((h / 12) * 6.283)}Z`} fill={C.accentSoft} />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-2} y={-86} width={4} height={12} rx={2} fill={INK} transform={`rotate(${k * 30})`} />)}
          <rect x={-4} y={-50} width={8} height={54} rx={4} fill={INK} transform={`rotate(${h * 30})`} /><rect x={-2.5} y={-74} width={5} height={78} rx={2.5} fill={C.accent} transform={`rotate(${h * 360})`} /><circle r={7} fill={INK} />
        </svg>
      </div>
      <div style={{ ...abs(0, 630, 470, 130), ...metal(48), ...mid, ...big(84, "#fff") }}>{Math.floor(h)} giờ</div>
      {tasks.map((t, k) => { if (k >= n) return null; const back = n - 1 - k; return back > 4 ? null : <div key={k} style={{ ...abs(510, 640 - back * 150, 450, 128), ...cream(38), ...row, gap: 18, padding: "0 26px", boxSizing: "border-box", ...big(44), scale: back === 0 ? String(0.8 + 0.2 * popIn(f, at + (k + 1) * dur / tasks.length / 1.05, 10)) : "1", opacity: back > 3 ? 0.5 : 1 }}><Ico i="check" s={56} c={CHARGE} w={3.8} />{t}</div>; })}
    </div>
  );
};

/** Hạn mức tụt: hai bình, bình thường tụt chậm, persistent tụt nhanh. 960×760. */
export const QuotaDrain: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const f = useCurrentFrame(), g = clamp01((f - at) / dur);
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      {([["Thường", 1 - g * 0.16, CHARGE], ["Persistent", 1 - g * 0.9, g > 0.65 ? LOW : C.accent]] as [string, number, string][]).map(([t, v, c], k) => <div key={t}>
        <div style={{ ...abs(60 + k * 460, 60, 380, 540), ...metal(72) }} /><div style={{ ...abs(170 + k * 460, 20, 160, 60), ...metal(24) }} />
        <div style={{ ...abs(90 + k * 460, 90, 320, 480), borderRadius: 48, background: "#0F0B0A", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${v * 100}%`, background: `linear-gradient(180deg, ${c}, ${c}CC)`, borderTop: "10px solid rgba(255,255,255,0.5)", boxSizing: "border-box" }} />
          <div style={{ ...abs(0, 0, 320, 480), ...mid }}><Ico i="bolt" s={170} c="rgba(255,255,255,0.9)" /></div></div>
        <div style={{ ...abs(20 + k * 460, 630, 460, 100), ...mid, ...big(70, k ? C.accentDeep : INK) }}>{t}</div>
      </div>)}
    </div>
  );
};

/** Cổng gói trả phí: thẻ Free bị chặn, thẻ trả phí đi qua. 940×700. */
export const PaidGate: React.FC<{ at: number; ok: number; name?: string }> = ({ at, ok, name = "ChatGPT" }) => {
  const f = useCurrentFrame(), go = f >= ok, fx = track(f, [[at, -120], [at + 9, 250], [at + 12, 190]]), px = track(f, [[ok - 8, -500], [ok + 4, 500]]);
  return (
    <div style={{ position: "relative", width: 940, height: 700 }}>
      <div style={{ ...abs(fx - 180, 60, 380, 230), ...cream(44), ...mid, flexDirection: "column", ...big(70, "#8C7F77"), rotate: `${shake(f, at + 9, 8)}deg` }}><Ico i="user" s={76} c="#A89A90" />Miễn phí</div>
      {f >= at + 9 && <div style={{ ...abs(fx + 130, 30, 110, 110), borderRadius: 55, background: LOW, ...mid, scale: String(popIn(f, at + 9, 8)) }}><svg width={64} height={64} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" /></svg></div>}
      <div style={{ ...abs(500, 20, 60, 660), ...metal(30), height: go ? 330 : 660 }} />
      <div style={{ ...abs(520, 40, 20, 270), borderRadius: 10, background: LOW }} />{!go && <div style={{ ...abs(520, 390, 20, 270), borderRadius: 10, background: LOW }} />}
      <div style={{ ...abs(px - 80, 390, 500, 260), ...clay(C.accent, 48), ...mid, flexDirection: "column", gap: 4, ...big(name.length > 8 ? 66 : 72, "#fff") }}>{name}<div style={{ ...row, gap: 16, ...big(58, "#fff") }}><Ico i="check" s={62} w={3.8} />trả phí</div></div>
    </div>
  );
};

// ───────────── phân tích, đề xuất, chạy thử ─────────────
/** Vì sao biến động: đường giá 24 giờ tự vẽ, kính lúp chạy theo, từng nguyên nhân ghim vào. 960×800. */
export const MoveWhy: React.FC<{ at: number; dur: number; pins: { at: number; icon: IconName; text: string; k: number }[] }> = ({ at, dur, pins }) => {
  const f = useCurrentFrame(), V = [0.3, 0.34, 0.31, 0.36, 0.62, 0.7, 0.66, 0.72, 0.5, 0.42, 0.46, 0.4, 0.78, 0.88, 0.84], g = clamp01((f - at) / dur), W = 860, H = 380, i = Math.min(13, Math.floor(g * 14)), v = V[i] + (V[i + 1] - V[i]) * (g * 14 - i);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 800), ...metal(56) }} />
      <div style={{ ...abs(46, 24, 400, 66), ...row, ...big(54, "#fff") }}>Mã XYZ · 24 giờ</div><Eg x={620} y={32} />
      <svg width={W} height={H} style={{ position: "absolute", left: 50, top: 300, overflow: "visible" }}>
        {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={(k * W) / 4} x2={(k * W) / 4} y1={-10} y2={H} stroke="rgba(255,255,255,0.1)" strokeWidth={3} />)}
        <path d={`${path(V, W, H)}L${W} ${H}L0 ${H}Z`} fill={C.accent} opacity={0.18} clipPath={`inset(0 ${(1 - g) * 100}% 0 0)`} />
        <path d={path(V, W, H)} fill="none" stroke={C.accent} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} />
        <circle cx={g * W} cy={H - v * H} r={22} fill="#fff" />
        {g >= 1 && <rect x={((f - at - dur) * 24) % W} y={-30} width={90} height={H + 30} fill="#F2C14E" opacity={0.22} rx={14} />}
        {pins.map((p) => { const x = (p.k * W) / 14, y = H - V[p.k] * H; return f < p.at ? null : <g key={p.text}><circle cx={x} cy={y} r={20 + 30 * clamp01((f - p.at) / 10)} fill="none" stroke="#F2C14E" strokeWidth={7} opacity={1 - clamp01((f - p.at) / 14) * 0.6} /></g>; })}
      </svg>
      {pins.map((p, k) => { const x = 50 + (p.k * W) / 14, y = 300 + H - V[p.k] * H, q = popIn(f, p.at, 11), up = k !== 1; return f < p.at ? null : <div key={p.text} style={{ position: "absolute", left: Math.min(565, Math.max(24, x - 160)), top: up ? y - 180 : y + 60, height: 104, padding: "0 28px", ...cream(36), ...row, gap: 16, ...big(44), scale: String(q) }}><Ico i={p.icon} s={56} c={C.accentDeep} />{p.text}</div>; })}
      <div style={{ ...abs(50, 710, 860, 60), ...row, justifyContent: "space-between", ...mono(34, "#A89A90") }}>{["0h", "6h", "12h", "18h", "24h"].map((t) => <span key={t}>{t}</span>)}</div>
    </div>
  );
};

const LINES = [C.accent, "#5B8DB8", CHARGE, "#B07AD9", "#E0A33F"];
/** Chia 5 thẻ chiến lược ra bàn. 960×760. */
export const StratDeal: React.FC<{ at: number; every?: number; items: [IconName, string][] }> = ({ at, every = 5, items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      {items.map(([i, t], k) => { const a = at + k * every, p = popIn(f, a, 13), top = k < 3, x = top ? k * 325 : 162 + (k - 3) * 325, y = top ? 0 : 385; return f < a ? null : <div key={t} style={{ ...abs(x, y, 310, 360), ...cream(52), ...mid, flexDirection: "column", gap: 20, ...big(46), translate: `${(1 - p) * (480 - x - 155)}px ${(1 - p) * 900}px`, rotate: `${(1 - p) * 140}deg` }}><div style={{ width: 150, height: 150, ...clay(LINES[k], 46), boxShadow: "none", ...mid }}><Ico i={i} s={92} /></div>{t}<div style={{ ...abs(-14, -14, 84, 84), borderRadius: 42, background: INK, ...mid, ...big(52, "#fff") }}>{k + 1}</div></div>; })}
    </div>
  );
};
const curve = (k: number) => Array.from({ length: 23 }, (_, i) => clamp01(0.36 + Math.sin(i * 0.55 + k * 1.9) * 0.1 + (rnd(k * 31 + i) - 0.5) * 0.13 + (i / 22) * [0.12, -0.2, 0.3, -0.06, 0.2][k]));
/** Chạy thử từng chiến lược trên dữ liệu nhiều năm: từng đường quét qua các năm. 960×800. */
export const BackSweep: React.FC<{ at: number; every: number }> = ({ at, every }) => {
  const f = useCurrentFrame(), W = 780, H = 450, cur = Math.min(4, Math.max(0, Math.floor((f - at) / every))), u = clamp01((f - at - cur * every) / every);
  return (
    <div style={{ position: "relative", width: 960, height: 800, ...cream(56) }}>
      <div style={{ ...abs(46, 24, 560, 80), ...row, ...big(58) }}>Chạy thử số {cur + 1}</div><Eg x={620} y={38} />
      <svg width={W} height={H} style={{ position: "absolute", left: 46, top: 160, overflow: "visible" }}>
        {[0, 1, 2, 3].map((k) => <line key={k} x1={0} x2={W} y1={(k * H) / 3} y2={(k * H) / 3} stroke="#E2D8CF" strokeWidth={4} />)}
        {LINES.map((c, k) => k > cur ? null : <path key={k} d={path(curve(k), W, H)} fill="none" stroke={c} strokeWidth={k === cur ? 15 : 9} opacity={k === cur ? 1 : 0.42} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={k === cur ? 1 - u : 0} />)}
        {u < 1 && <rect x={u * W - 5} y={-20} width={10} height={H + 40} rx={5} fill={INK} />}
      </svg>
      <div style={{ ...abs(46, 640, W, 60), ...row, justifyContent: "space-between", ...mono(36, "#7D6A60") }}>{[2015, 2018, 2021, 2025].map((y) => <span key={y}>{y}</span>)}</div>
      {LINES.map((c, k) => <div key={k} style={{ ...abs(850, 160 + k * 96, 84, 84), borderRadius: 28, background: k <= cur ? c : "#E2D8CF", ...mid, ...big(50, k <= cur ? "#fff" : "#A89A90"), scale: k === cur ? "1.12" : "1" }}>{k + 1}</div>)}
      <div style={{ ...abs(46, 716, 868, 60), ...mid, ...big(38, "#7D6A60") }}>Đường vẽ minh họa, không phải kết quả thật</div>
    </div>
  );
};

// ───────────── người kiểm tra ─────────────
/** Hai cuộc trò chuyện: cuộc 1 lùi ra sau, cuộc 2 mở, nhận vai, gõ luật. 960×800. */
export const TwoChats: React.FC<{ open: number; role: number; rules: { at: number; icon: IconName; text: string }[] }> = ({ open, role, rules }) => {
  const f = useCurrentFrame(), b = f >= open ? popIn(f, open, 14) : 0, cmd = "Bạn là người kiểm tra. Không sửa bất cứ thứ gì và không tin kết quả cũ. Hãy chạy lại từng chiến lược.";
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 60, 860, 600), translate: `${-20 * b}px ${-60 * b}px`, scale: String(1 - 0.1 * b), opacity: 1 - 0.55 * b, transformOrigin: "0 0" }}><Win title="Trò chuyện 1 · người làm" w={860} h={600} dark>
        {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(40, 40 + k * 160, 640, 130), ...(k === 1 ? clay(C.accent, 40) : metal(40)), ...row, gap: 22, padding: "0 30px", boxSizing: "border-box", ...big(50, "#fff"), scale: String(popIn(f, 3 + k * 4, 12)) }}><Ico i="check" s={60} w={3.6} />Chiến lược {k + 1} rất tốt!</div>)}
      </Win></div>
      {b > 0 && <div style={{ ...abs(40, 90, 920, 710), translate: `${(1 - b) * 1000}px 0` }}><Win title="Trò chuyện 2" w={920} h={710}>
        <div style={{ ...abs(36, 28, 848, 170), ...(f >= role ? clay(C.accent, 48) : { background: "#EFE7E0", borderRadius: 48 }), ...mid, gap: 26, ...big(74, f >= role ? "#fff" : "#A89A90"), scale: f >= role ? String(0.86 + 0.14 * popIn(f, role, 8)) : "1" }}><Ico i={f >= role ? "search" : "chat"} s={96} c={f >= role ? "#fff" : "#A89A90"} />{f >= role ? "NGƯỜI KIỂM TRA" : "Giao vai gì?"}</div>
        <div style={{ ...abs(36, 226, 848, 390), borderRadius: 48, background: "#2A211D", padding: "30px 40px", boxSizing: "border-box", fontFamily: MONO, fontWeight: 700, fontSize: 49, lineHeight: "66px", color: "#F4E9E2", opacity: 1 - clamp01((f - rules[0].at) / 8) }}>{typed(cmd, (f - open - 8) * (cmd.length / Math.max(1, rules[0].at - open - 16)))}{f % 10 < 6 ? "▌" : ""}</div>
        {rules.map((r, k) => { const p = popIn(f, r.at, 12); return f < r.at ? null : <div key={r.text} style={{ ...abs(36, 226 + k * 206, 848, 184), ...metal(48), ...row, gap: 32, padding: "0 36px", boxSizing: "border-box", ...big(66, "#fff"), translate: `${(1 - p) * (k ? -1000 : 1000)}px 0` }}><div style={{ width: 118, height: 118, flexShrink: 0, ...clay(LOW, 36), boxShadow: "none", ...mid }}><Ico i={r.icon} s={76} /></div>{r.text}</div>; })}
      </Win></div>}
    </div>
  );
};

/** Dây chuyền 5 chiến lược: chạy lại, rồi từng thẻ gian lận bị đóng dấu loại ở `cuts` (chỉ số thẻ → frame). 960×200. */
export const StratRow: React.FC<{ scan: number; cuts: [number, number][]; pass: number }> = ({ scan, cuts, pass }) => {
  const f = useCurrentFrame(), sx = ((f - scan) / 34) * 960;
  return (
    <div style={{ position: "relative", width: 960, height: 200 }}>
      {LINES.map((c, k) => { const cut = cuts.find((x) => x[0] === k)?.[1] ?? 9e9, dead = f >= cut, ok = f >= pass && cut > 9e8, t = Math.max(0, f - cut); return <div key={k} style={{ ...abs(k * 196, 10, 176, 176), ...clay(dead ? "#5A4E47" : c, 48), ...mid, ...big(110, dead ? "#8C7F77" : "#fff"), rotate: `${dead ? 8 * Math.min(1, t / 4) : 0}deg`, translate: `0 ${dead ? Math.min(20, t * 4) : 0}px`, scale: ok ? String(1 + 0.12 * Math.exp(-(f - pass) / 8)) : "1" }}>{k + 1}{(dead || ok) && <div style={{ ...abs(98, 98, 90, 90), borderRadius: 45, background: dead ? LOW : CHARGE, ...mid, scale: String(popIn(f, dead ? cut : pass, 8)) }}>{dead ? <svg width={52} height={52} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth={4.6} strokeLinecap="round" /></svg> : <Ico i="check" s={58} w={4} />}</div>}</div>; })}
      {f >= scan && sx < 960 && <div style={{ ...abs(sx, -14, 16, 224), borderRadius: 8, background: "#fff", boxShadow: "0 0 34px 10px rgba(255,255,255,0.6)" }} />}
    </div>
  );
};

/** Lỗi 1: nhìn trộm giá ngày mai: màn che "NGÀY MAI" bị vén lên. 920×520. */
export const PeekTomorrow: React.FC<{ at: number; hit: number }> = ({ at, hit }) => {
  const f = useCurrentFrame(), lift = clamp01((f - at) / 12);
  return (
    <div style={{ position: "relative", width: 920, height: 520, ...cream(52), overflow: "hidden" }}>
      <div style={{ ...abs(40, 24, 500, 70), ...row, ...big(54) }}>Hôm nay</div><div style={{ ...abs(600, 24, 300, 70), ...row, ...big(54, C.accentDeep) }}>Ngày mai</div>
      <div style={abs(40, 130, 520, 330)}><Candles v={[0.3, 0.42, 0.36, 0.5, 0.44, 0.56]} n={5} w={520} h={330} pad={26} /></div>
      <div style={abs(600, 130, 290, 330)}><Candles v={[0.56, 0.76, 0.94]} n={2} w={290} h={330} pad={40} /></div>
      <div style={{ ...abs(578, 100, 330, 400), ...metal(40), ...mid, ...big(200, C.accentSoft), translate: `0 ${-lift * 250}px`, rotate: `${lift * 7}deg` }}>?</div>
      <div style={{ ...abs(572, 96, 8, 400), background: C.accent }} />
      <div style={{ ...abs(0, 290, 920, 180), ...mid }}><Stamp text="NHÌN TRỘM" at={hit} size={100} /></div>
    </div>
  );
};
/** Lỗi 2: quên phí: biên lai in ra, dòng phí trống nhấp nháy đỏ. 920×520. */
export const FeeMissing: React.FC<{ at: number; hit: number }> = ({ at, hit }) => {
  const f = useCurrentFrame(), n = (f - at) / 3;
  return (
    <div style={{ position: "relative", width: 920, height: 520, ...cream(52), overflow: "hidden" }}>
      {["Tiền mua", "Tiền bán", "Phí giao dịch"].map((t, k) => n < k ? null : <div key={t} style={{ ...abs(40, 36 + k * 154, 840, 138), borderRadius: 38, background: k === 2 ? (f % 8 < 5 ? "#F8C9C6" : "#FBE3E1") : "#EFE7E0", ...row, justifyContent: "space-between", padding: "0 44px", boxSizing: "border-box", ...big(64, k === 2 ? LOW : INK), translate: `${(1 - popIn(f, at + k * 3, 14)) * 800}px 0` }}>{t}{k === 2 ? <span style={mono(60, LOW)}>_ _ _</span> : <Ico i="check" s={72} c={CHARGE} w={3.8} />}</div>)}
      <div style={{ ...abs(0, 190, 920, 180), ...mid }}><Stamp text="QUÊN PHÍ" at={hit} size={110} /></div>
    </div>
  );
};
/** Lỗi 3: có vài lệnh mà khoe lãi: loa khoe phồng to, lật ra chỉ 4 lệnh. 920×520. */
export const FewTrades: React.FC<{ at: number; brag: number }> = ({ at, brag }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 920, height: 520, ...cream(52) }}>
      <div style={{ ...abs(40, 26, 380, 80), ...row, ...big(60) }}>Chỉ 4 lệnh</div>
      {[0, 1, 2, 3].map((k) => <div key={k} style={{ ...abs(40, 120 + k * 94, 340, 80), borderRadius: 26, background: "#EFE7E0", ...row, gap: 18, padding: "0 22px", boxSizing: "border-box", ...mono(40), scale: String(popIn(f, at + k * 3, 11)) }}><div style={{ width: 24, height: 44, borderRadius: 8, background: k === 2 ? LOW : CHARGE }} />Lệnh {k + 1}</div>)}
      {f < brag && <div style={{ ...abs(420, 60, 470, 400), ...mid, ...big(380, C.accentDeep), scale: String(popIn(f, at + 6, 8)), rotate: `${Math.sin(f / 4) * 6}deg` }}>{Math.min(4, Math.max(1, Math.floor((f - at) / 3)))}</div>}
      {f >= brag && <div style={{ ...abs(420, 80, 470, 360), ...clay(C.accent, 72), ...mid, flexDirection: "column", ...big(104, "#fff"), scale: String(popIn(f, brag, 7) * (1 + Math.sin(f / 2.4) * 0.025)), rotate: "4deg" }}>LÃI LỚN!<div style={{ ...big(50, "#FFE9E1") }}>chưa đủ tin</div></div>}
    </div>
  );
};

/** Kiểm tra vẫn là AI → người tự xem: thẻ lật từ AI sang người, tick từng mục. 960×780. */
export const SelfCheck: React.FC<{ logo: string; flip: number; rows: { at: number; text: string }[] }> = ({ logo, flip, rows }) => {
  const f = useCurrentFrame(), me = f >= flip, t = clamp01((f - flip + 5) / 10), sx = Math.abs(Math.cos(t * Math.PI));
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(140, 0, 680, 270), ...(me ? clay(C.accent, 60) : metal(60)), ...mid, gap: 34, scale: `${Math.max(0.05, sx)} 1` }}>{me ? <><Ico i="user" s={150} /><div style={big(104, "#fff")}>BẠN</div></> : <><div style={{ width: 160, height: 160, ...cream(48), ...mid }}><Img src={staticFile(logo)} style={{ width: 110, height: 110 }} /></div><div style={big(82, "#fff")}>VẪN LÀ AI</div></>}</div>
      {rows.map((r, k) => { const p = popIn(f, 4 + k * 4, 13), on = f >= r.at; return <div key={r.text} style={{ ...abs(0, 310 + k * 158, 960, 140), ...cream(42), ...row, gap: 30, padding: "0 34px", boxSizing: "border-box", ...big(60), translate: `${(1 - p) * (k % 2 ? 900 : -900)}px 0` }}><div style={{ width: 84, height: 84, flexShrink: 0, borderRadius: 28, background: on ? CHARGE : "#E2D8CF", ...mid, scale: on ? String(popIn(f, r.at, 8)) : "1" }}>{on && <Ico i="check" s={60} w={4} />}</div>{r.text}</div>; })}
      {me && (() => { const a = rows.map((r) => r.at), y = track(f, [[flip, 200], ...a.map((x, k) => [x, 360 + k * 158] as [number, number])]); return <div style={{ position: "absolute", left: 70, top: y }}><Cursor size={110} /></div>; })()}
    </div>
  );
};

// ───────────── Alpaca giả lập ─────────────
/** Nối Codex với tài khoản giả lập, hai chiến lược trượt qua dây. 960×780. */
export const PaperLink: React.FC<{ logo: string; plug: number; run: number }> = ({ logo, plug, run }) => {
  const f = useCurrentFrame(), g = clamp01((f - 8) / Math.max(1, plug - 8)) ** 1.5, on = f >= plug;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 40, 320, 320), ...cream(76), ...mid, flexDirection: "column", ...big(52) }}><Img src={staticFile(logo)} style={{ width: 170, height: 170 }} />Codex</div>
      <div style={{ ...abs(560, 40, 400, 320), ...clay(on ? C.accent : "#8C7F77", 76), ...mid, flexDirection: "column", gap: 8, ...big(82, "#fff"), scale: on ? String(1 + 0.1 * Math.exp(-(f - plug) / 5)) : "1" }}>Alpaca<div style={{ ...big(48, "#fff"), background: "rgba(0,0,0,0.25)", padding: "4px 26px", borderRadius: 26 }}>giả lập</div></div>
      <div style={{ ...abs(316, 178, 248 * g, 34), borderRadius: 17, background: on ? CHARGE : INK }} />
      {on && [0, 1, 2].map((k) => <div key={k} style={{ ...abs(330 + ((f * 9 + k * 76) % 210), 183, 24, 24), borderRadius: 12, background: "#fff" }} />)}
      <div style={{ ...abs(0, 420, 960, 350), ...metal(60), overflow: "hidden" }}>
        {f < run + 6 && LINES.map((c, k) => { const keep = k === 2 || k === 4, cut = plug - 26 + [0, 8, 0, 16, 0][k], t = Math.max(0, f - cut), a = f - 6 - k * 4; const tx = keep ? track(f, [[plug - 4, 36 + k * 180], [plug + 8, k === 2 ? 250 : 540]]) : 36 + k * 180; return a < 0 || (!keep && t > 14) ? null : <div key={k} style={{ ...abs(tx, 95, 166, 166), ...clay(c, 46), ...mid, ...big(100, "#fff"), scale: String(popIn(f, 6 + k * 4, 10) * (keep && on ? 1.12 : 1)), ...(keep ? {} : { translate: `0 ${t * t * 2}px`, rotate: `${t * 5}deg` }) }}>{k + 1}</div>; })}
      </div>
      {[0, 1].map((k) => { const a = run + k * 9, p = popIn(f, a, 12); return f < a ? null : <div key={k} style={{ ...abs(30 + k * 460, 450, 440, 290), ...cream(48), overflow: "hidden", translate: `0 ${(1 - p) * 500}px` }}>
        <div style={{ ...abs(26, 20, 80, 80), borderRadius: 26, background: LINES[k ? 4 : 2], ...mid, ...big(52, "#fff") }}>{k ? 5 : 3}</div><div style={{ ...abs(126, 20, 300, 80), ...row, ...big(48) }}>đang chạy</div>
        <svg width={388} height={150} style={{ position: "absolute", left: 26, top: 116, overflow: "visible" }}><path d={path(curve(k ? 4 : 2), 388, 150)} fill="none" stroke={LINES[k ? 4 : 2]} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01((f - a - 4) / 34)} /></svg></div>; })}
    </div>
  );
};
/** Đăng ký bằng email rồi ví "TIỀN ẢO" mở. 940×760. */
export const PaperJoin: React.FC<{ type: number; press: number; wallet: number }> = ({ type, press, wallet }) => {
  const f = useCurrentFrame(), w = f >= wallet;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={{ ...abs(0, 0, 940, 330), ...cream(56) }}>
        <div style={{ ...abs(40, 40, 860, 120), borderRadius: 40, background: "#EFE7E0", ...row, gap: 24, padding: "0 34px", boxSizing: "border-box", ...mono(50) }}><Ico i="mail" s={66} c={C.accentDeep} />{typed("ban@email.com", (f - type) * 1.1)}{f < press && f % 10 < 6 ? "▌" : ""}</div>
        <div style={{ ...abs(40, 184, 860, 116), ...clay(f >= press ? CHARGE : C.accent, 40), boxShadow: "none", ...mid, gap: 20, ...big(64, "#fff"), scale: String(push(f, press)) }}>{f >= press ? <><Ico i="check" s={70} w={3.8} />Đã tạo tài khoản</> : "Đăng ký"}</div>
      </div>
      {w && <div style={{ ...abs(60, 380, 820, 370) }}>
        {[0, 1, 2, 3, 4, 5].map((k) => { const p = popIn(f, wallet + k * 3, 11); return <div key={k} style={{ position: "absolute", left: 210 + (k - 2.5) * 118 * p, top: 60 - (k % 2) * 50 + (1 - p) * 300, rotate: `${(k - 2.5) * 6}deg` }}><Note fake w={380} /></div>; })}
        <div style={{ ...abs(90, 190, 640, 180), ...metal(54), ...mid, ...big(100, "#fff") }}>TIỀN ẢO</div>
      </div>}
    </div>
  );
};

// ───────────── lưu ý ─────────────
/** Hai thứ ≠ lãi thật: hai dòng vào, dấu ≠, đóng dấu lớn. 960×800. */
export const NotPromise: React.FC<{ rows: { at: number; icon: IconName; text: string }[]; ne: number; stamp: number }> = ({ rows, ne, stamp }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {rows.map((r, k) => { const p = popIn(f, r.at, 13); return f < r.at ? null : <div key={r.text} style={{ ...abs(0, k * 176, 960, 160), ...cream(46), ...row, gap: 28, padding: "0 34px", boxSizing: "border-box", ...big(58), translate: `${(1 - p) * (k ? 1000 : -1000)}px 0` }}><div style={{ width: 104, height: 104, flexShrink: 0, ...clay("#B7A79C", 34), boxShadow: "none", ...mid }}><Ico i={r.icon} s={68} /></div>{r.text}</div>; })}
      {f < ne && f >= rows[0].at + 8 && <div style={{ ...abs(0, 372, 960, 412), ...metal(56), ...mid, gap: 30, ...big(132, "#fff"), scale: String(popIn(f, rows[0].at + 8, 12)) }}>LÃI THẬT<span style={{ color: C.accent, display: "inline-block", rotate: `${Math.sin(f / 3) * 14}deg` }}>?</span></div>}
      {f >= ne && <div style={{ ...abs(0, 372, 960, 412), ...clay(LOW, 56), display: "flex", flexDirection: "column", ...mid, gap: 0, scale: String(1 + 0.5 * (1 - clamp01((f - ne) / 5))), opacity: clamp01((f - ne + 1) / 3), translate: `${shake(f, ne + 5, 12)}px 0` }}><div style={big(92, "#fff")}>KHÔNG ĐẢM BẢO</div><div style={{ ...big(132, "#fff"), scale: String(f >= stamp ? 1 + 0.16 * Math.exp(-(f - stamp) / 6) : 1) }}>LÃI THẬT</div></div>}
    </div>
  );
};
/** Chuyển tiền ra nước ngoài mua cổ phiếu Mỹ: ví chạy tới rào, rào sập, chữ to. 960×800. */
export const MoneyGate: React.FC<{ note: number; go: number[]; buy: number; lines: string[] }> = ({ note, go, buy, lines }) => {
  const f = useCurrentFrame(), g = [...go].reverse().find((a) => f >= a) ?? go[0], hit = g + 12, x = f < hit ? track(f, [[g, 20], [hit, 330]]) : track(f, [[hit, 330], [hit + 14, 20]]);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 330), ...metal(56) }} />
      <div style={{ ...abs(x, 60, 250, 210), ...clay(C.accent, 48), ...mid, flexDirection: "column", gap: 4, ...big(46, "#fff"), rotate: `${shake(f, hit, 9)}deg` }}><Ico i="user" s={90} />Việt Nam</div>
      <div style={{ ...abs(590, 26, 40, 278), borderRadius: 20, background: "repeating-linear-gradient(180deg, #E5484D 0 46px, #fff 46px 92px)", translate: `0 ${(1 - popIn(f, 5, 12)) * -420}px` }} />
      <div style={{ ...abs(660, 60, 270, 210), ...cream(48), ...mid, flexDirection: "column", gap: 4, ...big(42), scale: f >= buy ? String(1 + 0.12 * Math.exp(-(f - buy) / 6)) : "1" }}><Ico i="layers" s={86} c={INK} />Cổ phiếu Mỹ</div>
      <div style={{ ...abs(0, 360, 960, 430), ...clay("#E0A33F", 56), display: "flex", flexDirection: "column", ...mid, scale: String(f < note ? 0 : popIn(f, note, 11)) }}>{lines.map((l, k) => <div key={l} style={{ ...big(k === 1 ? 84 : 76, "#2A1C08"), lineHeight: 1.28 }}>{l}</div>)}</div>
    </div>
  );
};
/** Biển dừng: "DỪNG Ở MỨC HỌC VÀ THỬ". 940×780. */
export const StopLearn: React.FC<{ at: number; learn: number; tryAt: number }> = ({ at, learn, tryAt }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 940, height: 780 }}>
      <div style={{ ...abs(250, 0, 440, 440), clipPath: "polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)", background: "#fff", ...mid, scale: String(popIn(f, at, 9)) }}><div style={{ width: 404, height: 404, clipPath: "polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)", background: `linear-gradient(180deg, #F2706F, ${LOW})`, ...mid, ...big(120, "#fff") }}>DỪNG</div></div>
      {([["HỌC", "spark", learn], ["THỬ", "terminal", tryAt]] as [string, IconName, number][]).map(([t, i, a], k) => f < a ? null : <div key={t} style={{ ...abs(k * 485, 490, 455, 270), ...cream(60), ...mid, gap: 24, ...big(116), scale: String(popIn(f, a, 9)) }}><Ico i={i} s={110} c={C.accentDeep} />{t}</div>)}
    </div>
  );
};

/** Các ô chiến lược để người xem chọn, ô sáng chạy vòng. 480×300. */
export const PickStrat: React.FC<{ at: number; items: string[] }> = ({ at, items }) => {
  const f = useCurrentFrame(), n = Math.floor(Math.max(0, f - at) / 8) % items.length;
  return <div style={{ position: "relative", width: 480, height: 300 }}>{items.map((t, k) => <div key={t} style={{ ...abs(0, k * 100, 480, 88), ...(k === n ? clay(C.accent, 32) : cream(32)), ...mid, ...big(46, k === n ? "#fff" : INK), scale: String(popIn(f, at + k * 3, 11)) }}>{t}</div>)}</div>;
};
