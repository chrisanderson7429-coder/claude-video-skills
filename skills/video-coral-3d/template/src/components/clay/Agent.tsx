import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C } from "../../theme";
import { popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import type { IconName } from "./Icon";
import { Cursor, Win } from "./App";
import { abs, Bar, big, BLUE, clamp01, col, Eg, GOLD, Ico, INK, Lap, mid, mono, OFF, pop, row, typed, X } from "./Music";

/*
 * Agent thao tác web: nhờ tra cứu, mở trình duyệt, chờ tải, mò nút, bấm trượt; yêu cầu mạng phía sau trang, mẫu có chỗ trống,
 * dạy trang mới, cài bằng một lệnh, so thời gian, cookie, chia sẻ dữ liệu, tra cứu lặp lại.
 * Trang web, lời nhờ và yêu cầu mạng đều vẽ minh hoạ, có nhãn "VÍ DỤ". Mốc thời gian là frame tương đối trong cảnh.
 */
const shake = (f: number, at: number, a = 14) => (f >= at ? Math.sin((f - at) * 2.3) * a * Math.exp(-(f - at) / 6) : 0);
const Logo: React.FC<{ src: string; s: number }> = ({ src, s }) => <Img src={staticFile(src)} style={{ width: s, height: s, objectFit: "contain", flexShrink: 0 }} />;
/** Đầu robot agent. `mood`: ok | busy | dead. */
export const Bot: React.FC<{ s: number; mood?: "ok" | "busy" | "dead" }> = ({ s, mood = "ok" }) => {
  const f = useCurrentFrame(), c = mood === "dead" ? "#9DB7C9" : C.accent, blink = f % 46 < 4 ? 0.15 : 1;
  return (
    <div style={{ position: "relative", width: s, height: s }}>
      <div style={{ ...abs(s * 0.47, 0, s * 0.06, s * 0.2), background: INK }} /><div style={{ ...abs(s * 0.41, -s * 0.06, s * 0.18, s * 0.18), borderRadius: s, background: mood === "busy" && f % 8 < 4 ? GOLD : c }} />
      {[0, 0.88].map((x) => <div key={x} style={{ ...abs(s * x, s * 0.44, s * 0.12, s * 0.28), borderRadius: s * 0.05, background: INK }} />)}
      <div style={{ ...abs(s * 0.07, s * 0.17, s * 0.86, s * 0.8), ...clay(c, s * 0.24) }}><div style={{ ...abs(s * 0.1, s * 0.14, s * 0.66, s * 0.46), borderRadius: s * 0.15, background: "#1B1513" }}>
        {[0.11, 0.41].map((x) => mood === "dead" ? <svg key={x} width={s * 0.14} height={s * 0.14} viewBox="0 0 24 24" style={{ position: "absolute", left: s * x, top: s * 0.1 }}><path d="M4 4l16 16M20 4L4 20" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></svg> : <div key={x} style={{ ...abs(s * x + (mood === "busy" ? Math.sin(f / 2.5) * s * 0.03 : 0), s * 0.09, s * 0.13, s * 0.17), borderRadius: s * 0.06, background: CHARGE, scale: `1 ${blink}` }} />)}
        <div style={{ ...abs(s * 0.23, s * 0.34, s * 0.2, s * 0.035), borderRadius: s, background: "#fff", opacity: 0.8 }} />
      </div></div>
    </div>
  );
};
/** Huy hiệu tự vẽ cho dự án (không phải logo chính thức). */
export const ApiBadge: React.FC<{ s: number }> = ({ s }) => <div style={{ width: s, height: s, ...clay(C.accent, s * 0.26), ...mid, position: "relative" }}><Ico i="code" s={s * 0.66} w={2.8} /><div style={{ ...abs(s * 0.62, s * 0.6, s * 0.42, s * 0.42), borderRadius: s, background: GOLD, ...mid }}><Ico i="bolt" s={s * 0.28} c={INK} fill={INK} /></div></div>;
/** Cửa sổ trình duyệt: thanh địa chỉ + nội dung. */
const Web: React.FC<{ w: number; h: number; url: string; children?: React.ReactNode; bg?: string }> = ({ w, h, url, children, bg = "#FBF8F4" }) => <div style={{ position: "relative", width: w, height: h, ...cream(36), overflow: "hidden" }}><div style={{ ...abs(0, 0, w, 88), background: INK, ...row, gap: 12, padding: "0 24px", boxSizing: "border-box" }}>{[LOW, "#F2C14E", CHARGE].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}<div style={{ flex: 1, height: 56, borderRadius: 28, background: "#fff", marginLeft: 14, ...row, paddingLeft: 24, ...mono(32, INK) }}>{url}</div></div><div style={{ ...abs(0, 88, w, h - 88), background: bg, overflow: "hidden" }}>{children}</div></div>;
const Spin: React.FC<{ s: number; c?: string }> = ({ s, c = C.accent }) => { const f = useCurrentFrame(); return <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ rotate: `${f * 15}deg` }}><circle r={38} fill="none" stroke="#DCD3CA" strokeWidth={14} /><path d="M0 -38A38 38 0 0 1 38 0" fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" /></svg>; };
const Plane2: React.FC<{ s: number; c?: string }> = ({ s, c = BLUE }) => <svg width={s} height={s} viewBox="0 0 24 24" style={{ flexShrink: 0 }}><path d="M21 3c-1.200-1.200-3-1-4.200.200L13.500 6.500 5 4.300 3.300 6l7 3.700-3.500 3.500-2.800-.400L2.700 14l3.900 2.400L9 20.300l1.200-1.300-.400-2.800 3.500-3.500 3.700 7 1.700-1.700-2.200-8.500 3.300-3.300C21 6 22.200 4.200 21 3z" fill={c} /></svg>;
const Bowl: React.FC<{ s: number }> = ({ s }) => { const f = useCurrentFrame(); return <svg width={s} height={s} viewBox="0 0 24 24" style={{ flexShrink: 0 }}><path d="M2.500 11h19a9.500 9.500 0 0 1-6 8.600V21h-7v-1.400a9.500 9.500 0 0 1-6-8.600z" fill={C.accentDeep} />{[8, 12, 16].map((x, k) => <path key={x} d={`M${x} 9q${Math.sin(f / 4 + k) * 2} -2.500 0 -5`} stroke={GOLD} strokeWidth={1.8} fill="none" strokeLinecap="round" />)}</svg>; };

// ───────────── demo mở đầu ─────────────
/** Nhờ agent: hai lời nhờ gõ ra, món và vé bay quanh. 940×760. */
export const AskAgent: React.FC<{ at: number; two: number; a: string; b: string }> = ({ at, two, a, b }) => {
  const f = useCurrentFrame(), T = f >= two;
  const B = (y: number, t: string, s: number, i: React.ReactNode, on: boolean) => on ? <div style={{ ...abs(0, y, 940, 150), ...clay(y ? BLUE : C.accent, 56), ...row, gap: 28, padding: "0 40px", boxSizing: "border-box", ...big(62, "#fff"), scale: String(popIn(f, s, 11)) }}><div style={{ width: 106, height: 106, borderRadius: 53, background: "#fff", ...mid }}>{i}</div>{typed(t, (f - s + 2) * 0.95)}{f % 10 < 6 ? "▌" : ""}</div> : null;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      {B(0, a, at, <Bowl s={84} />, true)}{B(180, b, two, <Plane2 s={80} />, T)}
      <div style={{ ...abs(300, 390 + Math.sin(f / 3) * 10, 340, 340), rotate: `${Math.sin(f / 4) * 5}deg` }}><Bot s={340} mood="busy" /></div>
      {[0, 1, 2, 3, 4, 5].map((k) => { const u = ((f * 1.3 + k * 9) % 54) / 54, an = k * 1.05 + u * 4; return <div key={k} style={{ ...abs(470 + Math.cos(an) * (400 - u * 230) - 45, 560 + Math.sin(an) * (170 - u * 80) - 45, 90, 90), opacity: Math.sin(u * 3.14), rotate: `${f * 4 + k * 40}deg` }}>{T && k % 2 ? <Plane2 s={90} /> : <Bowl s={90} />}</div>; })}
      <Eg x={790} y={-30} />
    </div>
  );
};
/** Trình duyệt bật ra từng cửa sổ chồng lên, robot kéo theo. 940×760. */
export const OpenBrowsers: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), U = ["tim-quan", "ban-do", "ve-bay", "danh-gia", "so-gia"];
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      {U.map((u, k) => { const a = at + k * 8; return f < a ? null : <div key={u} style={{ ...abs(20 + k * 62, k * 66, 640, 430), rotate: `${(rnd(k + 3) - 0.5) * 7}deg`, scale: String(popIn(f, a, 11)) }}><Web w={640} h={430} url={typed(u, (f - a) * 1.6)}>{[0, 1, 2].map((n) => <div key={n} style={{ ...abs(28, 26 + n * 104, 584 * clamp01((f - a - 4 - n * 2) / 6), 84), borderRadius: 22, background: n ? "#E7DDD5" : [C.accentSoft, "#C7DAEA", "#F4DFAF", "#CDE9D6", "#E3D5F0"][k] }} />)}</Web></div>; })}
      <div style={{ ...abs(700, 480, 240, 240), translate: `0 ${Math.abs(Math.sin(f / 2.5)) * -30}px` }}><Bot s={240} mood="busy" /></div>
    </div>
  );
};
/** Trang tải mãi không xong: khung xương nhấp nháy, thanh tải nhích rồi khựng. 940×760. */
export const PageLoad: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = f - at, v = Math.min(0.72, t * 0.05) + 0.02 * Math.sin(f);
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <Web w={940} h={760} url="tim-quan">
        <div style={{ ...abs(0, 0, 940 * v, 20), background: C.accent }} />
        {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(40, 50 + k * 124, 860, 104), borderRadius: 28, background: `linear-gradient(90deg,#E7DDD5 ${(t * 9 + k * 12) % 130 - 30}%,#FFFFFF ${(t * 9 + k * 12) % 130 - 12}%,#E7DDD5 ${(t * 9 + k * 12) % 130 + 6}%)` }} />)}
        <div style={{ ...abs(250, 130, 440, 400), ...metal(64), ...col, gap: 22 }}><Spin s={200} /><div style={big(64, "#fff")}>Đang tải{".".repeat(1 + (Math.floor(f / 4) % 3))}</div></div>
      </Web>
    </div>
  );
};
/** Mò từng nút: khung soi nhảy qua từng nút, robot đi theo. 940×760. */
export const HuntButtons: React.FC<{ at: number; every?: number }> = ({ at, every = 3 }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor((f - at) / every)), O = [0, 4, 8, 9, 5, 1, 2, 6, 10, 11, 7, 3], k0 = O[n % 12];
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <Web w={940} h={760} url="tim-quan">{Array.from({ length: 12 }, (_, k) => { const on = k === k0, past = n < 12 && O.indexOf(k) < n; return <div key={k} style={{ ...abs(28 + (k % 4) * 224, 30 + Math.floor(k / 4) * 212, 208, 190), borderRadius: 40, ...(on ? clay(GOLD, 40) : { background: past ? "#CFC5BD" : "#EDE4DC" }), ...mid, scale: on ? "1.08" : "1", zIndex: on ? 3 : 1 }}>{on ? <div style={big(120, INK)}>?</div> : past ? <svg width={80} height={80} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#A3968D" strokeWidth={4} strokeLinecap="round" /></svg> : <div style={{ width: 110, height: 26, borderRadius: 13, background: "#CFC5BD" }} />}</div>; })}</Web>
      <div style={{ position: "absolute", left: 28 + (k0 % 4) * 224 + 120, top: 118 + Math.floor(k0 / 4) * 212 + 110, zIndex: 5 }}><Cursor size={130} /></div>
    </div>
  );
};
/** Nút cứ né, con trỏ bấm trượt liên tục. 940×760. */
export const MissClick: React.FC<{ at: number; every?: number }> = ({ at, every = 8 }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor((f - at) / every)), u = clamp01(((f - at) % every) / 4), P = [[80, 120], [500, 380], [110, 420], [480, 90], [290, 260]], a = P[n % 5], b = P[(n + 1) % 5], x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u;
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <Web w={940} h={760} url="dat-ban"><div style={{ ...abs(x, y - 60, 360, 170), ...clay(CHARGE, 56), ...mid, ...big(72, "#fff"), rotate: `${Math.sin(u * 3.14) * 12}deg` }}>Đặt bàn</div>
        {Array.from({ length: n + 1 }, (_, k) => { const p = P[k % 5], s = at + k * every; return f < s + 3 ? null : <div key={k} style={{ ...abs(p[0] + 60, p[1] - 30, 260, 110), ...clay(LOW, 40), ...mid, ...big(58, "#fff"), rotate: `${k % 2 ? 9 : -9}deg`, scale: String(popIn(f, s + 3, 8)) }}>TRƯỢT</div>; })}</Web>
      <div style={{ position: "absolute", left: a[0] + 190, top: a[1] + 120, scale: (f - at) % every < 3 ? "0.82" : "1" }}><Cursor size={150} /></div>
    </div>
  );
};
/** Người chờ: nhiệt kế dâng, đồng hồ quay tít, hơi bốc lên. 940×780. */
export const FeverWait: React.FC<{ at: number; stamp: number }> = ({ at, stamp }) => {
  const f = useCurrentFrame(), v = clamp01((f - at) / 20);
  return (
    <div style={{ position: "relative", width: 940, height: 780 }}>
      {[0, 1, 2, 3].map((k) => { const u = ((f * 1.6 + k * 9) % 36) / 36; return <div key={k} style={{ ...abs(330 + k * 76, 130 - u * 170, 60, 60), borderRadius: 30, background: "#fff", opacity: 0.7 * (1 - u), scale: String(0.6 + u) }} />; })}
      <div style={{ ...abs(300, 110, 340, 340), borderRadius: 170, background: `rgb(${224 + 5 * v},${140 - 70 * v},${110 - 40 * v})`, ...mid, boxShadow: `0 0 ${80 * v}px rgba(229,72,77,0.8), 0 24px 44px rgba(0,0,0,0.4)`, translate: `${Math.sin(f * 2.1) * 9 * v}px 0` }}><Ico i="user" s={230} /></div>
      <div style={{ ...abs(50, 60, 130, 430), ...cream(65) }}><div style={{ position: "absolute", left: 40, bottom: 40, width: 50, height: 350, borderRadius: 25, background: "#E2D8D0" }} /><div style={{ position: "absolute", left: 40, bottom: 40, width: 50, height: 60 + 290 * v, borderRadius: 25, background: LOW }} /><div style={{ position: "absolute", left: 20, bottom: 16, width: 90, height: 90, borderRadius: 45, background: LOW }} /></div>
      <div style={{ ...abs(700, 110, 230, 230), ...cream(115) }}><svg width={230} height={230} viewBox="-50 -50 100 100">{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-1.5} y={-43} width={3} height={8} fill={OFF} transform={`rotate(${k * 30})`} />)}<rect x={-3} y={-24} width={6} height={28} rx={3} fill={INK} transform={`rotate(${f * 3})`} /><rect x={-2} y={-36} width={4} height={40} rx={2} fill={LOW} transform={`rotate(${f * 32})`} /></svg></div>
      <Bar x={40} y={560} w={860} h={170} f={f} at={stamp} size={92} tilt={-2}>SỐT HẾT CẢ RUỘT</Bar>
    </div>
  );
};

// ───────────── vì sao, hướng khác ─────────────
/** Lâu + tốn token: đồng hồ chạy, xu token tuôn ra khỏi hũ. 960×780. */
export const SlowCost: React.FC<{ token: number }> = ({ token }) => {
  const f = useCurrentFrame(), T = f >= token, t = f - token;
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ ...abs(0, 0, 460, 560), ...cream(56), ...col, gap: 30 }}><svg width={320} height={320} viewBox="-50 -50 100 100"><circle r={46} fill={INK} /><path d={`M0 0L0 -40A40 40 0 ${(f * 9) % 360 > 180 ? 1 : 0} 1 ${Math.sin(((f * 9) % 360) * Math.PI / 180) * 40} ${-Math.cos(((f * 9) % 360) * Math.PI / 180) * 40}Z`} fill={C.accent} /><circle r={7} fill="#fff" /></svg><div style={big(88)}>VỪA LÂU</div></div>
      <div style={{ ...abs(500, 0, 460, 560), ...(T ? clay(LOW, 56) : cream(56)), overflow: "hidden" }}>
        {T && Array.from({ length: 14 }, (_, k) => { const u = ((t * 1.7 + k * 6) % 42) / 42; return <div key={k} style={{ ...abs(190 + (rnd(k) - 0.5) * 420 * u, 30 + u * u * 400, 84, 84), borderRadius: 42, background: GOLD, border: "7px solid #B87D22", boxSizing: "border-box", ...mid, ...big(44, "#7A4E10"), rotate: `${u * 200}deg`, opacity: 1 - u * 0.5 }}>T</div>; })}
        {!T && <div style={{ ...abs(130, 120, 200, 200), borderRadius: 100, border: "10px dashed #CDBFB5", boxSizing: "border-box" }} />}
        <div style={{ ...abs(0, 425, 460, 110), ...mid, ...big(76, T ? "#fff" : "#CDBFB5") }}>TỐN TOKEN</div>
      </div>
      <Bar y={610} h={150} f={f} at={token + 6} size={70} c={INK}>Càng mò nhiều càng tốn</Bar>
    </div>
  );
};
/** Trang đổi bố cục, robot đứng hình. 960×800. */
export const LayoutShift: React.FC<{ move: number; freeze: number }> = ({ move, freeze }) => {
  const f = useCurrentFrame(), u = clamp01((f - move) / 12), e = u * u * (3 - 2 * u), Z = f >= freeze, A = [[30, 30, 560, 110], [30, 170, 265, 250], [325, 170, 265, 250], [30, 450, 560, 90]], B = [[30, 430, 560, 110], [325, 30, 265, 250], [30, 30, 265, 170], [30, 310, 560, 90]], K = [C.accent, BLUE, GOLD, CHARGE];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 620, 640) }}><Web w={620} h={640} url="tim-quan">{A.map((a, k) => { const b = B[k], v = a.map((x, n) => x + (b[n] - x) * e); return <div key={k} style={{ ...abs(v[0], v[1] - 8, v[2], v[3]), ...clay(K[k], 32), boxShadow: "none", rotate: `${Math.sin(u * 3.14) * (k % 2 ? 14 : -14)}deg` }} />; })}</Web></div>
      <div style={{ ...abs(650, 180, 300, 300), translate: `${Z ? shake(f, freeze) : Math.sin(f / 2) * 8}px 0` }}><Bot s={300} mood={Z ? "dead" : "busy"} /></div>
      {Z && <div style={{ ...abs(625, 120, 350, 400), borderRadius: 60, background: "rgba(150,205,240,0.35)", border: "8px solid #BFE3F7", boxSizing: "border-box", scale: String(popIn(f, freeze, 9)) }}><Ico i="pause" s={110} c="#fff" w={4} /></div>}
      <Bar x={0} y={665} w={960} h={135} f={f} at={freeze} size={84} c={BLUE}>NÓ ĐỨNG HÌNH</Bar>
    </div>
  );
};
/** Tên dự án bật ra. 960×760. */
export const RepoPop: React.FC<{ at: number; name: string }> = ({ at, name }) => {
  const f = useCurrentFrame(), N = f >= at;
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const an = k * 0.785 + f / 16, r = N ? Math.max(0, 330 - (f - at) * 30) : 330 + Math.sin(f / 5 + k) * 20; return r <= 10 ? null : <div key={k} style={{ ...abs(480 + Math.cos(an) * r * 1.15 - 55, 250 + Math.sin(an) * r * 0.72 - 55, 110, 110), ...(k % 2 ? cream(32) : clay([C.accent, BLUE, GOLD, CHARGE][k / 2], 32)), ...mid }}><Ico i={(["code", "link", "file", "search", "chat", "key", "folder", "cloud"] as IconName[])[k]} s={70} c={k % 2 ? C.accentDeep : "#fff"} /></div>; })}
      <div style={{ ...abs(310, 80, 340, 340), scale: String(N ? popIn(f, at, 9) : 0.5 + 0.04 * Math.sin(f / 2)), rotate: `${Math.sin(f / 5) * 4}deg` }}><ApiBadge s={340} /></div>
      <Bar y={500} h={160} f={f} at={at + 3} size={112} c={INK}>{name}</Bar>
      <Bar x={250} y={680} w={460} h={80} f={f} at={at + 10} size={46} c={GOLD} ink={INK}>Mã nguồn mở</Bar>
    </div>
  );
};
/** Hai con đường: bấm từng nút ngoằn ngoèo và gọi thẳng. 960×800. */
export const TwoWays: React.FC<{ learn: number; call: number; skip: number }> = ({ learn, call, skip }) => {
  const f = useCurrentFrame(), L = f >= learn, K = f >= call, S = f >= skip;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 300), ...metal(52), opacity: S ? 0.75 : 1 }}>
        <svg width={960} height={300} style={{ position: "absolute" }}><path d="M180 150C230 20 300 20 330 150S430 290 480 150S590 10 640 150S740 280 790 150" fill="none" stroke="#6D615A" strokeWidth={14} strokeDasharray="6 28" strokeLinecap="round" strokeDashoffset={-f * 4} /></svg>
        {[330, 480, 640].map((x, k) => <div key={x} style={{ ...abs(x - 52, 98 + (k % 2 ? 40 : -40), 104, 104), ...cream(30), ...mid, scale: String(1 + 0.12 * Math.sin(f / 2 + k * 2)) }}><Ico i="mouse" s={66} c={C.accentDeep} /></div>)}
        <div style={abs(30, 70, 150, 150)}><Bot s={150} mood="busy" /></div><div style={{ ...abs(790, 80, 140, 140), ...cream(40), ...mid }}><Ico i="file" s={92} c={BLUE} /></div>
        {S && <div style={{ ...abs(370, 40, 220, 220), borderRadius: 110, background: LOW, ...mid, scale: String(popIn(f, skip, 8)) }}><X s={140} /></div>}
      </div>
      <div style={{ ...abs(0, 330, 960, 300), ...(K ? clay(CHARGE, 52) : cream(52)) }}>
        <div style={{ ...abs(200, 136, 570 * (K ? clamp01((f - call) / 6) : 0), 28), borderRadius: 14, background: "#fff" }} />
        {K && [0, 1, 2].map((k) => { const u = (((f - call) * 2.4 + k * 11) % 33) / 33; return <div key={k} style={{ ...abs(190 + u * 540, 112, 90, 76), ...clay(INK, 24), ...mid }}><Ico i="bolt" s={50} c={GOLD} fill={GOLD} /></div>; })}
        {L && !K && <div style={{ ...abs(330, 60, 300, 180), ...clay(GOLD, 44), ...mid, gap: 16, ...big(66), scale: String(popIn(f, learn, 9)) }}><Ico i="file" s={90} c={INK} />Học</div>}
        <div style={abs(30, 70, 150, 150)}><Bot s={150} /></div><div style={{ ...abs(790, 80, 140, 140), ...cream(40), ...mid, scale: K ? String(1 + 0.05 * Math.sin(f)) : "1" }}><Ico i="file" s={92} c={BLUE} /></div>
      </div>
      <Bar x={0} y={660} w={465} h={130} f={f} at={learn} size={64} c={GOLD} ink={INK}>HỌC MỘT LẦN</Bar><Bar x={495} y={660} w={465} h={130} f={f} at={call} size={70} c={C.accentDeep}>GỌI THẲNG</Bar>
    </div>
  );
};

// ───────────── yêu cầu phía sau trang ─────────────
const REQ: [string, string][] = [["anh-bia", "ảnh"], ["quang-cao", "quảng cáo"], ["kieu-chu", "phông chữ"], ["thong-ke", "đếm lượt"], ["tim?q=phở", "kết quả"], ["thong-bao", "thông báo"], ["mau-sac", "giao diện"]];
/** Trang web nghiêng ra lộ dòng yêu cầu phía sau; rồi chỉ một dòng sáng. 960×800. */
export const BehindPage: React.FC<{ open: number; one: number; good: number }> = ({ open, one, good }) => {
  const f = useCurrentFrame(), o = pop(f, open, 15), O = f >= one, G = f >= good;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {f >= open && <div style={{ ...abs(330, 0, 630, 640), ...metal(48), overflow: "hidden", scale: String(0.8 + 0.2 * o), transformOrigin: "0 50%" }}>
        {Array.from({ length: 9 }, (_, k) => { const s = O ? 0 : ((f - open) * 7) % 88, i = O ? k : k + Math.floor(((f - open) * 7) / 88), R = REQ[i % 7], hit = O && k === 4; return k > 6 && O ? null : <div key={k} style={{ ...abs(hit ? 14 : 36, 14 + k * 88 - s, hit ? 602 : 558, 76), ...(hit ? clay(CHARGE, 26) : { background: "#3A302B", borderRadius: 26 }), ...row, gap: 18, padding: "0 24px", boxSizing: "border-box", opacity: O && !hit ? 0.35 : 1, zIndex: hit ? 3 : 1, scale: hit ? String(0.9 + 0.1 * pop(f, one, 7)) : "1" }}><Ico i={hit ? "check" : "link"} s={44} c={hit ? "#fff" : C.accent} w={3.4} /><span style={mono(36, "#fff")}>{R[0]}</span><span style={{ flex: 1 }} /><span style={big(32, hit ? "#fff" : "#B7A79C")}>{R[1]}</span></div>; })}
      </div>}
      <div style={{ position: "absolute", left: 130 * (1 - o) - o * 40, top: 40, transform: `perspective(1400px) rotateY(${o * 42}deg) scale(${1 - o * 0.2})`, transformOrigin: "0 50%" }}><Web w={700} h={600} url="tim-quan">
        <div style={{ ...abs(30, 24, 640, 90), borderRadius: 45, border: `7px solid ${C.accent}`, boxSizing: "border-box", ...row, paddingLeft: 30, gap: 18, ...big(44) }}><Ico i="search" s={52} c={C.accentDeep} />phở</div>
        {[0, 1, 2].map((k) => <div key={k} style={{ ...abs(30, 136 + k * 122, 640, 106), borderRadius: 30, background: "#EFE6DF", ...row, gap: 20, paddingLeft: 20, boxSizing: "border-box", translate: `0 ${(1 - clamp01((f - 4 - k * 4) / 8)) * 90}px`, opacity: clamp01((f - 4 - k * 4) / 8) }}><Bowl s={80} /><div style={{ width: 260 + k * 50, height: 26, borderRadius: 13, background: "#CDBFB5" }} /></div>)}
      </Web></div>
      {!O && f >= open && [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const u = (((f - open) * 1.9 + k * 5) % 40) / 40; return <div key={k} style={{ ...abs(260 + u * 640, 80 + ((k * 137) % 480), 46, 46), borderRadius: 14, background: [C.accent, BLUE, GOLD, CHARGE][k % 4], opacity: Math.sin(u * 3.14), rotate: `${u * 300}deg` }} />; })}
      <Eg x={800} y={-30} />
      {!G && <Bar y={665} h={130} f={f} at={open + 6} size={62} c={INK}>RẤT NHIỀU YÊU CẦU GỬI ĐI</Bar>}<Bar y={665} h={130} f={f} at={good} size={62} c={CHARGE}>CHỈ 1 CÁI ĐÚNG DỮ LIỆU</Bar>
    </div>
  );
};
/** Soi ra yêu cầu đúng → lưu thành mẫu, chừa chỗ trống → điền từ khoá → gửi → ra kết quả. 960×800. */
export const SlotTemplate: React.FC<{ save: number; slot: number; fill: number; send: number; nob: number }> = ({ save, slot, fill, send, nob }) => {
  const f = useCurrentFrame(), A = f >= save, B = f >= slot, F = f >= fill, G = f >= send, N = f >= nob, p = pop(f, save, 12), d = clamp01((f - fill) / 9);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {!A && <div style={{ ...abs(80, 0, 800, 620), ...metal(48) }}>{REQ.slice(0, 7).map(([a], k) => <div key={a} style={{ ...abs(30, 22 + k * 84, 740, 72), borderRadius: 24, background: k === 4 && f > save - 14 ? CHARGE : "#3A302B", ...row, paddingLeft: 30, ...mono(40, "#fff") }}>{a}</div>)}<div style={{ position: "absolute", left: 470 + Math.sin(f / 6) * 130, top: track(f, [[0, 0], [save - 22, 480], [save - 12, 300]]) }}><svg width={250} height={250} viewBox="0 0 24 24"><circle cx={10} cy={10} r={7} fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth={2} /><path d="M15.200 15.200L21.500 21.500" stroke={GOLD} strokeWidth={3.400} strokeLinecap="round" /></svg></div></div>}
      {A && <>
        <div style={{ ...abs(0, 0, 960, 330), ...cream(56), scale: String(0.7 + 0.3 * p) }}>
          <div style={{ ...abs(40, 22, 880, 80), ...row, gap: 18, ...big(56) }}><Ico i="disk" s={70} c={C.accentDeep} />Mẫu đã lưu</div>
          <div style={{ ...abs(30, 120, 900, 180), borderRadius: 46, background: INK, ...row, gap: 18, paddingLeft: 34, boxSizing: "border-box", ...mono(68, "#fff") }}>tim?q=<div style={{ width: 380, height: 124, borderRadius: 34, border: `8px dashed ${F ? CHARGE : B ? GOLD : "#6D615A"}`, boxSizing: "border-box", ...mid, background: B && !F && f % 12 < 6 ? "rgba(224,163,63,0.35)" : undefined }}>{!B && <span style={mono(68, "#fff")}>phở</span>}{B && !F && <span style={big(50, GOLD)}>từ khóa</span>}</div>
            {G && <div style={{ ...abs(730, 24, 140, 132), ...clay(CHARGE, 40), ...mid, scale: f < send + 5 ? "0.85" : "1" }}><Ico i="share" s={80} w={3} /></div>}</div>
        </div>
        <Eg x={780} y={-26} />
        {F && <div style={{ ...abs(367, 560 - d * 400, 300, 104), ...clay(C.accent, 32), ...mid, ...big(64, "#fff"), rotate: `${(1 - d) * -16}deg`, zIndex: 5 }}>bún chả</div>}
        {!G && <Bar y={640} h={150} f={f} at={slot} size={56} c={GOLD} ink={INK}>CHỪA CHỖ TRỐNG CHO TỪ KHÓA</Bar>}
        {G && [0, 1, 2].map((k) => { const s = send + 5 + k * 4; return <div key={k} style={{ ...abs(0, 360 + k * 92, N ? 560 : 960, 80), ...cream(30), ...row, gap: 18, paddingLeft: 24, boxSizing: "border-box", ...big(44), scale: String(pop(f, s, 11)) }}><Bowl s={62} />Quán mẫu {k + 1}<Ico i="check" s={48} c={CHARGE} w={4.400} /></div>; })}
        {N && <div style={{ ...abs(600, 355, 360, 270), scale: String(popIn(f, nob, 10)) }}><div style={{ opacity: 0.5 }}><Web w={360} h={270} url="" /></div><div style={{ ...abs(95, 70, 170, 170), borderRadius: 85, background: LOW, ...mid }}><X s={106} /></div></div>}
        <Bar y={650} h={145} f={f} at={nob} size={60} c={CHARGE}>PHẦN LỚN KHỎI MỞ TRÌNH DUYỆT</Bar>
      </>}
    </div>
  );
};

// ───────────── trang dạy sẵn, dạy trang mới, cài đặt ─────────────
/** Ba thẻ trang đã dạy sẵn bật ra theo lời. 960×780. */
export const KnownSites: React.FC<{ items: { at: number; src?: string; name: string }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <Bar y={0} h={130} f={f} at={3} size={76} c={C.accent}><Ico i="check" s={84} w={4} />ĐÃ DẠY SẴN</Bar>
      {items.map((it, k) => { const on = f >= it.at, cur = on && (k === items.length - 1 || f < items[k + 1].at); return on ? <div key={it.name} style={{ ...abs((1 - popIn(f, it.at, 12)) * (k % 2 ? 900 : -900), 160 + k * 208, 960, 190), ...cream(52), boxShadow: cur ? `0 0 0 10px ${C.accent}, 0 24px 44px rgba(0,0,0,0.3)` : undefined, ...row, gap: 40, padding: "0 50px", boxSizing: "border-box", ...big(82) }}><div style={{ rotate: cur ? `${Math.sin(f / 2.5) * 8}deg` : undefined }}>{it.src ? <Logo src={it.src} s={120} /> : <Plane2 s={120} />}</div>{it.name}<div style={{ flex: 1 }} /><div style={{ width: 96, height: 96, borderRadius: 48, background: CHARGE, ...mid, scale: String(pop(f, it.at + 7, 8)) }}><Ico i="check" s={66} w={4.400} /></div></div> : <div key={it.name} style={{ ...abs(0, 160 + k * 208, 960, 190), borderRadius: 52, border: "6px dashed #CDBFB5", boxSizing: "border-box", opacity: 0.6 + 0.4 * Math.sin(f / 4 + k) }} />; })}
    </div>
  );
};
/** Dạy trang mới: địa chỉ + giá trị mẫu rơi vào, rồi trình duyệt Chromium mở để học. 960×800. */
export const TeachNew: React.FC<{ url: number; vals: number; chro: number }> = ({ url, vals, chro }) => {
  const f = useCurrentFrame(), V = ["phở", "bún chả", "cà phê"], K = f >= chro;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 210), ...metal(50) }}><div style={{ ...abs(40, 14, 600, 66), ...row, ...big(48, "#fff") }}>Địa chỉ trang</div><div style={{ ...abs(30, 86, 900, 104), borderRadius: 40, background: "#fff", ...row, gap: 20, paddingLeft: 30, boxSizing: "border-box", ...mono(50, INK) }}><Ico i="link" s={60} c={C.accentDeep} />{f >= url ? typed("trang-cua-ban", (f - url) * 1.1) : ""}{f % 10 < 6 ? "▌" : ""}</div></div>
      <div style={{ ...abs(0, 235, 960, 210), ...metal(50) }}><div style={{ ...abs(40, 14, 600, 66), ...row, ...big(48, "#fff") }}>Vài giá trị mẫu</div>{V.map((v, k) => <React.Fragment key={v}><div style={{ ...abs(30 + k * 304, 86, 290, 104), borderRadius: 40, border: "6px dashed #6D615A", boxSizing: "border-box" }} />{f >= vals + k * 6 && <div style={{ ...abs(30 + k * 304, 86 - (1 - popIn(f, vals + k * 6, 11)) * 300, 290, 104), ...clay([C.accent, BLUE, GOLD][k], 40), ...mid, ...big(56, "#fff") }}>{v}</div>}</React.Fragment>)}</div>
      <Eg x={790} y={-24} />
      <div style={{ ...abs(0, 475, 960, 320), scale: String(K ? popIn(f, chro, 11) : 0) }}>
        <div style={abs(0, 0, 400, 320)}><Web w={400} h={320} url="học…"><div style={{ ...abs(0, ((f * 9) % 250) - 10, 400, 14), background: C.accent, boxShadow: `0 0 30px 8px ${C.accent}` }} />{[0, 1, 2].map((k) => <div key={k} style={{ ...abs(24, 20 + k * 70, 350 - k * 50, 50), borderRadius: 18, background: "#E7DDD5" }} />)}</Web></div>
        <div style={{ ...abs(430, 0, 530, 320), ...clay(BLUE, 52), ...col, gap: 12 }}><div style={big(54, "#fff")}>Lúc học cần có</div><div style={big(100, "#fff")}>Chromium</div></div>
      </div>
      {!K && <div style={{ ...abs(360, 520 + Math.sin(f / 3) * 10, 240, 240) }}><Bot s={240} mood="busy" /></div>}
    </div>
  );
};
/** Một lệnh cài trong terminal → chọn agent → khởi động lại. 960×800. */
export const SetupCli: React.FC<{ type: [number, number]; items: { at: number; src: string; name: string }[]; pick: number; restart: number }> = ({ type: [a, b], items, pick, restart }) => {
  const f = useCurrentFrame(), cmd = "npx api-anything setup", R = f >= restart;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Win title="Dòng lệnh" w={960} h={270} dark><div style={{ ...abs(30, 36, 900, 130), borderRadius: 40, background: "#0F0B0A", border: `5px solid ${f >= b ? CHARGE : C.accent}`, boxSizing: "border-box", ...row, paddingLeft: 30, ...mono(56) }}><span style={{ color: CHARGE }}>{"> "}</span>{typed(cmd, ((f - a) * cmd.length) / (b - a))}{f % 10 < 6 ? "▌" : ""}</div></Win>
      {items.map((it, k) => { const on = f >= it.at, cur = on && !R && (k === 2 || f < items[k + 1].at); return <div key={it.name} style={{ ...abs(k * 325, 300, 310, 310), ...cream(56), boxShadow: on ? `0 0 0 10px ${cur ? C.accent : CHARGE}, 0 24px 44px rgba(0,0,0,0.35)` : undefined, ...col, gap: 24, scale: String((f >= pick - 4 + k * 3 ? popIn(f, pick - 4 + k * 3, 12) : 0) * (cur ? 1.04 : 0.96)) }}><Logo src={it.src} s={140} /><div style={big(50)}>{it.name}</div>{on && <div style={{ ...abs(230, -16, 92, 92), borderRadius: 46, background: CHARGE, ...mid, scale: String(popIn(f, it.at, 8)) }}><Ico i="check" s={62} w={4.400} /></div>}</div>; })}
      {f < pick - 4 && <div style={{ ...abs(340, 340, 280, 280), translate: `0 ${Math.sin(f / 3) * 12}px` }}><Bot s={280} mood="busy" /></div>}
      <Bar y={645} h={150} f={f} at={restart} size={76} c={C.accentDeep}><svg width={100} height={100} viewBox="0 0 24 24" style={{ rotate: `${f * 14}deg` }}><path d="M20 12a8 8 0 1 1-2.500-5.800" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" /><path d="M21 2.500V8h-5.500" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>KHỞI ĐỘNG LẠI</Bar>
    </div>
  );
};

// ───────────── số đo ─────────────
/** So thời gian một trang: hai đường chạy, con số chốt theo lời. Có dòng nguồn đo. 960×800. */
export const TimeRace: React.FC<{ src?: string; site: string; slow: [number, number, string]; fast: [number, number, string]; max: number; note: number }> = ({ src, site, slow, fast, max, note }) => {
  const f = useCurrentFrame();
  const R = (y: number, t: string, [at, v, lab]: [number, number, string], c: string, head: React.ReactNode) => { const on = f >= at, g = on ? clamp01((f - at) / 14) : 0, w = on ? 872 * (v / max) * (1 - (1 - g) ** 3) : 90 + 50 * Math.sin(f / 4 + y); return <div style={{ ...abs(0, y, 960, 222), ...cream(48) }}><div style={{ ...abs(40, 14, 560, 80), ...row, gap: 18, ...big(54) }}>{head}{t}</div><div style={{ ...abs(470, 10, 450, 90), ...row, justifyContent: "flex-end", ...big(on ? 60 : 46, on ? c : OFF), scale: on ? String(0.8 + 0.2 * popIn(f, at, 8)) : "1", transformOrigin: "100% 50%" }}>{on ? lab : "Đang chạy…"}</div><div style={{ ...abs(44, 116, 872, 80), borderRadius: 40, background: "#E2D8D0" }}><div style={{ width: w, height: 80, borderRadius: 40, background: on ? c : "#CDBFB5" }} /></div></div>; };
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 140), ...metal(48), ...mid, gap: 28, ...big(76, "#fff") }}><div style={{ width: 104, height: 104, ...cream(32), ...mid }}>{src ? <Logo src={src} s={76} /> : <Plane2 s={76} />}</div>{site}</div>
      {R(160, "Trình duyệt", slow, LOW, <Ico i="mouse" s={62} c={C.accentDeep} />)}{R(400, "API Anything", fast, "#2E8E5C", <Ico i="bolt" s={62} c="#2E8E5C" fill="#2E8E5C" />)}
      <Bar y={644} h={150} f={f} at={note} size={54} c={GOLD} ink={INK}><Ico i="search" s={84} c={INK} w={3} /><div style={{ lineHeight: 1.16 }}>Dự án tự đo<br />với trang đã học sẵn</div></Bar>
    </div>
  );
};
/** YouTube hoà, chi phí không phải lúc nào cũng rẻ hơn (cân lắc). 960×800. */
export const TieCost: React.FC<{ src: string; tie: number; cost: number; no: number }> = ({ src, tie, cost, no }) => {
  const f = useCurrentFrame(), T = f >= tie, K = f >= cost, w = T ? 560 : 300 + 200 * Math.abs(Math.sin(f / 6)), a = Math.sin(f / 5) * 11;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 350), ...cream(52) }}><div style={{ ...abs(40, 16, 600, 96), ...row, gap: 24, ...big(68) }}><Logo src={src} s={90} />YouTube</div>{T && <div style={{ ...abs(560, 18, 370, 96), ...clay(GOLD, 40), ...mid, ...big(46), scale: String(popIn(f, tie, 8)) }}>GẦN NHƯ HÒA</div>}
        {["Trình duyệt", "API Anything"].map((t, k) => <div key={t} style={{ ...abs(40, 138 + k * 102, 880, 86), borderRadius: 43, background: "#E2D8D0" }}><div style={{ width: w + (T ? 0 : k * 40) + 180, height: 86, borderRadius: 43, background: k ? "#3E8F60" : C.accent, ...row, paddingLeft: 34, boxSizing: "border-box", ...big(46, "#fff") }}>{t}</div></div>)}</div>
      {K ? <><svg width={960} height={290} viewBox="0 0 960 290" style={{ position: "absolute", left: 0, top: 362 }}><rect x={468} y={40} width={24} height={220} rx={12} fill={INK} /><rect x={380} y={250} width={200} height={30} rx={15} fill={INK} /><g transform={`rotate(${a} 480 46)`}><rect x={190} y={36} width={580} height={20} rx={10} fill={C.accentDeep} />{[200, 760].map((x, k) => <g key={x} transform={`rotate(${-a} ${x} 46)`}><path d={`M${x} 46L${x - 80} 160H${x + 80}Z`} fill="none" stroke={INK} strokeWidth={6} /><path d={`M${x - 96} 160H${x + 96}Q${x + 80} 210 ${x} 210T${x - 96} 160`} fill={k ? "#3E8F60" : C.accent} />{[-40, 0, 40].map((d) => <circle key={d} cx={x + d} cy={142} r={22} fill={GOLD} stroke="#B87D22" strokeWidth={5} />)}</g>)}</g></svg><Bar y={650} h={145} f={f} at={no} size={50}>KHÔNG PHẢI LÚC NÀO CŨNG RẺ HƠN</Bar></>
        : <div style={{ ...abs(330, 420, 300, 300) }}><Bot s={300} mood={T ? "ok" : "busy"} /></div>}
    </div>
  );
};

// ───────────── 3 điều cần nhớ ─────────────
/** Bảng "nhớ 3 điều", ba ô số bật lên. 960×700. */
export const ThreeNotes: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 700 }}>
      <div style={{ ...abs(0, 0, 960, 230), ...clay(GOLD, 60), ...mid, gap: 30, ...big(112) }}><Ico i="warn" s={140} c={INK} w={2.800} />NHỚ 3 ĐIỀU</div>
      {(["bell", "key", "share"] as IconName[]).map((i, k) => <div key={i} style={{ ...abs(k * 325, 280, 310, 380), ...cream(60), ...col, gap: 20, scale: String(pop(f, at + k * 5, 9)), rotate: `${Math.sin(f / 4 + k * 2) * 3}deg` }}><div style={big(190, C.accentDeep)}>{k + 1}</div></div>)}
    </div>
  );
};
/** Hai công tắc Đăng / Gửi gạt về tắt. 960×800. */
export const WriteOff: React.FC<{ a: number; b: number; off: number }> = ({ a, b, off }) => {
  const f = useCurrentFrame(), O = f >= off, g = pop(f, off, 12);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 130), ...row, gap: 26, ...big(76, "#fff") }}><div style={{ width: 120, height: 120, ...clay(C.accent, 40), ...mid, ...big(88, "#fff") }}>1</div>Thao tác ghi</div>
      {([["Đăng bài", "image", a], ["Gửi tin", "mail", b]] as [string, IconName, number][]).map(([t, i, s], k) => <div key={t} style={{ ...abs(0, 160 + k * 220, 960, 200), ...cream(54), ...row, gap: 34, padding: "0 44px", boxSizing: "border-box", ...big(80, O ? OFF : INK), scale: String(0.94 + 0.06 * pop(f, s, 7)) }}><Ico i={i} s={110} c={O ? OFF : C.accentDeep} />{t}<div style={{ flex: 1 }} /><div style={{ position: "relative", width: 240, height: 124, borderRadius: 62, background: O ? "#A89A90" : CHARGE }}><div style={{ ...abs(126 - 116 * g * (O ? 1 : 0), 12, 100, 100), ...cream(50) }} /></div></div>)}
      <Bar y={620} h={160} f={f} at={off} size={88}>MẶC ĐỊNH BỊ TẮT</Bar>
    </div>
  );
};
/** Cookie chép vào máy → LinkedIn cấm tự động → tài khoản chính dễ bị khoá. Hai dải chữ ở lại. 960×800. */
export const CookieRisk: React.FC<{ copy: number; ban: number; auto: number; lock: number; hit: number }> = ({ copy, ban, auto, lock, hit }) => {
  const f = useCurrentFrame(), m = f >= lock ? 2 : f >= ban ? 1 : 0, p = m ? popIn(f, [0, ban, lock][m], 13) : 1, u = clamp01((f - copy) / 14), L = f >= hit;
  const Ck = (s: number) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-4-4 4 4 0 0 1-4-4 4 4 0 0 1-2-2z" fill={GOLD} stroke="#8A5A16" strokeWidth={1.400} />{[[8, 9], [8, 15], [13, 13], [16, 17], [12, 18]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={1.300} fill="#7A4E10" />)}</svg>;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 430), translate: `${(1 - p) * 500}px 0`, opacity: Math.min(1, p) }}>
        {m === 0 && <><div style={abs(0, 20, 400, 360)}><Web w={400} h={360} url="đã đăng nhập"><div style={{ ...abs(100, 30, 200, 200) }}>{Ck(200)}</div></Web></div><div style={abs(520, 30, 440, 400)}><Lap w={410} h={310} bg="#3A302B">{u >= 1 && <div style={{ ...abs(97, 40, 180, 180), scale: String(popIn(f, copy + 14, 8)) }}>{Ck(180)}</div>}</Lap></div>{f >= copy && [0, 1, 2].map((k) => { const v = clamp01((f - copy - k * 3) / 14); return v >= 1 ? null : <div key={k} style={{ ...abs(130 + v * 490, 170 - Math.sin(v * 3.14) * 130, 130, 130), rotate: `${v * 360}deg` }}>{Ck(130)}</div>; })}</>}
        {m === 1 && <><div style={{ ...abs(0, 20, 470, 380), ...clay("#3B6FA8", 54), ...col, gap: 18 }}><Ico i="user" s={150} /><div style={big(88, "#fff")}>LinkedIn</div></div><div style={{ ...abs(660, 70, 270, 270), translate: `${f >= auto ? Math.min(60, (f - auto) * 9) : Math.sin(f / 2) * 14 - 60}px 0`, rotate: `${f >= auto ? 14 : 0}deg` }}><Bot s={270} mood={f >= auto ? "dead" : "busy"} /></div>{f >= auto && <div style={{ ...abs(470, 90, 210, 210), borderRadius: 105, background: LOW, ...mid, scale: String(popIn(f, auto, 7)) }}><div style={{ width: 140, height: 40, borderRadius: 12, background: "#fff" }} /></div>}</>}
        {m === 2 && <><div style={{ ...abs(110, 30, 740, 350), ...cream(56), translate: `${shake(f, hit, 20)}px 0` }}><div style={{ ...abs(44, 60, 210, 210), borderRadius: 105, background: L ? "#A89A90" : C.accent, ...mid }}><Ico i="user" s={150} /></div><div style={{ ...abs(290, 70, 430, 90), ...big(52) }}>Tài khoản chính</div><div style={{ ...abs(290, 170, 380, 34), borderRadius: 17, background: "#D9CEC6" }} /><div style={{ ...abs(290, 226, 270, 34), borderRadius: 17, background: "#D9CEC6" }} /></div>{L && <div style={{ ...abs(660, 180, 220, 220), ...clay(LOW, 60), ...mid, scale: String(popIn(f, hit, 7)), rotate: "8deg" }}><Ico i="lock" s={150} w={2.800} /></div>}</>}
      </div>
      {m === 0 ? <Bar y={470} h={160} f={f} at={copy + 6} size={54} c={GOLD} ink={INK}><Ico i="copy" s={80} c={INK} />COOKIE CHÉP VÀO MÁY BẠN</Bar> : <Bar y={470} h={150} f={f} at={auto} size={66}>CẤM TRUY CẬP TỰ ĐỘNG</Bar>}
      <Bar y={640} h={155} f={f} at={lock + 3} size={53} c={GOLD} ink={INK}><Ico i="warn" s={86} c={INK} w={2.800} />TÀI KHOẢN CHÍNH DỄ BỊ KHÓA</Bar>
    </div>
  );
};
/** Hộp hỏi chia sẻ dữ liệu ẩn danh, con trỏ bấm Từ chối. 960×800. */
export const DeclineShare: React.FC<{ ask: number; no: number }> = ({ ask, no }) => {
  const f = useCurrentFrame(), N = f >= no;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 580), ...metal(56) }}>
        <div style={{ ...abs(40, 30, 880, 120), ...row, gap: 26, ...big(62, "#fff") }}><div style={{ width: 110, height: 110, ...clay(C.accent, 36), ...mid, ...big(80, "#fff") }}>3</div>Lúc cài đặt</div>
        <div style={{ ...abs(30, 176, 900, 200), ...cream(46), ...mid, gap: 26, ...big(58), scale: String(0.94 + 0.06 * pop(f, ask, 7)) }}><Ico i="share" s={100} c={C.accentDeep} /><div style={{ lineHeight: 1.16 }}>Chia sẻ dữ liệu<br />ẩn danh?</div></div>
        <div style={{ ...abs(30, 406, 435, 145), borderRadius: 48, background: "#4A3E38", ...mid, ...big(62, N ? "#7D6A60" : "#fff") }}>Đồng ý</div>
        <div style={{ ...abs(495, 406, 435, 145), ...(N ? clay(CHARGE, 48) : { borderRadius: 48, background: "#4A3E38" }), ...mid, gap: 16, ...big(62, "#fff"), scale: N && f < no + 5 ? "0.9" : "1" }}>{N && <Ico i="check" s={70} w={4.400} />}Từ chối</div>
        {!N && f >= ask && [0, 1, 2, 3].map((k) => { const u = (((f - ask) * 1.5 + k * 8) % 32) / 32; return <div key={k} style={{ ...abs(700 + u * 230, 200 - u * 190, 46, 46), borderRadius: 14, background: [C.accent, BLUE, GOLD, CHARGE][k], opacity: Math.sin(u * 3.14) }} />; })}
      </div>
      <div style={{ position: "absolute", left: track(f, [[6, 120], [ask + 6, 250], [no - 14, 300], [no, 850]]) + (N ? 0 : Math.sin(f / 4) * 20), top: track(f, [[6, 700], [ask + 6, 480], [no - 14, 500], [no, 520]]) }}><Cursor size={140} /></div>
      <Eg x={790} y={-26} />
      <Bar y={620} h={165} f={f} at={no} size={66} c={GOLD} ink={INK}>KHÔNG MUỐN THÌ TỪ CHỐI</Bar>
    </div>
  );
};
/** Vòng tra cứu lặp mỗi ngày: các món tra quay vòng quanh agent, ngày trong tuần sáng dần. 960×800. */
export const DailyLoop: React.FC<{ rep: number }> = ({ rep }) => {
  const f = useCurrentFrame(), I: [string, IconName | "bowl" | "plane"][] = [["Quán ăn", "bowl"], ["Giá vé", "plane"], ["Thời tiết", "sun"], ["Tin mới", "bell"]], d = Math.floor(f / 7) % 7, sp = f < rep ? f * 0.05 : rep * 0.05 + (f - rep) * 0.085;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <svg width={960} height={500} style={{ position: "absolute" }}><ellipse cx={480} cy={245} rx={340} ry={170} fill="none" stroke={C.accent} strokeWidth={12} strokeDasharray="36 26" strokeDashoffset={-f * 7} /></svg>
      <div style={{ ...abs(360, 130, 240, 240) }}><Bot s={240} mood="busy" /></div>
      {I.map(([t, i], k) => { const an = k * Math.PI / 2 + sp, z = Math.sin(an); return <div key={t} style={{ ...abs(480 + Math.cos(an) * 340 - 135, 245 + z * 170 - 75, 270, 150), ...cream(44), ...mid, gap: 14, ...big(44), scale: String(0.88 + z * 0.16), zIndex: z > 0 ? 3 : 0 }}>{i === "bowl" ? <Bowl s={70} /> : i === "plane" ? <Plane2 s={66} /> : <Ico i={i} s={66} c={C.accentDeep} />}{t}</div>; })}
      <div style={abs(0, 520, 960, 110)}>{["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t, k) => <div key={t} style={{ ...abs(k * 138, 0, 130, 110), ...(k <= d ? clay(k === d ? GOLD : CHARGE, 34) : { background: "#3A302B", borderRadius: 34 }), ...mid, ...big(54, k === d ? INK : "#fff") }}>{t}</div>)}</div>
      <Bar y={655} h={145} f={f} at={rep} size={66} c={C.accent}>TRA CỨU LẶP LẠI MỖI NGÀY</Bar>
    </div>
  );
};
