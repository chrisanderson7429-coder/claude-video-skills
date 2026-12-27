import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS } from "../../theme";
import { between, popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/*
 * Màn hình máy tính: taskbar cũ, cụm kính nổi, viên thuốc đổi hình, lệnh thay taskbar, bảng cân nhắc.
 * Mọi mốc thời gian là frame tương đối trong cảnh. Kích thước ghi ở từng thành phần.
 */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const mid: React.CSSProperties = { ...row, justifyContent: "center" };
const INK = "#2A211D";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
const mono = (size: number, color = INK): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: "nowrap" });
const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
const push = (f: number, at: number) => (f >= at && f < at + 6 ? 0.92 : 1);
const shake = (f: number, at: number, a = 16) => (f >= at ? Math.sin((f - at) * 2.3) * a * Math.exp(-(f - at) / 6) : 0);
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

export const WALL = "radial-gradient(80% 90% at 8% 25%, #5A42D6 0%, transparent 62%), radial-gradient(60% 80% at 98% 45%, #F08A55 0%, transparent 58%), radial-gradient(60% 60% at 72% 0%, #B4448C 0%, transparent 62%), radial-gradient(60% 60% at 40% 105%, #1E62D0 0%, transparent 62%), #14121F";
const DULL = "linear-gradient(160deg, #7C8A95 0%, #4A5762 100%)";
export const glass = (r = 999): React.CSSProperties => ({ borderRadius: r, boxSizing: "border-box", background: "linear-gradient(180deg, rgba(120,104,170,0.42) 0%, rgba(28,22,46,0.78) 55%, rgba(18,14,30,0.86) 100%)", border: "3px solid rgba(255,255,255,0.3)", boxShadow: "inset 0 3px 0 rgba(255,255,255,0.28), 0 18px 34px rgba(0,0,0,0.45)" });

const APPS: [IconName, string][] = [["layers", "#F2B33D"], ["terminal", "#46505F"], ["search", "#2F8FE0"], ["film", "#D9534F"], ["chat", "#3FA873"], ["calendar", "#8B6FE8"]];
export const AppIcon: React.FC<{ k: number; size?: number; dull?: boolean }> = ({ k, size = 64, dull }) => {
  const [i, c] = APPS[k % APPS.length];
  return <div style={{ width: size, height: size, flexShrink: 0, borderRadius: size * 0.24, background: dull ? "#8D969D" : `linear-gradient(180deg, ${c}, ${c}CC)`, boxShadow: dull ? undefined : "inset 0 2px 0 rgba(255,255,255,0.4)", ...mid }}><Icon name={i} size={size * 0.6} color="#fff" stroke={2.6} /></div>;
};

/** Màn hình có chân. Nội dung đặt trong lòng (w-36)×(h-36). Tổng cao h + 64. */
export const Desktop: React.FC<{ w?: number; h?: number; dull?: boolean; bg?: string; children?: React.ReactNode }> = ({ w = 920, h = 560, dull, bg, children }) => (
  <div style={{ position: "relative", width: w, height: h + 64 }}>
    <div style={{ ...abs(w / 2 - 60, h - 10, 120, 60), background: "#2A2420" }} />
    <div style={{ ...abs(w / 2 - 170, h + 42, 340, 24), ...metal(12) }} />
    <div style={{ ...abs(0, 0, w, h), ...metal(40) }} />
    <div style={{ ...abs(18, 18, w - 36, h - 36), borderRadius: 26, overflow: "hidden", background: bg ?? (dull ? DULL : WALL) }}>{children}</div>
  </div>
);

/** Taskbar cũ: dải xám dính đáy. `hop` = biểu tượng đang bấm. */
export const OldBar: React.FC<{ w: number; h?: number; hop?: number; lift?: number; bg?: string; clock?: string }> = ({ w, h = 72, hop = -1, lift = 0, bg = "linear-gradient(180deg, #D9DDE0, #AEB6BC)", clock = "08:00" }) => (
  <div style={{ position: "relative", width: w, height: h, background: bg, borderTop: "3px solid rgba(255,255,255,0.5)", boxSizing: "border-box", ...row, justifyContent: "center", gap: h * 0.22 }}>
    <div style={{ width: h * 0.56, height: h * 0.56, display: "grid", gridTemplateColumns: "1fr 1fr", gap: h * 0.05 }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ background: "#6D7880", borderRadius: 3 }} />)}</div>
    {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ translate: `0 ${k === hop ? -lift : 0}px` }}><AppIcon k={k} size={h * 0.62} dull /></div>)}
    <div style={{ position: "absolute", right: h * 0.3, ...big(h * 0.4, "#4A555D") }}>{clock}</div>
  </div>
);

/** Thanh Smooth vẽ lại: 5 cụm kính bật lên lần lượt từ `at`; từ `out` rơi xuống. 880×66. */
export const GlassBar: React.FC<{ at: number; out?: number }> = ({ at, out = 9e9 }) => {
  const f = useCurrentFrame();
  const isl = (k: number, w: number, c: React.ReactNode) => { const p = popIn(f, at + k * 3, 10), d = Math.max(0, f - out - k * 2) ** 2 * 3; return f >= at + k * 3 ? <div key={k} style={{ width: w, height: 66, flexShrink: 0, ...glass(33), ...mid, gap: 10, translate: `0 ${(1 - p) * 150 + d}px` }}>{c}</div> : <div key={k} style={{ width: w, flexShrink: 0 }} />; };
  return (
    <div style={{ width: 880, height: 66, ...mid, gap: 10 }}>
      {isl(3, 118, <><Icon name="cpu" size={30} color="#CFC6FF" /><span style={big(27, "#fff")}>41%</span></>)}
      {isl(1, 210, <><Icon name="cloud" size={34} color="#FFD27A" /><span style={big(27, "#fff")}>28° 16:29</span></>)}
      {isl(0, 150, <><Icon name="music" size={30} color="#CFC6FF" />{[0, 1, 2, 3].map((k) => <div key={k} style={{ width: 7, height: 12 + Math.abs(Math.sin(f / 4 + k * 1.3)) * 24, borderRadius: 4, background: "#B9A8FF" }} />)}</>)}
      {isl(2, 266, [0, 1, 2, 3, 4].map((k) => <AppIcon key={k} k={k} size={40} />))}
      {isl(4, 66, <svg width={40} height={40} viewBox="-20 -20 40 40"><circle r={14} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={6} /><path d="M0 -14A14 14 0 1 1 -14 0" fill="none" stroke="#F2B33D" strokeWidth={6} strokeLinecap="round" /></svg>)}
    </div>
  );
};

// ───────────── 7 demo mở đầu ─────────────
/** Ngồi cả ngày: giờ chạy, mặt trời đi hết vòng rồi thành trăng, taskbar vẫn vậy. 920×624. */
export const DayPass: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const f = useCurrentFrame(), t = Math.min(1, Math.max(0, (f - at) / dur)), h = 8 + t * 14, night = t > 0.62;
  const a = night ? (t - 0.62) / 0.6 : t / 0.62, x = 60 + a * 760, y = 210 - Math.sin(a * Math.PI) * 170;
  const col = t < 0.4 ? ["#8FC4EA", "#DCEBF3"] : night ? ["#1B2140", "#3C3A63"] : ["#E58A5E", "#F6C98F"];
  return (
    <Desktop bg={`linear-gradient(180deg, ${col[0]}, ${col[1]})`}>
      <div style={{ ...abs(x - 60, y, 120, 120), ...mid }}><Icon name={night ? "moon" : "sun"} size={120} color={night ? "#F4EFD8" : "#FFF3C4"} fill={night ? "#F4EFD8" : "#FFD65C"} stroke={1.8} /></div>
      <div style={{ ...abs(0, 200, 884, 210), ...mid, ...big(210, "#fff"), textShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>{pad(h)}:{pad((h % 1) * 60)}</div>
      <div style={abs(0, 452, 884, 72)}><OldBar w={884} clock={`${pad(h)}:${pad((h % 1) * 60)}`} /></div>
    </Desktop>
  );
};

/** Ngày nào cũng thanh cũ: tờ thứ lật liên tục, con trỏ bấm từng biểu tượng. 1000×560. */
export const SameBar: React.FC<{ at: number; every?: number }> = ({ at, every = 7 }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor((f - at) / every)), u = Math.max(0, f - at) % every;
  const D = ["THỨ HAI", "THỨ BA", "THỨ TƯ", "THỨ NĂM", "THỨ SÁU", "THỨ BẢY", "CHỦ NHẬT"], hop = n % 5, cx = 330 + hop * 112;
  return (
    <div style={{ position: "relative", width: 1000, height: 560 }}>
      {[n - 1, n].map((k) => k < 0 ? null : <div key={k} style={{ ...abs(190, 0, 620, 260), ...cream(48), ...mid, ...big(116, k % 7 > 4 ? C.accentDeep : INK), ...(k === n ? { scale: String(0.8 + 0.2 * popIn(f, at + n * every, 9)) } : { rotate: `${u * 7}deg`, translate: `${u * 90}px ${u * u * 9}px`, opacity: 1 - u / every }), zIndex: k === n ? 1 : 2 }}>{D[k % 7]}</div>)}
      <div style={{ ...abs(0, 340, 1000, 150), borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 50px rgba(0,0,0,0.45)" }}><OldBar w={1000} h={150} hop={hop} lift={u < 3 ? 16 : 0} clock="" /></div>
      <div style={{ position: "absolute", left: cx, top: 420 + (u < 3 ? 0 : 14), scale: String(push(u, 0)) }}><Cursor size={110} /></div>
    </div>
  );
};

/** Thử áo mới: bấm ô màu nào, thanh đổi theo màu đó. 1000×560. */
export const SkinTry: React.FC<{ at: number; every?: number }> = ({ at, every = 7 }) => {
  const f = useCurrentFrame(), n = Math.min(3, Math.max(-1, Math.floor((f - at) / every)));
  const S = ["linear-gradient(135deg,#7A5CF0,#D05FB0)", "linear-gradient(135deg,#1FA37A,#8FE0B0)", "linear-gradient(135deg,#E0563F,#F6B25C)", "linear-gradient(135deg,#2B6FE0,#7FD0F2)"];
  const cx = track(f, [[at - 6, 420], ...[0, 1, 2, 3].map((k) => [at + k * every, 125 + k * 240] as [number, number])]);
  return (
    <div style={{ position: "relative", width: 1000, height: 560 }}>
      <div style={{ ...abs(0, 40, 1000, 160), borderRadius: 80, overflow: "hidden", boxShadow: "0 26px 50px rgba(0,0,0,0.45)", scale: n < 0 ? "1" : String(0.9 + 0.1 * popIn(f, at + n * every, 8)) }}><OldBar w={1000} h={160} bg={n < 0 ? undefined : S[n]} clock="" /></div>
      {S.map((s, k) => <div key={k} style={{ ...abs(40 + k * 240, 300, 200, 200), borderRadius: 56, background: s, boxShadow: `inset 0 4px 0 rgba(255,255,255,0.4), 0 20px 36px rgba(0,0,0,0.4)${k === n ? ", 0 0 0 12px #fff" : ""}`, scale: String(push(f, at + k * every)) }} />)}
      <div style={{ position: "absolute", left: cx, top: 400 }}><Cursor size={110} /></div>
    </div>
  );
};

/** Bộ cài nặng: thanh tiến trình chạy, tảng "NẶNG" rơi bẹp cửa sổ, RAM đỏ. 900×700. */
export const HeavyInstall: React.FC<{ at: number; slam: number }> = ({ at, slam }) => {
  const f = useCurrentFrame(), g = Math.min(1, Math.max(0, (f - at) / Math.max(1, slam - at))), hit = f >= slam;
  const fall = Math.min(0, (f - slam) * 150), sq = hit ? 1 - 0.28 * Math.min(1, (f - slam + 1) / 3) + 0.06 * Math.exp(-(f - slam) / 5) * Math.cos((f - slam) * 1.5) : 1, ram = hit ? 97 : 34 + g * 26;
  return (
    <div style={{ position: "relative", width: 900, height: 700, translate: `${shake(f, slam, 20)}px 0` }}>
      <div style={{ ...abs(0, 230, 900, 300), transformOrigin: "50% 100%", scale: `1 ${sq}` }}>
        <Win title="setup.exe" w={900} h={300}>
          <div style={{ ...abs(50, 34, 800, 70), ...big(56) }}>Đang cài… {Math.floor(g * 100)}%</div>
          <div style={{ ...abs(50, 126, 800, 62), borderRadius: 31, background: "#E2D8CF", overflow: "hidden" }}><div style={{ width: `${g * 100}%`, height: "100%", borderRadius: 31, background: hit ? LOW : C.accent }} /></div>
        </Win>
      </div>
      {f >= slam - 6 && <div style={{ ...abs(250, 30 + fall + (hit ? 62 : 0), 400, 250), clipPath: "polygon(16% 0, 84% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, #F2807A, #B8323A)", ...mid, ...big(112, "#fff") }}>NẶNG</div>}
      <div style={{ ...abs(0, 570, 900, 110), ...metal(40), ...row, gap: 26, padding: "0 34px", boxSizing: "border-box" }}>
        <Icon name="ram" size={64} color="#fff" /><div style={{ flex: 1, height: 44, borderRadius: 22, background: "#0F0B0A", overflow: "hidden" }}><div style={{ width: `${ram}%`, height: "100%", borderRadius: 22, background: hit ? LOW : CHARGE }} /></div><div style={{ ...big(56, hit ? "#FF8A85" : "#fff"), width: 130, textAlign: "right" }}>{Math.round(ram)}%</div>
      </div>
    </div>
  );
};

/** Trình quản lý tác vụ: tiến trình lạ chèn vào liên tục, bộ đếm nhảy. 900×700. */
export const ProcList: React.FC<{ at: number; every?: number }> = ({ at, every = 3 }) => {
  const f = useCurrentFrame(), n = Math.max(1, Math.floor((f - at) / every) + 1);
  const N = ["updater", "helper", "tray-agent", "sync", "telemetry", "launcher", "notifier", "watchdog"];
  return (
    <Win title="Đang chạy nền" w={900} h={700} dark>
      <div style={{ ...abs(40, 26, 820, 120), ...row, justifyContent: "space-between" }}><div style={big(58, "#fff")}>Tiến trình</div><div style={{ ...clay(LOW, 36), padding: "8px 34px", ...big(82, "#fff") }}>{Math.min(147, 9 + n * n)}</div></div>
      <div style={{ ...abs(40, 166, 820, 474), overflow: "hidden" }}>
        {Array.from({ length: n }, (_, k) => n - 1 - k).slice(0, 7).map((k, pos) => { const p = pos === 0 ? Math.min(1, ((f - at) % every + 1) / every) : 1; return <div key={k} style={{ ...abs(0, (pos - 1 + p) * 96 + (pos ? 0 : 0), 820, 82), borderRadius: 24, background: pos === 0 ? C.accent : "#3A312C", ...row, gap: 22, padding: "0 26px", boxSizing: "border-box" }}><Icon name="chip" size={48} color="#fff" /><span style={mono(38, "#fff")}>{N[k % 8]}.exe</span><div style={{ marginLeft: "auto", width: 60 + rnd(k) * 130, height: 20, borderRadius: 10, background: "#F2B33D" }} /></div>; })}
      </div>
    </Win>
  );
};

/** Bấm gỡ → màn hình xé lát, taskbar gãy, biểu tượng rơi, hộp lỗi chồng lên. 920×624. */
export const BreakUi: React.FC<{ click: number; crash: number }> = ({ click, crash }) => {
  const f = useCurrentFrame(), c = f >= crash, t = Math.max(0, f - crash), cx = track(f, [[click - 10, 700], [click - 1, 520]]);
  return (
    <div style={{ translate: `${shake(f, crash, 24)}px 0` }}>
      <Desktop dull>
        {!c && <div style={{ ...abs(222, 130, 440, 220), ...cream(36), ...mid, flexDirection: "column", gap: 20, scale: String(push(f, click)) }}><div style={big(46)}>Gỡ phần mềm?</div><div style={{ ...clay(C.accent, 26), padding: "12px 60px", ...big(50, "#fff") }}>Gỡ</div></div>}
        {!c && <div style={{ position: "absolute", left: cx, top: 280 }}><Cursor size={90} /></div>}
        {c && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(-40 + (rnd(k * 3 + Math.floor(f / 3)) - 0.5) * 120 * Math.exp(-t / 14), k * 92, 964, 86), background: ["#33C6C4", "#4A5762", "#D8508C", "#3C4650", "#E0A33F"][k], opacity: 0.35 + 0.4 * Math.exp(-t / 10) }} />)}
        <div style={abs(0, 452, 884, 72)}>{[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 0, top: 0, clipPath: `inset(0 ${100 - (k + 1) * 33.4}% 0 ${k * 33.3}%)`, transformOrigin: `${16 + k * 33}% 50%`, rotate: `${c ? [-9, 6, 14][k] * Math.min(1, t / 5) : 0}deg`, translate: `0 ${c ? [-30, 20, -60][k] * Math.min(1, t / 5) : 0}px` }}><OldBar w={884} /></div>)}</div>
        {c && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 80 + k * 160, top: Math.min(400 - (k % 2) * 40, 30 + k * 14 + t * t * (1.6 + k * 0.2)), rotate: `${t * (k % 2 ? 9 : -11)}deg` }}><AppIcon k={k} size={84} /></div>)}
        {c && [0, 1, 2].map((k) => { const a = crash + 5 + k * 5; return f >= a ? <div key={k} style={{ ...abs(130 + k * 70, 60 + k * 74, 470, 190), scale: String(0.7 + 0.3 * popIn(f, a, 9)) }}><Win title="Lỗi" w={470} h={190}><div style={{ ...abs(26, 20, 430, 90), ...row, gap: 20 }}><Icon name="warn" size={76} color={LOW} /><span style={big(44)}>Lỗi giao diện</span></div></Win></div> : null; })}
      </Desktop>
    </div>
  );
};

/** Dán băng dính cho thanh cũ rồi đóng dấu "DÙNG TẠM". 1000×560. */
export const TapeUp: React.FC<{ at: number; every?: number; stamp: number }> = ({ at, every = 6, stamp }) => {
  const f = useCurrentFrame();
  const fix = Math.min(1, Math.max(0, (f - at) / (every * 3)));
  return (
    <div style={{ position: "relative", width: 1000, height: 560, translate: `${shake(f, stamp, 18)}px 0` }}>
      {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(0, 200, 1000, 160), clipPath: `inset(-20px ${100 - (k + 1) * 33.4}% -20px ${k * 33.3}%)`, transformOrigin: `${16 + k * 33}% 50%`, rotate: `${[-7, 5, 10][k] * (1 - fix) + [-1.6, 1.2, 2][k]}deg` }}><OldBar w={1000} h={160} clock="" /></div>)}
      {[[290, 190, 12], [620, 200, -10], [120, 230, -22], [810, 215, 18]].map(([x, y, r], k) => { const a = at + k * every, p = popIn(f, a, 12); return f >= a ? <div key={k} style={{ ...abs(x, y, 110, 190), background: "rgba(240,214,150,0.92)", boxShadow: "0 8px 16px rgba(0,0,0,0.3)", rotate: `${r}deg`, translate: `0 ${(1 - p) * -260}px`, scale: String(1.4 - 0.4 * p) }} /> : null; })}
      {f >= stamp && <div style={{ ...abs(190, 180, 620, 190), border: `14px solid ${LOW}`, borderRadius: 40, background: "rgba(255,246,242,0.96)", ...mid, ...big(100, LOW), rotate: "-6deg", boxSizing: "border-box", scale: String(1.5 - 0.5 * popIn(f, stamp, 12)) }}>DÙNG TẠM</div>}
    </div>
  );
};

// ───────────── giới thiệu ─────────────
/** Bốn ô bay về ghép thành logo rồi khoá thành logo thật, tên hiện ra. 900×520. */
export const LogoBuild: React.FC<{ src: string; name: string; at: number; lock: number }> = ({ src, name, at, lock }) => {
  const f = useCurrentFrame(), on = f >= lock, p = popIn(f, lock, 9);
  const Q: [number, number, number, number, string][] = [[54, 54, -560, -60, "#7F8BFF"], [132, 54, 560, -40, "#E4E0FF"], [54, 132, -560, 200, "#EEDDFB"], [132, 132, 560, 220, "#A779FF"]];
  const k = 300 / 256;
  return (
    <div style={{ position: "relative", width: 900, height: 520 }}>
      <div style={{ position: "absolute", left: 300, top: 0, width: 300, height: 300, scale: String(on ? 0.9 + 0.1 * p : 1) }}>
        {on ? <Img src={staticFile(src)} style={{ width: 300, height: 300 }} /> : <><div style={{ ...abs(12, 12, 276, 276), ...metal(70) }} />{Q.map(([x, y, dx, dy, c], i) => { const e = popIn(f, at + i * 5, 13); return <div key={i} style={{ ...abs(x * k, y * k, 70 * k, 70 * k), borderRadius: 24, background: c, translate: `${(1 - e) * dx}px ${(1 - e) * dy}px`, rotate: `${(1 - e) * 200}deg` }} />; })}</>}
      </div>
      <div style={{ ...abs(0, 318, 900, 200), ...mid, ...big(190, INK) }}>{name.split("").map((ch, i) => <span key={i} style={{ display: "inline-block", translate: `0 ${(1 - popIn(f, lock + i * 2, 10)) * -70}px`, opacity: f >= lock + i * 2 ? 1 : 0 }}>{ch}</span>)}</div>
    </div>
  );
};

/** Đúng một tệp: thẻ .exe rơi xuống, cân ra dung lượng. 460×640. */
export const OneFile: React.FC<{ logo: string; name: string; at: number; weigh: number; to: number }> = ({ logo, name, at, weigh, to }) => {
  const f = useCurrentFrame(), v = between(f, weigh, weigh + 14, 0, to), y = (1 - popIn(f, at, 11)) * -500;
  return (
    <div style={{ position: "relative", width: 460, height: 640 }}>
      <div style={{ ...abs(50, y, 360, 420), ...cream(48), clipPath: "polygon(0 0, 74% 0, 100% 22%, 100% 100%, 0 100%)", ...mid, flexDirection: "column", gap: 18 }}><Img src={staticFile(logo)} style={{ width: 210, height: 210 }} /><div style={mono(44)}>{name}</div></div>
      <div style={{ ...abs(0, 430, 460, 34), ...metal(17), translate: `0 ${shake(f, at + 8, 10)}px` }} />
      <div style={{ ...abs(30, 470, 400, 160), ...metal(44), ...mid, ...big(100, f >= weigh + 12 ? CHARGE : "#fff") }}>{v.toFixed(1).replace(".", ",")} MB</div>
    </div>
  );
};

/** Thẻ đăng ký bị gạch bỏ. 420×330. */
export const NoAccount: React.FC<{ cut: number }> = ({ cut }) => {
  const f = useCurrentFrame(), p = between(f, cut, cut + 6, 0, 1);
  return (
    <div style={{ position: "relative", width: 420, height: 330, rotate: `${shake(f, cut + 4, 5)}deg` }}>
      <div style={{ ...abs(0, 0, 420, 330), ...cream(44), opacity: 1 - 0.35 * p }}>
        <div style={{ ...abs(34, 28, 350, 60), ...row, gap: 18, ...big(48) }}><Icon name="user" size={56} color={C.accent} />Đăng ký</div>
        {[0, 1].map((k) => <div key={k} style={{ ...abs(34, 110 + k * 68, 352, 54), borderRadius: 18, background: "#E6DAD0" }} />)}
        <div style={{ ...abs(34, 252, 352, 54), borderRadius: 18, background: C.accentSoft }} />
      </div>
      <svg width={420} height={330} style={abs(0, 0, 420, 330)}><path d="M40 40L380 290" stroke={LOW} strokeWidth={30} strokeLinecap="round" strokeDasharray={430} strokeDashoffset={430 * (1 - p)} /><path d="M380 40L40 290" stroke={LOW} strokeWidth={30} strokeLinecap="round" strokeDasharray={430} strokeDashoffset={430 * (1 - between(f, cut + 4, cut + 10, 0, 1))} /></svg>
    </div>
  );
};

// ───────────── cụm kính ─────────────
/** Taskbar cũ rơi khỏi màn hình, các cụm kính nổi lên. 920×624. */
export const SwapBar: React.FC<{ drop: number; rise: number }> = ({ drop, rise }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - drop);
  return (
    <Desktop>
      {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(70 + k * 260, 60 + (k % 2) * 40, 220, 170), borderRadius: 24, background: "rgba(255,255,255,0.13)", border: "2px solid rgba(255,255,255,0.18)" }} />)}
      <div style={{ ...abs(0, 452 + t * t * 1.7, 884, 72), rotate: `${t * 1.1}deg`, transformOrigin: "20% 100%" }}><OldBar w={884} /></div>
      <div style={abs(2, 430, 880, 66)}><GlassBar at={rise} /></div>
    </Desktop>
  );
};

/** Dải nhỏ: thanh cũ lật xuống, cụm kính bật lên thay chỗ. 900×120. */
export const MiniSwap: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - at);
  return (
    <div style={{ position: "relative", width: 900, height: 120 }}>
      {t < 14 && <div style={{ ...abs(10, 20, 880, 80), borderRadius: 24, overflow: "hidden", translate: `0 ${t * t * 1.6}px`, rotate: `${t * 0.9}deg`, opacity: 1 - t / 14 }}><OldBar w={880} h={80} clock="16:29" /></div>}
      <div style={abs(10, 26, 880, 66)}><GlassBar at={at + 3} /></div>
    </div>
  );
};

/** Khung ảnh thật lia theo thời gian (không có thanh địa chỉ). `focus` theo pixel ảnh gốc. */
export const ShotPan: React.FC<{ src?: string; imgW: number; imgH: number; w?: number; h?: number; focus: { at: number; x: number; y: number; w: number }[]; marks?: { from: number; x: number; y: number; w: number; h: number }[]; children?: React.ReactNode }> = ({ src, imgW, imgH, w = 940, h = 600, focus, marks = [], children }) => {
  const f = useCurrentFrame();
  const key = (k: "x" | "y" | "w") => (focus.length === 1 ? focus[0][k] : track(f, focus.map((p) => [p.at, p[k]] as [number, number])));
  const s = (w - 28) / key("w");
  return (
    <div style={{ position: "relative", width: w, height: h, ...metal(40) }}>
      <div style={{ ...abs(14, 14, w - 28, h - 28), borderRadius: 28, overflow: "hidden", background: "#14121F" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: imgW, height: imgH, transformOrigin: "0 0", transform: `scale(${s}) translate(${-key("x")}px, ${-key("y")}px)` }}>
          {src ? <Img src={staticFile(src)} style={{ width: imgW, height: imgH }} /> : children}
          {marks.map((m, i) => f >= m.from ? <div key={i} style={{ ...abs(m.x, m.y, m.w, m.h), boxSizing: "border-box", borderRadius: 18 / s, border: `${8 / s}px solid ${C.accent}`, scale: String(1.25 - 0.25 * popIn(f, m.from, 9)) }} /> : null)}
        </div>
      </div>
    </div>
  );
};

const Dial: React.FC<{ v: number; color: string; size?: number }> = ({ v, color, size = 130 }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}><circle r={38} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={14} /><circle r={38} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${(239 * v) / 100} 239`} transform="rotate(-90)" /></svg>
);
/** Năm cụm kính phóng to, mỗi cụm sáng lên đúng lúc được nhắc. 940×740. `at` = [ứng dụng, thời tiết, CPU, RAM, ổ đĩa]. */
export const IslandGrid: React.FC<{ show: number; at: number[] }> = ({ show, at }) => {
  const f = useCurrentFrame();
  const cell = (k: number, l: number, t: number, w: number, body: (on: boolean, p: number) => React.ReactNode) => {
    const on = f >= at[k], e = popIn(f, show + k * 3, 11), p = popIn(f, at[k], 9);
    return f >= show + k * 3 ? <div key={k} style={{ ...abs(l, t, w, 226), scale: String(e * (on ? 0.94 + 0.06 * p : 0.94)) }}><div style={{ width: w, height: 226, ...glass(113), ...(on ? { border: `5px solid ${C.accent}`, background: "linear-gradient(180deg, #5B4A8C 0%, #2A2142 60%, #1C1630 100%)" } : {}), ...mid, gap: 24 }}>{on ? body(on, p) : <div style={{ width: w * 0.4, height: 30, borderRadius: 15, background: "rgba(255,255,255,0.16)" }} />}</div></div> : null;
  };
  const cpu = 41 + Math.sin(f / 7) * 9, lab = (t: string, v: string) => <div><div style={big(40, "#C9BEEB")}>{t}</div><div style={big(78, "#fff")}>{v}</div></div>;
  return (
    <div style={{ position: "relative", width: 940, height: 740 }}>
      {cell(0, 0, 0, 940, () => [0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ position: "relative", translate: `0 ${-Math.max(0, Math.sin((f - at[0] - k * 3) / 5)) * 26 * Math.exp(-Math.max(0, f - at[0] - k * 3) / 22)}px`, scale: String(popIn(f, at[0] + k * 2, 9)) }}><AppIcon k={k} size={112} /><div style={{ ...abs(38, 124, 36, 10), borderRadius: 5, background: k < 3 ? "#B9A8FF" : "transparent" }} /></div>))}
      {cell(1, 0, 256, 460, () => <><div style={{ position: "relative", width: 140, height: 120 }}><div style={{ position: "absolute", left: 50, top: -14, rotate: `${f * 3}deg` }}><Icon name="sun" size={96} color="#FFC94D" fill="#FFC94D" /></div><div style={{ position: "absolute", left: Math.sin(f / 8) * 8, top: 20 }}><Icon name="cloud" size={112} color="#fff" fill="#EDEBFF" /></div></div>{lab("Thời tiết", "28°")}</>)}
      {cell(2, 480, 256, 460, () => <><svg width={150} height={110} viewBox="0 0 150 110"><path d={Array.from({ length: 16 }, (_, k) => `${k ? "L" : "M"}${k * 10} ${60 - Math.sin((k + f / 2) * 0.9) * 22 - rnd(k + Math.floor(f / 2)) * 22}`).join(" ")} fill="none" stroke="#B9A8FF" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" /></svg>{lab("CPU", `${Math.round(cpu)}%`)}</>)}
      {cell(3, 0, 512, 460, (_, p) => <><Dial v={58 * p} color="#F2B33D" />{lab("RAM", "58%")}</>)}
      {cell(4, 480, 512, 460, (_, p) => <><Dial v={71 * p} color="#5FC8F0" />{lab("Ổ đĩa", "71%")}</>)}
    </div>
  );
};

/** Alt Tab: ô chọn nhảy qua các cửa sổ. 940×470. */
export const AltTabDemo: React.FC<{ at: number; every?: number }> = ({ at, every = 6 }) => {
  const f = useCurrentFrame(), n = Math.min(4, Math.max(0, Math.floor((f - at) / every)));
  return (
    <div style={{ position: "relative", width: 940, height: 470, ...glass(56), background: WALL }}>
      {["Trình duyệt", "Ghi chú", "Thư mục", "Nhạc", "Terminal", "Ảnh"].map((t, k) => { const on = k === n; return <div key={t} style={{ ...abs(34 + (k % 3) * 292, 34 + Math.floor(k / 3) * 206, 274, 190), borderRadius: 30, background: on ? "#fff" : "rgba(20,16,34,0.72)", boxShadow: on ? `0 0 0 10px ${C.accent}, 0 18px 30px rgba(0,0,0,0.4)` : undefined, ...mid, flexDirection: "column", gap: 12, scale: on ? String(0.92 + 0.12 * popIn(f, at + n * every, 8)) : "1" }}><AppIcon k={k} size={82} /><span style={big(36, on ? INK : "#fff")}>{t}</span></div>; })}
    </div>
  );
};

/** Ảnh cắt từ giao diện thật, viền kính. */
export const UiShot: React.FC<{ src: string; w: number; h: number }> = ({ src, w, h }) => (
  <div style={{ width: w, height: h, borderRadius: 40, overflow: "hidden", boxShadow: "0 0 0 5px rgba(255,255,255,0.32), 0 34px 60px rgba(0,0,0,0.45)" }}><Img src={staticFile(src)} style={{ width: w, height: h }} /></div>
);

// ───────────── viên thuốc ─────────────
/** Viên kính ở giữa: nghỉ → nhạc → hẹn giờ → thông báo → nở thành bảng thật (ảnh). Tâm giữ nguyên. Khung 940×800. */
export const PillMorph: React.FC<{ zoom: number; music: number; timer: number; msg: number; open: number; panel: string; panelW: number; panelH: number }> = ({ zoom, music, timer, msg, open, panel, panelW, panelH }) => {
  const f = useCurrentFrame();
  const st = f >= open ? 4 : f >= msg ? 3 : f >= timer ? 2 : f >= music ? 1 : 0, T = [zoom, music, timer, msg, open];
  const W = [340, 900, 780, 920, panelW], H = [120, 250, 250, 270, panelH], p = popIn(f, T[st], st === 4 ? 15 : 10);
  const w = st ? W[st - 1] + (W[st] - W[st - 1]) * p : W[0], h = st ? H[st - 1] + (H[st] - H[st - 1]) * p : H[0], o = st === 0 ? 1 : Math.min(1, Math.max(0, (f - T[st]) / 4 + 0.25));
  const left = Math.max(0, 300 - Math.floor((f - timer) / 2.4) ), z = between(f, zoom, zoom + 14, 0, 1);
  const side = (l: number, wd: number, dir: number, c: React.ReactNode) => <div style={{ ...abs(l + dir * z * 700, 340, wd, 120), ...glass(60), ...mid, gap: 16 }}>{c}</div>;
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      {z < 1 && <>{side(-60, 330, -1, <><Icon name="cloud" size={60} color="#FFD27A" /><span style={big(52, "#fff")}>28°</span></>)}{side(670, 340, 1, [0, 1, 2].map((k) => <AppIcon key={k} k={k} size={76} />))}</>}
      <div style={{ ...abs(470 - w / 2, 400 - h / 2, w, h), ...glass(st === 4 ? 44 : 125), overflow: "hidden", scale: st === 0 ? String(1 + 0.45 * z) : "1", boxShadow: `inset 0 3px 0 rgba(255,255,255,0.28), 0 0 90px rgba(150,120,255,${0.25 + 0.15 * Math.sin(f / 5)}), 0 26px 50px rgba(0,0,0,0.5)` }}>
        <div style={{ position: "absolute", inset: 0, opacity: o, ...mid, gap: 34 }}>
          {st === 0 && <><div style={{ width: 24, height: 24, borderRadius: 12, background: "#B9A8FF" }} /><span style={{ ...big(56, "#fff"), opacity: 1 }}>16:29</span></>}
          {st === 1 && <><div style={{ width: 170, height: 170, borderRadius: 48, background: "linear-gradient(160deg,#C9754B,#7F8A4C)", ...mid, rotate: `${Math.sin(f / 6) * 4}deg` }}><Icon name="music" size={100} color="#fff" /></div><div><div style={big(60, "#fff")}>Đang nghe nhạc</div><div style={{ ...abs(0, 0, 0, 0), position: "relative", marginTop: 26, width: 420, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.2)" }}><div style={{ width: `${20 + (f - music) * 2.2}%`, height: 18, borderRadius: 9, background: "#F2B33D" }} /></div></div><div style={{ ...row, gap: 9 }}>{[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ width: 13, height: 24 + Math.abs(Math.sin(f / 3 + k * 1.2)) * 80, borderRadius: 7, background: "#B9A8FF" }} />)}</div></>}
          {st === 2 && <><Dial v={100 - (f - timer) * 1.6} color={C.accent} size={170} /><span style={big(128, "#fff")}>{pad(left / 60)}:{pad(left % 60)}</span></>}
          {st === 3 && <><div style={{ width: 160, height: 160, borderRadius: 80, background: "linear-gradient(160deg,#F08AA8,#8B6FE8)", ...mid, scale: String(popIn(f, msg + 2, 8)) }}><Icon name="bell" size={92} color="#fff" /></div><div><div style={big(64, "#fff")}>Thông báo mới</div><div style={{ ...big(46, "#D9D0F5"), marginTop: 8 }}>{typed("Tối nay cà phê không?", (f - msg - 2) * 2)}</div></div></>}
        </div>
        {st === 4 && <Img src={staticFile(panel)} style={{ position: "absolute", left: "50%", top: 0, width: panelW, height: panelH, translate: "-50% 0", opacity: o }} />}
      </div>
    </div>
  );
};

// ───────────── hạn mức, RAM ─────────────
/** Hai vòng hạn mức: đếm lên lúc `used`, đồng hồ đếm ngược chạy từ `reset`, đầy lại ở `full`. 940×700. Số là ví dụ. */
export const LimitDesk: React.FC<{ at: number[]; used: number; reset: number; full: number; items: { logo: string; name: string; pct: number; mins: number }[] }> = ({ at, used, reset, full, items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 940, height: 700 }}>
      {items.map((m, k) => { const p = popIn(f, at[k], 11), re = f >= full + k * 4, v = re ? m.pct * (1 - between(f, full + k * 4, full + 12 + k * 4, 0, 1)) : between(f, used, used + 20, 0, m.pct), mm = Math.max(0, m.mins - Math.max(0, f - reset) * 4); return f >= at[k] ? (
        <div key={m.name} style={{ ...abs(k * 480, 0, 460, 700), ...metal(56), translate: `${(1 - p) * (k ? 600 : -600)}px 0` }}>
          <div style={{ ...abs(0, 34, 460, 80), ...mid, gap: 18 }}><div style={{ width: 76, height: 76, ...cream(22), ...mid }}><Img src={staticFile(m.logo)} style={{ width: 50, height: 50 }} /></div><span style={big(48, "#fff")}>{m.name}</span></div>
          <div style={{ ...abs(70, 136, 320, 320), ...mid }}><Dial v={v} color={re ? CHARGE : m.pct > 60 ? "#F2B33D" : C.accent} size={320} /><div style={{ position: "absolute", ...big(92, "#fff") }}>{Math.round(v)}%</div></div>
          <div style={{ ...abs(0, 456, 460, 60), ...mid, ...big(44, "#D9CEC6") }}>đã dùng (ví dụ)</div>
          <div style={{ ...abs(34, 536, 392, 130), borderRadius: 40, ...(f >= reset ? clay(re ? CHARGE : C.accent, 40) : { background: "#1A1412" }), ...mid, gap: 16, scale: f >= reset ? String(0.9 + 0.1 * popIn(f, reset, 8)) : "1" }}><Icon name="clock" size={64} color={f >= reset ? "#fff" : "#6B5A51"} /><span style={big(re ? 48 : 54, f >= reset ? "#fff" : "#6B5A51")}>{f < reset ? "…" : re ? "Đã làm mới" : `${Math.floor(mm / 60)}h ${pad(mm % 60)}p`}</span></div>
        </div>) : null; })}
    </div>
  );
};

/** RAM 16 GB = 640 ô, mỗi ô 25,6 MB; chỉ 1 ô sáng lên. 900×700. */
export const RamGrid: React.FC<{ at: number; lit: number }> = ({ at, lit }) => {
  const f = useCurrentFrame(), on = f >= lit, z = between(f, lit, lit + 12, 0, 1);
  return (
    <div style={{ position: "relative", width: 900, height: 700 }}>
      <div style={{ ...abs(0, 0, 900, 600), ...metal(48) }} />
      <svg width={860} height={550} style={abs(20, 25, 860, 550)}>{Array.from({ length: 640 }, (_, k) => { const c = k % 32, r = Math.floor(k / 32), o = Math.min(1, Math.max(0, (f - at - (c + r) * 0.62) / 5)), sw = on ? 0 : Math.max(0, 1 - Math.abs(((f - at - 34) * 1.9) % 60 - c - r * 0.4) / 3) * (f > at + 36 ? 1 : 0); return <rect key={k} x={8 + c * 26.6} y={6 + r * 27} width={21} height={21} rx={6} fill={sw > 0.3 ? C.accent : "#6A5A52"} opacity={o * (on ? 0.6 : 1)} />; })}</svg>
      {on && <div style={{ ...abs(28 + 16 * 26.6 - z * 180, 31 + 9 * 27 - z * 110, 21 + z * 360, 21 + z * 220), ...clay(C.accent, 6 + z * 50), ...mid, ...big(20 + z * 88, "#fff"), overflow: "hidden" }}>{z > 0.4 ? `${Math.round(between(f, lit + 3, lit + 16, 0, 25))} MB` : ""}</div>}
      <div style={{ ...abs(0, 624, 900, 70), ...mid, ...big(46) }}>{on ? "Chỉ 1 ô trong 640 ô của RAM 16 GB" : "RAM 16 GB = 640 ô"}</div>
    </div>
  );
};

// ───────────── chạy thử, cài, gỡ ─────────────
/** Trang phát hành vẽ lại: bấm dòng tệp → tải xuống. 940×640. */
export const ReleasePick: React.FC<{ logo: string; url: string; file: string; size: string; click: number; done: number }> = ({ logo, url, file, size, click, done }) => {
  const f = useCurrentFrame(), g = between(f, click + 2, done, 0, 100), ok = f >= done, cx = track(f, [[click - 16, 860], [click - 2, 640]]), cy = track(f, [[click - 16, 560], [click - 2, 330]]);
  return (
    <div style={{ position: "relative", width: 940, height: 640 }}>
      <Win title={url} w={940} h={640}>
        <div style={{ ...abs(44, 36, 850, 110), ...row, gap: 28 }}><Img src={staticFile(logo)} style={{ width: 96, height: 96 }} /><span style={big(66)}>Bản phát hành</span><div style={{ ...clay(CHARGE, 30), padding: "8px 26px", ...big(36, "#fff") }}>Mới nhất</div></div>
        <div style={{ ...abs(44, 186, 852, 150), borderRadius: 36, background: f >= click ? C.accentSoft : "#EFE5DD", border: `6px solid ${f >= click ? C.accent : "#D9CEC5"}`, boxSizing: "border-box", ...row, gap: 26, padding: "0 34px", scale: String(push(f, click)) }}><Icon name="cube" size={74} color={C.accentDeep} /><span style={mono(48)}>{file}</span><span style={{ ...big(48, "#7D7069"), marginLeft: "auto" }}>{size}</span></div>
        {f >= click + 2 && <><div style={{ ...abs(44, 384, 852, 64), borderRadius: 32, background: "#E2D8CF", overflow: "hidden" }}><div style={{ width: `${g}%`, height: "100%", borderRadius: 32, background: ok ? CHARGE : C.accent }} /></div><div style={{ ...abs(44, 470, 852, 70), ...row, gap: 20, ...big(54, ok ? "#2F8F62" : INK) }}><Icon name={ok ? "check" : "download"} size={64} color={ok ? CHARGE : C.accent} stroke={3.2} />{ok ? "Tải xong" : "Đang tải…"}</div></>}
      </Win>
      {!ok && <div style={{ position: "absolute", left: cx, top: cy }}><Cursor size={96} /></div>}
    </div>
  );
};

export type DeskStep = { at: number; cmd: string; run: number; old: "on" | "off" | "bad"; neo: boolean; note: string; tone: "ok" | "warn" };
/** Màn hình + ô lệnh: mỗi lệnh gõ ra rồi đổi trạng thái hai thanh. 940×800. `start` = trạng thái ban đầu. */
export const CmdDesk: React.FC<{ start: { old: boolean; neo: boolean }; steps: DeskStep[] }> = ({ start, steps }) => {
  const f = useCurrentFrame();
  let ty = -1, ru = -1; steps.forEach((s, k) => { if (f >= s.at) ty = k; if (f >= s.run) ru = k; });
  const cur = ru >= 0 ? steps[ru] : null, prev = ru > 0 ? steps[ru - 1] : null, t0 = cur ? cur.run : 0;
  const O = (s: DeskStep | null) => (s ? s.old !== "off" : start.old), N = (s: DeskStep | null) => (s ? s.neo : start.neo);
  const p = popIn(f, t0, 12), y0 = O(prev) ? 0 : 130, y1 = O(cur) ? 0 : 130, oy = cur ? y0 + (y1 - y0) * p : O(null) ? 0 : 130;
  const bad = cur?.old === "bad", both = O(cur) && N(cur);
  let from = -30; for (const s of steps) if (s.neo && f >= s.run && !N(steps[steps.indexOf(s) - 1] ?? null)) from = s.run;
  const show = N(cur), going = !show && N(prev) && cur;
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      <div style={{ ...abs(20, 0, 900, 560), translate: `${bad ? shake(f, t0, 16) : 0}px 0` }}>
        <Desktop w={900} h={520}>
          {cur && cur.note && <div style={{ ...abs(0, 90, 864, 170), ...mid }}><div style={{ ...clay(cur.tone === "ok" ? CHARGE : LOW, 44), padding: "18px 44px", ...row, gap: 22, ...big(66, "#fff"), scale: String(p) }}><Icon name={cur.tone === "ok" ? "check" : "warn"} size={78} color="#fff" stroke={3} />{cur.note}</div></div>}
          {(show || going) && <div style={{ ...abs(-8, both ? 316 : 392, 880, 66), scale: "0.96" }}><GlassBar at={from} out={going ? t0 : undefined} /></div>}
          <div style={{ ...abs(0, 412 + oy, 864, 72), rotate: bad ? "-5deg" : "0deg" }}><OldBar w={864} clock={bad ? "??:??" : "16:29"} hop={bad ? Math.floor(f / 3) % 5 : -1} lift={bad ? 30 : 0} /></div>
        </Desktop>
      </div>
      <div style={{ ...abs(0, 620, 940, 160), ...metal(44), ...row, gap: 22, padding: "0 40px", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, height: 76 }}><Icon name="terminal" size={76} color={C.accentSoft} /></div><span style={mono(43, "#EDE4DD")}>{ty >= 0 ? typed(steps[ty].cmd, (f - steps[ty].at) * 1.8) : ""}{f % 12 < 7 ? "▌" : ""}</span>
        {ty >= 0 && ty === ru && f < steps[ty].run + 30 && steps[ty].cmd && <div style={{ marginLeft: "auto", ...clay(C.accent, 24), padding: "10px 22px", ...big(38, "#fff"), scale: String(push(f, steps[ty].run)) }}>Enter</div>}
      </div>
    </div>
  );
};

// ───────────── cân nhắc ─────────────
/** Bảng lưu ý chữ to: từng dòng trượt vào theo lời đọc và ở lại. 960×780. */
export const CautionBoard: React.FC<{ head: string; at: number; lines: { at: number; icon: IconName; text: string; sub?: string }[] }> = ({ head, at, lines }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 0, 960, 780), ...cream(52) }} />
      <div style={{ ...abs(0, 0, 960, 140), ...clay("#E0A33F", 52), ...mid, gap: 24, ...big(72, "#2A1C08"), scale: String(0.85 + 0.15 * popIn(f, at, 9)) }}><Icon name="warn" size={86} color="#2A1C08" stroke={2.8} />{head}</div>
      {lines.map((l, k) => { const p = popIn(f, l.at, 13), now = f >= l.at && (k === lines.length - 1 || f < lines[k + 1].at); return f >= l.at ? <div key={k} style={{ ...abs(28, 160 + k * 152, 904, 140), borderRadius: 36, background: now ? C.accentSoft : "#F3EAE3", ...row, gap: 26, padding: "0 30px", boxSizing: "border-box", translate: `${(1 - p) * (k % 2 ? 700 : -700)}px 0` }}><div style={{ width: 92, height: 92, flexShrink: 0, ...clay(now ? C.accent : "#B7A79C", 28), ...mid }}><Icon name={l.icon} size={58} color="#fff" /></div><div><div style={big(56)}>{l.text}</div>{l.sub && <div style={{ ...big(38, "#7D6A60"), letterSpacing: "-0.01em" }}>{l.sub}</div>}</div></div> : null; })}
    </div>
  );
};

/** Khiên diệt virus: con trỏ định gạt tắt thì bị bật ra ở `block`, đóng biển "ĐỪNG TẮT". 940×760. */
export const ShieldGuard: React.FC<{ reach: number; block: number }> = ({ reach, block }) => {
  const f = useCurrentFrame(), b = f >= block, t = Math.max(0, f - block);
  const cx = b ? 690 + t * 26 : track(f, [[reach - 14, 900], [reach, 690]]), cy = b ? 420 + t * t * 1.2 - t * 18 : track(f, [[reach - 14, 700], [reach, 420]]);
  const pull = f >= reach && !b ? Math.min(1, (f - reach) / 6) * 30 : 0;
  return (
    <div style={{ position: "relative", width: 940, height: 760, translate: `${shake(f, block, 14)}px 0` }}>
      <div style={{ ...abs(0, 0, 940, 520), ...cream(56) }} />
      {b && [0, 1].map((k) => { const r = ((t + k * 12) % 24) / 24; return <div key={k} style={{ ...abs(230 - 150 - r * 90, 260 - 150 - r * 90, 300 + r * 180, 300 + r * 180), borderRadius: "50%", border: `8px solid ${CHARGE}`, boxSizing: "border-box", opacity: (1 - r) * 0.6 }} />; })}
      <div style={{ ...abs(80, 110, 300, 300), ...mid, scale: String(b ? 1 + 0.12 * Math.exp(-t / 8) * Math.cos(t) : 1) }}><Icon name="shield" size={300} color="#2F8F62" fill={CHARGE} stroke={1.6} /><div style={{ position: "absolute" }}><Icon name="check" size={150} color="#fff" stroke={3.4} /></div></div>
      <div style={{ ...abs(430, 90, 480, 150), ...big(62), whiteSpace: "normal", lineHeight: 1.12 }}>Trình diệt virus</div>
      <div style={{ ...abs(430, 290, 320, 150), borderRadius: 75, background: CHARGE, boxShadow: "inset 0 8px 16px rgba(0,0,0,0.25)" }}><div style={{ ...abs(184 - pull, 14, 122, 122), ...cream(61) }} /><div style={{ ...abs(44, 0, 140, 150), ...row, ...big(60, "#fff") }}>BẬT</div></div>
      {cy < 1100 && <div style={{ position: "absolute", left: cx, top: cy, rotate: `${b ? t * 16 : 0}deg` }}><Cursor size={120} /></div>}
      {b && <div style={{ ...abs(130, 560, 680, 190), ...clay(LOW, 52), ...mid, gap: 22, ...big(98, "#fff"), rotate: "-2deg", scale: String(1.4 - 0.4 * popIn(f, block, 12)) }}><div style={{ flexShrink: 0, height: 110 }}><Icon name="warn" size={110} color="#fff" stroke={2.8} /></div>ĐỪNG TẮT</div>}
    </div>
  );
};

/** Máy làm việc quan trọng: tệp cài lao tới bị rào chặn ở `stop`. 940×700. */
export const WorkGuard: React.FC<{ logo: string; go: number; stop: number }> = ({ logo, go, stop }) => {
  const f = useCurrentFrame(), s = f >= stop, x = track(f, [[go, -160], [stop, 60]]) - (s ? Math.min(40, (f - stop) * 5) : 0);
  return (
    <div style={{ position: "relative", width: 940, height: 700 }}>
      <div style={{ ...abs(420, 40, 520, 430) }}><Desktop w={520} h={360}><div style={{ ...abs(0, 0, 484, 324), ...mid, flexDirection: "column", gap: 16 }}><div style={{ ...row, alignItems: "flex-end", gap: 16, height: 130 }}>{[0.45, 0.7, 0.55, 0.9].map((h, k) => <div key={k} style={{ width: 54, height: 130 * h * (0.85 + 0.15 * Math.sin(f / 8 + k)), borderRadius: 14, background: "#fff" }} />)}</div><span style={big(48, "#fff")}>Máy làm việc</span></div></Desktop></div>
      <div style={{ ...abs(x, 130, 230, 230), rotate: `${s ? -14 : Math.sin(f / 3) * 4}deg` }}><Img src={staticFile(logo)} style={{ width: 230, height: 230 }} /></div>
      {f >= stop - 5 && <div style={{ ...abs(330, 40, 46, 430), borderRadius: 23, background: "repeating-linear-gradient(0deg, #E5484D 0 60px, #FFF6F2 60px 120px)", boxShadow: "0 20px 36px rgba(0,0,0,0.4)", translate: `0 ${(1 - popIn(f, stop - 5, 11)) * -700}px` }} />}
      {s && <div style={{ ...abs(170, 510, 600, 170), ...clay(C.accent, 50), ...mid, gap: 20, ...big(86, "#fff"), scale: String(popIn(f, stop, 9)) }}><div style={{ flexShrink: 0, height: 96 }}><Icon name="clock" size={96} color="#fff" /></div>ĐỪNG VỘI</div>}
    </div>
  );
};

/** Lịch: hai ngày cuối tuần sáng lên. 330×300. */
export const Weekend: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 470, height: 230, ...cream(44) }}>
      <div style={{ ...abs(0, 0, 470, 74), ...clay(C.accent, 44), ...mid, ...big(42, "#fff") }}>CUỐI TUẦN</div>
      {["T7", "CN"].map((t, k) => <div key={t} style={{ ...abs(34 + k * 212, 94, 190, 114), ...(f >= at + k * 6 ? clay(CHARGE, 32) : { borderRadius: 32, background: "#E8DDD4" }), ...mid, ...big(66, f >= at + k * 6 ? "#fff" : "#9A8F87"), scale: f >= at + k * 6 ? String(0.8 + 0.2 * popIn(f, at + k * 6, 8)) : "1" }}>{t}</div>)}
    </div>
  );
};
