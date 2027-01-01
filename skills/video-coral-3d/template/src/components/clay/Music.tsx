import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS } from "../../theme";
import { popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/*
 * Nghe nhạc trên máy tính: trả tiền theo tháng, bìa album, lời chạy từng từ, cửa sổ đổi màu theo bài, chất âm, equalizer, nối bài,
 * đồng bộ điện thoại, so RAM, rủi ro của app không chính thức. Bìa, tên bài, lời hát đều TỰ BỊA, không dùng nhạc hay ảnh của ai.
 * Mốc thời gian là frame tương đối trong cảnh.
 */
export const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
export const row: React.CSSProperties = { display: "flex", alignItems: "center" };
export const mid: React.CSSProperties = { ...row, justifyContent: "center" };
export const col: React.CSSProperties = { ...mid, flexDirection: "column" };
export const INK = "#2A211D", BLUE = "#5B8DB8", GOLD = "#E0A33F", OFF = "#8C7F77";
export const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
export const mono = (size: number, color = "#F4E9E2"): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: "pre" });
export const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const pop = (f: number, at: number, d = 10) => (f < at ? 0 : popIn(f, at, d));
export const Ico: React.FC<{ i: IconName; s: number; c?: string; w?: number; fill?: string }> = ({ i, s, c = "#fff", w = 2.4, fill }) => <div style={{ width: s, height: s, flexShrink: 0 }}><Icon name={i} size={s} color={c} stroke={w} fill={fill ?? "none"} /></div>;
export const X: React.FC<{ s: number }> = ({ s }) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" /></svg>;
export const Eg: React.FC<{ x: number; y: number }> = ({ x, y }) => <div style={{ ...abs(x, y, 150, 52), borderRadius: 26, background: "#F2C14E", ...mid, ...big(32, "#2A1C08"), letterSpacing: "0", zIndex: 9 }}>VÍ DỤ</div>;
/** Dải chữ to: cảnh báo hoặc chốt ý. */
export const Bar: React.FC<{ x?: number; y: number; w?: number; h?: number; f: number; at: number; c?: string; ink?: string; size?: number; tilt?: number; children: React.ReactNode }> = ({ x = 0, y, w = 960, h = 140, f, at, c = LOW, ink = "#fff", size = 70, tilt = 0, children }) => <div style={{ ...abs(x, y, w, h), ...clay(c, 50), ...mid, gap: 24, ...big(size, ink), scale: String(pop(f, at, 9)), rotate: `${tilt}deg` }}>{children}</div>;

// ───────────── bìa album, lời hát tự bịa ─────────────
export const SONGS = [
  { t: "Mèo Ngủ Trưa", c: ["#4B3B8F", "#E0637A", "#F2B45A"] },
  { t: "Mưa Mái Tôn", c: ["#17546B", "#3FA7B5", "#BDE6DD"] },
  { t: "Trà Đá Vỉa Hè", c: ["#B0502A", "#EE9A38", "#FFE3A1"] },
  { t: "Gió Ban Công", c: ["#1F4D37", "#5FA36B", "#D8E8A8"] },
  { t: "Xe Đạp Cũ", c: ["#7A2E55", "#E58AA8", "#FFD9E0"] },
];
export const LINES = ["Mưa rơi trên mái tôn", "mèo nằm nghe mưa hát", "đèn vàng sáng cả ngõ"];
/** Bìa album hình khối trừu tượng, `t` làm hình bên trong chuyển động. */
export const Cover: React.FC<{ i: number; s: number; t?: number }> = ({ i, s, t = 0 }) => {
  const k = ((i % 5) + 5) % 5, [a, b, c] = SONGS[k].c;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ borderRadius: s * 0.1, display: "block", flexShrink: 0, boxShadow: "0 18px 34px rgba(0,0,0,0.35)" }}>
      <defs><linearGradient id={`cv${k}`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width={100} height={100} fill={`url(#cv${k})`} />
      {k === 0 && <><circle cx={66} cy={34 + Math.sin(t / 7) * 5} r={17} fill={c} /><g transform={`translate(0 ${Math.sin(t / 5) * 2})`}><path d="M18 100V66l8-14 8 10h16l8-10 8 14v34z" fill="#241B45" /><path d="M31 76q4 4 8 0M46 76q4 4 8 0" stroke={c} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g></>}
      {k === 1 && <>{Array.from({ length: 16 }, (_, n) => { const y = (rnd(n) * 110 + t * 3.4) % 116 - 12; return <path key={n} d={`M${(n * 6.6 + 3) % 100} ${y}l-3 11`} stroke={c} strokeWidth={2.6} strokeLinecap="round" />; })}<path d="M0 82L12 70l12 12 12-12 12 12 12-12 12 12 12-12 16 12V100H0z" fill="#0E3745" /></>}
      {k === 2 && <><circle cx={50} cy={46} r={22 + Math.sin(t / 6) * 2} fill={c} />{Array.from({ length: 10 }, (_, n) => <path key={n} d="M50 14v-9" stroke={c} strokeWidth={4} strokeLinecap="round" transform={`rotate(${n * 36 + t * 2} 50 46)`} />)}<path d="M0 80q25-16 50 0t50 0v20H0z" fill="#6F2D16" /></>}
      {k === 3 && [0, 1, 2, 3].map((n) => <path key={n} d={`M-20 ${34 + n * 18}q17.5 ${Math.sin(t / 6 + n) * 16} 35 0t35 0t35 0t35 0`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - n * 0.18} transform={`translate(${-((t * 1.4 + n * 9) % 20)} 0)`} />)}
      {k === 4 && <><path d="M28 68L46 42h22L74 68M46 42L56 68H28" stroke={c} strokeWidth={5} fill="none" strokeLinejoin="round" />{[28, 74].map((x) => <g key={x} transform={`rotate(${t * 9} ${x} 68)`}><circle cx={x} cy={68} r={15} stroke="#fff" strokeWidth={4.5} fill="none" /><path d={`M${x - 15} 68h30M${x} 53v30`} stroke="#fff" strokeWidth={2} /></g>)}</>}
    </svg>
  );
};
/** Lời hát sáng dần từng từ, `per` frame mỗi từ. */
const Lyric: React.FC<{ f: number; at: number; per: number; size: number; gap?: number; lines?: string[] }> = ({ f, at, per, size, gap = 26, lines = LINES }) => {
  let n = -1;
  return <div style={{ display: "flex", flexDirection: "column", gap }}>{lines.map((l) => <div key={l} style={{ display: "flex", gap: size * 0.26 }}>{l.split(" ").map((w, k) => { n++; const u = (f - at) / per - n, on = u >= 0; return <span key={k} style={{ ...big(size, on ? "#fff" : "rgba(255,255,255,0.3)"), textShadow: on && u < 2 ? "0 0 30px #fff" : undefined, translate: `0 ${on && u < 1 ? -8 : 0}px` }}>{w}</span>; })}</div>)}</div>;
};
const Bars: React.FC<{ f: number; n: number; w: number; h: number; c: string }> = ({ f, n, w, h, c }) => <div style={{ width: w, height: h, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>{Array.from({ length: n }, (_, k) => <div key={k} style={{ width: (w / n) * 0.62, height: h * (0.2 + 0.8 * Math.abs(Math.sin(f / 2.6 + k * 1.7) * Math.cos(f / 5 + k))), borderRadius: w / n, background: c }} />)}</div>;
/** Huy hiệu app vẽ tay (không phải logo chính thức của dự án). */
export const AppBadge: React.FC<{ s: number; spin?: number }> = ({ s, spin = 0 }) => <div style={{ position: "relative", width: s, height: s, ...clay(C.accent, s * 0.26), ...mid }}><svg width={s * 0.84} height={s * 0.84} viewBox="-50 -50 100 100" style={{ position: "absolute", rotate: `${spin}deg` }}>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-5} y={-49} width={10} height={14} rx={3} fill="#fff" transform={`rotate(${k * 30})`} />)}<circle r={38} fill="#fff" /></svg><div style={{ position: "relative" }}><Ico i="music" s={s * 0.42} c={C.accentDeep} w={3} /></div></div>;
/** Điện thoại nhỏ tối màu, nội dung tuỳ. */
export const Cell: React.FC<{ w: number; h: number; bg?: string; children?: React.ReactNode }> = ({ w, h, bg = "#15100E", children }) => <div style={{ position: "relative", width: w, height: h, ...metal(w * 0.16) }}><div style={{ ...abs(w * 0.04, w * 0.04, w * 0.92, h - w * 0.08), borderRadius: w * 0.13, background: bg, overflow: "hidden" }}>{children}</div><div style={{ ...abs(w * 0.36, w * 0.075, w * 0.28, w * 0.065), borderRadius: 30, background: "#000" }} /></div>;
/** Laptop: màn hình w×h, đế bên dưới (thêm 50px). */
export const Lap: React.FC<{ w: number; h: number; bg?: string; children?: React.ReactNode }> = ({ w, h, bg = "#F4ECE5", children }) => <div style={{ position: "relative", width: w, height: h + 50 }}><div style={{ ...abs(0, 0, w, h), ...metal(38) }}><div style={{ ...abs(18, 18, w - 36, h - 36), borderRadius: 24, background: bg, overflow: "hidden" }}>{children}</div></div><div style={{ ...abs(-24, h, w + 48, 44), background: "linear-gradient(180deg,#5A4E47,#2A221E)", borderRadius: "8px 8px 30px 30px" }} /></div>;
const tint = (i: number) => { const c = SONGS[((i % 5) + 5) % 5].c; return `linear-gradient(135deg, ${c[0]}, ${c[1]})`; };

// ───────────── demo mở đầu ─────────────
/** Lịch lật từng tháng, mỗi tháng một biên lai rơi vào chồng. 940×780. */
export const PayMonths: React.FC<{ at: number; every: number; stamp: number }> = ({ at, every, stamp }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor((f - at) / every)), u = ((f - at) % every) / every;
  return (
    <div style={{ position: "relative", width: 940, height: 780 }}>
      <div style={{ ...abs(0, 60, 430, 500), ...cream(48), overflow: "hidden" }}><div style={{ ...abs(0, 0, 430, 130), background: C.accent, ...mid, ...big(70, "#fff") }}>THÁNG</div><div style={{ ...abs(0, 130, 430, 360), ...mid, ...big(280) }}>{(n % 12) + 1}</div></div>
      <div style={{ ...abs(0, 190, 430, 370), ...cream(48), ...mid, ...big(280), transformOrigin: "50% 0", transform: `perspective(2600px) rotateX(${u * 86}deg)`, opacity: 1 - u }}>{((n + 11) % 12) + 1}</div>
      {[70, 330].map((x) => <div key={x} style={{ ...abs(x, 26, 36, 80), borderRadius: 18, background: INK }} />)}
      {Array.from({ length: 6 }, (_, k) => { const i = n - 5 + k; if (i < 0) return null; const p = k === 5 ? pop(f, at + n * every, 13) : 1; return <div key={i} style={{ ...abs(490 + (i % 2) * 14 + (1 - p) * 520, 140 + (5 - k) * 58, 430, 150), ...cream(30), ...row, gap: 20, padding: "0 30px", boxSizing: "border-box", rotate: `${(rnd(i) - 0.5) * 9}deg`, zIndex: k, ...big(50) }}><Ico i="music" s={64} c={C.accentDeep} />Tháng {(i % 12) + 1}<div style={{ flex: 1 }} /><Ico i="check" s={58} c={CHARGE} w={4} /></div>; })}
      <Bar x={40} y={620} w={860} h={140} f={f} at={stamp} size={72} tilt={-2} c={C.accentDeep}>THÁNG NÀO CŨNG TRẢ</Bar>
    </div>
  );
};
/** Điện thoại bấm phát: bìa đổi, cột sóng nhảy, tim bay lên. 940×780. */
export const PhonePlay: React.FC<{ at: number; tap: number }> = ({ at, tap }) => {
  const f = useCurrentFrame(), on = f >= tap, t = f - tap;
  return (
    <div style={{ position: "relative", width: 940, height: 780 }}>
      {on && [0, 1].map((k) => <div key={k} style={{ ...abs(k ? 700 : 0, 250, 240, 300) }}><Bars f={f + k * 9} n={5} w={240} h={300} c={k ? GOLD : C.accent} /></div>)}
      <div style={{ ...abs(250, 0, 440, 780), scale: on ? String(1 + 0.02 * Math.sin(f * 1.1)) : "1" }}><Cell w={440} h={780} bg={tint(0)}>
        <div style={{ ...abs(42, 90, 320, 320), scale: on ? "1" : "0.86" }}><Cover i={0} s={320} t={on ? t * 2 : 0} /></div>
        <div style={{ ...abs(0, 430, 405, 60), ...mid, ...big(50, "#fff") }}>{SONGS[0].t}</div>
        <div style={{ ...abs(42, 510, 320, 16), borderRadius: 8, background: "rgba(255,255,255,0.3)" }}><div style={{ width: on ? Math.min(320, 30 + t * 7) : 30, height: 16, borderRadius: 8, background: "#fff" }} /></div>
        <div style={{ ...abs(132, 560, 140, 140), borderRadius: 70, background: "#fff", ...mid, scale: String(f >= tap && f < tap + 5 ? 0.85 : 1) }}>{on ? <Ico i="pause" s={80} c={C.accentDeep} w={4} /> : <svg width={80} height={80} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill={C.accentDeep} /></svg>}</div>
      </Cell></div>
      {on && [0, 1, 2, 3, 4, 5].map((k) => { const u = ((t + k * 5) % 30) / 30; return <div key={k} style={{ ...abs(330 + k * 46 + Math.sin(u * 7 + k) * 40, 560 - u * 600, 80, 80), opacity: Math.sin(u * 3.14), scale: String(0.7 + u * 0.6) }}><Ico i="heart" s={80} c={LOW} fill={LOW} /></div>; })}
      <div style={{ position: "absolute", left: track(f, [[at, 700], [tap, 470], [tap + 8, 470], [tap + 16, 780]]), top: track(f, [[at, 860], [tap, 640], [tap + 8, 640], [tap + 16, 720]]) }}><Cursor size={130} /></div>
    </div>
  );
};
/** Bìa album trôi ngang kiểu xoay 3D. 960×560. */
export const CoverFlow: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), o = (f - at) / 7;
  return <div style={{ position: "relative", width: 960, height: 660 }}>{[-2, -1, 0, 1, 2, 3].map((d) => { const i = Math.floor(o) + d, x = i - o, a = Math.max(-1, Math.min(1, x)); return <div key={i} style={{ ...abs(270 + a * 250 + (x - a) * 130, 60, 420, 420), zIndex: 10 - Math.round(Math.abs(x) * 2), transform: `perspective(1100px) rotateY(${-a * 52}deg) scale(${1.12 - Math.abs(a) * 0.24})` }}><Cover i={i + 10} s={420} t={f * 2} /></div>; })}<div style={{ ...abs(190, 560, 580, 100), ...cream(46), ...mid, ...big(56), zIndex: 20 }}>{SONGS[(Math.round(o) + 10) % 5].t}</div></div>;
};
/** Bảng lời bài hát lớn, từng từ sáng lên. 940×640. */
export const LyricWall: React.FC<{ at: number; per: number }> = ({ at, per }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 940, height: 640, borderRadius: 60, overflow: "hidden", background: tint(1), boxShadow: "0 30px 60px rgba(0,0,0,0.45)" }}>
      {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(-60 + k * 340 + Math.sin(f / 9 + k * 2) * 90, 100 + Math.cos(f / 8 + k) * 130, 420, 420), borderRadius: 210, background: SONGS[1].c[k], opacity: 0.4, filter: "blur(60px)" }} />)}
      <div style={{ ...abs(44, 40, 850, 120), ...row, gap: 26 }}><Cover i={1} s={120} t={f * 2} /><div style={big(56, "#fff")}>{SONGS[1].t}</div><div style={{ flex: 1 }} /><Bars f={f} n={6} w={150} h={90} c="#fff" /></div>
      <div style={abs(44, 220, 860, 380)}><Lyric f={f} at={at} per={per} size={74} gap={30} /></div><Eg x={760} y={570} />
    </div>
  );
};
/** Máy tính xám ngắt bên phải, điện thoại rực rỡ bên trái. 960×780. */
export const DullPc: React.FC<{ at: number; split: number }> = ({ at, split }) => {
  const f = useCurrentFrame(), S = pop(f, split, 12), sc = Math.max(0, f - at) * 17, sel = Math.max(0, Math.floor((f - at) / 9)) % 5;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ position: "absolute", left: 60 + S * 250, top: 60 + S * 40, scale: String(1 - S * 0.24), transformOrigin: "0 0" }}><Lap w={840} h={540} bg="#C9C4C0">
        <div style={{ ...abs(0, 0, 200, 504), background: "#B5AFAB" }} />{[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(24, 30 + k * 70, 150, 40), borderRadius: 12, background: "#9F9995" }} />)}
        <div style={{ ...abs(0, 26 + sel * 70, 200, 48), background: "#8C8681", opacity: 0.6 }} />
        <div style={{ ...abs(220, 0, 584, 504), overflow: "hidden" }}>{Array.from({ length: 9 }, (_, k) => { const i = Math.floor(sc / 96) + k; return <div key={i} style={{ ...abs(14, 20 + k * 96 - (sc % 96), 550, 78), borderRadius: 16, background: i % 2 ? "#B9B3AF" : "#A8A29D" }}><div style={{ ...abs(12, 10, 58, 58), borderRadius: 10, background: "#8C8681" }} /><div style={{ ...abs(90, 20, 190 + ((i * 53) % 200), 16), borderRadius: 8, background: "#85807B" }} /><div style={{ ...abs(90, 46, 120 + ((i * 37) % 120), 12), borderRadius: 6, background: "#918B86" }} /></div>; })}</div>
        <div style={{ ...abs(420, 160, 180, 180), borderRadius: 90, background: "rgba(80,74,70,0.85)", ...mid }}><svg width={120} height={120} viewBox="-50 -50 100 100" style={{ rotate: `${f * 14}deg` }}><circle r={38} fill="none" stroke="#8F8985" strokeWidth={13} /><path d="M0 -38A38 38 0 0 1 38 0" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></svg></div>
        <div style={{ position: "absolute", left: 90 + Math.sin(f / 5) * 60 + (sel % 2) * 330, top: 40 + sel * 70 + Math.cos(f / 4) * 20, scale: String(1 - 0.18 * Math.max(0, 1 - ((f - at) % 9) / 3)) }}><Cursor size={110} /></div>
      </Lap></div>
      {f >= split && <div style={{ ...abs(-10 - (1 - S) * 500, 60, 300, 530) }}><Cell w={300} h={530} bg={tint(0)}><div style={abs(28, 70, 220, 220)}><Cover i={0} s={220} t={f * 2} /></div><div style={{ ...abs(28, 320, 220, 100) }}><Bars f={f} n={6} w={220} h={100} c="#fff" /></div></Cell></div>}
      {f >= split && <><Bar x={-10} y={620} w={320} h={110} f={f} at={split + 4} size={56} c={CHARGE}>iPhone</Bar><Bar x={350} y={620} w={590} h={110} f={f} at={split + 8} size={56} c="#77706B">Máy tính</Bar></>}
    </div>
  );
};
/** App rơi vào từng máy, tới Linux thì bị bật ra. 960×780. */
export const LinuxNone: React.FC<{ linux: string; at: number; bump: number }> = ({ linux, at, bump }) => {
  const f = useCurrentFrame(), T: [string, IconName][] = [["iPhone", "phone"], ["Mac", "laptop"], ["Windows", "tv"]];
  const t = Math.max(0, f - bump), X4 = 725, dx = f < bump ? 0 : t * 9, dy = f < bump ? track(f, [[bump - 9, -330], [bump, 0]]) : -t * 24 + t * t * 1.7;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      {T.map(([n, i], k) => { const a = at + 4 + k * 5, p = pop(f, a, 11); return <div key={n} style={{ ...abs(k * 242, 200, 226, 350), ...cream(44), ...col, gap: 16 }}><Ico i={i} s={110} c={OFF} /><div style={big(46)}>{n}</div><div style={{ ...abs(63, -100 - (1 - p) * 260, 100, 100), opacity: p }}><AppBadgeMini s={100} /></div>{f >= a + 6 && <div style={{ ...abs(63, 270, 100, 60), ...mid, scale: String(pop(f, a + 6, 8)) }}><Ico i="check" s={70} c={CHARGE} w={4.4} /></div>}</div>; })}
      <div style={{ ...abs(X4, 200, 235, 350), ...cream(44), border: `10px solid ${f >= bump ? LOW : C.accent}`, boxSizing: "border-box", ...col, gap: 10, scale: String(1.05 + 0.02 * Math.sin(f / 2)), translate: `${f >= bump ? Math.sin(t * 2.2) * 16 * Math.exp(-t / 6) : 0}px 0` }}><Img src={staticFile(linux)} style={{ width: 130, height: 130 }} /><div style={big(52)}>Linux</div>{f >= bump && <div style={{ width: 80, height: 80, borderRadius: 40, background: LOW, ...mid, scale: String(pop(f, bump, 7)) }}><X s={50} /></div>}</div>
      {f >= bump - 9 && t < 26 && <div style={{ ...abs(X4 + 68 + dx, 90 + dy, 100, 100), rotate: `${t * 16}deg` }}><AppBadgeMini s={100} /></div>}
      <Bar y={610} h={150} f={f} at={bump + 4} size={84} tilt={-1.5}>LINUX: KHÔNG CÓ APP</Bar>
    </div>
  );
};
const AppBadgeMini: React.FC<{ s: number }> = ({ s }) => <div style={{ width: s, height: s, ...clay("#E5637A", s * 0.26), ...mid }}><Ico i="music" s={s * 0.62} w={3} /></div>;

// ───────────── viết app mới ─────────────
/** Code gõ ào ào, bánh răng Rust quay; từ `rust` logo phóng to. 960×780. */
export const RustCode: React.FC<{ logo: string; at: number; rust: number }> = ({ logo, at, rust }) => {
  const f = useCurrentFrame(), L = ["fn mo_nhac() {", "  let bai = chon();", "  phat(bai);", "}", "fn doi_mau(bia) {", "  let mau = lay(bia);", "  to_cua_so(mau);", "}", "fn chay_loi() {", "  for tu in loi {", "    sang(tu);", "  }", "}", "fn ghim(bai) {", "  dong_bo(bai);", "}"], n = (f - at) * 4.4, sc = Math.max(0, n / 17 - 8) * 62; let left = n;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <Win title="app-moi" w={960} h={780} dark><div style={{ ...abs(0, 0, 960, 720), overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 20 - Math.min(sc, 480) }}>{L.map((c, k) => { const t = typed(c, left), on = left > 0 && left < c.length; left -= c.length; return <div key={k} style={{ height: 62, paddingLeft: 30, width: 900, ...row, ...mono(44, k % 4 === 0 ? C.accentSoft : k % 4 === 1 ? "#F4E9E2" : k % 4 === 2 ? "#F2C14E" : "#B7D6EC"), background: on ? "rgba(255,255,255,0.1)" : undefined }}><span style={{ color: "#6D615A", marginRight: 24 }}>{String(k + 1).padStart(2, " ")}</span>{t}{on ? "▌" : ""}</div>; })}</div></div></Win>
      <Eg x={780} y={76} />
      <div style={{ ...abs(620, 440, 320, 320), ...cream(76), ...mid, scale: String(f >= rust ? 1 + 0.35 * pop(f, rust, 9) : 0.8), transformOrigin: "70% 70%" }}><Img src={staticFile(logo)} style={{ width: 230, height: 230, rotate: `${f * 4}deg` }} /></div>
      <Bar x={60} y={610} w={400} h={130} f={f} at={rust + 3} size={80} c={C.accentDeep}>RUST</Bar>
    </div>
  );
};
/** Tên dự án: huy hiệu tự vẽ rơi xuống, tên gõ ra, nhãn không chính thức. 960×780. */
export const NamePop: React.FC<{ at: number; name: string; tag: number }> = ({ at, name, tag }) => {
  const f = useCurrentFrame(), p = pop(f, at, 11);
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      {[0, 1, 2, 3].map((k) => { const u = ((f * 1.2 + k * 14) % 56) / 56, r = 260 + u * 340; return <div key={k} style={{ ...abs(480 - r / 2, 220 - r / 2, r, r), borderRadius: r, border: `8px solid ${C.accent}`, boxSizing: "border-box", opacity: 0.5 * (1 - u) }} />; })}
      <div style={{ ...abs(300, 40 - (1 - p) * 300, 360, 360), rotate: `${Math.sin(f / 5) * 4}deg` }}><AppBadge s={360} spin={f * 3} /></div>
      <div style={{ ...abs(0, 460, 960, 150), ...metal(50), ...mid, ...mono(80, "#fff"), letterSpacing: "-0.04em" }}>{typed(name, (f - at) * 0.9)}{f % 10 < 6 ? "▌" : " "}</div>
      <Bar x={130} y={640} w={700} h={120} f={f} at={tag} size={54} c={GOLD} ink={INK}>APP KHÔNG CHÍNH THỨC</Bar>
    </div>
  );
};
/** Gói cước bay từ điện thoại sang laptop, laptop sáng lên phát nhạc; 3 hệ điều hành. 960×800. */
export const PlanToPc: React.FC<{ at: number; land: number; os: number; linux: string }> = ({ at, land, os, linux }) => {
  const f = useCurrentFrame(), u = clamp01((f - at - 6) / Math.max(1, land - at - 6)), on = f >= land;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={abs(0, 60, 270, 480)}><Cell w={270} h={480} bg={tint(0)}><div style={abs(24, 64, 200, 200)}><Cover i={0} s={200} t={f} /></div></Cell></div>
      <div style={abs(330, 60, 620, 480)}><Lap w={610} h={430} bg={on ? tint(2) : "#3A302B"}>
        {on ? <><div style={abs(30, 40, 230, 230)}><Cover i={2} s={230} t={f * 2} /></div><div style={{ ...abs(290, 60, 260, 60), ...big(42, "#fff") }}>{SONGS[2].t}</div><div style={abs(290, 140, 240, 130)}><Bars f={f} n={7} w={240} h={130} c="#fff" /></div><div style={{ ...abs(30, 320, 510, 18), borderRadius: 9, background: "rgba(255,255,255,0.35)" }}><div style={{ width: Math.min(500, (f - land) * 6), height: 18, borderRadius: 9, background: "#fff" }} /></div></> : <div style={{ ...abs(0, 0, 574, 394), ...mid }}><div style={{ width: 380, height: 210, borderRadius: 36, border: "7px dashed #6D615A" }} /></div>}
      </Lap></div>
      {f < land + 5 && <div style={{ ...abs(-20 + u * 470, 330 - Math.sin(u * 3.14) * 230 - u * 180, 370, 200), ...clay(C.accent, 36), ...col, gap: 4, rotate: `${Math.sin(u * 3.14) * -14}deg`, scale: String(on ? 1 - (f - land) / 6 : 1) }}><Ico i="music" s={74} /><div style={big(48, "#fff")}>Gói của bạn</div></div>}
      {(["Windows", "Linux", "macOS"] as const).map((t, k) => <div key={t} style={{ ...abs(k * 325, 610, 310, 170), ...cream(46), ...mid, gap: 16, ...big(50), scale: String(pop(f, os + k * 5, 10)) }}>{t === "Linux" ? <Img src={staticFile(linux)} style={{ width: 70, height: 70 }} /> : <Ico i={t === "macOS" ? "laptop" : "tv"} s={66} c={C.accentDeep} />}{t}</div>)}
    </div>
  );
};

// ───────────── phần nhìn ─────────────
/** Cửa sổ trình phát lớn: đổi màu theo bài → kính trong → bìa động → lời từng từ. 960×800. */
export const Player: React.FC<{ tint: number; every: number; glass: number; cover: number; lyric: number; note: number }> = ({ tint: ti, every, glass, cover, lyric, note }) => {
  const f = useCurrentFrame(), n = f < ti ? 0 : Math.min(Math.floor((glass - ti) / every), Math.floor((f - ti) / every) + 1), since = f < ti ? 99 : f - ti - (n - 1) * every, x = clamp01(since / 5);
  const G = f >= glass, V = f >= cover, L = f >= lyric, z = pop(f, cover, 12) * (1 - pop(f, lyric, 14)), g = pop(f, glass, 14);
  const tag = L ? "LỜI SÁNG TỪNG TỪ" : V ? "BÌA CHUYỂN ĐỘNG" : G ? "HIỆU ỨNG KÍNH TRONG" : "ĐỔI MÀU THEO BÀI", ta = L ? lyric : V ? cover : G ? glass : ti - 4;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 640), borderRadius: 48, overflow: "hidden", background: tint(n - 1), boxShadow: "0 30px 60px rgba(0,0,0,0.5), inset 0 3px 0 rgba(255,255,255,0.3)" }}>
        <div style={{ ...abs(480 - 1200 * x, 320 - 1200 * x, 2400 * x, 2400 * x), borderRadius: 1200, background: tint(n) }} />
        {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(-40 + k * 340 + Math.sin(f / 10 + k * 2) * 90, 90 + Math.cos(f / 9 + k) * 140, 420, 420), borderRadius: 210, background: SONGS[n % 5].c[k], opacity: 0.45, filter: "blur(50px)" }} />)}
        <div style={{ ...abs(24, 20, 200, 30), ...row, gap: 12 }}>{[LOW, "#F2C14E", CHARGE].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />)}</div>
        {!L && <div style={{ ...abs(500 + (1 - g) * 40, 80, 420, 400), borderRadius: 40, background: `rgba(255,255,255,${0.1 + g * 0.2})`, border: `4px solid rgba(255,255,255,${0.15 + g * 0.5})`, boxSizing: "border-box", overflow: "hidden", boxShadow: G ? "0 24px 50px rgba(0,0,0,0.25)" : undefined }}>
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ ...abs(20, 18 + k * 92, 372, 80), borderRadius: 24, background: k === 0 ? "rgba(255,255,255,0.3)" : undefined, ...row, gap: 18, paddingLeft: 10, boxSizing: "border-box", ...big(38, "#fff") }}><Cover i={n + k} s={60} t={f} />{SONGS[(n + k) % 5].t}</div>)}
          {G && <div style={{ ...abs(-260 + ((f - glass) * 34) % 1000, -60, 90, 560), background: "rgba(255,255,255,0.5)", rotate: "18deg", filter: "blur(10px)" }} />}
        </div>}
        <div style={{ ...abs(50 - (L ? 10 : 0) + z * 230, 80 - z * 30, 400, 400), scale: String(L ? 0.62 : 1 + z * 0.14), transformOrigin: L ? "0 0" : "50% 50%", zIndex: 4 }}>{z > 0.1 && [0, 1].map((k) => { const u = ((f * 1.6 + k * 12) % 24) / 24; return <div key={k} style={{ ...abs(-u * 70, -u * 70, 400 + u * 140, 400 + u * 140), borderRadius: 60, border: "8px solid #fff", boxSizing: "border-box", opacity: 0.6 * (1 - u) }} />; })}<Cover i={n} s={400} t={f * (V ? 3 : 1.4)} /></div>
        {L && <><div style={{ ...abs(320, 110, 600, 70), ...big(62, "#fff") }}>{SONGS[n % 5].t}</div><div style={abs(320, 196, 300, 110)}><Bars f={f} n={10} w={320} h={110} c="rgba(255,255,255,0.8)" /></div><div style={abs(42, 350, 880, 200)}><Lyric f={f} at={lyric + 3} per={4.6} size={74} gap={14} lines={["Gió lùa qua ban công", "áo bay như cánh diều"]} /></div></>}
        {!L && <div style={{ ...abs(40, 500, 880, 110), borderRadius: 55, background: "rgba(0,0,0,0.28)", ...row, gap: 30, padding: "0 40px", boxSizing: "border-box", zIndex: 5 }}><Ico i="pause" s={66} w={4} /><div style={{ flex: 1, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.35)" }}><div style={{ width: `${20 + ((f * 0.7) % 70)}%`, height: 16, borderRadius: 8, background: "#fff" }} /></div><Bars f={f} n={6} w={120} h={64} c="#fff" /></div>}
        <Eg x={600} y={14} />
      </div>
      <div style={{ ...abs(60, 662, 840, 128), ...clay(C.accent, 54), ...mid, ...big(70, "#fff"), scale: String(0.85 + 0.15 * pop(f, ta, 8)) }}>{tag}</div>
      {f >= note && <div style={{ ...abs(500, 562, 430, 66), borderRadius: 33, background: "#fff", ...mid, ...big(36), scale: String(pop(f, note, 9)), zIndex: 6 }}>Khi bài hát có dữ liệu</div>}
    </div>
  );
};

// ───────────── chất âm ─────────────
/** Sóng bậc thang mịn dần, hai ô số 24-bit và 192 kHz, hệ điều hành hỗ trợ. 960×800. */
export const HiRes: React.FC<{ at: number; bit: number; khz: number; os: [number, number]; linux: string }> = ({ at, bit, khz, os, linux }) => {
  const f = useCurrentFrame(), q = track(f, [[at + 6, 46], [bit, 26], [khz + 6, 3]]), pts: string[] = [];
  for (let x = 0; x <= 880; x += Math.max(3, q)) { const v = (u: number) => 130 + Math.sin(u / 62 + f / 4) * 70 + Math.sin(u / 23 + f / 6) * 26; pts.push(`${x},${v(x).toFixed(1)} ${Math.min(880, x + (q > 5 ? q : 0))},${v(x).toFixed(1)}`); }
  const cnt = (a: number, v: number) => (f < a ? 0 : Math.round(v * clamp01((f - a) / 12)));
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 330), ...metal(52) }}><div style={{ ...abs(40, 18, 500, 60), ...row, gap: 16, ...big(48, "#fff") }}><Ico i="music" s={54} c={C.accent} />LOSSLESS</div><svg width={880} height={250} style={{ position: "absolute", left: 40, top: 66 }}><polyline points={pts.join(" ")} fill="none" stroke={q > 8 ? GOLD : CHARGE} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" /></svg></div>
      {([[bit, 24, "bit", C.accent], [khz, 192, "kHz", BLUE]] as [number, number, string, string][]).map(([a, v, t, c], k) => <div key={t} style={{ ...abs(k * 490, 360, 470, 240), ...(f >= a ? clay(c, 52) : cream(52)), ...mid, alignItems: "baseline", gap: 14, lineHeight: "240px", ...big(k ? 158 : 170, f >= a ? "#fff" : "#CDBFB5"), scale: String(f >= a ? 0.9 + 0.1 * pop(f, a, 7) : 1) }}>{cnt(a, v)}<span style={big(70, f >= a ? "#fff" : "#CDBFB5")}>{t}</span></div>)}
      {(["Windows", "Linux"] as const).map((t, k) => <div key={t} style={{ ...abs(k * 490, 630, 470, 150), ...cream(48), ...mid, gap: 20, ...big(62), scale: String(pop(f, os[k], 9)) }}>{k ? <Img src={staticFile(linux)} style={{ width: 84, height: 84 }} /> : <Ico i="tv" s={80} c={C.accentDeep} />}{t}<Ico i="check" s={64} c={CHARGE} w={4.4} /></div>)}
    </div>
  );
};
/** Bit-perfect: khối "chỉnh sửa" bị nhấc khỏi đường, tín hiệu 0/1 chạy thẳng vào DAC. 960×780. */
export const BitPath: React.FC<{ at: number; clear: number; dac: number }> = ({ at, clear, dac }) => {
  const f = useCurrentFrame(), u = clamp01((f - clear) / 9), D = f >= dac;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <Bar x={130} y={0} w={700} h={150} f={f} at={at + 2} size={96} c={C.accent}>BIT-PERFECT</Bar>
      <div style={{ ...abs(150, 420, 660, 60), borderRadius: 30, background: "#4A3E38" }}>{Array.from({ length: 13 }, (_, k) => { const x = (f * 15 + k * 52) % 676; return f < clear + 5 && x > 190 ? null : <div key={k} style={{ ...abs(x - 10, 4, 44, 52), ...mono(48, D ? "#fff" : CHARGE) }}>{(k * 7) % 3 ? 1 : 0}</div>; })}</div>
      <div style={abs(0, 330, 240, 240)}><AppBadge s={240} spin={f * 4} /></div>
      <div style={{ ...abs(330, 330 + u * u * 420, 260, 240), ...cream(44), ...col, gap: 6, rotate: `${u * 40}deg`, opacity: 1 - u * u }}><Ico i="wrench" s={96} c={OFF} /><div style={big(44)}>Chỉnh sửa</div></div>
      <div style={{ ...abs(690, 300, 270, 300), ...(D ? clay(CHARGE, 52) : metal(52)), ...col, gap: 14, scale: String(D ? 1 + 0.1 * Math.exp(-(f - dac) / 6) : 1) }}><div style={big(92, "#fff")}>DAC</div><Bars f={D ? f : 0} n={6} w={170} h={90} c={D ? "#fff" : "#6D615A"} /></div>
      <Bar y={650} x={80} w={800} h={120} f={f} at={dac} size={62} c={INK}>Tín hiệu đi thẳng ra DAC</Bar>
    </div>
  );
};
/** Bàn thử: thiết bị ảo đã kiểm, card thật chưa thử. 960×800. */
export const LabTest: React.FC<{ at: number; ok: number; no: number }> = ({ at, ok, no }) => {
  const f = useCurrentFrame(), A = f >= ok, B = f >= no;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {[0, 1].map((k) => { const on = k ? B : A; return <div key={k} style={{ ...abs(k * 490, 0, 470, 560), ...cream(56), border: `10px solid ${on ? (k ? LOW : CHARGE) : "#DCD3CA"}`, boxSizing: "border-box", scale: String(pop(f, at + k * 4, 12)) }}>
        {k ? <div style={{ ...abs(55, 60, 340, 230), ...clay("#2F6B4F", 30), translate: `0 ${Math.sin(f / 5) * 8}px` }}><div style={{ ...abs(120, 55, 110, 110), ...metal(18), ...mid }}><Ico i="music" s={70} c={GOLD} /></div>{[0, 1, 2].map((n) => <div key={n} style={{ ...abs(260, 40 + n * 56, 50, 40), borderRadius: 20, background: [GOLD, C.accent, BLUE][n] }} />)}{[0, 1, 2, 3, 4, 5, 6].map((n) => <div key={n} style={{ ...abs(30 + n * 42, 216, 26, 34), background: GOLD }} />)}</div>
          : <div style={{ ...abs(55, 60, 340, 230), borderRadius: 30, border: `8px dashed ${BLUE}`, boxSizing: "border-box", ...mid, opacity: 0.65 + 0.35 * Math.sin(f / 3) }}><Ico i="cloud" s={150} c={BLUE} /></div>}
        {!on && <div style={{ ...abs(40, 60 + ((f * 9) % 240), 370, 12), borderRadius: 6, background: C.accent, boxShadow: `0 0 26px 6px ${C.accent}`, opacity: k ? 0.3 : 1 }} />}
        <div style={{ ...abs(0, 320, 450, 76), ...mid, ...big(k ? 46 : 60) }}>{k ? "Card âm thanh thật" : "Thiết bị ảo"}</div>
        <div style={{ ...abs(35, 410, 380, 110), ...(on ? clay(k ? LOW : CHARGE, 40) : { borderRadius: 40, background: "#E9E0D9" }), ...mid, gap: 14, ...big(56, on ? "#fff" : OFF), scale: String(on ? pop(f, k ? no : ok, 8) : 1) }}>{on ? (k ? "CHƯA THỬ" : "ĐÃ KIỂM") : "…"}</div>
      </div>; })}
      <Bar y={600} h={180} f={f} at={no + 6} c={GOLD} ink={INK} size={62}><Ico i="warn" s={96} c={INK} w={2.8} /><div style={{ lineHeight: 1.15 }}>Theo lời tác giả:<br />chưa thử trên card thật</div></Bar>
    </div>
  );
};

// ───────────── vọc âm thanh ─────────────
/** Bàn equalizer 8 cần gạt nhảy, đường cong chạy theo. 960×760. */
export const EqBoard: React.FC = () => {
  const f = useCurrentFrame(), V = Array.from({ length: 8 }, (_, k) => 0.5 + 0.38 * Math.sin(f / 4.2 + k * 0.95) * Math.cos(f / 11 + k));
  return (
    <div style={{ position: "relative", width: 960, height: 760, ...metal(60) }}>
      <div style={{ ...abs(50, 24, 860, 90), ...row, ...big(74, "#fff") }}>EQUALIZER<div style={{ flex: 1 }} /><Bars f={f} n={7} w={190} h={70} c={C.accent} /></div>
      {V.map((v, k) => <React.Fragment key={k}><div style={{ ...abs(84 + k * 108, 150, 26, 480), borderRadius: 13, background: "#0F0B0A" }}><div style={{ position: "absolute", bottom: 0, width: 26, height: 480 * v, borderRadius: 13, background: k % 2 ? GOLD : C.accent }} /></div><div style={{ ...abs(50 + k * 108, 150 + 480 * (1 - v) - 32, 94, 64), ...cream(24) }} /><div style={{ ...abs(44 + k * 108, 654, 106, 60), ...mid, ...big(38, "#B7A79C") }}>{["60", "150", "400", "1K", "2K", "4K", "8K", "16K"][k]}</div></React.Fragment>)}
      <svg width={960} height={760} style={{ position: "absolute", left: 0, top: 0 }}><polyline points={V.map((v, k) => `${97 + k * 108},${150 + 480 * (1 - v)}`).join(" ")} fill="none" stroke="#fff" strokeWidth={8} strokeLinejoin="round" opacity={0.6} /></svg>
    </div>
  );
};
/** Đĩa than quay nhanh / chậm / vang theo 3 nút. 960×800. */
export const SpeedLab: React.FC<{ up: number; slow: number; rev: number; live: number }> = ({ up, slow, rev, live }) => {
  const f = useCurrentFrame(), m = f >= rev ? 2 : f >= slow ? 1 : f >= up ? 0 : -1;
  const a = Math.max(0, Math.min(f, slow) - up) * 34 + Math.max(0, Math.min(f, rev) - slow) * 5 + Math.max(0, f - rev) * 13 + Math.min(f, up) * 12;
  const D = (o: number, s: number) => <div style={{ ...abs(250, 10, 460, 460), opacity: o, scale: String(s) }}><div style={{ width: 460, height: 460, borderRadius: 230, background: "repeating-radial-gradient(circle,#1B1513 0 9px,#2E2622 9px 13px)", rotate: `${a}deg`, ...mid, boxShadow: "0 24px 50px rgba(0,0,0,0.45)" }}><div style={{ borderRadius: 100, overflow: "hidden", width: 200, height: 200 }}><Cover i={4} s={200} t={0} /></div><div style={{ ...abs(215, 20, 30, 90), borderRadius: 15, background: "rgba(255,255,255,0.35)" }} /></div></div>;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {m === 2 && [3, 2, 1].map((k) => { const u = ((f - rev) / 20 + k / 3) % 1; const r = 460 + u * 330; return <div key={k} style={{ ...abs(480 - r / 2, 240 - r / 2, r, r), borderRadius: r, border: `12px solid ${GOLD}`, boxSizing: "border-box", opacity: 0.8 * (1 - u) }} />; })}
      {D(1, 1)}
      {m === 0 && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(60 + ((f * 60 + k * 190) % 900), 70 + k * 84, 130, 14), borderRadius: 7, background: C.accent }} />)}
      {(["sped up", "slowed", "reverb"] as const).map((t, k) => <div key={t} style={{ ...abs(k * 325, 500, 310, 150), ...(m === k ? clay([C.accent, BLUE, GOLD][k], 48) : cream(48)), ...mid, ...big(64, m === k ? "#fff" : INK), scale: String(m === k ? 1.06 : 0.96) }}>{t}</div>)}
      <Bar x={110} y={680} w={740} h={110} f={f} at={live} size={60} c={INK}><div style={{ width: 40, height: 40, borderRadius: 20, background: LOW, opacity: f % 14 < 9 ? 1 : 0.3 }} />Ngay khi đang phát</Bar>
    </div>
  );
};
/** AutoMix: hai dải sóng trượt chồng lên nhau; tác giả nhận chưa hay. 960×780. */
export const AutoMix: React.FC<{ join: number; meh: number; dark?: boolean }> = ({ join, meh, dark }) => {
  const f = useCurrentFrame(), u = clamp01((f - join) / 16), e = u * u * (3 - 2 * u);
  const T = (i: number, x: number, y: number, c: string) => <div style={{ ...abs(x, y, 560, 210), ...clay(c, 44), ...row, gap: 22, padding: "0 26px", boxSizing: "border-box" }}><Cover i={i} s={150} t={f * 2} /><div style={{ width: 340, height: 150, display: "flex", alignItems: "center", gap: 7 }}>{Array.from({ length: 19 }, (_, k) => <div key={k} style={{ width: 11, height: 150 * (0.2 + 0.75 * Math.abs(Math.sin(k * 0.9 + i * 2 + f / 5))), borderRadius: 6, background: "#fff" }} />)}</div></div>;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 0, 960, 110), ...row, justifyContent: "center", gap: 20, ...big(96, dark ? "#fff" : INK) }}>AutoMix</div>
      {T(2, 0, 140, C.accentDeep)}{T(3, 700 - e * 300, 370, "#3E8F60")}
      {u > 0 && <div style={{ ...abs(400, 130, 170, 460), borderRadius: 40, background: "rgba(242,193,78,0.35)", border: `8px solid ${GOLD}`, boxSizing: "border-box", opacity: u }} />}
      <div style={{ ...abs(track(f, [[join - 8, 40], [meh + 20, 860]]), 126, 14, 470), borderRadius: 7, background: LOW }} />
      <Bar x={30} y={620} w={900} h={150} f={f} at={meh} size={70} c={GOLD} ink={INK} tilt={-1.5}>TÁC GIẢ NHẬN: CHƯA HAY</Bar>
    </div>
  );
};

// ───────────── đồng bộ, nhẹ ─────────────
/** Ghim và thả tim trên laptop, bay sang điện thoại. 960×800. */
export const SyncBoth: React.FC<{ pin: number; heart: number; fly: number }> = ({ pin, heart, fly }) => {
  const f = useCurrentFrame(), P = f >= pin, H = f >= heart, u = clamp01((f - fly) / 12), F = f >= fly + 12;
  const Row: React.FC<{ i: number; w: number; p: boolean; h: boolean; s: number }> = ({ i, w, p, h, s }) => <div style={{ width: w, height: 104 * s, borderRadius: 26 * s, background: p || h ? C.accentSoft : "#EFE6DF", ...row, gap: 16 * s, padding: `0 ${14 * s}px`, boxSizing: "border-box", ...big(42 * s) }}><Cover i={i} s={78 * s} t={f} />{s > 0.8 && SONGS[i].t}<div style={{ flex: 1 }} />{p && <Ico i="pin" s={60 * s} c={C.accentDeep} fill={C.accentDeep} />}{h && <Ico i="heart" s={62 * s} c={LOW} fill={LOW} />}</div>;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={abs(24, 40, 600, 560)}><Lap w={590} h={500}><div style={{ ...abs(16, 16, 520, 440), display: "flex", flexDirection: "column", gap: 11 }}>{[0, 1, 2, 3].map((i) => <Row key={i} i={i} w={520} p={P && i === 0} h={H && i === 2} s={1} />)}</div></Lap></div>
      <div style={{ ...abs(690, 20, 270, 580), scale: String(F ? 1 + 0.06 * Math.exp(-(f - fly - 12) / 6) : 1) }}><Cell w={270} h={580} bg="#FBF8F4"><div style={{ ...abs(14, 72, 220, 460), display: "flex", flexDirection: "column", gap: 14 }}>{[0, 1, 2, 3].map((i) => <Row key={i} i={i} w={220} p={F && i === 0} h={F && i === 2} s={0.8} />)}</div></Cell></div>
      {f >= fly && !F && ([["pin", 480, 90, C.accentDeep], ["heart", 480, 320, LOW]] as [IconName, number, number, string][]).map(([i, x, y, c]) => <div key={i} style={{ ...abs(x + u * 380, y - Math.sin(u * 3.14) * 150 + u * 40, 110, 110), rotate: `${u * 360}deg` }}><Ico i={i} s={110} c={c} fill={c} /></div>)}
      {f < fly && <div style={{ position: "absolute", left: track(f, [[pin - 8, 300], [pin, 540], [pin + 5, 540], [heart, 550]]), top: track(f, [[pin - 8, 420], [pin, 120], [pin + 5, 120], [heart, 350]]) }}><Cursor size={110} /></div>}
      <Bar x={0} y={650} w={620} h={130} f={f} at={pin} size={58} c={C.accent}><Ico i="pin" s={64} fill="#fff" />Ghim, thả tim</Bar>
      <Bar x={650} y={650} w={310} h={130} f={f} at={fly + 10} size={50} c={CHARGE}>Cùng thấy</Bar>
    </div>
  );
};
/** So RAM: hai cột đo dâng lên theo lời; ghi rõ nguồn số. 960×800. */
export const RamRace: React.FC<{ at: number; a: number; b: number; src: number }> = ({ at, a, b, src }) => {
  const f = useCurrentFrame(), R = ([["apple-music-rust", 136, a, CHARGE], ["App của Apple", 214, b, "#A89A90"]] as [string, number, number, string][]);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {R.map(([n, v, t, c], k) => { const g = f < t ? 0 : popIn(f, t, 16), on = f >= t; return <div key={n} style={{ ...abs(0, k * 285, 960, 265), ...(on ? cream(52) : metal(52)), scale: String(pop(f, at + k * 5, 13)) }}>
        <div style={{ ...abs(44, 20, 640, 80), ...row, gap: 18, ...(k ? big(58, on ? INK : "#fff") : { ...mono(50, on ? INK : "#fff"), letterSpacing: "-0.04em" }) }}><Ico i="ram" s={66} c={on ? C.accentDeep : C.accent} />{n}</div>
        <div style={{ ...abs(560, 14, 356, 110), ...row, justifyContent: "flex-end", gap: 12, ...big(on ? 104 : 52, on ? (k ? INK : "#2E8E5C") : "#B7A79C") }}>{on ? <>{Math.round(v * clamp01((f - t) / 14))}<span style={big(48)}>MB</span></> : `Đang đo${".".repeat(1 + (Math.floor(f / 5) % 3))}`}</div>
        <div style={{ ...abs(44, 140, 872, 92), borderRadius: 46, background: on ? "#E2D8D0" : "#0F0B0A", overflow: "hidden" }}><div style={{ width: on ? 872 * (v / 250) * g : 872 * (0.3 + 0.25 * Math.sin(f / 3 + k * 2)), height: 92, borderRadius: 46, background: on ? c : "#4A3E38" }} /></div>
      </div>; })}
      <Bar y={600} h={180} f={f} at={src} size={58} c={GOLD} ink={INK}><Ico i="search" s={96} c={INK} w={3} /><div style={{ lineHeight: 1.18 }}>Tác giả đo trên 1 máy<br />lúc mở, chưa phát nhạc</div></Bar>
    </div>
  );
};
/** Đồng hồ CPU vọt lên khi mở cửa sổ, quạt quay. 960×780. */
export const CpuSpike: React.FC<{ open: number; up: number }> = ({ open, up }) => {
  const f = useCurrentFrame(), v = f < up ? 0.16 + 0.03 * Math.sin(f) : 0.16 + 0.62 * popIn(f, up, 9) + 0.03 * Math.sin(f * 1.3), A = -120 + v * 240;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 60, 460, 420), scale: String(0.3 + 0.7 * pop(f, open, 11)) }}><Win title="Mở cửa sổ" w={460} h={420} dark><div style={{ ...abs(0, 0, 460, 360), background: tint(Math.floor(f / 8)) }} /><div style={abs(130, 70, 200, 200)}><Cover i={Math.floor(f / 8)} s={200} t={f * 3} /></div></Win></div>
      <div style={{ ...abs(500, 20, 460, 500), ...cream(60) }}>
        <svg width={460} height={380} viewBox="-115 -105 230 190">{Array.from({ length: 13 }, (_, k) => <rect key={k} x={-5} y={-92} width={10} height={26} rx={5} fill={k / 12 <= v ? (k > 7 ? LOW : k > 4 ? GOLD : CHARGE) : "#DCD3CA"} transform={`rotate(${-120 + k * 20})`} />)}<path d="M-6 8L0 -62L6 8Z" fill={INK} transform={`rotate(${A})`} /><circle r={14} fill={INK} /></svg>
        <div style={{ ...abs(0, 376, 460, 100), ...mid, gap: 16, ...big(84) }}><Ico i="cpu" s={86} c={C.accentDeep} />CPU</div>
      </div>
      <Bar y={580} h={170} f={f} at={up} size={72} tilt={-1.5}>LÚC MỞ: NGỐN CPU HƠN</Bar>
    </div>
  );
};

// ───────────── cảnh báo ─────────────
/** Loa báo động: "NGHE KỸ ĐOẠN NÀY". 960×700. */
export const Heed: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 700 }}>
      {[0, 1, 2].map((k) => { const u = ((f * 1.5 + k * 12) % 36) / 36, r = 280 + u * 460; return <div key={k} style={{ ...abs(480 - r / 2, 210 - r / 2, r, r), borderRadius: r, border: `14px solid ${LOW}`, boxSizing: "border-box", opacity: 0.7 * (1 - u) }} />; })}
      <div style={{ ...abs(330, 60, 300, 300), ...clay(LOW, 90), ...mid, rotate: `${Math.sin(f * 1.3) * 12}deg` }}><Ico i="bell" s={190} w={2.6} /></div>
      <Bar y={470} h={190} f={f} at={at} size={90} c={GOLD} ink={INK}>NGHE KỸ ĐOẠN NÀY</Bar>
    </div>
  );
};
/** Ba cảnh báo xếp dần và ở lại: không phải app của Apple, có thể trái điều khoản, tài khoản không chắc an toàn. 960×800. */
export const RiskBoard: React.FC<{ a: number; rev: number; b: number; c: number; sure: number }> = ({ a, rev, b, c, sure }) => {
  const f = useCurrentFrame(), m = f >= c ? 3 : f >= b ? 2 : f >= rev ? 1 : 0, s0 = [0, rev, b, c][m], p = m ? popIn(f, s0, 12) : 1, o = Math.max(0, f - rev);
  const R = (y: number, at: number, k: LineC, t: string, hot: boolean) => <div style={{ ...abs(0, y, 960, 142), ...clay(k, 46), ...row, gap: 24, padding: "0 34px", boxSizing: "border-box", ...big(56, k === GOLD ? INK : "#fff"), scale: String(pop(f, at, 9) * (hot ? 1 : 0.97)) }}><Ico i="warn" s={82} c={k === GOLD ? INK : "#fff"} w={2.8} />{t}</div>;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 330), translate: `${(1 - p) * 500}px 0`, opacity: Math.min(1, p) }}>
        {m === 0 && <div style={{ ...abs(330, 10, 300, 300), rotate: `${Math.sin(f / 4) * 5}deg` }}><AppBadge s={300} spin={f * 4} /><div style={{ ...abs(200, 180, 130, 130), borderRadius: 65, background: LOW, ...mid, scale: String(pop(f, a + 3, 7)) }}><X s={80} /></div></div>}
        {m === 1 && <>{[0, 1, 2, 3, 4, 5].map((k) => { const an = k * 1.05 + 0.3, r = 60 + Math.min(280, o * 14); return <div key={k} style={{ ...abs(480 + Math.cos(an) * r * 1.35 - 55, 160 + Math.sin(an) * r * 0.42 - 55, 110, 110), ...(k % 2 ? cream(32) : clay(C.accent, 32)), ...mid, rotate: `${o * (k % 2 ? 8 : -8)}deg` }}><Ico i={(["code", "music", "key", "link", "chip", "wrench"] as IconName[])[k]} s={70} c={k % 2 ? C.accentDeep : "#fff"} /></div>; })}<Bar x={250} y={100} w={460} h={120} f={f} at={rev} size={66} c={INK}>DỊCH NGƯỢC</Bar></>}
        {m === 2 && <div style={{ ...abs(340, 0, 280, 320), ...cream(32) }}><div style={{ ...abs(0, 18, 280, 60), ...mid, ...big(42) }}>Điều khoản</div>{[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(34, 92 + k * 42, k % 2 ? 160 : 212, 20), borderRadius: 10, background: "#D9CEC6" }} />)}<div style={{ ...abs(80, 120, 180, 180), borderRadius: 90, border: `16px solid ${LOW}`, boxSizing: "border-box", ...mid, rotate: "-14deg", scale: String(pop(f, b + 5, 7)) }}><Ico i="warn" s={110} c={LOW} w={3} /></div></div>}
        {m === 3 && <><div style={{ ...abs(160, 30, 420, 270), ...cream(44) }}><div style={{ ...abs(34, 40, 130, 130), borderRadius: 65, background: C.accent, ...mid }}><Ico i="user" s={90} /></div><div style={{ ...abs(190, 50, 230, 60), ...big(46) }}>Tài khoản</div><div style={{ ...abs(190, 122, 200, 26), borderRadius: 13, background: "#D9CEC6" }} /><div style={{ ...abs(34, 204, 370, 30), borderRadius: 15, background: "#D9CEC6" }} /></div><div style={{ ...abs(590, 20, 270, 290), ...mid, rotate: `${Math.sin(f * 0.9) * 11}deg` }}><svg width={260} height={280} viewBox="0 0 100 108"><path d="M50 3L93 18V52C93 80 73 97 50 105C27 97 7 80 7 52V18Z" fill={f >= sure ? GOLD : CHARGE} stroke="#fff" strokeWidth={5} />{f >= sure ? <text x={50} y={76} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={66} fill="#fff">?</text> : <path d="M30 54l14 14 27-30" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</svg></div></>}
      </div>
      {R(350, a, LOW, "KHÔNG PHẢI APP CỦA APPLE", m < 2)}{R(502, b, GOLD, "CÓ THỂ TRÁI ĐIỀU KHOẢN", m === 2)}{R(654, c + 4, LOW, "TÀI KHOẢN: KHÔNG AI CHẮC", m === 3)}
    </div>
  );
};
type LineC = string;
/** Phiên đăng nhập nằm trơ trên máy; nhiều người cùng dùng máy chung. 960×800. */
export const SessionOpen: React.FC<{ open: number; shared: number }> = ({ open, shared }) => {
  const f = useCurrentFrame(), O = f >= open, S = f >= shared;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={abs(170, 0, 600, 440)}><Lap w={600} h={390} bg="#F4ECE5">
        <div style={{ ...abs(26, 24, 512, 80), ...row, gap: 16, ...big(48) }}><Ico i="file" s={66} c={C.accentDeep} />Phiên đăng nhập</div>
        <div style={{ ...abs(26, 118, 512, 110), borderRadius: 28, background: INK, ...mid, ...mono(56, O ? "#F2C14E" : "#8C7F77") }}>{O ? "ma-phien: 7f3a" : "••••••••••••"}</div>
        <div style={{ ...abs(26, 246, 512, 90), ...row, gap: 16, ...big(44, O ? LOW : OFF) }}><Ico i="eye" s={64} c={O ? LOW : OFF} />{O ? "Ai mở cũng đọc được" : "Lưu trên máy"}</div>
      </Lap></div>
      <div style={{ ...abs(782, 130, 176, 200), ...clay(O ? LOW : CHARGE, 48), ...mid, rotate: `${O ? Math.sin(f * 1.2) * 8 : 0}deg` }}><svg width={130} height={150} viewBox="0 0 26 30"><rect x={3} y={13} width={20} height={15} rx={4} fill="#fff" /><path d={O ? "M7 13V8a6 6 0 0 1 11.5-2" : "M7 13V8a6 6 0 0 1 12 0v5"} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" /></svg></div>
      {S && [0, 1, 2].map((k) => { const p = popIn(f, shared + k * 3, 12), left = k !== 1; return <div key={k} style={{ ...abs([-20, 10, -20][k], [0, 160, 320][k], 150, 150), translate: `${(1 - p) * -300}px 0`, borderRadius: 75, background: [BLUE, GOLD, "#8A6BB5"][k], ...mid, boxShadow: "0 14px 28px rgba(0,0,0,0.4)", rotate: `${Math.sin(f / 3 + k) * (left ? 7 : -7)}deg` }}><Ico i="user" s={104} /></div>; })}
      <Bar y={480} h={140} f={f} at={open + 2} size={78} c={GOLD} ink={INK}><Ico i="key" s={86} c={INK} w={2.8} />KHÔNG MÃ HÓA</Bar>
      <Bar y={640} h={150} f={f} at={shared + 2} size={60}>ĐỪNG DÙNG TRÊN MÁY CHUNG</Bar>
    </div>
  );
};
/** Bản alpha, chưa có tiếng Việt, chỉ tải từ đúng repo. 960×800. */
export const AlphaRows: React.FC<{ a: number; b: number; c: number; repo: string; ok: number }> = ({ a, b, c, repo, ok }) => {
  const f = useCurrentFrame(), G = f >= ok;
  const R = (y: number, at: number, i: IconName, t: string, s: string, k: string) => { const p = pop(f, at, 12), on = f >= at; return on ? <div style={{ ...abs((1 - p) * (y ? 900 : -900), y, 960, 210), ...clay(k, 54), ...row, gap: 34, padding: "0 40px", boxSizing: "border-box" }}><div style={{ width: 146, height: 146, flexShrink: 0, ...cream(42), ...mid, rotate: `${Math.sin(f / 3 + y) * 6}deg` }}><Ico i={i} s={98} c={k} /></div><div><div style={{ ...big(72, "#fff"), lineHeight: 1.15 }}>{t}</div><div style={{ ...big(48, "#fff"), lineHeight: 1.2 }}>{s}</div></div></div> : <div style={{ ...abs(0, y, 960, 210), borderRadius: 54, border: "6px dashed #CDBFB5", boxSizing: "border-box", opacity: 0.6 + 0.4 * Math.sin(f / 4 + y) }} />; };
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {R(0, a, "wrench", "BẢN ALPHA", "còn đang làm dở", C.accentDeep)}{R(230, b, "chat", "CHƯA CÓ TIẾNG VIỆT", "giao diện chưa dịch", BLUE)}
      {f < c ? <div style={{ ...abs(0, 460, 960, 330), borderRadius: 54, border: "6px dashed #CDBFB5", boxSizing: "border-box", opacity: 0.6 + 0.4 * Math.sin(f / 4) }} /> : <div style={{ ...abs(0, 460, 960, 330), ...metal(54), scale: String(pop(f, c, 11)) }}>
        <div style={{ ...abs(0, 20, 960, 96), ...mid, gap: 20, ...big(68, "#fff") }}><Ico i="download" s={76} c={C.accent} w={3} />CHỈ TẢI TỪ ĐÚNG REPO</div>
        <div style={{ ...abs(30, 136, 900, 150), borderRadius: 48, background: "#fff", border: `10px solid ${G ? CHARGE : "#CDBFB5"}`, boxSizing: "border-box", ...mid, gap: 16, ...mono(39, INK), letterSpacing: "-0.05em" }}><Ico i={G ? "check" : "search"} s={64} c={G ? CHARGE : OFF} w={4} />{typed(repo, (f - c) * 2.2)}</div>
      </div>}
    </div>
  );
};
