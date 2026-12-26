import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/*
 * Cảnh demo cho đoạn mở đầu: mỗi cảnh là một THAO TÁC đang diễn ra thật (gõ, bấm, dựng, rơi, in ra…), không phải vật đứng yên.
 * Ghép 5–7 cảnh trong khoảng 8 giây đầu bằng <Shot>, mỗi cảnh 20–60 frame.
 */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const mid: React.CSSProperties = { ...row, justifyContent: "center" };
const INK = "#2A211D";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
const push = (f: number, at: number) => (f >= at && f < at + 6 ? 0.93 : 1);

const DIR = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] } as const;
/** Một cảnh demo: lao vào từ `from`, bay ra phía `to` lúc `out`. (x, y) = tâm. */
export const Shot: React.FC<{ x?: number; y?: number; s?: number; at: number; out?: number; from?: keyof typeof DIR; to?: keyof typeof DIR; children: React.ReactNode }> = ({ x = 540, y = 950, s = 1, at, out = 9e9, from = "right", to = "left", children }) => {
  const f = useCurrentFrame();
  if (f < at || f > out + 7) return null;
  const a = 1 - popIn(f, at, 17), b = Math.max(0, (f - out) / 7) ** 2;
  const dx = DIR[from][0] * a * 1000 + DIR[to][0] * b * 1100, dy = DIR[from][1] * a * 900 + DIR[to][1] * b * 1000;
  const blur = Math.min(14, (Math.abs(a) + b) * 16);
  return <div style={{ position: "absolute", left: x + dx, top: y + dy, transform: `translate(-50%,-50%) scale(${s * (1 - 0.15 * b)}) rotate(${(DIR[from][0] * a - DIR[to][0] * b) * 10}deg)`, opacity: Math.min(1, (f - at + 1) / 4) * (1 - b * 0.8), filter: blur > 0.6 ? `blur(${blur}px)` : undefined }}>{children}</div>;
};

const Shirt: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M30 12 L10 26 L20 44 L28 39 V88 H72 V39 L80 44 L90 26 L70 12 C64 23 36 23 30 12Z" fill={color} stroke={shade(color, -0.2)} strokeWidth={3} strokeLinejoin="round" /></svg>
);

/** Gõ yêu cầu → gửi → code chạy bên trái, trang web tự dựng bên phải → bấm mua thử → hết token thì trang đổ sụp. 920×640. */
export const AppBuild: React.FC<{ prompt: string; send: number; clicks: number[]; stop: number }> = ({ prompt, send, clicks, stop }) => {
  const f = useCurrentFrame(), g = Math.min(f, stop), dead = f >= stop;
  const code = ["<Trang>", "  <Menu gio={3} />", "  <Banner sale />", "  <Ao mau=\"cam\" />", "  <Ao mau=\"xanh\" />", "  <NutMua onClick=", "    {themVaoGio"], n = (g - send - 3) * 2.6;
  const at = (k: number) => send + 5 + k * 5;
  const fall = (k: number): React.CSSProperties => { const t = Math.max(0, f - stop - k * 1.5); return { translate: `${(k % 2 ? 1 : -1) * t * 1.6}px ${t * t * 1.1}px`, rotate: `${(k % 2 ? 1 : -1) * t * 2.4}deg` }; };
  const part = (k: number): React.CSSProperties => ({ scale: String(f >= at(k) ? popIn(f, at(k), 10) : 0), ...(dead ? fall(k) : {}) });
  const count = clicks.filter((c) => f >= c + 7).length;
  const cx = track(f, [[send - 8, 640], [send, 850], [send + 12, 850], [clicks[0] - 2, 720]]), cy = track(f, [[send - 8, 420], [send, 520], [send + 12, 520], [clicks[0] - 2, 404]]);
  let left = n;
  return (
    <Win title="Trợ lý AI" w={920} h={640} dark>
      {f >= send && <div style={{ ...abs(26, 20 + (1 - popIn(f, send, 14)) * 420, 420, 68), ...clay(C.accent, 24), boxShadow: "none", ...mid, ...big(36, "#fff") }}>{prompt}</div>}
      {code.map((c, k) => { const t = typed(c, left), on = left > 0 && left < c.length; left -= c.length; return <div key={k} style={{ ...abs(26, 108 + k * 48, 430, 48), fontFamily: MONO, fontWeight: 700, fontSize: 27, lineHeight: "48px", color: k % 3 === 0 ? "#EDE4DD" : C.accentSoft, whiteSpace: "pre", background: on ? "rgba(255,255,255,0.08)" : undefined, borderRadius: 10 }}>{t}{on ? "▌" : ""}</div>; })}
      <div style={{ ...abs(470, 20, 424, 430), borderRadius: 26, background: dead ? "#CFC6BF" : "#FBF8F4", overflow: "hidden" }}>
        {f < at(0) && <div style={{ ...abs(0, 0, 424, 430), ...mid, ...big(34, "#A89A90") }}>Xem trước</div>}
        <div style={{ ...abs(0, 0, 424, 74), background: INK, ...row, justifyContent: "space-between", padding: "0 22px", boxSizing: "border-box", ...big(34, "#fff"), ...part(0) }}>SHOP ÁO<div style={{ position: "relative", scale: String(1 + 0.4 * Math.max(0, ...clicks.map((c) => (f >= c + 7 ? 1 - (f - c - 7) / 7 : 0)))) }}><Icon name="cart" size={48} color="#fff" />{count > 0 && <div style={{ ...abs(28, -10, 34, 34), borderRadius: 17, background: C.accent, ...mid, ...big(24, "#fff") }}>{count}</div>}</div></div>
        <div style={{ ...abs(18, 90, 388, 84), ...clay(C.accent, 20), boxShadow: "none", ...mid, ...big(40, "#fff"), ...part(1) }}>GIẢM 50%</div>
        {[C.accent, "#5B8DB8"].map((c, k) => <div key={c} style={{ ...abs(18 + k * 200, 188, 188, 140), borderRadius: 20, background: "#EFE7E0", ...mid, ...part(2 + k) }}><Shirt size={118} color={c} /></div>)}
        <div style={{ ...abs(18, 344, 388, 70), ...clay(CHARGE, 22), boxShadow: "none", ...mid, ...big(36, "#fff"), ...part(4) }}><span style={{ scale: String(Math.min(...clicks.map((c) => push(f, c)))) }}>Mua ngay</span></div>
        {clicks.map((c, k) => { const t = (f - c) / 8; return t > 0 && t < 1 ? <div key={c} style={{ ...abs(50 + k * 190 + t * (300 - k * 190), 200 - t * 190 - Math.sin(t * 3.14) * 40, 110, 110), scale: String(1 - t * 0.6) }}><Shirt size={110} color={k % 2 ? "#5B8DB8" : C.accent} /></div> : null; })}
      </div>
      <div style={{ ...abs(26, 470, 868, 86), borderRadius: 43, background: "#0F0B0A", border: "3px solid #4A3E38", boxSizing: "border-box", ...row, paddingLeft: 32, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#fff" }}>{f < send ? typed(prompt, (f + 5) * 1.3) + "▌" : <span style={{ color: "#8C7F77" }}>{dead ? "Không gửi được" : `Đang viết${".".repeat(1 + (Math.floor(f / 4) % 3))}`}</span>}</div>
      <div style={{ ...abs(816, 478, 70, 70), borderRadius: 35, background: dead ? LOW : C.accent, ...mid, scale: String(push(f, send)) }}><Icon name={dead ? "warn" : "spark"} size={40} color="#fff" /></div>
      {f >= stop + 5 ? <div style={{ ...abs(0, 0, 920, 580), background: "rgba(18,12,10,0.45)", ...mid }}><div style={{ background: LOW, borderRadius: 34, padding: "24px 44px", ...row, gap: 22, ...big(78, "#fff"), scale: String(popIn(f, stop + 5, 9)), rotate: "-4deg", boxShadow: "0 24px 40px rgba(0,0,0,0.45)" }}><Icon name="warn" size={84} color="#fff" />HẾT TOKEN</div></div> : !dead && <div style={{ ...abs(cx, cy, 70, 70), scale: String(Math.min(push(f, send), ...clicks.map((c) => push(f, c)))) }}><Cursor /></div>}
    </Win>
  );
};

/** Thanh token tụt nhanh, đồng token bay lên khi AI làm việc. 920×116. */
export const TokenBar: React.FC<{ from: number; start: number; stop: number }> = ({ from, start, stop }) => {
  const f = useCurrentFrame(), t = Math.min(1, Math.max(0, (f - start) / (stop - start))), left = 1 - t ** 0.8, low = left < 0.25;
  return (
    <div style={{ position: "relative", width: 920, height: 116 }}>
      {f > start && f < stop + 8 && Array.from({ length: 12 }, (_, k) => { const u = ((f + k * 2.3) % 22) / 22; return <div key={k} style={{ ...abs(330 + left * 540 - 24 + (rnd(k) - 0.5) * 420 * u, 34 - u * 250, 46, 46), ...clay(C.accent, 23), ...mid, opacity: 1 - u, rotate: `${u * 240}deg`, ...big(26, "#fff") }}>T</div>; })}
      <div style={{ ...abs(0, 0, 920, 116), ...metal(36) }} />
      <div style={{ ...abs(34, 0, 280, 116), ...row, fontFamily: MONO, fontWeight: 700, fontSize: 54, color: low ? LOW : "#fff" }}>{Math.round(from * left).toLocaleString("vi-VN")}</div>
      <div style={{ ...abs(330, 32, 556, 52), borderRadius: 26, background: "#0F0B0A", overflow: "hidden" }}><div style={{ width: `${left * 100}%`, height: "100%", borderRadius: 26, background: low ? LOW : `linear-gradient(180deg, ${shade(C.accent, 0.25)}, ${C.accent})` }} /></div>
    </div>
  );
};

/** Lịch bóc từng tờ từ ngày `a` đến `b`, tờ cũ bay đi. 560×560. */
export const CalendarFlip: React.FC<{ a: number; b: number; at: number; dur: number }> = ({ a, b, at, dur }) => {
  const f = useCurrentFrame(), step = dur / (b - a), pos = Math.min(b - a, Math.max(0, (f - at) / step)), k = Math.floor(pos);
  const page = (n: number) => <div style={{ width: 560, height: 430, ...cream(30), ...mid, ...big(290, n === b ? LOW : INK) }}>{n}</div>;
  return (
    <div style={{ position: "relative", width: 560, height: 560 }}>
      <div style={abs(0, 120, 560, 430)}>{page(a + k)}</div>
      {Array.from({ length: k }, (_, i) => { const t = (f - at - (i + 1) * step) / 12; return t >= 0 && t < 1 ? <div key={i} style={{ ...abs(0, 120, 560, 430), translate: `${(i % 2 ? 1 : -1) * t * 620}px ${-t * 330 + t * t * 260}px`, rotate: `${(i % 2 ? 1 : -1) * t * 60}deg`, scale: String(1 - t * 0.35), opacity: 1 - t * t }}>{page(a + i)}</div> : null; })}
      <div style={{ ...abs(0, 0, 560, 140), ...clay(C.accent, 34), ...mid, ...big(64, "#fff") }}>CUỐI THÁNG</div>
      {[130, 390].map((l) => <div key={l} style={{ ...abs(l, -34, 34, 84), borderRadius: 17, background: "linear-gradient(90deg,#F4EEE8,#A89A90)" }} />)}
    </div>
  );
};

/** Phong bì bật nắp tại `open`, hoá đơn chui lên, từng dòng cộng dồn; tại `shock` tổng tiền phồng to, xu bay tung. 760×800. */
export const BillOut: React.FC<{ title: string; open: number; rows: [string, number][]; shock: number }> = ({ title, open, rows, shock }) => {
  const f = useCurrentFrame(), up = popIn(f, open + 3, 18), step = Math.max(5, (shock - open - 12) / rows.length), at = (k: number) => open + 9 + k * step;
  const sum = rows.reduce((s, [, v], k) => s + v * between(f, at(k), at(k) + step * 0.9, 0, 1), 0), z = f >= shock ? popIn(f, shock, 7) : 0, flap = between(f, open, open + 7, 0, 180);
  return (
    <div style={{ position: "relative", width: 760, height: 800 }}>
      <div style={{ ...abs(20, 470, 720, 330), borderRadius: 34, background: shade(C.accent, -0.3) }} />
      <div style={{ ...abs(20, 470, 720, 220), transformOrigin: "50% 0", transform: `scaleY(${Math.cos((flap * Math.PI) / 180)})`, clipPath: "polygon(0 0, 100% 0, 50% 100%)", background: shade(C.accent, flap > 90 ? -0.2 : 0.1), zIndex: flap > 90 ? 0 : 4 }} />
      <div style={{ ...abs(30, -60, 700, 780), overflow: "hidden", zIndex: 1 }}>
        <div style={{ ...abs(60, 60 + 480 * (1 - up), 580, 660), ...cream(28), padding: "30px 38px", boxSizing: "border-box" }}>
          <div style={{ ...row, gap: 18, ...big(48) }}><Icon name="cloud" size={62} color={C.accentDeep} />{title}</div>
          {rows.map(([t, v], k) => <div key={t} style={{ ...row, justifyContent: "space-between", height: 74, position: "relative", left: f >= at(k) ? (1 - popIn(f, at(k), 12)) * (k % 2 ? 300 : -300) : 0, visibility: f >= at(k) ? "visible" : "hidden", marginTop: k ? 6 : 22, borderRadius: 18, padding: "0 20px", background: C.accentSoft, ...big(36) }}><span>{t}</span><span>{v}$</span></div>)}
        </div>
      </div>
      <div style={{ ...abs(20, 470, 720, 330), borderRadius: 34, background: `linear-gradient(180deg, ${C.accent}, ${C.accentDeep})`, clipPath: "polygon(0 0, 50% 46%, 100% 0, 100% 100%, 0 100%)", zIndex: 2 }} />
      {z > 0 && Array.from({ length: 16 }, (_, k) => { const t = (f - shock) / 26, r = (k / 16) * 6.28, d = 250 + rnd(k) * 420; return t < 1 ? <div key={k} style={{ ...abs(380 + Math.cos(r) * d * Math.sqrt(t) - 35, 440 + Math.sin(r) * d * Math.sqrt(t) + t * t * 260 - 35, 70, 70), borderRadius: 35, background: "linear-gradient(145deg,#FFE08A,#E0A52E)", border: "5px solid #C98B1C", boxSizing: "border-box", ...mid, ...big(38, "#8A5A0C"), rotate: `${t * 400}deg`, opacity: 1 - t ** 3, zIndex: 3 }}>$</div> : null; })}
      {f >= at(0) && <div style={{ ...abs(130, 520, 500, 190), zIndex: 5, ...mid }}><div style={{ background: z ? LOW : INK, borderRadius: 34, padding: "10px 44px", ...big(120, "#fff"), scale: String(0.9 + z * 0.45), rotate: `${z ? -5 + Math.sin(f * 2) * 6 * Math.exp(-(f - shock) / 6) : 0}deg`, boxShadow: "0 24px 40px rgba(0,0,0,0.4)" }}>{Math.round(sum)}$</div></div>}
    </div>
  );
};

/** Thẻ công cụ nhỏ, 3 ô trống được lấp dần khi vật bay tới. 300×220. */
export const ToolSlots: React.FC<{ name: string; icon: IconName; slots: { icon: IconName; at: number; hot?: boolean }[] }> = ({ name, icon, slots }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 300, height: 220, ...cream(36), padding: 22, boxSizing: "border-box", scale: String(1 + 0.08 * Math.max(0, ...slots.map((s) => (f >= s.at ? 1 - (f - s.at) / 7 : 0)))) }}>
      <div style={{ ...row, gap: 16, ...big(34) }}><div style={{ width: 82, height: 82, ...metal(26), boxShadow: "none", ...mid }}><Icon name={icon} size={50} color={C.accent} /></div>{name}</div>
      <div style={{ ...row, gap: 11, marginTop: 18 }}>{slots.map((s, k) => { const on = f >= s.at; return <div key={k} style={{ width: 78, height: 74, borderRadius: 22, border: on ? "none" : "4px dashed #D9CEC5", boxSizing: "border-box", background: on ? (s.hot ? LOW : C.accent) : "transparent", ...mid, scale: String(on ? popIn(f, s.at, 8) : 1) }}>{on && <Icon name={s.icon} size={46} color="#fff" />}</div>; })}</div>
    </div>
  );
};

/** Vật nhỏ bay cong từ (x0,y0) tới (x1,y1) trong `dur` frame. Toạ độ khung 1080×1920. */
export const FlyTo: React.FC<{ at: number; dur?: number; from: [number, number]; to: [number, number]; icon: IconName; hot?: boolean }> = ({ at, dur = 9, from, to, icon, hot }) => {
  const f = useCurrentFrame(), t = (f - at) / dur;
  if (t < 0 || t >= 1) return null;
  const e = t * t * (3 - 2 * t);
  return <div style={{ position: "absolute", left: from[0] + (to[0] - from[0]) * e, top: from[1] + (to[1] - from[1]) * e - Math.sin(t * 3.14) * 60, translate: "-50% -50%", width: 96, height: 96, ...clay(hot ? LOW : C.accent, 30), ...mid, rotate: `${(1 - t) * -120}deg`, zIndex: 20 }}><Icon name={icon} size={58} color="#fff" /></div>;
};

/** Form tự điền rồi con trỏ bấm đăng ký. 860×430. */
export const SignupDemo: React.FC<{ type: number; press: number }> = ({ type, press }) => {
  const f = useCurrentFrame(), on = f >= press;
  return (
    <div style={{ position: "relative", width: 860, height: 430, ...cream(40) }}>
      {[["user", "ban@email.com", 0], ["lock", "••••••••••", 8]].map(([i, t, d], k) => <div key={k} style={{ ...abs(40, 34 + k * 122, 780, 102), borderRadius: 30, background: "#EFE7E0", border: `4px solid ${f >= type + +d ? C.accent : "transparent"}`, boxSizing: "border-box", ...row, gap: 22, paddingLeft: 28, fontFamily: MONO, fontWeight: 700, fontSize: 42, color: INK }}><Icon name={i as IconName} size={54} color={C.accentDeep} />{typed(String(t), (f - type - +d) * 1.6)}</div>)}
      <div style={{ ...abs(40, 286, 780, 112), ...clay(on ? CHARGE : C.accent, 34), ...mid, gap: 18, ...big(50, "#fff"), scale: String(push(f, press)) }}>{on && <Icon name="check" size={60} color="#fff" stroke={3.4} />}{on ? "Đã có tài khoản" : "Đăng ký"}</div>
      <div style={{ ...abs(track(f, [[type, 760], [press - 2, 560]]), track(f, [[type, 90], [press - 2, 340]]), 80, 80), scale: String(push(f, press)) }}><Cursor size={84} /></div>
    </div>
  );
};

/** Ký tự quay loạn rồi khoá thành key (giả, đã che). 860×430. */
export const KeyDemo: React.FC<{ spin: number; lock: number }> = ({ spin, lock }) => {
  const f = useCurrentFrame(), G = "#*%&@+=?", N = 9;
  return (
    <div style={{ position: "relative", width: 860, height: 430, ...metal(40) }}>
      <div style={{ ...abs(40, 40, 780, 110), ...row, gap: 24, ...big(54, "#fff") }}><div style={{ rotate: `${between(f, spin, lock, 0, 360)}deg` }}><Icon name="key" size={96} color={C.accent} /></div>{f >= lock ? "Key mới" : "Đang tạo key…"}</div>
      <div style={{ ...abs(40, 180, 780, 120), ...row, gap: 12 }}>{Array.from({ length: N }, (_, k) => { const done = f >= spin + ((k + 1) * (lock - spin)) / N; return <div key={k} style={{ width: 76, height: 116, borderRadius: 20, background: done ? C.accent : "#0F0B0A", ...mid, fontFamily: MONO, fontWeight: 700, fontSize: 62, color: done ? "#fff" : C.accentSoft, translate: done ? "0 0" : `0 ${Math.sin(f * 1.7 + k) * 10}px` }}>{done ? "•" : G[Math.floor(rnd(k * 9 + f) * G.length)]}</div>; })}</div>
      <div style={{ ...abs(40, 336, 780, 44), borderRadius: 22, background: "#0F0B0A", overflow: "hidden" }}><div style={{ width: `${Math.min(1, Math.max(0, (f - spin) / (lock - spin))) * 100}%`, height: "100%", background: f >= lock ? CHARGE : C.accent }} /></div>
    </div>
  );
};

/** Quẹt thẻ qua máy, tiền trừ dần, giấy in chạy ra. 860×430. */
export const PayDemo: React.FC<{ swipe: number; each: number; times: number }> = ({ swipe, each, times }) => {
  const f = useCurrentFrame(), GAP = 6, n = Math.min(times, Math.max(0, Math.floor((f - swipe - 4) / GAP) + 1)), u = Math.min(1, Math.max(0, (f - swipe) / (GAP * times)));
  return (
    <div style={{ position: "relative", width: 860, height: 430 }}>
      <div style={{ ...abs(500, 0, 300, 60 + u * 330), background: "#fff", borderRadius: "0 0 14px 14px", boxShadow: "0 16px 30px rgba(0,0,0,0.25)", paddingTop: 66, boxSizing: "border-box", overflow: "hidden" }}>{Array.from({ length: n }, (_, k) => <div key={k} style={{ ...row, justifyContent: "space-between", padding: "0 26px", height: 88, ...big(38) }}><span>Lần {k + 1}</span><span style={{ color: LOW }}>−{each}$</span></div>)}</div>
      <div style={{ ...abs(460, 0, 380, 70), ...metal(26) }} />
      <div style={{ ...abs(20, 0, 420, 430), ...metal(44) }}>
        <div style={{ ...abs(34, 34, 352, 170), borderRadius: 26, background: LOW, ...mid, ...big(104, "#fff"), scale: String(1 + 0.14 * Math.max(0, 1 - ((f - swipe - 4) % GAP) / GAP) * (n > 0 && n < times ? 1 : 0)) }}>−{n * each}$</div>
        {Array.from({ length: 6 }, (_, k) => <div key={k} style={{ ...abs(34 + (k % 3) * 122, 230 + Math.floor(k / 3) * 60, 108, 46), borderRadius: 16, background: "#4A3E38" }} />)}
        <div style={{ ...abs(20, 366, 380, 22), borderRadius: 11, background: "#0F0B0A" }} />
      </div>
      <div style={{ ...abs(track(f, [[swipe - 4, -120], [swipe, 0], [swipe + GAP * times, 240]]), 262, 300, 186), ...clay(C.accent, 26), rotate: "-6deg" }}><div style={{ ...abs(0, 34, 300, 36), background: INK }} /><div style={{ ...abs(24, 104, 64, 48), borderRadius: 10, background: "#F2C14E" }} /></div>
    </div>
  );
};
