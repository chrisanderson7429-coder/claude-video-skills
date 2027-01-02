import React from "react";
import { Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, shade } from "../../theme";
import { popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import type { IconName } from "./Icon";
import { Cursor } from "./App";
import { Bot } from "./Agent";
import { abs, Bar, big, BLUE, clamp01, col, Eg, GOLD, Ico, INK, mid, OFF, pop, row, typed, X } from "./Music";
import { circle, cubeAt, Ext, gear, rect, Solid } from "./Solid";

/*
 * Kho ví dụ AI: chơi game, dựng phim, quay 3D, khung chat trống, thứ nhạt nhẽo; 9 nhóm ví dụ mỗi nhóm một demo; thẻ mục, chọn một nhóm,
 * làm lại bằng đề tài của mình; bản đẹp được chọn, dịch vụ tốn phí, tác phẩm có chủ.
 * Mọi game, phim, ảnh, mô hình đều tự vẽ, KHÔNG lấy demo thật của người khác.
 */
const PURPLE = "#8B6BC4";
export const Logo: React.FC<{ src: string; s: number }> = ({ src, s }) => <Img src={staticFile(src)} style={{ width: s, height: s, objectFit: "contain", flexShrink: 0 }} />;
const Tower = (c: string): Ext[] => [{ o: [0, 0, 0], poly: circle(0, 0, 13, 28), d: 4, c: shade(c, -0.1) }, { o: [0, 0, 4], poly: circle(0, 0, 8.5, 28), d: 16, c }, { o: [0, 0, 20], poly: circle(0, 0, 11, 28), d: 3, c: shade(c, 0.1) }, { o: [0, 0, 23], poly: gear(11, 8), holes: [circle(0, 0, 6.5)], d: 5, c: shade(c, 0.16) }];

// ───────────── tranh nhỏ tự vẽ (dùng cho thẻ, tường ví dụ) ─────────────
/** 8 tranh, mỗi nhóm một kiểu, luôn chuyển động. Khung 200×140. */
export const Art: React.FC<{ i: number; w: number; h?: number; dull?: boolean }> = ({ i, w, h = w * 0.7, dull }) => {
  const f = useCurrentFrame(), k = ((i % 8) + 8) % 8, t = f + i * 13, B = ["#3B2D63", "#17435A", "#3A2A22", "#244A3B", "#2B3F75", "#1C2230", "#F3E6DC", "#F7C98B"][k];
  return (
    <svg width={w} height={h} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" style={{ display: "block", filter: dull ? "grayscale(1) contrast(0.6)" : undefined }}>
      <rect width={200} height={140} fill={B} />
      {k === 0 && Array.from({ length: 13 }, (_, n) => { const v = 14 + 84 * Math.abs(Math.sin(t / 5 + n * 1.3) * Math.cos(t / 11 + n)); return <rect key={n} x={12 + n * 14} y={70 - v / 2} width={9} height={v} rx={4} fill={[C.accent, GOLD, "#F3A6C8"][n % 3]} />; })}
      {k === 1 && <><circle cx={150} cy={38} r={16} fill={GOLD} /><path d="M0 104q50-22 100 0t100 0v40H0z" fill="#0E2C3C" /><g transform={`translate(${30 + (t * 2) % 150} ${92 - Math.abs(Math.sin(t / 5)) * 44})`}><circle r={15} fill={C.accent} /><circle cx={-5} cy={-3} r={2.5} fill="#fff" /><circle cx={5} cy={-3} r={2.5} fill="#fff" /></g></>}
      {k === 2 && <>{[0, 1, 2].map((n) => <rect key={n} x={10 + n * 62 + (n ? Math.sin(t / 8) * 3 : 0)} y={34} width={56} height={44} rx={6} fill={[C.accent, BLUE, CHARGE][n]} />)}<rect x={10} y={92} width={180} height={12} rx={6} fill="#5A4D46" /><rect x={10 + ((t * 2) % 180)} y={24} width={4} height={90} fill="#fff" /></>}
      {k === 3 && <g transform="translate(100 84)"><path d={`M0 -52L${40 * Math.cos(t / 14)} -10L0 26L${-40 * Math.cos(t / 14)} -10Z`} fill={CHARGE} /><path d={`M0 -52L${40 * Math.cos(t / 14)} -10L0 26Z`} fill="#2E8E5C" /><ellipse cy={38} rx={44} ry={7} fill="rgba(0,0,0,0.35)" /></g>}
      {k === 4 && <><rect y={106} width={200} height={34} fill="#3E8F60" />{[0, 1, 2].map((n) => <rect key={n} x={((n * 80 - t * 3) % 240 + 240) % 240 - 20} y={84} width={18} height={24} rx={4} fill="#B5582F" />)}<rect x={40} y={84 - Math.abs(Math.sin(t / 8)) * 40} width={22} height={22} rx={6} fill={GOLD} /></>}
      {k === 5 && <><circle cx={100} cy={70} r={12} fill={GOLD} />{[30, 50].map((r, n) => <g key={r}><ellipse cx={100} cy={70} rx={r * 1.5} ry={r} fill="none" stroke="#56627D" strokeWidth={2} /><circle cx={100 + Math.cos(t / (9 + n * 7)) * r * 1.5} cy={70 + Math.sin(t / (9 + n * 7)) * r} r={7 - n} fill={n ? "#E58AA8" : "#7FC1F0"} /></g>)}</>}
      {k === 6 && <><rect x={18} y={16} width={164} height={22} rx={8} fill={INK} /><rect x={18} y={46} width={74} height={78} rx={8} fill={C.accent} />{[0, 1, 2].map((n) => <rect key={n} x={102} y={46 + n * 27} width={50 + 30 * Math.abs(Math.sin(t / 12 + n))} height={20} rx={7} fill={["#CDBFB5", BLUE, "#CDBFB5"][n]} />)}</>}
      {k === 7 && <><circle cx={140} cy={46} r={20 + Math.sin(t / 7) * 2} fill="#F0764E" /><path d="M0 96L44 50l36 36 34-44 46 50 40-22v70H0z" fill={PURPLE} /><path d={`M0 112q50 ${Math.sin(t / 8) * 10} 100 0t100 0v30H0z`} fill="#4C3B82" /></>}
    </svg>
  );
};

// ───────────── demo mở đầu ─────────────
/** Game chạy nhảy: nhân vật nhảy qua chướng ngại, ăn xu. 940×760. */
export const GameRun: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = f - at, J = (x: number) => Math.max(0, Math.sin(((x % 26) / 26) * 3.14)), y = J(t + 20) * 230, s = Math.max(0, Math.floor((t + 20) / 13));
  return (
    <div style={{ position: "relative", width: 940, height: 760, borderRadius: 50, overflow: "hidden", background: "linear-gradient(#2B3F75,#7C5AA6 60%,#F0976B)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
      <svg width={940} height={760} style={abs(0, 0, 940, 760)}><circle cx={700} cy={210} r={90} fill="#FFD27A" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${((k * 340 - t * 4) % 1360 + 1360) % 1360 - 380} 560l190-250 190 250z`} fill="#4A3B7C" />)}<rect y={556} width={940} height={204} fill="#3E8F60" /><rect y={556} width={940} height={26} fill="#6CC48D" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={((k * 130 - t * 14) % 1170 + 1170) % 1170 - 130} y={630 + (k % 2) * 60} width={60} height={22} rx={8} fill="#2F7049" />)}
        {[0, 1, 2].map((k) => { const x = ((k * 364 + 210 - t * 14) % 1092 + 1092) % 1092 - 110; return <g key={k}><rect x={x} y={456} width={84} height={104} rx={14} fill="#B5582F" /><path d={`M${x + 10} 490h64M${x + 10} 526h64`} stroke="#8C3F1F" strokeWidth={8} /><circle cx={x + 42} cy={290 + Math.sin(f / 4 + k) * 12} r={34} fill={GOLD} stroke="#B87D22" strokeWidth={8} /></g>; })}</svg>
      <div style={{ position: "absolute", left: 170, top: 400 - y, rotate: `${y > 20 ? t * 14 : Math.sin(t) * 6}deg` }}><Bot s={160} /></div>
      <div style={{ ...abs(30, 28, 330, 96), ...clay(INK, 40), ...mid, gap: 18, ...big(56, "#fff") }}><div style={{ width: 52, height: 52, borderRadius: 26, background: GOLD }} />× {s}</div>
    </div>
  );
};
/** Trường quay: bảng phim đập, cảnh hoàng hôn có xe chạy trong khung điện ảnh. 940×760. */
export const FilmShoot: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = f - at, clap = t < 7 ? -32 + 32 * clamp01(t / 7) ** 2 : 0;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={{ ...abs(0, 110, 940, 540), borderRadius: 40, overflow: "hidden", background: "linear-gradient(#22305C,#C25A5A 62%,#F7B267)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
        <svg width={940} height={540} style={abs(0, 0, 940, 540)}><circle cx={470} cy={330 - t * 1.6} r={110} fill="#FFE08A" /><rect y={380} width={940} height={160} fill="#2A211D" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={((k * 150 - t * 22) % 1200 + 1200) % 1200 - 150} y={450} width={84} height={12} fill="#F4E9E2" />)}<g transform={`translate(${400 + t * 11} ${330 + Math.sin(t) * 4})`}><path d="M10 60Q20 10 90 6h110q40 4 66 40l54 14v50H0V70z" fill={C.accent} /><path d="M90 20h60v36H64q6-30 26-36zM164 20h36q24 4 40 36h-76z" fill="#1F3247" />{[72, 250].map((x) => <g key={x} transform={`translate(${x} 110) rotate(${t * 30})`}><circle r={32} fill="#111" /><path d="M-22 0h44M0 -22v44" stroke="#9AA6B0" strokeWidth={8} /></g>)}</g><rect width={940} height={46} fill="#000" /><rect y={494} width={940} height={46} fill="#000" /></svg>
        <div style={{ ...abs(700, 62, 210, 64), ...row, gap: 16, ...big(50, "#fff") }}><div style={{ width: 36, height: 36, borderRadius: 18, background: LOW, opacity: f % 10 < 6 ? 1 : 0.2 }} />QUAY</div>
      </div>
      <div style={{ ...abs(40, 380, 380, 350), translate: `0 ${t > 7 ? Math.sin((t - 7) * 2) * 10 * Math.exp(-(t - 7) / 5) : 0}px` }}><div style={{ ...abs(0, 90, 380, 250), ...metal(28), ...mid, ...big(74, "#fff") }}>CẢNH 1</div><div style={{ ...abs(0, 20, 380, 66), borderRadius: 16, background: "repeating-linear-gradient(115deg,#fff 0 46px,#111 46px 92px)", transformOrigin: "0 100%", rotate: `${clap}deg` }} /></div>
    </div>
  );
};
/** Máy quay lượn quanh khối tháp 3D. 940×760. */
export const Orbit3D: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), a = (f - at) / 9, z = Math.sin(a), cam = <div style={{ ...abs(470 + Math.cos(a) * 370 - 85, 480 + z * 170 - 75, 170, 150), ...clay(INK, 40), ...mid, scale: String(1 + z * 0.22), zIndex: z > 0 ? 3 : 0 }}><Ico i="film" s={100} c={GOLD} /></div>;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <svg width={940} height={760} style={{ position: "absolute" }}><ellipse cx={470} cy={480} rx={370} ry={170} fill="none" stroke={C.accent} strokeWidth={12} strokeDasharray="34 24" strokeDashoffset={-f * 7} /></svg>{cam}
      <div style={{ ...abs(0, 0, 940, 760), zIndex: 1 }}><Solid parts={Tower(C.accent)} w={940} h={760} k={15 + Math.sin(f / 10)} yaw={(a * 180) / 3.14} pitch={34 + Math.sin(f / 13) * 9} cy={600} /></div>
      {[[20, 20, 0], [840, 20, 90], [840, 660, 180], [20, 660, 270]].map(([x, y, r]) => <svg key={`${x}${y}`} width={80} height={80} style={{ ...abs(x, y, 80, 80), rotate: `${r}deg` }}><path d="M8 72V8h64" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg>)}
    </div>
  );
};
/** Khung chat trống: gõ rồi xoá, gõ rồi xoá; dấu hỏi bay lên. 940×760. */
export const BlankChat: React.FC<{ at: number; stuck: number }> = ({ at, stuck }) => {
  const f = useCurrentFrame(), T = ["Làm cho mình…", "Bạn có thể…", "Ừm, hay là…"], c = Math.max(0, f - at), i = Math.floor(c / 22) % 3, u = c % 22, n = u < 11 ? u * 1.5 : Math.max(0, 16 - (u - 11) * 1.9);
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={{ ...abs(0, 0, 940, 760), ...cream(56) }}>
        <div style={{ ...abs(40, 26, 500, 90), ...row, gap: 22, ...big(56) }}><Bot s={86} />Trợ lý AI</div>
        <div style={{ ...abs(330, 210, 280, 280), borderRadius: 140, background: C.accentSoft, ...mid, translate: `${f >= stuck ? Math.sin(f / 2) * 8 : 0}px 0` }}><Ico i="user" s={190} c={C.accentDeep} /></div>
        {Array.from({ length: 7 }, (_, k) => { const v = ((f * 1.7 + k * 7) % 48) / 48; return <div key={k} style={{ position: "absolute", left: 180 + ((k * 97) % 560), top: 470 - v * 350, ...big(110, [C.accent, BLUE, GOLD][k % 3]), opacity: Math.sin(v * 3.14), rotate: `${Math.sin(f / 5 + k) * 22}deg` }}>?</div>; })}
        <div style={{ ...abs(36, 590, 868, 132), borderRadius: 66, border: `8px solid ${C.accent}`, background: "#fff", boxSizing: "border-box", ...row, paddingLeft: 48, ...big(60) }}>{typed(T[i], n)}<span style={{ color: C.accent }}>{f % 8 < 5 ? "▌" : ""}</span></div>
      </div>
    </div>
  );
};
/** Kim đồng hồ "làm được tới đâu?" quét qua các việc, không dừng. 940×760. */
export const HowFar: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), L: [string, IconName][] = [["Viết", "file"], ["Vẽ", "image"], ["Nhạc", "music"], ["Phim", "film"], ["Game", "gamepad"]], v = (Math.sin((f - at) / 5) + Math.sin((f - at) / 3.1) * 0.35) / 1.35, h = Math.round((v + 1) * 2);
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <svg width={940} height={600} viewBox="0 0 940 600" style={{ position: "absolute" }}><path d="M110 540A360 360 0 0 1 830 540" fill="none" stroke="#3A302B" strokeWidth={120} /><path d="M110 540A360 360 0 0 1 830 540" fill="none" stroke={C.accent} strokeWidth={14} strokeDasharray="10 34" /><g transform={`rotate(${v * 80} 470 540)`}><path d="M448 540L470 230L492 540Z" fill="#fff" /></g><circle cx={470} cy={540} r={52} fill={C.accent} /></svg>
      {L.map(([t, i], k) => { const a = Math.PI - (k / 4) * Math.PI, on = k === h; return <div key={t} style={{ ...abs(470 + Math.cos(a) * 365 - 85, 530 - Math.sin(a) * 380 - 80, 170, 160), ...(on ? clay(GOLD, 44) : cream(44)), ...col, gap: 4, scale: on ? "1.15" : "1", zIndex: on ? 3 : 1 }}><Ico i={i} s={80} c={on ? INK : C.accentDeep} /><div style={big(42)}>{t}</div></div>; })}
      <Bar x={20} y={620} w={900} h={140} f={f} at={at + 4} size={78} c={INK}>LÀM ĐƯỢC TỚI ĐÂU?</Bar>
    </div>
  );
};
/** Gõ đại → gửi → rơi ra thẻ xám, đóng dấu NHẠT NHẼO. 940×760. */
export const BlandOut: React.FC<{ at: number; send: number; stamp: number }> = ({ at, send, stamp }) => {
  const f = useCurrentFrame(), S = f >= send, j = f >= stamp ? Math.sin((f - stamp) * 2.2) * 12 * Math.exp(-(f - stamp) / 6) : 0;
  return (
    <div style={{ position: "relative", width: 940, height: 760, translate: `${j}px 0` }}>
      <div style={{ ...abs(0, 0, 940, 140), ...clay(C.accent, 56), ...row, paddingLeft: 44, boxSizing: "border-box", ...big(60, "#fff") }}>{typed("làm cái gì hay hay đi", (f - at) * 0.95)}{f % 8 < 5 ? "▌" : ""}<div style={{ ...abs(808, 20, 100, 100), borderRadius: 50, background: "#fff", ...mid, scale: S && f < send + 5 ? "0.8" : "1" }}><Ico i="share" s={62} c={C.accentDeep} w={3} /></div></div>
      {[0, 1, 2, 3, 4, 5].map((k) => { const s = send + 3 + k * 3, u = clamp01((f - s) / 8); return f < s ? <div key={k} style={{ ...abs((k % 3) * 320, 180 + Math.floor(k / 3) * 290, 300, 265), borderRadius: 40, border: "6px dashed #6D615A", boxSizing: "border-box", opacity: 0.5 + 0.4 * Math.sin(f / 3 + k) }} /> : <div key={k} style={{ ...abs((k % 3) * 320, 180 + Math.floor(k / 3) * 290 - (1 - u * u) * 500, 300, 265), borderRadius: 40, background: "#BDB6B0", ...col, gap: 20, rotate: `${Math.sin(f / 9 + k) * 2.5}deg` }}><div style={{ width: 110, height: 110, borderRadius: 55, background: "#D8D2CD" }} /><div style={{ width: 190, height: 26, borderRadius: 13, background: "#D8D2CD" }} /><div style={{ width: 130, height: 26, borderRadius: 13, background: "#D8D2CD" }} /></div>; })}
      <Bar x={50} y={380} w={840} h={180} f={f} at={stamp} size={124} tilt={-5}>NHẠT NHẼO</Bar>
    </div>
  );
};

// ───────────── thiếu ví dụ, kho ─────────────
/** Đống công cụ bị gạt đi, một bức ví dụ hạ xuống sáng đèn. 960×800. */
export const ToolVsExample: React.FC<{ no: number; ex: number; label?: string; children?: React.ReactNode }> = ({ no, ex, label = "MỘT VÍ DỤ ĐỂ NHÌN", children }) => {
  const f = useCurrentFrame(), N = f >= no, E = f >= ex, I: IconName[] = ["wrench", "scissors", "camera", "mic", "code", "image", "music", "film"], g = E ? popIn(f, ex, 11) : 0;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {I.map((i, k) => { const a = k * 0.785 + f / 14, u = E ? clamp01((f - ex) / 10) : 0, R = 1 + u * 1.7; return u >= 1 ? null : <div key={i} style={{ ...abs(480 + Math.cos(a) * 350 * R - 80, 320 + Math.sin(a) * 230 * R - 80, 160, 160), ...(N ? { borderRadius: 44, background: "#CFC5BD" } : clay([C.accent, BLUE, GOLD, CHARGE][k % 4], 44)), ...mid, opacity: 1 - u, rotate: `${Math.sin(f / 4 + k) * 9}deg` }}><Ico i={i} s={100} c={N ? "#A3968D" : "#fff"} /></div>; })}
      {!E && <div style={{ ...abs(330, 170, 300, 300), borderRadius: 150, background: N ? LOW : INK, ...mid, scale: String(N ? popIn(f, no, 8) : 1 + 0.05 * Math.sin(f / 3)) }}>{N ? <X s={190} /> : <div style={big(70, "#fff")}>Công cụ</div>}</div>}
      {E && <><div style={{ ...abs(150, 90 - (1 - g) * 500, 660, 500), ...clay(GOLD, 40), rotate: `${Math.sin(f / 8) * 2.5}deg` }}><div style={{ ...abs(30, 30, 600, 440), borderRadius: 24, overflow: "hidden" }}>{children ?? <Art i={7} w={600} h={440} />}</div></div>{!children && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(120 + k * 170, 60 + ((k * 173) % 420), 60, 60), scale: String(0.5 + 0.6 * Math.abs(Math.sin(f / 5 + k * 1.4))), rotate: `${f * 4}deg` }}><Ico i="spark" s={60} c="#fff" fill="#fff" /></div>)}</>}
      {!E && <Bar y={655} h={140} f={f} at={no} size={76}>KHÔNG PHẢI CÔNG CỤ</Bar>}<Bar y={655} h={140} f={f} at={ex} size={76} c={C.accentDeep}><Ico i="eye" s={92} />{label}</Bar>
    </div>
  );
};
/** Cửa kho mở ra, tên kho bật lên. 960×800. */
export const VaultOpen: React.FC<{ logo: string; open: number; git: number; name: number; title: string; size?: number; by?: [number, string] }> = ({ logo, open, git, name, title, size = 82, by }) => {
  const f = useCurrentFrame(), o = popIn(f, name - 4, 15) * (f >= name - 4 ? 1 : 0);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 470), borderRadius: 50, background: "#1B1513", overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
        {Array.from({ length: 15 }, (_, k) => <div key={k} style={{ ...abs(18 + (k % 5) * 186, 18 + Math.floor(k / 5) * 148, 180, 138), borderRadius: 18, overflow: "hidden" }}><Art i={k * 3 + 1} w={180} h={138} /></div>)}
        {[0, 1].map((k) => <div key={k} style={{ ...abs(k * 480 + (k ? 1 : -1) * o * 420, 0, 480, 470), ...metal(0), borderRadius: 0 }}><div style={{ ...abs(k ? 30 : 410, 170, 40, 130), borderRadius: 20, background: GOLD }} />{[60, 370].map((y) => <div key={y} style={{ ...abs(k ? 130 : 50, y, 300, 26), borderRadius: 13, background: "#5A4D46" }} />)}</div>)}
        <div style={{ ...abs(355, 110, 250, 250), ...cream(125), ...mid, scale: String((f >= git ? popIn(f, git, 9) : 0.55 + 0.04 * Math.sin(f / 2)) * (1 - o * 0.999)) }}>{f >= git ? <Logo src={logo} s={180} /> : <Ico i="lock" s={150} c={C.accentDeep} />}</div>
      </div>
      {f < name && <Bar x={80} y={515} w={800} h={150} f={f} at={open} size={80} c={CHARGE}><Ico i="folder" s={92} w={2.800} />KHO CÔNG KHAI</Bar>}<Bar y={515} h={170} f={f} at={name} size={size} c={C.accent}>{title}</Bar>{by && <Bar x={180} y={690} w={600} h={100} f={f} at={by[0]} size={52} c={INK}>{by[1]}</Bar>}
    </div>
  );
};

// ───────────── 9 nhóm ─────────────
export const GROUPS: [string, IconName, string][] = [["Cảnh 3D", "cube", "#3E8F60"], ["Game", "gamepad", "#3F5FB0"], ["Hoạt hình", "film", "#2F7391"], ["Chỉnh video", "scissors", C.accent], ["Vật lý", "disk", "#B9791E"], ["Bổ dọc", "wrench", "#8A5A44"], ["Mô phỏng", "code", "#56627D"], ["Web", "layers", "#B5582F"], ["Vector", "image", PURPLE]];
/** Khung một nhóm: số thứ tự, tên, 9 chấm tiến độ, demo bên trong (920×520). */
const Group: React.FC<{ n: number; title: string; children: React.ReactNode }> = ({ n, title, children }) => {
  const g = GROUPS[n];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 150), ...clay(g[2], 50), ...row, gap: 30, paddingLeft: 24, boxSizing: "border-box", ...big(title.length > 20 ? 58 : 72, "#fff") }}><div style={{ width: 106, height: 106, borderRadius: 53, background: "#fff", ...mid, ...big(84, g[2]) }}>{n + 1}</div>{title}</div>
      <div style={{ ...abs(0, 172, 960, 548), borderRadius: 50, overflow: "hidden", background: "#1B1513", boxShadow: "0 24px 50px rgba(0,0,0,0.35)" }}>{children}</div>
      <div style={{ ...abs(0, 740, 960, 50), ...mid, gap: 20 }}>{GROUPS.map((h, k) => <div key={k} style={{ width: k === n ? 130 : 54, height: 34, borderRadius: 17, background: k <= n ? h[2] : "#B8ABA1", opacity: k <= n ? 1 : 0.45 }} />)}</div>
    </div>
  );
};
/** Bảng 9 nhóm bật lên. 960×800. */
export const NineGroups: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {GROUPS.map((g, k) => { const s = 3 + k * ((at - 4) / 8); return <div key={k} style={{ ...abs((k % 3) * 327, Math.floor(k / 3) * 218, 306, 200), ...clay(g[2], 46), ...col, gap: 10, scale: String(pop(f, s, 9)), rotate: `${Math.sin(f / 5 + k) * 2.5}deg` }}><Ico i={g[1]} s={92} /><div style={big(50, "#fff")}>{g[0]}</div></div>; })}
      <Bar y={665} h={130} f={f} at={at - 2} size={88} c={INK}>CHIA THÀNH 9 NHÓM</Bar>
    </div>
  );
};
const G1: React.FC = () => { // sóng nhạc, đầu đọc, nốt được nhận ra
  const f = useCurrentFrame(), px = 60 + ((f * 9) % 840);
  return <svg width={960} height={548}><rect width={960} height={548} fill="#241A3D" />{Array.from({ length: 48 }, (_, k) => { const x = 54 + k * 18, h = 40 + 190 * Math.abs(Math.sin(k * 0.9) * Math.cos(k * 0.37)) * (0.75 + 0.25 * Math.sin(f / 3 + k)); return <rect key={k} x={x} y={190 - h / 2} width={11} height={h} rx={5} fill={x < px ? "#F3A6C8" : "#6B55A0"} />; })}<rect x={px} y={40} width={8} height={300} rx={4} fill="#fff" />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M50 ${390 + k * 28}H910`} stroke="#5C4A8C" strokeWidth={4} />)}{[2, 0, 3, 1, 4, 2, 0, 3].map((n, k) => { const x = 110 + k * 104, on = x < px; return <g key={k} transform={`translate(${x} ${390 + n * 28}) scale(${on ? 1.25 : 0.9})`} opacity={on ? 1 : 0.3}><ellipse rx={20} ry={15} fill={GOLD} transform="rotate(-18)" /><path d="M18 -4V-74q26 10 22 36" stroke={GOLD} strokeWidth={7} fill="none" /></g>; })}</svg>;
};
const G2: React.FC = () => { // nhân vật chạy nhảy có vệt mờ, dải khung khoá bên dưới
  const f = useCurrentFrame(), X0 = (v: number) => 120 + ((v * 13) % 720), Y = (v: number) => 300 - Math.abs(Math.sin(v / 5)) * 170, who = (v: number, o: number) => <g key={o} opacity={o} transform={`translate(${X0(v)} ${Y(v)}) scale(${1 + 0.1 * Math.cos(v / 2.5)} ${1 - 0.14 * Math.cos(v / 2.5)})`}><circle r={66} fill={C.accent} /><circle cx={-16} cy={-12} r={12} fill="#fff" /><circle cx={30} cy={-12} r={12} fill="#fff" /><circle cx={-12} cy={-12} r={6} fill={INK} /><circle cx={34} cy={-12} r={6} fill={INK} /><path d="M-10 20q20 22 42 0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M-26 60l${Math.sin(v / 2) * 26 - 6} 40M26 60l${-Math.sin(v / 2) * 26 + 6} 40`} stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>;
  return <svg width={960} height={548}><rect width={960} height={548} fill="#7FC1E8" /><circle cx={820} cy={90} r={50} fill="#FFE08A" />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={((k * 340 - f * 6) % 1360 + 1360) % 1360 - 180} cy={420} rx={250} ry={110} fill={k % 2 ? "#5FA36B" : "#4C9159"} />)}<rect y={396} width={960} height={152} fill="#1F2C36" />{[9, 6, 3].map((d, k) => X0(f - d) < X0(f) ? who(f - d, 0.14 + k * 0.12) : null)}{who(f, 1)}
    {[0, 1].map((r) => <g key={r}><rect x={40} y={424 + r * 56} width={880} height={36} rx={18} fill="#33444F" />{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-13} y={-13} width={26} height={26} rx={5} fill={[GOLD, C.accent][r]} transform={`translate(${110 + k * 148 + r * 46} ${442 + r * 56}) rotate(45) scale(${Math.abs(X0(f) - (110 + k * 148 + r * 46)) < 50 ? 1.4 : 1})`} />)}</g>)}<rect x={X0(f) - 4} y={408} width={8} height={124} rx={4} fill="#fff" /></svg>;
};
const G3: React.FC = () => { // kéo cắt dải phim thành 3 cảnh có nhãn
  const f = useCurrentFrame(), c = Math.min(2, Math.floor(Math.max(0, f - 8) / 12)), e = (k: number) => (c >= k ? popIn(f, 8 + k * 12, 10) : 0) * 26, X0 = [20, 330, 640], x = track(f, [[0, 200], [20, 322], [30, 420], [32, 632], [44, 632], [60, 760]]);
  return <>{[0, 1, 2].map((k) => <div key={k} style={{ ...abs(X0[k] + (k === 0 ? -0.3 : k === 2 ? 0.3 : 0) * e(k || 1), 60, 300 - (e(Math.min(2, k + 1)) ? 12 : -10), 250), borderRadius: 24, overflow: "hidden", border: `10px solid ${c > k || c === 2 ? CHARGE : "#3A302B"}`, boxSizing: "border-box" }}><Art i={[1, 4, 7][k]} w={300} h={240} /></div>)}
    {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(X0[k], 335, 300, 84), ...(c >= k ? clay([C.accent, BLUE, GOLD][k], 32) : { background: "#3A302B", borderRadius: 32 }), ...mid, ...big(50, "#fff"), scale: String(c >= k ? 0.8 + 0.2 * popIn(f, 8 + k * 12, 7) : 1) }}>Cảnh {k + 1}</div>)}
    <div style={{ ...abs(20, 448, 920, 64), borderRadius: 32, background: "#3A302B" }}>{Array.from({ length: 30 }, (_, k) => <div key={k} style={{ ...abs(20 + k * 30, 32 - (8 + 18 * rnd(k)), 14, 16 + 36 * rnd(k)), borderRadius: 7, background: "#8C7F77" }} />)}<div style={{ ...abs((f * 11) % 900, -12, 10, 88), borderRadius: 5, background: "#fff" }} /></div>
    <div style={{ ...abs(x - 75, 20, 150, 150), borderRadius: 75, background: "#fff", ...mid, rotate: `${90 + Math.sin(f / 1.6) * 12}deg`, boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}><Ico i="scissors" s={100} c={C.accentDeep} w={2.800} /></div></>;
};
const G4: React.FC = () => { // ngôi nhà ráp dần
  const f = useCurrentFrame(), D = (k: number) => (1 - popIn(f, 2 + k * 5, 13)) * 45, yaw = 28 + f * 1.1 - 20;
  const P: Ext[] = [{ o: [0, 0, 0], poly: rect(54, 42, 6), d: 3, c: "#6CC48D" }, { o: [0, 0, 3 + D(1)], poly: rect(30, 22, 1), d: 14, c: "#F3E9E1" }, { o: [0, 0, 17 + D(2)], poly: rect(36, 28, 1), d: 2.5, c: C.accent }, { o: [-18, 0, 19.5 + D(3)], u: [0, 1, 0], v: [0, 0, 1], poly: [[-14, 0], [14, 0], [0, 15]], d: 36, c: C.accent }];
  return <><svg width={960} height={548} style={{ position: "absolute" }}>{Array.from({ length: 24 }, (_, k) => <path key={k} d={`M${k * 48 - 60} 548L${280 + k * 18} 0M0 ${k * k * 2.2}H960`} stroke="#3A302B" strokeWidth={3} />)}</svg><div style={abs(0, 0, 960, 548)}><Solid parts={f < 12 ? P.slice(0, 3) : P} w={960} h={548} k={9} yaw={yaw} pitch={32} cy={370} /></div></>;
};
const G5: React.FC = () => { // thế giới khối, nhân vật nhảy từng ô
  const f = useCurrentFrame(), W: [number, number][] = [[-2, 1], [-1, 1], [0, 1], [0, 0], [1, 0], [2, 0], [2, -1], [1, -1]], n = Math.floor(f / 8), u = (f % 8) / 8, a = W[n % 8], b = W[(n + 1) % 8], px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u, P: Ext[] = [];
  for (let y = -2; y <= 2; y++) for (let x = -3; x <= 3; x++) { const h = W.some((w) => w[0] === x && w[1] === y); P.push({ o: [x * 9, y * 9, 0], poly: rect(8.6, 8.6, 1), d: h ? 5 : 5 + 5 * rnd(x * 7 + y * 31 + 90) + Math.sin(f / 6 + x + y) * 1.2, c: h ? GOLD : ["#4C9159", "#5FA36B", "#3F7FB0"][Math.abs(x * 3 + y) % 3] }); if (y === Math.round(py) && x === Math.round(px)) P.push(cubeAt(px * 9, py * 9, 5 + Math.sin(u * 3.14) * 8, 5.5, C.accent)); }
  return <><div style={{ ...abs(0, 0, 960, 548), background: "linear-gradient(#2B3F75,#5A74B8)" }} /><div style={abs(0, 0, 960, 548)}><Solid parts={P} w={960} h={548} k={12.6} yaw={12} pitch={42} cy={310} /></div><div style={{ ...abs(28, 24, 250, 84), ...clay(INK, 36), ...mid, gap: 14, ...big(50, "#fff") }}><Ico i="heart" s={54} c={LOW} fill={LOW} /><Ico i="heart" s={54} c={LOW} fill={LOW} /><Ico i="heart" s={54} c={LOW} fill={LOW} /></div></>;
};
const G6: React.FC = () => { // hệ hành tinh + con lắc + đồ thị
  const f = useCurrentFrame(), a = Math.sin(f / 7) * 0.9;
  return <svg width={960} height={548}><rect width={960} height={548} fill="#141A26" />{Array.from({ length: 40 }, (_, k) => <circle key={k} cx={rnd(k) * 600} cy={rnd(k + 50) * 548} r={2 + rnd(k + 9) * 3} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 9 + k))} />)}<circle cx={300} cy={274} r={54} fill={GOLD} />{[110, 180, 250].map((r, k) => { const t = f / (7 + k * 5) + k * 2; return <g key={r}><ellipse cx={300} cy={274} rx={r * 1.12} ry={r * 0.9} fill="none" stroke="#3C485F" strokeWidth={4} /><circle cx={300 + Math.cos(t) * r * 1.12} cy={274 + Math.sin(t) * r * 0.9} r={[18, 28, 22][k]} fill={["#7FC1F0", "#E58AA8", CHARGE][k]} /></g>; })}
    <rect x={620} y={24} width={316} height={240} rx={30} fill="#222B3B" /><path d={`M778 44L${778 + Math.sin(a) * 160} ${44 + Math.cos(a) * 160}`} stroke="#fff" strokeWidth={8} /><circle cx={778 + Math.sin(a) * 160} cy={44 + Math.cos(a) * 160} r={28} fill={C.accent} /><rect x={620} y={284} width={316} height={240} rx={30} fill="#222B3B" /><path d={"M" + Array.from({ length: 40 }, (_, k) => `${636 + k * 7.2} ${404 - Math.sin((f - 39 + k) / 7) * 80}`).join("L")} fill="none" stroke={C.accent} strokeWidth={9} strokeLinecap="round" /></svg>;
};
const G7: React.FC = () => { // kéo thả từng khối vào màn hình
  const f = useCurrentFrame(), B: [number, number, number, number, string][] = [[300, 40, 360, 70, INK], [300, 124, 360, 150, C.accent], [300, 288, 172, 110, BLUE], [488, 288, 172, 110, GOLD], [300, 412, 360, 84, CHARGE]], n = Math.min(4, Math.floor(f / 8)), u = clamp01((f - n * 8) / 7), b = B[n];
  return <><div style={{ ...abs(0, 0, 960, 548), background: "#F3E6DC" }} /><div style={{ ...abs(274, 16, 412, 516), borderRadius: 50, background: "#fff", border: `12px solid ${INK}`, boxSizing: "border-box" }} />
    {[C.accent, BLUE, GOLD, CHARGE, INK].map((c, k) => <div key={k} style={{ ...abs(50, 40 + k * 98, 170, 78), ...clay(c, 24), rotate: `${Math.sin(f / 5 + k) * 3}deg` }} />)}<div style={{ ...abs(740, 40, 180, 180), borderRadius: 90, background: `conic-gradient(from ${f * 5}deg,${C.accent},${GOLD},${CHARGE},${BLUE},${PURPLE},${C.accent})` }} />{[0, 1, 2].map((k) => <div key={k} style={{ ...abs(740, 260 + k * 88, 180, 30), borderRadius: 15, background: "#D9CEC6" }}><div style={{ ...abs(70 + Math.sin(f / 7 + k * 2) * 65, -10, 50, 50), borderRadius: 25, background: C.accentDeep }} /></div>)}
    {B.map((q, k) => { if (k > n) return null; const v = k < n ? 1 : u, x = 50 + (q[0] - 50) * v, y = 230 + (q[1] - 230) * v; return <div key={k} style={{ ...abs(x, y, q[2], q[3]), ...clay(q[4], 24), boxShadow: v < 1 ? "0 24px 40px rgba(0,0,0,0.4)" : "none", rotate: `${(1 - v) * -12}deg`, zIndex: v < 1 ? 3 : 1 }} />; })}<div style={{ position: "absolute", left: 50 + (b[0] - 50) * u + b[2] - 50, top: 230 + (b[1] - 230) * u + b[3] - 30, zIndex: 5 }}><Cursor size={110} /></div></>;
};
const G8: React.FC = () => { // cọ vẽ dần bức tranh
  const f = useCurrentFrame(), v = clamp01(f / 42), x = 60 + v * 840, L: [string, string, number][] = [["M-20 130Q240 60 480 130T980 110", "#F0976B", 190], ["M-20 300Q200 180 420 290T980 250", PURPLE, 180], ["M-20 430Q260 330 520 430T980 400", "#4C3B82", 170], ["M-20 540Q260 470 520 530T980 510", "#2A2149", 120]];
  return <><svg width={960} height={548} style={abs(0, 0, 960, 548)}><rect width={960} height={548} fill="#FBF3EA" />{L.map(([d, c, w], k) => <path key={k} d={d} fill="none" stroke={c} strokeWidth={w} pathLength={100} strokeDasharray={`${clamp01(v * 1.5 - k * 0.14) * 106} 300`} />)}<circle cx={690} cy={150} r={70 * popIn(f, 18, 10) * (f >= 18 ? 1 : 0)} fill="#FFE08A" />{f > 26 && [0, 1, 2, 3].map((k) => <path key={k} d={`M${180 + k * 90 + f} ${120 + (k % 2) * 46}q16 ${-16 - Math.sin(f / 3 + k) * 12} 32 0q16 ${-16 - Math.sin(f / 3 + k) * 12} 32 0`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />)}</svg>
    <svg width={220} height={220} viewBox="0 0 100 100" style={{ position: "absolute", left: x - 20, top: 290 + Math.sin(f / 2.5) * 130 - 190, rotate: `${Math.sin(f / 3) * 10}deg` }}><path d="M92 4L40 54l10 10L98 12z" fill="#B5582F" /><path d="M40 54L26 62q-10 6-16 30 24-4 32-16l8-12z" fill={[C.accent, PURPLE, GOLD][Math.floor(f / 12) % 3]} /></svg></>;
};
const G9: React.FC = () => { // ba chất liệu rơi xuống: thuỷ tinh, kim loại, thạch
  const f = useCurrentFrame();
  return <svg width={960} height={548}><defs><radialGradient id="gm" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#AEB8C2" /><stop offset="1" stopColor="#4A545E" /></radialGradient><radialGradient id="gg" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#8FD3F5" stopOpacity="0.35" /><stop offset="1" stopColor="#CDEFFF" stopOpacity="0.8" /></radialGradient></defs><rect width={960} height={548} fill="#2A211D" /><rect y={440} width={960} height={108} fill="#4A3A32" />{Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${k * 110 - 70} 548L${240 + k * 50} 440`} stroke="#3A2D27" strokeWidth={5} />)}
    {([["gg", 0.92, "Thủy tinh"], ["gm", 0.35, "Kim loại"], ["", 0.8, "Thạch"]] as [string, number, string][]).map(([g, e, n], k) => { const P = 15, t = Math.max(0, f - k * 2), m = Math.floor(t / P), u = (t % P) / P, h = 290 * e ** m * 4 * u * (1 - u) + (m === 0 ? (1 - u) * 130 : 0), q = k === 2 ? 0.34 * Math.exp(-((t % P) / 5)) * Math.cos(t * 1.1) * (m ? 1 : 0) : 0, x = 180 + k * 300; return <g key={n}><ellipse cx={x} cy={446} rx={92 - h / 6} ry={12} fill="rgba(0,0,0,0.45)" /><g transform={`translate(${x} ${440 - h}) scale(${1 + q} ${1 - q})`}>{k === 2 ? <><rect x={-84} y={-150} width={168} height={150} rx={46} fill="#E5588A" opacity={0.86} /><rect x={-60} y={-132} width={56} height={30} rx={15} fill="#fff" opacity={0.6} /></> : <circle cy={-84} r={84} fill={`url(#${g})`} stroke={k ? "none" : "#CDEFFF"} strokeWidth={5} />}</g><text x={x} y={514} textAnchor="middle" style={{ ...big(44), fill: "#fff" }}>{n}</text></g>; })}</svg>;
};
const G10: React.FC = () => { // động cơ bổ dọc: vỏ tách đôi, piston và trục khuỷu quay
  const f = useCurrentFrame(), o = popIn(f, 5, 14) * (f >= 5 ? 1 : 0), E = (x: number, ph: number) => { const a = f / 3.2 + ph, cx = Math.cos(a) * 52, cy = 408 + Math.sin(a) * 52, py = cy - Math.sqrt(210 * 210 - cx * cx); return <g key={x} transform={`translate(${x} 0)`}><rect x={-92} y={56} width={184} height={250} rx={18} fill="#1B1513" stroke="#8C98A3" strokeWidth={14} /><rect x={-78} y={70} width={156} height={Math.max(0, py - 96)} fill={Math.sin(a) < -0.6 ? "#F0764E" : "#5A3A2E"} /><rect x={-76} y={py - 42} width={152} height={92} rx={16} fill="#C9D1D8" />{[-26, -8].map((d) => <rect key={d} x={-76} y={py + d} width={152} height={8} fill="#77828C" />)}<path d={`M0 ${py + 14}L${cx} ${cy}`} stroke={GOLD} strokeWidth={30} strokeLinecap="round" /><circle cy={408} r={84} fill="#56616B" /><circle cx={cx} cy={cy} r={24} fill={GOLD} /><circle cy={408} r={22} fill="#fff" /></g>; };
  return <svg width={960} height={548}><rect width={960} height={548} fill="#241C19" /><rect x={110} y={388} width={740} height={40} rx={20} fill="#77828C" />{E(260, 0)}{E(480, 2.1)}{E(700, 4.2)}{[0, 1].map((k) => <g key={k} transform={`translate(${(k ? 1 : -1) * o * 430} 0)`}><path d={k ? "M480 24h330q40 0 40 40v420q0 40-40 40H480z" : "M480 24H150q-40 0-40 40v420q0 40 40 40h330z"} fill={C.accent} /><path d={k ? "M540 90h240M540 160h240M540 230h240" : "M180 90h240M180 160h240M180 230h240"} stroke={C.accentDeep} strokeWidth={22} strokeLinecap="round" /></g>)}</svg>;
};
const G11: React.FC = () => { // bút vector kéo từng nút, tô màu dần
  const f = useCurrentFrame(), v = clamp01(f / 30), N: [number, number][] = [[480, 60], [600, 210], [600, 380], [690, 470], [540, 450], [480, 500], [420, 450], [270, 470], [360, 380], [360, 210]], i = Math.min(9, Math.floor(v * 10)), a = N[i], b = N[(i + 1) % 10], u = (v * 10) % 1, px = v >= 1 ? 480 : a[0] + (b[0] - a[0]) * u, py = v >= 1 ? 60 : a[1] + (b[1] - a[1]) * u, d = "M480 60C560 110 600 160 600 210V380L690 470L540 450Q480 540 420 450L270 470L360 380V210C360 160 400 110 480 60Z";
  return <><svg width={960} height={548} style={abs(0, 0, 960, 548)}><rect width={960} height={548} fill="#F6F1FB" />{Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 52} 0V548M0 ${k * 52}H960`} stroke="#E2D8EE" strokeWidth={2} />)}<g transform={v >= 1 ? `translate(0 ${Math.sin(f / 4) * 10})` : undefined}>{v >= 1 && <path d={`M430 480Q480 ${600 + Math.sin(f) * 40} 530 480Z`} fill={GOLD} />}<path d={d} fill={PURPLE} opacity={clamp01((f - 24) / 8)} /><circle cx={480} cy={230} r={54} fill="#CDEFFF" stroke={INK} strokeWidth={10} opacity={clamp01((f - 29) / 5)} /><path d={d} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" pathLength={100} strokeDasharray={`${v * 101} 200`} />{N.map(([x, y], k) => k <= i && <g key={k}><path d={`M${x - 54} ${y + 16}L${x + 54} ${y - 16}`} stroke={BLUE} strokeWidth={4} /><circle cx={x - 54} cy={y + 16} r={9} fill={BLUE} /><circle cx={x + 54} cy={y - 16} r={9} fill={BLUE} /><rect x={x - 13} y={y - 13} width={26} height={26} fill="#fff" stroke={BLUE} strokeWidth={6} /></g>)}</g></svg>{v < 1 && <div style={{ position: "absolute", left: px - 8, top: py - 8 }}><Cursor size={110} /></div>}{[PURPLE, GOLD, BLUE, CHARGE].map((c, k) => <div key={c} style={{ ...abs(40, 60 + k * 110, 84, 84), ...clay(c, 26), scale: String(1 + 0.08 * Math.sin(f / 3 + k)) }} />)}</>;
};
const DEMOS = [G4, G5, G2, G3, G9, G10, G6, G7, G11];
/** Hai demo để dành: sóng nhạc, cọ vẽ tranh (chưa gắn vào GROUPS). */
export const EXTRA_DEMOS = [G1, G8];
/** 2–3 nhóm xếp hàng, mỗi hàng một demo nhỏ bật lên theo lời. 960×800. */
export const GroupRows: React.FC<{ items: { n: number; title: [string, string]; at: number }[] }> = ({ items }) => {
  const f = useCurrentFrame(), m = items.length, H = (800 - (m - 1) * 20) / m, W = m > 2 ? 500 : 590, k = Math.max(W / 960, H / 548);
  return <div style={{ position: "relative", width: 960, height: 800 }}>{items.map(({ n, title, at }, i) => { const D = DEMOS[n], g = GROUPS[n], on = f >= at; return <div key={n} style={{ ...abs(0, i * (H + 20), 960, H), ...(on ? clay(g[2], 46) : { borderRadius: 46, border: "7px dashed #B8ABA1", boxSizing: "border-box" }), scale: String(on ? 0.85 + 0.15 * popIn(f, at, 8) : 0.97) }}>{on ? <><div style={{ ...abs(16, 16, W, H - 32), borderRadius: 34, overflow: "hidden", background: "#1B1513" }}><div style={{ ...abs((W - 960) / 2, (H - 32 - 548) / 2, 960, 548), scale: String(k) }}><Shift at={at}><D /></Shift></div></div><div style={{ ...abs(W + 30, 0, 920 - W, H), display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}><div style={{ width: 84, height: 84, borderRadius: 42, background: "#fff", ...mid, ...big(62, g[2]) }}>{n + 1}</div><div style={{ ...big(56, "#fff"), lineHeight: 1.12 }}>{title[0]}<br />{title[1]}</div></div></> : <div style={{ ...abs(0, 0, 946, H - 14), ...mid }}><Ico i={g[1]} s={110} c="#B8ABA1" /></div>}</div>; })}</div>;
};
/** Một nhóm trong 9 nhóm. `n` 0-based; demo tính giờ từ `at`. */
export const GroupDemo: React.FC<{ n: number; title: string; at: number }> = ({ n, title, at }) => { const D = DEMOS[n], f = useCurrentFrame(); return f < at ? <Group n={n} title={title}><div /></Group> : <Group n={n} title={title}><Shift at={at}><D /></Shift></Group>; };
const Shift: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => <Sequence from={at} layout="none">{children}</Sequence>;

// ───────────── một mục, câu lệnh ─────────────
/** Thẻ một mục ráp dần: mô tả, ảnh xem thử, link bài gốc. 960×800. */
export const EntryCard: React.FC<{ desc: number; media: number; link: number; x: string }> = ({ desc, media, link, x }) => {
  const f = useCurrentFrame(), M = f >= media, K = f >= link;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 795), ...metal(56) }} />
      <div style={{ ...abs(34, 30, 892, 150), ...cream(40), ...row, gap: 26, paddingLeft: 30, boxSizing: "border-box", scale: String(f >= desc ? 0.85 + 0.15 * popIn(f, desc, 7) : 0.95), opacity: f >= desc ? 1 : 0.35 }}><Ico i="file" s={92} c={C.accentDeep} /><div><div style={big(54)}>Mô tả ngắn</div><div style={{ display: "flex", gap: 12, marginTop: 12 }}>{[200, 130, 240].map((w, k) => <div key={k} style={{ width: f >= desc ? w * clamp01((f - desc - k * 4) / 8) : w, height: 22, borderRadius: 11, background: "#CDBFB5" }} />)}</div></div></div>
      <div style={{ ...abs(34, 205, 892, 400), borderRadius: 40, overflow: "hidden", background: "#3A302B", boxShadow: M ? `0 0 0 9px ${C.accent}` : undefined }}>{M ? <><Art i={1 + Math.floor((f - media) / 22) * 3} w={892} h={400} /><div style={{ ...abs(371, 125, 150, 150), borderRadius: 75, background: "rgba(255,255,255,0.92)", ...mid, scale: String(popIn(f, media, 8)) }}><svg width={80} height={80} viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill={C.accentDeep} /></svg></div><div style={{ ...abs(24, 320, 844, 56), ...row }}><div style={{ width: "100%", height: 16, borderRadius: 8, background: "rgba(255,255,255,0.4)" }}><div style={{ width: `${((f - media) * 2.2) % 100}%`, height: 16, borderRadius: 8, background: C.accent }} /></div></div></> : <div style={{ ...abs(0, 0, 892, 400), ...mid, gap: 40, opacity: 0.5 + 0.3 * Math.sin(f / 4) }}><Ico i="image" s={140} c="#8C7F77" /><Ico i="film" s={140} c="#8C7F77" /></div>}</div>
      <div style={{ ...abs(34, 630, 892, 135), ...(K ? cream(44) : { borderRadius: 44, background: "#4A3E38" }), ...mid, gap: 28, ...big(62, K ? INK : "#8C7F77"), scale: String(K ? 0.85 + 0.15 * popIn(f, link, 7) : 0.96) }}>{K ? <Logo src={x} s={74} /> : <Ico i="link" s={74} c="#8C7F77" />}Link bài gốc<Ico i="link" s={K ? 74 : 1} c={C.accentDeep} /></div>
      {K && <div style={{ position: "absolute", left: 760 + Math.max(0, 8 - (f - link)) * 30, top: 700 + Math.max(0, 8 - (f - link)) * 20 }}><Cursor size={120} /></div>}
      <Eg x={790} y={-26} />
    </div>
  );
};

// ───────────── cách dùng kho ─────────────
/** Thẻ đổ xuống ngập màn hình. 960×800. */
export const CardFlood: React.FC<{ stamp: number }> = ({ stamp }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(-60, -20, 1080, 830), overflow: "hidden", maskImage: "linear-gradient(transparent,#000 90px)", WebkitMaskImage: "linear-gradient(transparent,#000 90px)" }}><div style={abs(60, 20, 960, 800)}>{Array.from({ length: 44 }, (_, k) => { const s = k * 0.8 - 6, r = Math.floor(k / 5), y = 640 - r * 84, u = clamp01((f - s) / 8); return f < s ? null : <div key={k} style={{ ...abs(((k * 211) % 790) - 10, y - (1 - u * u) * 900, 230, 160), borderRadius: 20, overflow: "hidden", border: "8px solid #fff", boxSizing: "border-box", rotate: `${(rnd(k) - 0.5) * 44 + Math.sin(f / 4 + k) * 2}deg`, boxShadow: "0 10px 20px rgba(0,0,0,0.35)" }}><Art i={k * 3} w={230} h={160} /></div>; })}</div></div>
      <div style={{ ...abs(360, 60, 240, 240), translate: `${Math.sin(f / 2) * 12}px ${Math.max(0, f - stamp) * 2}px` }}><Bot s={240} mood={f >= stamp ? "dead" : "busy"} /></div>
      <Bar x={60} y={400} w={840} h={200} f={f} at={stamp} size={150} tilt={-4}>SẼ NGỢP</Bar>
    </div>
  );
};
/** Đèn rọi quét 8 ô rồi khoá vào một nhóm. 960×800. */
export const PickOne: React.FC<{ lock: number; own: number; pick?: number }> = ({ lock, own, pick = 1 }) => {
  const f = useCurrentFrame(), L = f >= lock, c = L ? pick : Math.floor(f / 3) % 8;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {GROUPS.map((g, k) => { const on = k === c; if (k > 7) return null; return <div key={k} style={{ ...abs((k % 4) * 245, Math.floor(k / 4) * 315, 225, 295), ...(on ? clay(g[2], 46) : { borderRadius: 46, background: "#3A302B" }), ...col, gap: 16, scale: String(on ? (L ? 1.1 + 0.04 * Math.sin(f / 3) : 1.05) : 0.95), zIndex: on ? 4 : 1, boxShadow: on ? `0 0 0 10px #fff, 0 30px 50px rgba(0,0,0,0.5)` : undefined }}><Ico i={g[1]} s={110} c={on ? "#fff" : "#8C7F77"} /><div style={{ ...big(g[0].length > 9 ? 39 : 44, on ? "#fff" : "#8C7F77") }}>{g[0]}</div></div>; })}
      <Bar y={650} h={145} f={f} at={own} size={60} c={C.accent}><Ico i="check" s={80} w={4} />MỘT NHÓM SÁT VIỆC BẠN</Bar>
    </div>
  );
};
/** Lướt dải mẫu, dừng ở mẫu gần nhất, rồi mở bài gốc xem cách làm. 960×800. */
export const NearSample: React.FC<{ near: number; open: number; how: number }> = ({ near, open, how }) => {
  const f = useCurrentFrame(), N = f >= near, O = f >= open, x = N ? 0 : ((near - f) * 26);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 330), overflow: "hidden" }}>{[-2, -1, 0, 1, 2, 3, 4, 5].map((k) => { const hit = k === 0 && N; return <div key={k} style={{ ...abs(290 + k * 400 - (k < 0 ? 0 : 0) + (x % 400), 24, 380, 280), borderRadius: 36, overflow: "hidden", border: `12px solid ${hit ? CHARGE : "#fff"}`, boxSizing: "border-box", scale: hit ? String(0.85 + 0.15 * popIn(f, near, 7)) : "0.86", opacity: N && !hit ? 0.4 : 1 }}><Art i={4 + (k ? k * 2 + 1 : 0)} w={380} h={280} /></div>; })}</div>
      {O && <div style={{ ...abs(0, 345, 960, 290), ...cream(50), scale: String(0.8 + 0.2 * popIn(f, open, 8)) }}><div style={{ ...abs(34, 24, 600, 80), ...row, gap: 20, ...big(56) }}><Ico i="link" s={72} c={C.accentDeep} />Bài gốc</div>{["Ý tưởng", "Các bước", "Kết quả"].map((t, k) => { const s = how + k * 6, on = f >= s; return <div key={t} style={{ ...abs(28 + k * 306, 126, 292, 134), ...(on ? clay([C.accent, BLUE, CHARGE][k], 38) : { borderRadius: 38, background: "#E2D8D0" }), ...mid, ...big(54, on ? "#fff" : "#B8ABA1"), scale: String(on ? 0.85 + 0.15 * popIn(f, s, 7) : 1) }}>{t}</div>; })}</div>}
      {!O && <div style={{ ...abs(370, 390, 220, 220), translate: `${Math.sin(f / 3) * 30}px 0` }}><Ico i="search" s={220} w={2.200} /></div>}
      <Bar y={655} h={140} f={f} at={open} size={72} c={INK}><Ico i="eye" s={92} />XEM HỌ LÀM RA SAO</Bar>
    </div>
  );
};
/** Game quán phở tự vẽ. Khung 960×600. */
export const PhoGame: React.FC = () => { const f = useCurrentFrame(), jump = Math.abs(Math.sin(f / 7)) * 84; return <svg width={960} height={600}><rect width={960} height={600} fill="#F7C98B" /><rect y={40} width={960} height={110} fill={LOW} /><text x={480} y={118} textAnchor="middle" style={{ ...big(80), fill: "#fff" }}>QUÁN PHỞ CỦA BẠN</text>{Array.from({ length: 9 }, (_, k) => <circle key={k} cx={60 + k * 105} cy={156} r={36} fill={k % 2 ? LOW : "#fff"} />)}<rect y={470} width={960} height={130} fill="#8C4A2B" />{[0, 1, 2].map((k) => { const x = ((k * 360 - f * 10) % 1080 + 1080) % 1080 - 100; return <g key={k} transform={`translate(${x} 400)`}><path d="M-70 0h140q-4 62-46 70h-48Q-66 62-70 0z" fill="#fff" stroke={BLUE} strokeWidth={8} />{[-30, 0, 30].map((d) => <path key={d} d={`M${d} -14q${Math.sin(f / 4 + k) * 14} -24 0 -48`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>; })}<g transform={`translate(300 ${392 - jump})`}><circle r={62} fill="#E6B58C" /><path d="M-62 -30h124v-24q0-44-36-44-26-26-52 0-36 0-36 44z" fill="#fff" stroke="#D9CEC6" strokeWidth={5} /><circle cx={-20} r={9} fill={INK} /><circle cx={22} r={9} fill={INK} /><path d="M-18 24q20 18 40 0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g></svg>; };
/** Đổi đề tài: game mẫu biến thành game quán phở của mình. 960×800. */
export const RemakeOwn: React.FC<{ swap: number; stamp: number }> = ({ swap, stamp }) => {
  const f = useCurrentFrame(), S = f >= swap, r = S ? (1 - popIn(f, swap, 12)) * 90 : Math.min(90, Math.max(0, (f - swap + 6) * 15));
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 600), borderRadius: 50, overflow: "hidden", transform: `perspective(1600px) rotateY(${S ? -r : r}deg)`, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>{S ? <PhoGame /> : <Art i={4} w={960} h={600} />}</div>
      <div style={{ ...abs(30, 480, 380, 96), ...clay(S ? CHARGE : INK, 40), ...mid, ...big(56, "#fff") }}>{S ? "Bản của bạn" : "Mẫu gốc"}</div>{S && <Eg x={790} y={170} />}
      <Bar y={640} h={150} f={f} at={stamp} size={62} c={C.accent}>THỬ VỚI ĐỀ TÀI CỦA MÌNH</Bar>
    </div>
  );
};

// ───────────── nhớ 3 điều ─────────────
export const Head: React.FC<{ n: number; t: string; c?: string }> = ({ n, t, c = INK }) => <div style={{ ...abs(0, 0, 960, 120), ...row, gap: 26, ...big(68, c) }}><div style={{ width: 112, height: 112, ...clay(C.accent, 38), ...mid, ...big(84, "#fff") }}>{n}</div>{t}</div>;
/** Mở đầu "nhớ 3 điều": ba lá bài số lật ra. 960×800. */
export const ThreeRules: React.FC<{ at: number; items: [string, IconName][] }> = ({ at, items }) => {
  const f = useCurrentFrame(), L = items.map(([t, i], k): [string, IconName, string] => [t, i, [GOLD, BLUE, CHARGE][k]]);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {L.map(([t, i, c], k) => { const u = popIn(f, 5 + k * 7, 13) * (f >= 5 + k * 7 ? 1 : 0), face = u > 0.5; return <div key={t} style={{ ...abs(k * 325, 60, 310, 470), ...(face ? clay(c, 50) : metal(50)), ...col, gap: 26, transform: `perspective(1200px) rotateY(${(face ? 1 - u : u) * 180}deg) translateY(${Math.sin(f / 4 + k) * 12}px)` }}>{face ? <><div style={{ ...big(160, "#fff"), lineHeight: 1 }}>{k + 1}</div><Ico i={i} s={110} /><div style={big(t.length > 8 ? 50 : 62, "#fff")}>{t}</div></> : <Ico i="warn" s={150} c={GOLD} />}</div>; })}
      <Bar y={600} h={180} f={f} at={at} size={120}>NHỚ 3 ĐIỀU</Bar>
    </div>
  );
};
/** Tuyển chọn: bản nhạt bị gạt, bản đẹp lên kệ; hai dải nhắc ở lại. 960×800. */
export const Curated: React.FC<{ pick: number; say: number }> = ({ pick, say }) => {
  const f = useCurrentFrame(), P = f >= pick;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Head n={1} t="Toàn bản đẹp" />
      {Array.from({ length: 8 }, (_, k) => { const good = k % 3 === 1, u = P && !good ? clamp01((f - pick - k) / 12) : 0, x = (k % 4) * 242, y = 140 + Math.floor(k / 4) * 165; return u >= 1 ? <div key={k} style={{ ...abs(x, y, 226, 150), borderRadius: 26, border: "6px dashed #CDBFB5", boxSizing: "border-box" }} /> : <div key={k} style={{ ...abs(x, y + u * u * 600, 226, 150), borderRadius: 26, overflow: "hidden", opacity: 1 - u, rotate: `${u * (k % 2 ? 50 : -50) + Math.sin(f / 4 + k) * 1.5}deg`, boxShadow: P && good ? `0 0 0 9px ${GOLD}` : undefined }}><Art i={k} w={226} h={150} dull={!good} />{P && good && <div style={{ ...abs(150, 8, 70, 70), borderRadius: 35, background: GOLD, ...mid, scale: String(popIn(f, pick, 8)) }}><Ico i="star" s={48} c="#fff" fill="#fff" /></div>}</div>; })}
      {!P && (() => { const k = Math.floor(f / 5) % 8; return <div style={{ ...abs((k % 4) * 242 - 8, 132 + Math.floor(k / 4) * 165, 242, 166), borderRadius: 34, border: `12px solid ${C.accent}`, boxSizing: "border-box" }}><div style={abs(140, 70, 120, 120)}><Ico i="search" s={120} c={C.accentDeep} w={2.800} /></div></div>; })()}
      <Bar y={490} h={140} f={f} at={pick} size={56} c={GOLD} ink={INK}><Ico i="star" s={76} c={INK} fill={INK} />BẢN ĐẸP ĐƯỢC TUYỂN CHỌN</Bar><Bar y={650} h={145} f={f} at={say} size={66}><Ico i="chat" s={90} w={2.800} />THEO LỜI NGƯỜI ĐĂNG</Bar>
    </div>
  );
};
/** Bên làm kho bán dịch vụ API; vài skill cần bỏ xu. 960×800. */
export const PaidSkill: React.FC<{ sell: number; fee: number }> = ({ sell, fee }) => {
  const f = useCurrentFrame(), S = f >= sell, F = f >= fee;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Head n={2} t="Có phần tốn phí" c="#fff" />
      <div style={{ ...abs(0, 145, 420, 325), ...cream(50), overflow: "hidden" }}><div style={{ ...abs(0, 0, 420, 90), background: "repeating-linear-gradient(90deg,#E07A5F 0 70px,#fff 70px 140px)" }} /><div style={{ ...abs(0, 110, 420, 130), ...mid, gap: 20, scale: String(S ? popIn(f, sell, 9) : 0.8) }}><Ico i="key" s={120} c={C.accentDeep} /><span style={big(96)}>API</span></div><div style={{ ...abs(0, 244, 420, 70), ...mid, ...big(44, OFF) }}>Bên làm kho</div></div>
      {[0, 1, 2, 3].map((k) => { const pay = F && k % 2 === 1; return <div key={k} style={{ ...abs(450 + (k % 2) * 260, 145 + Math.floor(k / 2) * 168, 245, 155), ...(pay ? clay(GOLD, 38) : cream(38)), ...mid, gap: 12, ...big(50), translate: pay ? `0 ${Math.sin(f / 2.5 + k) * 7}px` : undefined, scale: String((f > 4 + k * 3 ? 0.9 + 0.1 * popIn(f, 4 + k * 3, 8) : 0.9) * (S && !F && Math.floor((f - sell) / 7) % 4 === k ? 1.07 : 1)), boxShadow: S && !F && Math.floor((f - sell) / 7) % 4 === k ? `0 0 0 9px ${BLUE}` : undefined }}>{pay ? <div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFE08A", border: "7px solid #B87D22", boxSizing: "border-box", ...mid, ...big(40, "#7A4E10"), transform: `rotateY(${f * 14}deg)` }}>đ</div> : <Ico i="wrench" s={66} c={C.accentDeep} />}skill</div>; })}
      <Bar y={490} h={140} f={f} at={sell} size={72} c={BLUE}><Ico i="key" s={88} w={2.800} />HỌ BÁN DỊCH VỤ API</Bar><Bar y={650} h={145} f={f} at={fee} size={70} c={GOLD} ink={INK}><Ico i="warn" s={92} c={INK} w={2.800} />VÀI SKILL SẼ TỐN PHÍ</Bar>
    </div>
  );
};
/** Tác phẩm có tên người tạo; tải về đăng lại bị chặn. 960×800. */
export const OwnWork: React.FC<{ own: number; no: number }> = ({ own, no }) => {
  const f = useCurrentFrame(), O = f >= own, N = f >= no, u = N ? clamp01((f - no) / 10) : 0;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Head n={3} t="Tác phẩm có chủ" c="#fff" />
      <div style={{ ...abs(0, 145, 520, 325), ...clay(GOLD, 36) }}><div style={{ ...abs(20, 20, 480, 285), borderRadius: 22, overflow: "hidden" }}><Art i={7} w={480} h={285} /></div>{O && <div style={{ ...abs(150, 220, 350, 84), ...cream(34), ...mid, gap: 12, ...big(44), scale: String(popIn(f, own, 8)) }}><Ico i="user" s={60} c={C.accentDeep} />Người tạo</div>}</div>
      <div style={{ ...abs(600, 145, 340, 325), ...cream(44), ...col, gap: 18, opacity: N ? 1 : 0.4, translate: N ? `${Math.sin(f * 1.8) * 9 * Math.exp(-(f - no) / 9)}px 0` : undefined }}><Ico i="download" s={140} c={C.accentDeep} /><div style={{ ...big(50), textAlign: "center", lineHeight: 1.15 }}>Tải về<br />đăng lại</div>{N && <div style={{ ...abs(85, 10, 170, 170), borderRadius: 85, background: LOW, ...mid, scale: String(popIn(f, no + 6, 8) * (f >= no + 6 ? 1 : 0)) }}><X s={110} /></div>}</div>
      {N && u < 1 && <div style={{ ...abs(280 + u * 340, 230 - Math.sin(u * 3.14) * 90, 180, 126), borderRadius: 16, overflow: "hidden", border: "6px solid #fff" }}><Art i={7} w={180} h={126} /></div>}
      {!N && [0, 1, 2].map((k) => <div key={k} style={{ ...abs(530 + ((f * 2 + k * 20) % 60), 290, 26, 26), borderRadius: 13, background: "#6D615A" }} />)}
      <Bar y={490} h={140} f={f} at={own} size={66} c={CHARGE}><Ico i="user" s={88} w={2.800} />THUỘC VỀ NGƯỜI TẠO RA</Bar><Bar y={650} h={145} f={f} at={no} size={51}><Ico i="warn" s={74} w={2.800} />ĐỪNG ĐĂNG LẠI NHƯ CỦA MÌNH</Bar>
    </div>
  );
};
