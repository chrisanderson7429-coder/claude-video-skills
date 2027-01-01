import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, shade } from "../../theme";
import { popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import type { IconName } from "./Icon";
import { Cursor } from "./App";
import { Bot } from "./Agent";
import { abs, Bar, big, BLUE, clamp01, col, Eg, GOLD, Ico, INK, mid, mono, OFF, row, typed, X } from "./Music";
import { box, bracket, circle, cubeAt, Ext, Hole, HOLES, ITEMS, lid, plate, projector, rect, Solid } from "./Solid";

/*
 * Xưởng dựng chi tiết 3D: gập giá đỡ, đậy nắp, in từng lớp, rừng nút, đục lệch lỗ, mô hình hở, tả bằng lời ra khối có kích thước,
 * tự kiểm tra, hoàn tác, ảnh xem trước, STL/STEP, số đo, MCP, nguồn chính chủ, thước kẹp. Khối 3D vẽ bằng `Solid`.
 * Lệnh và lý do lỗi đều vẽ minh hoạ, có nhãn "VÍ DỤ".
 */
const Logo: React.FC<{ src: string; s: number }> = ({ src, s }) => <Img src={staticFile(src)} style={{ width: s, height: s, objectFit: "contain", flexShrink: 0 }} />;
const Screw: React.FC<{ s: number; spin?: number; c?: string }> = ({ s, spin = 0, c = "#C9CED3" }) => <svg width={s} height={s * 1.7} viewBox="0 0 100 170" style={{ overflow: "visible" }}><rect x={33} y={34} width={34} height={126} rx={10} fill={shade(c, -0.2)} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M28 ${50 + k * 19 + (spin % 19)}L72 ${42 + k * 19 + (spin % 19)}`} stroke={shade(c, -0.5)} strokeWidth={7} strokeLinecap="round" />)}<rect x={10} y={6} width={80} height={34} rx={14} fill={c} stroke={shade(c, 0.4)} strokeWidth={4} /><rect x={42 + Math.sin(spin / 4) * 18} y={10} width={16} height={12} rx={4} fill={shade(c, -0.55)} /></svg>;
const Check: React.FC<{ s: number; ok?: boolean; style?: React.CSSProperties }> = ({ s, ok = true, style }) => <div style={{ width: s, height: s, borderRadius: s, background: ok ? CHARGE : LOW, ...mid, flexShrink: 0, ...style }}>{ok ? <Ico i="check" s={s * 0.66} w={4.400} /> : <X s={s * 0.6} />}</div>;
/** Huy hiệu khối lập phương tự vẽ cho dự án (không phải logo chính thức). */
export const CubeBadge: React.FC<{ s: number; spin?: number }> = ({ s, spin = 0 }) => <div style={{ width: s, height: s, ...clay(C.accent, s * 0.26), ...mid, flexShrink: 0 }}><Solid parts={[cubeAt(0, 0, -9, 18, "#FFFFFF")]} w={s} h={s} k={s / 36} yaw={45 + spin} pitch={36} /></div>;
/** Máy in 3D: đầu phun chạy, chi tiết cao dần. `v` 0..1. */
const Printer: React.FC<{ w: number; h: number; v: number; part: (d: number) => Ext[]; k: number }> = ({ w, h, v, part, k }) => {
  const f = useCurrentFrame(), x = w / 2 + Math.sin(f / 2.2) * w * 0.22, y = h * 0.52 - v * k * 4;
  return (
    <div style={{ position: "relative", width: w, height: h, ...metal(44) }}>
      <div style={{ ...abs(w * 0.07, h * 0.08, w * 0.86, h * 0.74), borderRadius: 30, background: "linear-gradient(#3E4A55,#232A30)" }} />
      <div style={{ ...abs(w * 0.16, h * 0.7, w * 0.68, h * 0.07), borderRadius: 12, background: "#0F0B0A" }} />
      <div style={abs(0, 0, w, h)}><Solid parts={part(v)} w={w} h={h} k={k} yaw={28} pitch={38} cy={h * 0.64} /></div>
      <div style={{ ...abs(w * 0.07, y - h * 0.24, w * 0.86, h * 0.035), background: "#9AA6B0" }} />
      <div style={{ ...abs(x - w * 0.07, y - h * 0.28, w * 0.14, h * 0.14), ...clay(C.accent, 16) }} /><svg width={w} height={h} style={abs(0, 0, w, h)}><path d={`M${x - w * 0.035} ${y - h * 0.14}h${w * 0.07}l${-w * 0.025} ${h * 0.06}h${-w * 0.02}z`} fill={GOLD} /><path d={`M${x} ${y - h * 0.08}V${h * 0.58}`} stroke={C.accentSoft} strokeWidth={6} strokeLinecap="round" /></svg>
      <div style={{ ...abs(w * 0.07, h * 0.87, w * 0.86, h * 0.06), borderRadius: 20, background: "#0F0B0A" }}><div style={{ width: `${v * 100}%`, height: "100%", borderRadius: 20, background: CHARGE }} /></div>
    </div>
  );
};

// ───────────── demo mở đầu ─────────────
/** Tấm phẳng gập lên thành giá đỡ, hai con vít rơi vào lỗ. 940×760. */
export const BracketFold: React.FC<{ at: number; fold: number }> = ({ at, fold }) => {
  const f = useCurrentFrame(), v = clamp01((f - at) / fold), e = v * v * (3 - 2 * v), yaw = -34 + (f - at) * 1.3, P = projector(yaw, 40, 15, 470, 480);
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={{ ...abs(90, 400, 760, 300), borderRadius: "50%", background: "rgba(0,0,0,0.35)", filter: "blur(26px)" }} />
      <Solid parts={bracket(C.accent, e)} w={940} h={700} k={15} yaw={yaw} pitch={40} cy={480} />
      {[-11, 11].map((x, k) => { const u = clamp01((f - at - fold - k * 4 + 4) / 7), [px, py] = P([x, 4, 4]); return f < at + 3 ? null : <div key={x} style={{ position: "absolute", left: px - 45, top: py - 126 - (1 - u) * (330 + k * 60), clipPath: `inset(-20px -20px ${u * 56}% -20px)` }}><Screw s={90} spin={f * 5 + k * 9} /></div>; })}
    </div>
  );
};
/** Hộp có đồ bên trong, nắp bay xuống đậy khít. 940×760. */
export const LidClose: React.FC<{ at: number; shut: number }> = ({ at, shut }) => {
  const f = useCurrentFrame(), u = clamp01((f - at) / (shut - at)), z = 21 + 20 * (1 - u * u), yaw = 20 + (f - at) * 2.2, j = f >= shut ? Math.sin((f - shut) * 2) * 6 * Math.exp(-(f - shut) / 4) : 0;
  return (
    <div style={{ position: "relative", width: 940, height: 760, translate: `0 ${j}px` }}>
      <div style={{ ...abs(110, 440, 720, 270), borderRadius: "50%", background: "rgba(0,0,0,0.35)", filter: "blur(26px)" }} />
      <Solid parts={[...box(BLUE, 16).slice(0, 1), ...[[-8, -4, GOLD], [5, 4, CHARGE], [7, -5, LOW]].map(([x, y, c], k) => cubeAt(x as number, y as number, 2 + Math.abs(Math.sin(f / 3 + k)) * 5, 7, c as string)), box(BLUE, 16)[1], ...lid(C.accent, z)]} w={940} h={700} k={16} yaw={yaw} pitch={40} cy={590} />
    </div>
  );
};
/** Máy in 3D in tấm đế cao dần từng lớp. 940×760. */
export const PrintPlate: React.FC<{ at: number; dur: number }> = ({ at, dur }) => { const f = useCurrentFrame(); return <Printer w={940} h={760} v={clamp01((f - at) / dur)} k={15} part={(v) => plate(40, 24, 0.5 + v * 8, C.accent, [[-14, -7, 2.4], [14, -7, 2.4], [14, 7, 2.4], [-14, 7, 2.4]])} />; };
/** Mở phần mềm 3D: nút bấm mọc kín màn hình. 940×760. */
export const ButtonForest: React.FC<{ at: number; logo: string; stamp: number }> = ({ at, logo, stamp }) => {
  const f = useCurrentFrame(), N = (f - at) * 2.1, I: IconName[] = ["cube", "layers", "wrench", "mouse", "eye", "sun", "camera", "link", "disk", "search", "copy", "lock", "bolt", "folder"], K = ["#4A4F57", "#3B6FA8", "#B5582F", "#3E8F60", "#8A6A1E"];
  return (
    <div style={{ position: "relative", width: 940, height: 760, borderRadius: 40, background: "#2B2E33", overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", translate: `${f > stamp - 20 ? Math.sin(f * 1.9) * 7 : 0}px 0` }}>
      <div style={{ ...abs(0, 0, 940, 92), background: "#1B1D21", ...row, gap: 20, paddingLeft: 28, ...big(50, "#fff") }}><Logo src={logo} s={64} />Blender</div>
      <div style={abs(230, 180, 480, 420)}><Solid parts={[cubeAt(0, 0, -8, 18, "#9BA1AA")]} w={480} h={420} k={15} yaw={f * 3} pitch={34} /></div>
      {Array.from({ length: 88 }, (_, k) => { const o = (k * 37) % 88, x = k % 11, y = Math.floor(k / 11), d = Math.min(x, 10 - x, y, 7 - y) * 16 + rnd(k) * 10; return N * 1.1 < d + 6 ? null : <div key={k} style={{ ...abs(10 + x * 84, 102 + y * 81, 78, 75), borderRadius: 16, background: (f + o) % 23 < 4 ? C.accent : K[o % 5], ...mid, scale: String(popIn(f, at + (d + 6) / 2.3, 9)) }}><Ico i={I[o % 14]} s={46} /></div>; })}
      <div style={{ position: "absolute", left: 420 + Math.sin(f / 5) * 330, top: 380 + Math.cos(f / 3.7) * 230 }}><Cursor size={130} /></div>
      <Bar x={40} y={560} w={860} h={160} f={f} at={stamp} size={104} tilt={-2}>CẢ RỪNG NÚT</Bar>
    </div>
  );
};
/** Khoan trượt tâm: mỗi lần một lỗ lệch, dấu LỆCH. 940×760. */
export const DrillMiss: React.FC<{ at: number; every?: number }> = ({ at, every = 13 }) => {
  const f = useCurrentFrame(), H: Hole[] = [[-10, 5, 3], [11, -3, 3], [-2, -7, 3], [7, 7, 3]], n = Math.floor((f - at) / every), u = ((f - at) % every) / every, P = projector(18, 58, 18, 470, 470), T = P([0, 0, 5]);
  const cur = H[Math.max(0, Math.min(3, n))], D = P([cur[0], cur[1], 5]), y = D[1] - 284 - Math.max(0, Math.cos(u * 6.28)) * 60;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <Solid parts={plate(44, 30, 5, "#E8DDD4", H.map(([x, hy, r], k): Hole => [x, hy, f > at + k * every + every * 0.45 ? r : 0]))} w={940} h={760} k={18} yaw={18} pitch={58} cy={470}><ellipse cx={T[0]} cy={T[1]} rx={58} ry={49} fill="none" stroke={CHARGE} strokeWidth={9} strokeDasharray="22 14" strokeDashoffset={-f * 4} /><path d={`M${T[0] - 84} ${T[1]}h168M${T[0]} ${T[1] - 74}v148`} stroke={CHARGE} strokeWidth={6} /></Solid>
      <svg width={120} height={330} viewBox="0 0 120 330" style={{ position: "absolute", left: D[0] - 60, top: y, overflow: "visible", transform: "scale(0.85)", transformOrigin: "60px 284px" }}><rect x={12} y={-60} width={96} height={170} rx={26} fill={C.accent} /><rect x={34} y={110} width={52} height={40} fill={INK} /><path d="M42 150h36v100l-18 34-18-34z" fill="#B9C0C6" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M42 ${168 + k * 24 + ((f * 9) % 24)}l36 -16`} stroke="#6C757C" strokeWidth={8} />)}</svg>
      {H.map(([x, hy], k) => { const s = at + k * every + 6, p = P([x, hy, 5]); return f < s ? null : <div key={k} style={{ ...abs(p[0] - 105 + (x > 0 ? 60 : -60), p[1] + 34, 210, 84), ...clay(LOW, 32), ...mid, ...big(50, "#fff"), rotate: `${k % 2 ? 7 : -7}deg`, scale: String(popIn(f, s, 8)) }}>LỆCH</div>; })}
    </div>
  );
};
/** Vít to hơn lỗ: đập xuống rồi bật ra. 940×760. */
export const NoFit: React.FC<{ at: number; stamp: number }> = ({ at, stamp }) => {
  const f = useCurrentFrame(), t = ((f - at) % 14) / 14, P = projector(-20 + (f - at) * 0.7, 46, 17, 470, 440), T = P([0, 0, 6]), h = Math.abs(Math.cos(t * 3.14)) * 170;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <Solid parts={plate(42, 26, 6, C.accent, [[0, 0, 2.6]])} w={940} h={700} k={17} yaw={-20 + (f - at) * 0.7} pitch={46} cy={440} />
      <div style={{ position: "absolute", left: T[0] - 90, top: T[1] - 292 - h, rotate: `${Math.sin(f / 2) * 12}deg` }}><Screw s={180} spin={f * 4} /></div>
      {h < 40 && [0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ ...abs(T[0] + Math.cos(k * 1.05) * (90 + h) - 14, T[1] + Math.sin(k * 1.05) * (60 + h) - 14, 28, 28), borderRadius: 14, background: GOLD }} />)}
      <Bar x={20} y={590} w={900} h={160} f={f} at={stamp} size={92} tilt={-2}>SAI KÍCH THƯỚC</Bar>
    </div>
  );
};

// ───────────── nhờ AI viết lệnh ─────────────
/** AI viết lệnh, khối bên phải cứ méo một kiểu; dấu sai bật liên tục. 960×780. */
export const WrongCmds: React.FC<{ at: number; up: number; down: number }> = ({ at, up, down }) => {
  const f = useCurrentFrame(), L = ["thêm_khối(40)", "đục_lỗ(2)", "xoay(90)", "đục_lỗ(8)", "gộp_khối()", "xoay(-45)"], n = (f - at) / 7, m = f < up ? 0 : f < down ? 1 : 2, s = m ? Math.sin(f / 3) * 0.3 : 0;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 0, 500, 600), ...metal(48), overflow: "hidden" }}><div style={{ ...abs(30, 16, 440, 92), ...row, gap: 20, ...big(48, "#fff") }}><Bot s={80} mood="busy" />AI viết lệnh</div>
        {L.map((t, k) => { const e = at + 4 + k * 7, bad = f >= e + 8 && k > 0; return f < e ? null : <div key={k} style={{ ...abs(20, 120 + k * 78, 460, 68), borderRadius: 20, background: bad ? "rgba(229,72,77,0.28)" : "#0F0B0A", ...row, justifyContent: "space-between", padding: "0 14px 0 22px", boxSizing: "border-box", ...mono(36, "#fff") }}>{typed(t, (f - e) * 2.4)}{bad && <Check s={46} ok={false} style={{ scale: String(popIn(f, e + 8, 8)) }} />}</div>; })}</div>
      <div style={{ ...abs(520, 0, 440, 600), ...cream(48), overflow: "hidden" }}><Solid parts={m === 0 ? plate(40 + Math.sin(n) * 8, 22, 6, C.accent) : m === 1 ? [cubeAt(-8, 0, 0, 16, C.accent), cubeAt(9, 5, 12 + s * 12, 13, GOLD), cubeAt(2, -6, 24 + s * 20, 9, BLUE)] : [{ o: [0, 0, 0], poly: rect(34, 18 + s * 20, 3), holes: [circle(4, 2, 6 + s * 6)], d: 14 + s * 20, c: C.accent }, { o: [-10, 4, 15 + s * 20], poly: circle(0, 0, 8), d: 7, c: LOW }]} w={440} h={600} k={8.6} yaw={f * 4} pitch={42 + s * 30} cy={350} /></div>
      <Eg x={790} y={-26} />
      <Bar x={0} y={630} w={470} h={140} f={f} at={up} size={78}>SAI LÊN</Bar><Bar x={490} y={630} w={470} h={140} f={f} at={down} size={78}>SAI XUỐNG</Bar>
    </div>
  );
};
/** Mô hình hở: nước đổ vào chảy ra chỗ nứt, AI vẫn báo xong. 960×800. */
export const LeakModel: React.FC<{ leak: number; blind: number }> = ({ leak, blind }) => {
  const f = useCurrentFrame(), L = f >= leak, lv = L ? Math.max(0.5, 12 - (f - leak) * 0.2) : Math.min(12, Math.max(0.5, f * 0.5)), P = projector(-16, 42, 12.4, 350, 420), G = P([6, 17, 8]), W = box(C.accent, 20, 44, 34);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Solid parts={[W[0], { o: [0, 0, 2], poly: rect(39, 29, 3), d: lv, c: "#4FA6DC" }, W[1]]} w={900} h={640} k={12.4} yaw={-16} pitch={42} cx={350} cy={420}>
        {L && <><path d={`M${G[0] - 46} ${G[1] - 60}l34 46-26 26 40 52 50-44-26-28 24-44z`} fill="#1B1513" stroke={LOW} strokeWidth={9} strokeLinejoin="round" />{Array.from({ length: 12 }, (_, k) => { const u = ((f * 1.5 + k * 3.4) % 40) / 40; return <ellipse key={k} cx={G[0] + (rnd(k) - 0.5) * 60 + u * 40 * (rnd(k + 9) - 0.5)} cy={G[1] + 20 + u * u * 250} rx={13} ry={18} fill="#4FA6DC" opacity={1 - u * 0.4} />; })}</>}
      </Solid>
      {!L && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(380 + k * 18, ((f * 16 + k * 60) % 300) - 20, 20, 44), borderRadius: 12, background: "#4FA6DC" }} />)}
      <div style={{ ...abs(700, 250, 240, 240) }}><Bot s={240} /></div>{f >= blind - 8 && <div style={{ ...abs(600, 90, 350, 120), ...clay(CHARGE, 44), ...mid, gap: 16, ...big(56, "#fff"), scale: String(popIn(f, blind - 8, 9)) }}><Ico i="check" s={62} w={4.400} />Xong rồi!</div>}
      <Bar y={650} h={145} f={f} at={leak} size={80}>MÔ HÌNH BỊ HỞ</Bar>
    </div>
  );
};

// ───────────── tên, agent dựng thay ─────────────
/** 27 khối nhỏ bay về ráp thành khối lớn, tên bật ra. 960×780. */
export const CubeJoin: React.FC<{ at: number; name: string; open: number }> = ({ at, name, open }) => {
  const f = useCurrentFrame(), K = [C.accent, GOLD, "#F3E9E1"];
  const parts: Ext[] = []; for (let z = 0; z < 3; z++) for (let n = 0; n < 9; n++) { const i = z * 9 + n, u = 1 - popIn(f, at - 6 + i * 0.35, 14), x = (n % 3) - 1, y = Math.floor(n / 3) - 1; parts.push(cubeAt(x * 7.4 * (1 + u * 3.4), y * 7.4 * (1 + u * 3.4), z * 7.4 + u * (rnd(i) - 0.3) * 50, 7.2, K[(x + y + z + 9) % 3])); }
  const yaw = 30 + f * 2, a = (yaw * Math.PI) / 180; parts.sort((p, q) => p.o[2] - q.o[2] || (p.o[0] * Math.sin(a) + p.o[1] * Math.cos(a)) - (q.o[0] * Math.sin(a) + q.o[1] * Math.cos(a)));
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={abs(0, 0, 960, 520)}><Solid parts={parts} w={960} h={520} k={13} yaw={yaw} pitch={34} cy={360} /></div>
      <Bar y={500} h={170} f={f} at={at} size={130} c={INK}>{name}</Bar><Bar x={230} y={692} w={500} h={86} f={f} at={open} size={50} c={GOLD} ink={INK}>Mã nguồn mở</Bar>
    </div>
  );
};
/** Agent đứng máy, các món chạy ra trên băng chuyền. 960×780. */
export const AgentLine: React.FC<{ at: number; done: number }> = ({ at, done }) => {
  const f = useCurrentFrame(), M = [(c: string) => bracket(c), (c: string) => lid(c, 3), (c: string) => plate(40, 24, 6, c)], K = [C.accent, GOLD, "#6FA3D0"];
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 0, 330, 560), ...metal(50), zIndex: 3 }}><div style={{ ...abs(35, 110, 260, 260), translate: `0 ${Math.abs(Math.sin(f / 3)) * -16}px` }}><Bot s={260} mood="busy" /></div><div style={{ ...abs(0, 430, 330, 90), ...mid, ...big(60, "#fff") }}>AI agent</div></div>
      <div style={{ ...abs(250, 440, 710, 90), borderRadius: 45, background: "#3A302B", overflow: "hidden" }}>{Array.from({ length: 10 }, (_, k) => <div key={k} style={{ ...abs(((k * 90 + f * 7) % 900) - 90, 8, 74, 74), borderRadius: 37, background: "#6D615A" }} />)}</div>
      <div style={{ ...abs(300, 60, 660, 400), overflow: "hidden" }}>{[0, 1, 2, 3, 4, 5].map((k) => { const x = (f - at + 30) * 7 - k * 290 - 60; return x < -300 || x > 700 ? null : <div key={k} style={abs(x, 70, 300, 320)}><Solid parts={M[k % 3](K[k % 3])} w={300} h={320} k={6.4} yaw={k % 3 ? f * 3 : Math.sin(f / 9) * 40} pitch={38} cy={230} /></div>; })}</div>
      <Bar y={610} h={150} f={f} at={done} size={80} c={CHARGE}>DỰNG THAY BẠN</Bar>
    </div>
  );
};
/** Bảng tên cũ lật sang tên mới. 960×560. */
export const OldName: React.FC<{ at: number; old: string; now: string }> = ({ at, old, now }) => {
  const f = useCurrentFrame(), N = f >= at;
  return (
    <div style={{ position: "relative", width: 960, height: 600 }}>
      <div style={{ ...abs(0, 0, 960, 260), ...clay(C.accent, 60), ...mid, gap: 40, ...big(150, "#fff") }}><CubeBadge s={170} spin={f * 4} />{now}</div>
      <div style={{ ...abs(0, 310, 960, 260), ...cream(60), ...mid, gap: 40, transform: `perspective(1200px) rotateX(${N ? (1 - popIn(f, at, 11)) * -90 : Math.sin(f / 3) * 14}deg)`, ...big(N ? 130 : 84, N ? OFF : INK) }}>{N ? <><span style={big(64, C.accentDeep)}>Tên cũ</span><span style={{ position: "relative" }}>{old}<div style={{ ...abs(-10, 74, 420 * clamp01((f - at - 8) / 7), 14), borderRadius: 7, background: LOW }} /></span></> : "Tên cũ là…"}</div>
    </div>
  );
};

// ───────────── tả bằng lời, tự kiểm tra ─────────────
/** Lời tả → tấm đế kéo dài, kéo rộng, khoét 4 lỗ; có mũi tên kích thước. 960×800. */
export const DescribePlate: React.FC<{ say: number; len: number; wid: number; holes: number; every?: number }> = ({ say, len, wid, holes, every = 5 }) => {
  const f = useCurrentFrame(), L = 6 + 34 * popIn(f, len, 14) * (f >= len ? 1 : 0), W = 6 + 14 * (f >= wid ? popIn(f, wid, 14) : 0), on = f >= say, yaw = 24 + Math.sin(f / 16) * 9, k = 15, P = projector(yaw, 50, k, 410, 280), H = HOLES.map(([x, y, r], n): Hole => [x, y, f >= holes + n * every ? r * Math.min(1.15, popIn(f, holes + n * every, 9)) : 0]);
  const dim = (a: [number, number, number], b: [number, number, number], t: string, s: number, dx: number, dy: number) => { if (f < s + 3) return null; const p = P(a), q = P(b); return <g><path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />{[p, q].map((r, n) => <circle key={n} cx={r[0]} cy={r[1]} r={13} fill={GOLD} />)}<g transform={`translate(${(p[0] + q[0]) / 2 + dx} ${(p[1] + q[1]) / 2 + dy}) scale(${popIn(f, s + 3, 9)})`}><rect x={-125} y={-48} width={250} height={96} rx={36} fill={GOLD} /><text textAnchor="middle" y={22} style={{ ...big(64), fill: INK }}>{t}</text></g></g>; };
  const text = "Tấm đế 40 × 20 mm, 4 lỗ bắt vít";
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 150), ...clay(C.accent, 56), ...row, gap: 24, paddingLeft: 30, boxSizing: "border-box", ...big(50, "#fff") }}><div style={{ width: 100, height: 100, borderRadius: 50, background: "#fff", ...mid }}><Ico i="chat" s={64} c={C.accentDeep} /></div>{typed(text, (f - 4) * 0.42)}{f % 10 < 6 ? "▌" : ""}</div>
      <Eg x={790} y={-26} />
      <div style={{ ...abs(0, 180, 960, 615), ...metal(56), overflow: "hidden" }}>
        <svg width={960} height={615} style={abs(0, 0, 960, 615)}>{Array.from({ length: 17 }, (_, n) => { const a = P([-40 + n * 5, -30, 0]), b = P([-40 + n * 5, 30, 0]), c = P([-40, -40 + n * 5, 0]), d = P([40, -40 + n * 5, 0]); return <path key={n} d={`M${a}L${b}M${c}L${d}`} stroke="#5A4D46" strokeWidth={2.5} />; })}</svg>
        {on ? <div style={abs(0, 0, 960, 615)}><Solid parts={plate(L, W, 4, C.accent, H)} w={960} h={615} k={k} yaw={yaw} pitch={50} cx={410} cy={280}>{dim([-L / 2, W / 2 + 5, 0], [L / 2, W / 2 + 5, 0], "40 mm", len, -10, 76)}{dim([L / 2 + 4, -W / 2, 0], [L / 2 + 4, W / 2, 0], "20 mm", wid, 30, -80)}</Solid></div> : <div style={{ ...abs(340, 150, 280, 280), translate: `0 ${Math.sin(f / 3) * 12}px` }}><Bot s={280} mood="busy" /></div>}
        {H.map((h, n) => { const s = holes + n * every, p = P([h[0], h[1], 4]), t = (f - s) / 8; return t < 0 || t > 1 ? null : <div key={n} style={{ ...abs(p[0] - 60 * t - 20, p[1] - 60 * t - 20, 40 + 120 * t, 40 + 120 * t), borderRadius: 200, border: `8px solid ${GOLD}`, opacity: 1 - t, boxSizing: "border-box" }} />; })}
      </div>
    </div>
  );
};
/** Vài dòng lệnh → khối mọc lên → quét kiểm tra: hở? lỗi cạnh? 960×800. */
export const BuildCheck: React.FC<{ code: number; build: number; scan: number; leak: number; edge: number }> = ({ code, build, scan, leak, edge }) => {
  const f = useCurrentFrame(), L = ["tấm(40, 20, 4)", "lỗ(4, góc)", "bo_cạnh(2)"], g = f >= build ? clamp01((f - build) / 14) : 0, S = f >= scan, y = 60 + Math.abs(((f - scan) * 11) % 800 - 400);
  let n = (f - code) * 1.5;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 430, 500), ...metal(48) }}><div style={{ ...abs(30, 20, 370, 90), ...row, gap: 18, ...big(48, "#fff") }}><Bot s={80} />Vài dòng lệnh</div>{L.map((t, k) => { const p = typed(t, n), on = n > 0 && n < t.length; n -= t.length; return <div key={t} style={{ ...abs(18, 136 + k * 112, 394, 94), borderRadius: 26, background: "#0F0B0A", ...row, paddingLeft: 24, boxSizing: "border-box", ...mono(42, k === 1 ? C.accentSoft : "#fff") }}>{p}{on ? "▌" : ""}</div>; })}</div>
      <div style={{ ...abs(450, 0, 510, 500), ...cream(48), overflow: "hidden" }}>{g > 0 ? <Solid parts={plate(40, 20, 7 * g, C.accent)} w={510} h={500} k={10.5} yaw={f * 2.4} pitch={46} cy={270} /> : <div style={{ ...abs(115, 110, 280, 280), borderRadius: 40, border: "8px dashed #CDBFB5", boxSizing: "border-box", ...mid, rotate: `${f}deg` }} />}{S && f < edge + 16 && <div style={{ ...abs(0, y, 510, 12), background: CHARGE, boxShadow: `0 0 34px 12px ${CHARGE}` }} />}</div>
      <Eg x={350} y={-26} />
      {([["Có hở không?", leak], ["Có lỗi cạnh không?", edge]] as [string, number][]).map(([t, s], k) => { const ok = f >= s + 6; return <div key={t} style={{ ...abs(0, 525 + k * 138, 960, 124), ...(ok ? clay(CHARGE, 44) : cream(44)), ...row, justifyContent: "space-between", padding: "0 40px", boxSizing: "border-box", ...big(62, ok ? "#fff" : INK), opacity: S ? 1 : 0.45, scale: String(f >= s ? 0.94 + 0.06 * popIn(f, s, 7) : 0.96) }}>{t}{ok ? <Ico i="check" s={90} w={4.400} /> : <Ico i="search" s={80} c={C.accentDeep} />}</div>; })}
    </div>
  );
};
/** Bước sai → hoàn tác → thẻ lý do. 960×800. */
export const UndoStep: React.FC<{ bad: number; undo: number; why: number }> = ({ bad, undo, why }) => {
  const f = useCurrentFrame(), B = f >= bad && f < undo + 4, U = f >= undo;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {[1, 2, 3].map((k) => { const b = k === 3, c = b ? (U ? OFF : f >= bad ? LOW : GOLD) : CHARGE; return <div key={k} style={{ ...abs((k - 1) * 325, 0, 310, 130), ...clay(c, 44), ...mid, gap: 18, ...big(60, "#fff"), translate: b && B ? `${Math.sin(f * 2) * 8}px 0` : b && U ? `${-30 * (1 - popIn(f, undo, 8))}px 0` : undefined }}>Bước {k}{b ? (f >= bad ? <X s={56} /> : null) : <Ico i="check" s={60} w={4.400} />}</div>; })}
      <div style={{ ...abs(0, 155, 960, 400), ...metal(52), overflow: "hidden" }}><Solid parts={[...plate(40, 20, 5, B ? shade(LOW, 0.1) : C.accent, [...HOLES, ...(B ? [[19, 0, 4] as Hole] : [])])]} w={960} h={400} k={13} yaw={20 + Math.sin(f / 10) * 14} pitch={50} cy={210} />
        {U && <svg width={260} height={260} viewBox="0 0 24 24" style={{ position: "absolute", left: 350, top: 70, rotate: `${-360 * clamp01((f - undo) / 14)}deg`, opacity: 1 - clamp01((f - undo - 16) / 8) }}><path d="M4 12a8 8 0 1 0 2.500-5.800" fill="none" stroke="#fff" strokeWidth={2.800} strokeLinecap="round" /><path d="M3 2.500V8h5.500" fill="none" stroke="#fff" strokeWidth={2.800} strokeLinecap="round" strokeLinejoin="round" /></svg>}</div>
      <Bar x={0} y={580} w={380} h={215} f={f} at={undo} size={74} c={BLUE}>HOÀN TÁC</Bar>
      {f >= why && <div style={{ ...abs(400, 580, 560, 215), ...cream(50), ...col, alignItems: "flex-start", gap: 10, paddingLeft: 40, boxSizing: "border-box", scale: String(popIn(f, why, 9)) }}><div style={big(44, LOW)}>Lý do</div><div style={big(56)}>Lỗ nằm sát mép</div><Eg x={390} y={-24} /></div>}
    </div>
  );
};

// ───────────── ảnh xem trước, file ─────────────
/** Máy ảnh chụp 4 góc, agent soát từng tấm. 960×800. */
export const PreviewShots: React.FC<{ at: number; look: number; every?: number }> = ({ at, look, every = 6 }) => {
  const f = useCurrentFrame(), V: [number, number][] = [[24, 46], [0, 88], [-38, 30], [45, 62]], T = ["Nghiêng", "Từ trên", "Ngang", "Chéo"];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {V.map(([y, p], k) => { const s = at + k * every, ok = f >= look + k * 5, sw = Math.sin(f / 9 + k) * 5; return f < s ? <div key={k} style={{ ...abs((k % 2) * 490, Math.floor(k / 2) * 300, 470, 280), borderRadius: 40, border: "6px dashed #6D615A", boxSizing: "border-box", opacity: 0.5 + 0.4 * Math.sin(f / 3 + k) }} /> : <div key={k} style={{ ...abs((k % 2) * 490, Math.floor(k / 2) * 300, 470, 280), ...cream(40), overflow: "hidden", rotate: `${(1 - popIn(f, s, 10)) * 14}deg`, scale: String(popIn(f, s, 12)), boxShadow: ok ? `0 0 0 9px ${CHARGE}, 0 20px 40px rgba(0,0,0,0.35)` : undefined }}><Solid parts={bracket(C.accent)} w={470} h={280} k={5.4} yaw={y + sw} pitch={p} cx={225} cy={p > 80 ? 130 : 168} /><div style={{ ...abs(290, 222, 165, 50), justifyContent: "flex-end", ...row, ...big(36, OFF) }}>{T[k]}</div>{f < s + 5 && <div style={{ ...abs(0, 0, 470, 280), background: "#fff", opacity: 1 - (f - s) / 5 }} />}{ok && <Check s={72} style={{ position: "absolute", right: 16, top: 14, scale: String(popIn(f, look + k * 5, 8)) }} />}</div>; })}
      <div style={{ ...abs(0, 620, 960, 175), ...metal(50), ...mid, gap: 30, ...big(64, "#fff") }}><Bot s={130} mood={f >= look ? "ok" : "busy"} />{f >= look ? "Agent tự soát ảnh" : "Đang chụp ảnh xem trước"}</div>
    </div>
  );
};
/** Hai đường ra: STL tới máy in, STEP tới phần mềm CAD. 960×800. */
export const TwoFiles: React.FC<{ stl: number; print: number; step: number; cad: number }> = ({ stl, print, step, cad }) => {
  const f = useCurrentFrame();
  const Lane = (y: number, t: string, lab: string, a: number, b: number, c: string, node: React.ReactNode) => { const on = f >= a, go = f >= b; return <div style={{ ...abs(0, y, 960, 385), ...cream(54), opacity: on ? 1 : 0.5 }}>
    <div style={{ ...abs(40, 70, 240, 250), ...(on ? clay(c, 40) : { background: "#D9CEC6", borderRadius: 40 }), ...col, gap: 8, scale: String(on ? 0.75 + 0.25 * popIn(f, a, 7) : 0.9) }}><Ico i="file" s={110} /><div style={big(84, "#fff")}>{t}</div></div>
    {on && [0, 1, 2].map((k) => { const u = ((f * 2 + k * 10) % 30) / 30; return <div key={k} style={{ ...abs(300 + u * 120, 180, 40, 40), borderRadius: 12, background: c, opacity: Math.sin(u * 3.14) }} />; })}
    <div style={{ ...abs(470, 24, 460, 270), scale: String(go ? 0.8 + 0.2 * popIn(f, b, 8) : 0.94), opacity: go ? 1 : 0.35 }}>{node}</div><div style={{ ...abs(470, 302, 460, 70), ...mid, ...big(50) }}>{lab}</div></div>; };
  const u = ((f - cad) % 40) / 40, P = projector(25, 46, 6.4, 230, 140);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {Lane(0, "STL", "Để in 3D", stl, print, C.accent, <Printer w={460} h={270} v={clamp01((f - print) / 40)} k={6} part={(v) => plate(36, 20, 0.5 + v * 7, GOLD)} />)}
      {Lane(410, "STEP", "Phần mềm CAD", step, cad, BLUE, <div style={{ ...abs(0, 0, 460, 270), borderRadius: 34, background: "#1F3247", overflow: "hidden" }}><svg width={460} height={270} style={abs(0, 0, 460, 270)}>{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 42} 0V270M0 ${k * 42}H460`} stroke="#35506B" strokeWidth={2} />)}</svg><Solid parts={plate(40, 20, 7, "#9CD0F5")} w={460} h={270} k={6.4} yaw={25} pitch={46} cy={140} wire><circle cx={P([-20 + 40 * Math.abs(u), 10, 7])[0]} cy={P([-20 + 40 * Math.abs(u), 10, 7])[1]} r={12} fill={GOLD} /></Solid></div>)}
    </div>
  );
};

// ───────────── nhẹ, nhanh, số đo ─────────────
/** Hai thứ không cần: gạch từng thẻ theo lời. 960×760. */
export const NoNeed: React.FC<{ a: number; b: number; logo: string }> = ({ a, b, logo }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      {([[a, "Blender", <Logo key="l" src={logo} s={220} />], [b, "Card đồ họa", <Ico key="g" i="gpu" s={230} c={C.accentDeep} w={1.800} />]] as [number, string, React.ReactNode][]).map(([s, t, n], k) => { const h = f >= s + 6; return <div key={t} style={{ ...abs(k * 490, 0, 470, 560), ...cream(56), ...col, gap: 36, opacity: h ? 0.9 : 1, rotate: `${h ? (k ? 5 : -5) * Math.min(1, popIn(f, s + 6, 8)) : Math.sin(f / 4 + k * 2) * 3}deg`, translate: `0 ${h ? Math.sin(f / 6 + k) * 8 : 0}px` }}><div style={{ filter: h ? "grayscale(1)" : undefined, opacity: h ? 0.5 : 1 }}>{n}</div><div style={big(66, h ? OFF : INK)}>{t}</div>{h && <div style={{ ...abs(115, 90, 240, 240), borderRadius: 120, background: LOW, ...mid, scale: String(popIn(f, s + 6, 8)) }}><X s={150} /></div>}</div>; })}
      <Bar y={600} h={150} f={f} at={b + 6} size={92} c={CHARGE}>KHÔNG CẦN CẢ HAI</Bar>
    </div>
  );
};
/** So dung lượng: khối bé vài MB và khối khổng lồ gần 1 GB. 960×800. */
export const SizeCubes: React.FC<{ mb: number; gb: number; logo: string }> = ({ mb, gb, logo }) => {
  const f = useCurrentFrame(), M = f >= mb, G = f >= gb - 14, g = G ? popIn(f, gb - 14, 16) : 0, j = f >= gb ? Math.sin((f - gb) * 2.2) * 10 * Math.exp(-(f - gb) / 7) : 0;
  return (
    <div style={{ position: "relative", width: 960, height: 800, translate: `0 ${j}px` }}>
      <div style={{ ...abs(0, 600, 960, 30), borderRadius: 15, background: "#6D615A" }} />
      <div style={{ ...abs(40, 330, 260, 280) }}><Solid parts={[cubeAt(0, 0, M ? (1 - popIn(f, mb, 9)) * 60 : 40, 5, C.accent)]} w={260} h={280} k={13} yaw={f * 5} pitch={28} cy={244} /></div>
      {G && <div style={{ ...abs(330, 0, 630, 620), translate: `${(1 - g) * 900}px 0` }}><Solid parts={[cubeAt(0, 0, 0, 30, "#E87D0D")]} w={630} h={620} k={13.5} yaw={38} pitch={26} cy={485} /><div style={{ ...abs(235, 20, 160, 160), ...cream(50), ...mid }}><Logo src={logo} s={110} /></div></div>}
      <Bar x={0} y={655} w={360} h={140} f={f} at={mb} size={66} c={C.accent}>Vài MB</Bar><Bar x={390} y={655} w={570} h={140} f={f} at={gb} size={72} c={INK}>Blender gần 1 GB</Bar>
      {f < mb && <div style={{ ...abs(360, 200, 240, 240), translate: `0 ${Math.sin(f / 3) * 14}px` }}><CubeBadge s={240} spin={f * 5} /></div>}
    </div>
  );
};
/** Hai làn: Sculta vụt qua liên tục, Blender bò; con số chốt theo lời. 960×800. */
export const SpeedGap: React.FC<{ what: number; fast: number; a: number; b: number; logo: string }> = ({ what, fast, a, b, logo }) => {
  const f = useCurrentFrame(), F = f >= fast, t = f - fast;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {[0, 1].map((k) => <div key={k} style={{ ...abs(0, k * 195, 960, 175), ...(k ? cream(48) : metal(48)), overflow: "hidden" }}>{Array.from({ length: 9 }, (_, n) => <div key={n} style={{ ...abs(((n * 130 - (k ? f * 0.6 : f * (F ? 34 : 5))) % 1170 + 1170) % 1170 - 130, 84, 70, 8), borderRadius: 4, background: k ? "#D2C6BC" : "#6D615A" }} />)}
        <div style={{ ...abs(660, 0, 270, 175), ...row, justifyContent: "flex-end", ...big(58, k ? INK : "#fff") }}>{k ? "Blender" : "Sculta"}</div>{k ? <div style={{ ...abs(40 + Math.max(0, f) * 0.5, 22, 130, 130), rotate: `${Math.sin(f / 5) * 4}deg` }}><Logo src={logo} s={130} /></div> : F ? [0, 1, 2].map((n) => { const x = ((t * 58 + n * 420) % 1260) - 180; return <React.Fragment key={n}><div style={{ ...abs(x - 210, 70, 220, 40), borderRadius: 20, background: `linear-gradient(90deg,transparent,${GOLD})` }} /><div style={abs(x, 24, 126, 126)}><CubeBadge s={126} /></div></React.Fragment>; }) : <div style={{ ...abs(40 + Math.sin(f) * 5, 24, 126, 126) }}><CubeBadge s={126} /></div>}</div>)}
      <div style={{ ...abs(0, 395, 960, 235), ...clay(F ? CHARGE : "#4A3E38", 54), ...mid, gap: 24 }}>{f >= a ? <><span style={{ ...big(190, "#fff"), scale: String(popIn(f, a, 8)) }}>77</span>{f >= b && <><span style={big(90, "#fff")}>đến</span><span style={{ ...big(190, "#fff"), scale: String(popIn(f, b, 8)) }}>89</span><span style={big(90, "#fff")}>lần</span></>}</> : <span style={big(96, "#fff")}>{F ? "NHANH HƠN" : "Đang bấm giờ…"}</span>}</div>
      <Bar y={655} h={140} f={f} at={what} size={52} c={GOLD} ink={INK}><Ico i="clock" s={80} c={INK} w={2.800} />Tác giả đo: khởi động + xuất file</Bar>
    </div>
  );
};
/** Bảng 6 món: lần đầu đúng 3, sửa công cụ, đúng cả 6. 960×800. */
export const SixItems: React.FC<{ logo: string; first: number; fix: number; all: number }> = ({ logo, first, fix, all }) => {
  const f = useCurrentFrame(), A = f >= first, Z = f >= all, X2 = f >= fix && !Z, K = [C.accent, GOLD, BLUE, CHARGE, "#B98AD8", "#F0956F"];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 690, 130), ...cream(46), ...mid, gap: 22, ...big(54) }}><Logo src={logo} s={84} />Claude Haiku 5.5</div>
      <div style={{ ...abs(710, 0, 250, 130), ...clay(Z ? CHARGE : A ? LOW : "#4A3E38", 46), ...mid, ...big(84, "#fff"), scale: String(Z ? 0.7 + 0.3 * popIn(f, all, 7) : A ? 0.7 + 0.3 * popIn(f, first, 7) : 1) }}>{Z ? "6/6" : A ? "3/6" : "?/6"}</div>
      {ITEMS.map((m, k) => { const good = k % 2 === 0, ok = Z || (A && good), bad = A && !Z && !good, s = Z ? all + k * 2 : first + k * 2, s0 = 6 + k * 5; return <div key={k} style={{ ...abs((k % 3) * 325, 155 + Math.floor(k / 3) * 318, 310, 300), ...cream(46), overflow: "hidden", scale: String(f < s0 ? 0 : popIn(f, s0, 11)), boxShadow: ok ? `0 0 0 9px ${CHARGE}` : bad ? `0 0 0 9px ${LOW}` : undefined, translate: bad && X2 ? `${Math.sin(f * 2 + k) * 6}px 0` : undefined }}><Solid parts={m(bad ? "#B9ADA4" : K[k])} w={310} h={300} k={6} yaw={k === 3 ? Math.sin(f / 9) * 40 : f * 2.4 + k * 30} pitch={42} cy={k > 2 ? 195 : 165} />{(ok || bad) && f >= s && <Check s={88} ok={ok} style={{ position: "absolute", right: 14, top: 14, scale: String(popIn(f, s, 8)) }} />}</div>; })}
      {X2 && <div style={{ ...abs(330, 320, 300, 300), borderRadius: 150, ...clay(GOLD, 150), ...mid, scale: String(popIn(f, fix, 9)), zIndex: 5 }}><div style={{ rotate: `${Math.sin(f / 2.5) * 34}deg` }}><Ico i="wrench" s={190} c={INK} w={2} /></div></div>}
    </div>
  );
};
/** Hai dải nhắc: số đo bản cũ, không phải bảo đảm; tờ kết quả bị đóng dấu. 960×800. */
export const OldNumbers: React.FC<{ old: number; no: number }> = ({ old, no }) => {
  const f = useCurrentFrame(), D = f >= old;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(160, 0, 640, 430), ...cream(48), rotate: `${Math.sin(f / 7) * 2.5}deg` }}>{[["Lần đầu", "3/6"], ["Sau khi sửa", "6/6"]].map(([a, b], k) => <div key={a} style={{ ...abs(40, 50 + k * 170, 560, 140), borderRadius: 36, background: "#EFE6DF", ...row, justifyContent: "space-between", padding: "0 34px", boxSizing: "border-box", ...big(54, D ? OFF : INK) }}><span>{a}</span><span>{b}</span></div>)}{D && <div style={{ ...abs(100, 125, 440, 180), border: `14px solid ${LOW}`, borderRadius: 30, boxSizing: "border-box", ...mid, ...big(104, LOW), background: "rgba(255,255,255,0.82)", rotate: "-11deg", scale: String(2 - Math.min(1.05, popIn(f, old, 11))) }}>BẢN CŨ</div>}</div>
      <Bar y={475} h={150} f={f} at={old} size={82} c={GOLD} ink={INK}><Ico i="clock" s={96} c={INK} w={2.800} />SỐ ĐO TRÊN BẢN CŨ</Bar><Bar y={645} h={150} f={f} at={no} size={70}><Ico i="warn" s={92} w={2.800} />KHÔNG PHẢI BẢO ĐẢM</Bar>
    </div>
  );
};

// ───────────── cài, nguồn, giới hạn ─────────────
/** Cổng Node: số bản chạy lên tới 18. 960×700. */
export const NodeGate: React.FC<{ logo: string; node: number; ver: number }> = ({ logo, node, ver }) => {
  const f = useCurrentFrame(), N = f >= node, V = f >= ver;
  return (
    <div style={{ position: "relative", width: 960, height: 700 }}>
      <div style={{ ...abs(0, 0, 460, 520), ...cream(56), ...col, gap: 24 }}><div style={{ rotate: `${N ? f * 3 : 0}deg`, scale: String(N ? popIn(f, node, 9) : 0.8 + 0.05 * Math.sin(f / 2)) }}><Logo src={logo} s={260} /></div><div style={big(84)}>Node.js</div></div>
      <div style={{ ...abs(500, 0, 460, 520), ...(V ? clay(CHARGE, 56) : metal(56)), overflow: "hidden", ...col }}><div style={big(54, "#fff")}>Từ bản</div>{V ? <div style={{ ...big(270, "#fff"), lineHeight: 1.05, scale: String(popIn(f, ver, 9)) }}>18</div> : <div style={{ height: 280, overflow: "hidden", ...col, justifyContent: "flex-start" }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 240, height: 90, margin: 12, borderRadius: 30, background: "#6D615A", flexShrink: 0, translate: `0 ${-((f * 14) % 114)}px` }} />)}</div>}</div>
      <Bar y={550} h={145} f={f} at={ver + 5} size={80} c={C.accentDeep}><Ico i="check" s={96} w={4} />BẢN 18 TRỞ LÊN</Bar>
    </div>
  );
};
/** Ổ cắm MCP: Sculta nối dây tới từng agent. 960×800. */
export const McpPlug: React.FC<{ items: { at: number; src: string; name: string }[]; mcp: number; logo: string }> = ({ items, mcp, logo }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <svg width={960} height={640} style={{ position: "absolute" }}>{items.map((it, k) => { const y = 100 + k * 212, u = clamp01((f - it.at + 6) / 9), d = `M300 312C430 312 430 ${y} 560 ${y}`; return <g key={it.name}><path d={d} fill="none" stroke="#CDBFB5" strokeWidth={20} strokeLinecap="round" strokeDasharray="4 30" /><path d={d} fill="none" stroke={C.accent} strokeWidth={22} strokeLinecap="round" pathLength={100} strokeDasharray={`${u * 100} 200`} />{u >= 1 && <path d={d} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" pathLength={100} strokeDasharray="5 15" strokeDashoffset={-f * 3} />}</g>; })}</svg>
      <div style={{ ...abs(10, 162, 300, 300), scale: String(1 + 0.03 * Math.sin(f / 3)) }}><CubeBadge s={300} spin={f * 3} /></div>
      {items.map((it, k) => { const on = f >= it.at; return <div key={it.name} style={{ ...abs(540, k * 212, 420, 196), ...cream(46), ...mid, gap: 24, ...big(46, on ? INK : OFF), opacity: on ? 1 : 0.6, scale: String(on ? 0.8 + 0.2 * popIn(f, it.at, 7) : 0.93), boxShadow: on ? `0 0 0 9px ${CHARGE}, 0 20px 40px rgba(0,0,0,0.3)` : undefined }}><Logo src={it.src} s={100} />{it.name}</div>; })}
      <Bar y={655} h={142} f={f} at={mcp} size={88} c={INK}><div style={{ width: 106, height: 106, ...cream(32), ...mid }}><Logo src={logo} s={74} /></div>KẾT NỐI QUA MCP</Bar>
    </div>
  );
};
/** Hai nguồn chính chủ có dấu tích, trang lạ bị chặn; hai dải chữ ở lại. 960×800. */
export const OfficialOnly: React.FC<{ a: { at: number; src: string; name: string }[]; own: number; fake: number; no: number }> = ({ a, own, fake, no }) => {
  const f = useCurrentFrame(), F = f >= fake, N = f >= no;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {a.map((it, k) => { const on = f >= it.at; return <div key={it.name} style={{ ...abs(k * 325, 0, 310, 430), ...cream(52), ...col, gap: 30, scale: String(on ? 0.8 + 0.2 * popIn(f, it.at, 7) : 0.92), opacity: on ? 1 : 0.5, boxShadow: on ? `0 0 0 9px ${CHARGE}` : undefined }}><Logo src={it.src} s={170} /><div style={big(64)}>{it.name}</div>{on && <Check s={92} style={{ position: "absolute", right: -10, top: -14, scale: String(popIn(f, it.at + 4, 8)) }} />}</div>; })}
      <div style={{ ...abs(650, 0, 310, 430), ...(F ? clay(LOW, 52) : { borderRadius: 52, border: "7px dashed #6D615A", boxSizing: "border-box" }), ...col, gap: 26, translate: F ? `${N ? 0 : Math.sin(f * 1.7) * 9}px 0` : undefined, rotate: N ? "5deg" : "0deg" }}>{F ? <><Ico i="warn" s={170} w={2} /><div style={big(56, "#fff")}>Trang lạ</div>{N && <div style={{ ...abs(65, 75, 180, 180), borderRadius: 90, background: "#fff", ...mid, scale: String(popIn(f, no, 8)) }}><svg width={120} height={120} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke={LOW} strokeWidth={5} strokeLinecap="round" /></svg></div>}</> : <div style={{ ...big(150, "#6D615A"), scale: String(1 + 0.1 * Math.sin(f / 3)) }}>?</div>}</div>
      <Bar y={475} h={150} f={f} at={own} size={58} c={CHARGE}><Ico i="shield" s={92} w={2.800} />CHỈ TẢI NGUỒN CHÍNH CHỦ</Bar><Bar y={645} h={150} f={f} at={no} size={51}><Ico i="warn" s={80} w={2.800} />CÓ TRANG KHÔNG PHẢI CỦA HỌ</Bar>
    </div>
  );
};
/** Hợp chi tiết có kích thước; chưa thay được cho hoạt hình, nặn nhân vật. 960×800. */
export const FitBoard: React.FC<{ ok: number; no: number; anim: number; clay: number }> = ({ ok, no, anim, clay: cl }) => {
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 5)), A = f >= anim, K = f >= cl;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 355), ...cream(54), boxShadow: f >= ok ? `0 0 0 10px ${CHARGE}` : undefined }}><div style={abs(0, 0, 440, 355)}><Solid parts={bracket(C.accent)} w={440} h={355} k={7} yaw={Math.sin(f / 9) * 38} pitch={38} cy={242} /></div><div style={{ ...abs(430, 70, 500, 220), ...col, alignItems: "flex-start", gap: 12 }}><div style={big(58, C.accentDeep)}>Hợp với chi tiết</div><div style={big(58)}>kích thước rõ ràng</div></div>{f >= ok && <Check s={120} style={{ position: "absolute", right: 24, top: -30, scale: String(popIn(f, ok, 8)) }} />}</div>
      {([["Hoạt hình", A, anim], ["Nặn nhân vật", K, cl]] as [string, boolean, number][]).map(([t, on, s], k) => <div key={t} style={{ ...abs(k * 490, 490, 470, 308), ...metal(50), overflow: "hidden", scale: String(on ? 0.94 + 0.06 * popIn(f, s, 7) : 0.94), opacity: on ? 1 : 0.55 }}>
        <svg width={470} height={270} viewBox="0 0 470 270" style={abs(0, 0, 470, 270)}>{k ? <g transform={`translate(190 124) scale(${0.84 + Math.sin(f / 4) * 0.05} ${0.84 - Math.sin(f / 4) * 0.05})`}><ellipse rx={92} ry={100} fill="#E6B58C" /><path d="M-92 -20Q-80 -130 0 -112T92 -20Q40 -70 -92 -20Z" fill="#6B4630" /><circle cx={-32} cy={4} r={11} fill={INK} /><circle cx={32} cy={4} r={11} fill={INK} /><path d={`M-28 46q28 ${16 + Math.sin(f / 4) * 12} 56 0`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" /><ellipse cx={0} cy={24} rx={12} ry={9} fill="#CF9468" /></g> : <g transform={`translate(${180 + Math.sin(f / 10) * 100} ${158 - b * 84})`}><ellipse cy={(b * 90) + 52} rx={60 - b * 20} ry={10} fill="rgba(0,0,0,0.4)" /><circle r={46} fill={GOLD} /><circle cx={-15} cy={-8} r={7} fill={INK} /><circle cx={15} cy={-8} r={7} fill={INK} /><path d="M-16 12q16 16 32 0" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>}</svg>
        <div style={{ ...abs(0, 226, 470, 76), ...mid, ...big(56, "#fff") }}>{t}</div>{on && <Check s={110} ok={false} style={{ position: "absolute", right: 20, top: 18, scale: String(popIn(f, s, 8)) }} />}</div>)}
      <Bar y={374} h={100} f={f} at={no} size={60}>CHƯA THAY ĐƯỢC BLENDER CHO</Bar>
    </div>
  );
};
/** Thước kẹp khép vào chi tiết, dải nhắc ở lại. 960×800. */
export const Caliper: React.FC<{ shut: number; stamp: number }> = ({ shut, stamp }) => {
  const f = useCurrentFrame(), x = track(f, [[0, 800], [shut - 12, 760], [shut, 680], [shut + 14, 680], [shut + 20, 700], [shut + 27, 680]]), ok = f >= shut, S = "#C3CAD0";
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={abs(0, 190, 960, 420)}><Solid parts={plate(40, 20, 4, C.accent)} w={960} h={420} k={10} yaw={0} pitch={80} cy={200} /></div>
      <svg width={960} height={600} style={{ position: "absolute", filter: "drop-shadow(0 16px 18px rgba(0,0,0,0.4))" }}>
        <rect x={60} y={40} width={880} height={84} rx={14} fill={S} />{Array.from({ length: 42 }, (_, k) => <rect key={k} x={290 + k * 15} y={k % 5 ? 92 : 74} width={4} height={k % 5 ? 32 : 50} fill={INK} />)}
        <path d="M60 40H276V124L276 470Q276 500 250 480L180 400V124H60Z" fill={shade(S, 0.15)} /><g transform={`translate(${x} 0)`}><path d="M4 20H230V144H120V400L30 480Q4 500 4 470Z" fill={shade(S, -0.14)} /><rect x={40} y={40} width={170} height={84} rx={14} fill={ok ? CHARGE : "#1B1513"} />{ok ? <path d="M95 84l22 22 42-46" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : [0, 1, 2].map((k) => <circle key={k} cx={85 + k * 40} cy={82} r={f % 12 < 4 + k * 4 ? 11 : 6} fill={CHARGE} />)}</g>
      </svg>
      <Bar y={625} h={165} f={f} at={stamp} size={76} c={GOLD} ink={INK}><Ico i="warn" s={100} c={INK} w={2.800} />ĐO LẠI TRƯỚC KHI IN</Bar>
    </div>
  );
};
