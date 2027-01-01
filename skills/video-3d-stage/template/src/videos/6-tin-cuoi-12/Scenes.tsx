import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, C, L, MONO, P, SANS } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { Toast, Window } from "../../components/Window";
import { Dust, Mat, Podium, RBox, Sparks, Stage3D } from "../../three/Stage3D";
import { Mascot } from "../../three/Props";
import { Beam, Block, fall, Laptop, Txt, V3 } from "../../three/Kit";
import { hop, Panel, put, Rack } from "../../three/KitWork";
import { Cable, FilmCam, Magnifier, Mark } from "../../three/KitStudio";
import { Arrow3D, Barbell, Bottle, Boombox, Cage, Cog, Curtain, DotBall, Flag, Flask, Gift, Meter, Peaks, StopSign, Turnstile, Vault, Wave } from "../../three/KitNews";

const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
export const ITEMS = ([
  ["ZONOS3-Small", "#FFC542", "M4 10v4M8 6.500v11M12 3.500v17M16 7.500v9M20 10v4"],
  ["NOCA", "#7BD13F", "M5 3.500l13 7.500-5.500 1.500L9.500 18z"],
  ["Cinetic v3", "#FF7AA8", "M3.500 9h17v10.500h-17zM3.500 9l2-4.500h15L19 9M9.500 4.500L8 9M15 4.500L13.500 9"],
  ["Claude Opus 5.6", "#FF8A4C", "M3 19.500L9.500 7l4 7 2.500-4 5 9.500zM9.500 7V3h4"],
  ["Reverse API", "#B48CFF", "M8.500 7L3.500 12l5 5M15.500 7l5 5-5 5M13.500 4.500l-3 15"],
  ["GLM-5.4", "#4C9BFF", "M12 3l8.500 4.500L12 12 3.500 7.500zM3.500 12L12 16.500 20.500 12M3.500 16.500L12 21l8.500-4.500"],
] as const).map(([name, color, d]) => ({ name, color, icon: ico(d, color) }));
const COL = ITEMS.map((i) => i.color);
const HOOK = "Tin AI cuối tháng 12";
const Dot: React.FC<{ i?: number }> = ({ i }) => (i === undefined ? <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} /> : <div style={{ width: 26, height: 26 }}>{ITEMS[i].icon}</div>);
const Win: React.FC<{ i?: number; title?: string; url?: string; mode?: "dark" | "light"; children: React.ReactNode }> = ({ i, title, url, mode = "dark", children }) => <Window mode={mode} icon={<Dot i={i} />} title={title ?? (i === undefined ? HOOK : ITEMS[i].name)} url={url}>{children}</Window>;
const lerp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
type Ctx = CanvasRenderingContext2D;

// ───────── 0. Mở đầu ─────────
export const openAt = () => at(0, "mã nguồn") - 1;
export const Hooray: React.FC = () => {
  const f = useCurrentFrame(), o = openAt(), k = go(f, o, 9), y = Math.abs(Math.sin(f / 6.5)) * 0.75;
  return (
    <Win>
      <Stage3D shakes={[o]} cam={[[0, [1.5, 1.9, 7.9, 0, 1.45, 0]], [o, [0.4, 2.1, 9.0, 0, 1.75, 0]], [o + 40, [-0.6, 2.1, 8.5, 0, 1.75, 0]]]}>
        <Gift position={[0.75, -0.3, -0.3]} rotation={[0, -0.25, Math.sin(f / 2.5) * 0.03 * (1 - k)]} color={P.accent} s={1.85} text="MIỄN PHÍ" open={k} />
        {k > 0 && <><pointLight position={[0.75, 2, 0]} intensity={22 * k} color="#FFE08A" /><mesh position={[0.75, 2.3, -0.3]}><cylinderGeometry args={[1.35, 0.6, 2.2, 40, 1, true]} /><meshBasicMaterial color="#FFE9A8" transparent opacity={0.16 * k} side={2} depthWrite={false} toneMapped={false} /></mesh></>}
        {[["</>", 0], ["AI", 1], ["{ }", 2]].map(([t, i]) => { const q = go(f, o + 2 + (i as number) * 4, 14); return q > 0 && <group key={t} position={[0.75 + ((i as number) - 1) * 0.95 * q, 1.1 + q * (1.9 + (i === 1 ? 0.4 : 0)) + Math.sin(f / 8 + (i as number)) * 0.07, 0.1]} rotation={[0, (1 - q) * 5, 0]}><RBox size={[0.68, 0.68, 0.22]} r={0.1}><Mat color={COL[[0, 1, 5][i as number]]} glow={0.2} /></RBox><Txt text={t as string} h={0.36} color="#10181B" position={[0, 0, 0.12]} /></group>; })}
        <group position={[-1.15, -0.3 + y, 0.8]} rotation={[0, 0.5, Math.sin(f / 6.5) * 0.08]} scale={0.8}><Mascot happy armLift={0.95} hits={[0, 20, 41, 61]} blinks={[]} /></group><Sparks at={o} from={[0.75, 1.5, 0]} n={44} />
      </Stage3D>
    </Win>
  );
};
export const loadAt = () => at(0, "tải về") - 1;
export const crushAt = () => at(0, "tá hỏa") + 4;
export const Crush: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "hí hửng") - 5, c = crushAt(), no = at(0, "không chạy"), k = go(f, loadAt(), c - 8 - loadAt(), (t) => t), dn = f >= c;
  return (
    <Win title="Đang tải về máy">
      <Stage3D shakes={[c, c + 4]} cam={[[a, [-1.0, 1.8, 7.4, 0.1, 1.15, 0]], [c - 8, [-0.3, 2.0, 8.4, 0, 1.4, 0]], [no, [0.4, 2.0, 8.3, 0, 1.35, 0]], [no + 40, [0.8, 2.0, 7.9, 0, 1.3, 0]]]}>
        <RBox size={[4.6, 0.2, 2.1]} r={0.06} position={[0.3, 0.0, 0]}><Mat color="#B98A5E" rough={0.7} /></RBox>
        <group position={[0.55, 0.1, 0.1]} scale={[1.35, dn ? 0.1 : 1.35, 1.35] as unknown as number}><Laptop color={dn ? "#39444B" : P.hero} on={dn ? 0 : 1} />{!dn && <group position={[0, 1.0, 0.05]}><Beam a={[-0.7, 0, 0]} b={[0.7, 0, 0]} color="#2B363D" r={0.06} />{k > 0 && <Beam a={[-0.7, 0, 0.02]} b={[-0.7 + 1.4 * k, 0, 0.02]} color={C.ok} r={0.065} />}</group>}</group>
        {f > c - 9 && <group position={[0.55, 0.28 + fall(f, c, 5, 9), 0.1]} rotation={[0, 0, dn ? 0.05 * Math.sin((f - c) / 2) * Math.exp(-(f - c) / 8) : 0.1]}><RBox size={[2.3, 1.7, 1.5]} r={0.08} position={[0, 0.85, 0]}><Mat color="#7E5A3C" rough={0.8} /></RBox>{[-0.95, 0.95].map((x) => <RBox key={x} size={[0.18, 1.74, 1.54]} r={0.02} position={[x, 0.85, 0]}><Mat color="#A9764A" rough={0.8} /></RBox>)}<Txt text="MÔ HÌNH AI" h={0.36} position={[0, 1.08, 0.76]} /><Txt text="siêu nặng" h={0.3} color="#FFD98A" position={[0, 0.66, 0.76]} /></group>}
        {dn && [0, 1, 2, 3].map((i) => { const t = ((f / 24 + i / 4) % 1); return <mesh key={i} position={[0.55 + (i - 1.5) * 0.75, 0.35 + t * 1.1, 0.95]} scale={0.12 + t * 0.2}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#AEB7BC" transparent opacity={0.45 * (1 - t)} depthWrite={false} /></mesh>; })}
        <group position={[-1.35, -0.3 + (dn ? 0 : Math.abs(Math.sin(f / 5)) * 0.25), 1.15]} rotation={[0, 0.5, dn ? 0.06 * Math.sin(f / 1.5) * Math.exp(-(f - c) / 20) : 0]} scale={0.68}><Mascot happy={!dn} armLift={dn ? 0.95 : 0.7} hits={[c]} blinks={[c + 12, c + 18, no + 14]} /></group><Dust at={c} n={26} r={2} /><Sparks at={c} from={[0.55, 0.3, 0.9]} n={24} />
      </Stage3D>
      {f > no - 2 && <Toast at={no - 2} y={38} tone="bad">Máy không chạy nổi</Toast>}
    </Win>
  );
};
export const billAt = () => at(0, "trả tiền") - 1;
export const Bill: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "hoặc vẫn") - 5, b = billAt(), g = Math.max(0, f - b), y = f < b ? 0 : 1.3 * (1 - Math.exp(-g / 3) * Math.cos(g / 2.2)), sw = Math.sin(g / 4) * 0.12 * Math.exp(-g / 26);
  return (
    <Win title="Hộp quà miễn phí?">
      <Stage3D shakes={[b]} cam={[[a, [1.2, 1.7, 7.5, 0, 1.1, 0]], [b, [0.5, 1.9, 8.6, 0, 1.6, 0]], [b + 36, [-0.5, 2.0, 8.5, 0, 1.65, 0]]]}>
        <Gift position={[0.55, -0.3, 0]} rotation={[0, -0.15, f < b ? Math.sin(f * 1.1) * 0.04 : 0]} color={P.accent} s={1.5} text="MIỄN PHÍ" open={go(f, b, 5)} />
        {g > 0 && <group position={[0.55, 0.85, 0]} rotation={[0, 0, sw]}>{Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[0, (i / 9) * y, 0]} rotation={[Math.PI / 2 + 0.12, 0, 0]}><torusGeometry args={[0.26, 0.04, 8, 30]} /><Mat color="#D3D9DE" metal={0.8} rough={0.25} /></mesh>)}<group position={[0, y + 0.55, 0.05]} scale={Math.min(1, g / 4)}><Panel k="bill" w={1.65} h={1.35} d={0.06} pad={0.04} frame="#E1E6E6" draw={(c: Ctx, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); put(c, "HÓA ĐƠN", w / 2, 50, 54, "#E5383B", "center", 800); c.fillStyle = "#C5CED1"; [0, 1, 2].forEach((i) => { c.fillRect(28, 100 + i * 34, 150 - i * 24, 14); c.fillRect(w - 88, 100 + i * 34, 60, 14); }); c.fillStyle = "#10181B"; c.fillRect(28, 202, w - 56, 5); put(c, "$$$", w - 30, 236, 48, "#10181B", "right", 800); }} /></group></group>}
        <group position={[-1.25, -0.3, 0.9]} rotation={[0, 0.5, g ? 0.1 * Math.exp(-g / 10) : 0]} scale={0.74}><Mascot armLift={g ? 0.9 : 0.3} hits={[b + 3]} blinks={[a + 8, b + 14, b + 20]} /></group><Sparks at={b} from={[0.55, 1.1, 0.4]} n={28} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};
export const buryAt = () => at(0, "đọc không") - 2;
export const Flood: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Tin AI") - 6, b = buryAt(), lv = track(f, [[a, [0]], [b, [0.55]], [b + 42, [1]]])[0], N = 64;
  return (
    <Win title="Tin AI mỗi ngày">
      <Stage3D shakes={Array.from({ length: 9 }, (_, i) => a + 14 + i * 11)} cam={[[a, [-1.4, 1.6, 6.8, 0, 1.4, 0]], [b, [0.3, 2.2, 8.0, 0, 1.3, 0]], [b + 50, [0.9, 2.5, 7.3, 0, 1.2, 0]]]}>
        {Array.from({ length: N }, (_, i) => { const h = a + 3 + i * 1.5, x = (rnd(i) - 0.5) * 4.6, z = (rnd(i + 50) - 0.5) * 2.6 + 0.35, near = Math.hypot(x, z - 0.2) < 0.95, y = -0.1 + Math.floor(i / 16) * 0.4 + rnd(i + 9) * 0.12 + (near ? 0.15 : 0), px = near ? x * 0.4 + Math.sign(x || 1) * 0.95 : x; return f > h - 9 && <group key={i} position={[px, y + fall(f, h, 5, 9), z]} rotation={[rnd(i + 2) * 0.5 - 0.2, rnd(i + 3) * 1.2 - 0.6, rnd(i + 4) * 0.6 - 0.3]}><RBox size={[0.72, 0.46, 0.3]} r={0.05}><Mat color={i % 4 ? "#E6ECEC" : COL[i % 6]} rough={0.5} /></RBox><Txt text="TIN" h={0.27} color="#10181B" position={[0, 0, 0.155]} /></group>; })}
        <group position={[0, -0.28, 0.1]} rotation={[0, 0, Math.sin(f / 4) * 0.05]} scale={0.92}><Mascot armLift={mix(0.3, 1, lv)} hits={[a + 14, a + 26, b + 4, b + 18]} blinks={[a + 16, a + 34, b + 8, b + 16, b + 30]} /></group>
      </Stage3D>
    </Win>
  );
};
export const sixHits = () => [0, 1, 2, 3, 4, 5].map((i) => at(0, "6 cái") - 2 + i * 5);
export const tagHits = () => [0, 1, 2, 3, 4, 5].map((i) => at(0, "cái giá") - 2 + i * 4);
export const SixGifts: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Nên đây") - 6, H = sixHits(), T = tagHits(), X = (i: number) => ((i % 3) - 1) * 1.6, Y = (i: number) => (i < 3 ? 1.58 : -0.3), Z = (i: number) => (i < 3 ? -0.9 : 0.25);
  return (
    <Win title="6 cái tên đáng chú ý">
      <Stage3D shakes={[...H, ...T]} cam={[[a, [1.3, 2.4, 8.3, 0, 1.45, 0]], [H[5], [0.2, 2.3, 8.9, 0, 1.45, 0]], [T[0], [-0.5, 2.2, 8.7, 0, 1.4, 0]], [T[5] + 24, [0.6, 2.1, 8.0, 0, 1.35, 0]]]}>
        <RBox size={[5.2, 1.75, 1.2]} r={0.08} position={[0, 0.68, -1.1]}><Mat color="#27323A" /></RBox>
        {ITEMS.map((it, i) => <group key={it.name} position={[X(i), Y(i) + fall(f, H[i], 4, 8), Z(i)]} scale={1}><Gift color={it.color} s={1.02} open={go(f, H[i] + 8, 9) * (1 - go(f, T[0] - 12, 10))} />
          {f > T[i] - 7 && <group position={[0.1, 0.48 + fall(f, T[i], 2.5, 7), 0.64]} rotation={[0, 0, -0.12 + 0.2 * Math.sin((f - T[i]) / 3) * Math.exp(-Math.max(0, f - T[i]) / 14)]}><RBox size={[0.78, 0.42, 0.07]} r={0.03}><Mat color="#FFFFFF" /></RBox><Txt text="Giá?" h={0.28} color="#E5383B" position={[0.03, 0, 0.04]} /></group>}<Sparks at={H[i] + 9} from={[0, 1, 0.3]} n={9} color={it.color} /></group>)}
      </Stage3D>
    </Win>
  );
};

// ───────── 1. ZONOS3 ─────────
export const boxAt = () => at(1, "Zyphra") - 1;
export const Zonos: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Đầu tiên,") - 6, h = boxAt(), n = at(1, "ZONOS3-Small,") - 2;
  return (
    <Win i={0} url="Zyphra/ZONOS3-Small">
      <Stage3D shakes={[h, n]} cam={[[a, [-1.4, 1.8, 8.2, 0, 1.3, 0]], [h, [-0.5, 1.8, 8.2, 0, 1.25, 0]], [n + 30, [0.6, 1.8, 7.9, 0, 1.3, 0]]]}>
        <Podium pulseAt={h} ring={COL[0]} /><group position={[0.35, fall(f, h, 4.5, 9), 0]} rotation={[0, -0.12 + 0.05 * Math.sin(f / 9), 0]}><Boombox color={COL[0]} beat={f > h ? 1 : 0} label="ZONOS3-Small" /></group>
        <group position={[-1.4, 0 + Math.abs(Math.sin(f / 5)) * 0.16 * (f > h ? 1 : 0), 0.9]} rotation={[0, 0.4, f > h ? Math.sin(f / 5) * 0.1 : 0]} scale={0.56}><Mascot happy={f > h} armLift={0.6 + 0.3 * Math.sin(f / 5)} blinks={[a + 10]} /></group>
        {f > h && [0, 1, 2].map((i) => { const t = ((f - h) / 30 + i / 3) % 1; return <mesh key={i} position={[0.35, 0.7, 0.45]}><torusGeometry args={[0.9 + t * 1.9, 0.02, 8, 70]} /><meshBasicMaterial color={COL[0]} transparent opacity={(1 - t) * 0.55} depthWrite={false} toneMapped={false} /></mesh>; })}<Dust at={h} /><Sparks at={n} from={[0.35, 1.4, 0.5]} n={26} />
      </Stage3D>
      <Toast at={n} tone="ok" y={40}>Đã mở mã</Toast>
    </Win>
  );
};
export const jobHits = () => [at(1, "đọc chữ") - 2, at(1, "chép lời") - 2, at(1, "trả lời") - 2];
const lines = (n: number) => (c: Ctx, w: number, h: number) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); put(c, "Bản chép lời", w / 2, 40, 40); [0.9, 0.7, 0.85, 0.5].forEach((v, i) => { if (i < n) { c.fillStyle = i ? "#8C9AA0" : "#E39A00"; c.fillRect(26, 84 + i * 42, (w - 52) * v, 18); } }); };
export const ThreeJobs: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "một mô") - 6, H = jobHits(), ph = f < H[1] ? 0 : f < H[2] ? 1 : 2, t0 = H[ph], g = f - t0, on = f >= H[0];
  return (
    <Win i={0} title="Ba việc trong một mô hình">
      <Stage3D shakes={H} cam={[[a, [0.5, 2.1, 7.2, 0, 1.0, 0]], [H[0], [0.3, 2.1, 9.2, 0, 1.25, 0]], [H[1], [-0.5, 2.1, 9.0, 0, 1.25, 0]], [H[2], [0.5, 2.1, 9.0, 0, 1.3, 0]], [H[2] + 44, [-0.3, 2.1, 8.7, 0, 1.3, 0]]]}>
        <group position={[0, -0.3, 0]} scale={0.82}><Boombox color={COL[0]} beat={on ? 1 : 0.1} /></group>
        {on && ph === 0 && <>{["Xin", "chào", "bạn"].map((w, i) => { const t = lerp(f, t0 + i * 9, t0 + i * 9 + 15); return t < 1 && <group key={w} position={hop([-2.05, 1.9 - i * 0.55, 0.3], [-0.35, 0.5, 0.5], t, 0.5)} scale={pop(f, t0 - 4 + i * 4) * (1 - t * 0.5)}><Block text={w} bg="#FFFFFF" size={[0.95, 0.46, 0.14]} h={0.32} /></group>; })}<Wave position={[1.9, 0.55, 0.2]} w={1.3} n={11} color={COL[0]} k={go(f, t0 + 12, 9)} amp={1.1} /></>}
        {ph === 1 && <><Wave position={[-1.85, 0.55, 0.2]} w={1.3} n={11} color={COL[0]} k={1 - go(f, t0 + 22, 10)} amp={1.1} /><group position={[1.72, 1.35, 0.1]} rotation={[0, -0.25, 0]} scale={pop(f, t0)}><Panel k={`tr${Math.min(4, Math.floor(g / 6))}`} w={1.5} h={1.3} draw={lines(Math.min(4, Math.floor(g / 6)))} frame="#DDE3E4" /></group></>}
        {ph === 2 && <><group position={[-1.5, 1.95, 0.3]} scale={pop(f, t0)}><Block text="Ai đang nói?" bg="#FFFFFF" size={[1.75, 0.52, 0.16]} h={0.3} /><mesh position={[0.4, -0.33, 0]} rotation={[0, 0, Math.PI - 0.4]}><coneGeometry args={[0.13, 0.32, 4]} /><Mat color="#FFFFFF" /></mesh></group><group position={[1.45, 1.55, 0.3]} scale={pop(f, t0 + 16)}><Block text="Hai người" bg={COL[0]} size={[1.5, 0.52, 0.16]} h={0.32} /><mesh position={[-0.4, -0.33, 0]} rotation={[0, 0, Math.PI + 0.4]}><coneGeometry args={[0.13, 0.32, 4]} /><Mat color={COL[0]} /></mesh></group></>}
        <group position={[0, 0.74, 0.05]} rotation={[0, 0, Math.sin(f / 5) * 0.05]} scale={0.5}><Mascot happy={on} hits={H} armLift={0.5 + 0.35 * Math.sin(f / 5)} blinks={[a + 8]} /></group>
        {H.map((h, i) => <group key={h} position={[(i - 1) * 0.55, 2.95, 0]}><mesh><sphereGeometry args={[0.15, 24, 16]} /><Mat color={f >= h ? COL[0] : "#46525A"} glow={f >= h ? 0.5 : 0} /></mesh></group>)}<Sparks at={H[1]} from={[0, 0.8, 0.5]} n={14} /><Sparks at={H[2] + 16} from={[1.4, 1.6, 0.4]} n={16} />
      </Stage3D>
      {on && <Toast key={ph} at={t0} y={706}>{["1. Đọc chữ thành giọng", "2. Chép lời từ âm thanh", "3. Hỏi đáp về đoạn ghi âm"][ph]}</Toast>}
    </Win>
  );
};
export const heavyAt = () => at(1, "GPU máy") - 1;
export const miniAt = () => at(1, "ZONOS3-Mini.") - 2;
export const NeedGpu: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Có điều") - 6, h = heavyAt(), pc = at(1, "máy cá") - 2, m = miniAt(), s = go(f, pc, 12, EASE_IO), x = -s * 5.6;
  return (
    <Win i={0} title="Chạy trên máy nào?">
      <Stage3D shakes={[h, m]} cam={[[a, [1.2, 2.2, 8.2, 0, 1.25, 0]], [h, [0.3, 2.2, 8.0, 0, 1.25, 0]], [pc, [0, 2.2, 8.0, 0, 1.25, 0]], [m + 34, [0.5, 2.0, 7.7, 0, 1.25, 0]]]}>
        <group position={[x, 0, 0]}>{[-1.35, 1.35].map((q, i) => <Rack key={q} position={[q, -0.3, -0.5]} h={2.5} load={f > h ? 0.95 : 0.2} seed={i} />)}<group position={[0, -0.3, 0.1]}><RBox size={[1.9, 0.5, 1.4]} r={0.06} position={[0, 0.25, 0]}><Mat color="#36434B" /></RBox></group><group position={[0, 0.2 + fall(f, h, 4, 9), 0.1]} scale={0.66}><Boombox color={COL[0]} beat={f > h ? 1 : 0} label="Small" /></group>{f > h && <group position={[0, 2.25, 0.3]} scale={pop(f, h)}><Block text="Cần GPU máy chủ" bg="#FF5A62" size={[2.75, 0.56, 0.16]} h={0.36} /></group>}</group>
        {s > 0 && <group position={[x + 5.6, 0, 0]}><RBox size={[3.6, 0.18, 1.8]} r={0.06} position={[0, -0.05, 0]}><Mat color="#B98A5E" rough={0.7} /></RBox><group position={[-0.35, 0.04, 0]} scale={0.95}><Laptop color={P.hero} on={1} /></group><group position={[1.1, 0.05 + fall(f, m, 3.5, 8), 0.45]} scale={0.38}><Boombox color={COL[0]} beat={1} /></group>{f > m && <group position={[0, 2.25, 0.3]} scale={pop(f, m)}><Block text="Dùng ZONOS3-Mini" bg={C.ok} size={[2.95, 0.56, 0.16]} h={0.36} /></group>}<group position={[-1.2, -0.3, 1.25]} rotation={[0, 0.5, 0]} scale={0.52}><Mascot happy={f > m} armLift={0.7} hits={[m]} blinks={[pc + 14]} /></group></group>}
        <Sparks at={h} from={[0, 1, 0.8]} n={18} color="#FF9BA1" /><Sparks at={m} from={[1.1, 0.5, 0.7]} n={26} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

// ───────── 2. NOCA ─────────
export const nocaAt = () => at(2, "NOCA,") - 1;
export const Noca: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Thứ 2") - 6, n = nocaAt(), y = mix(-2.6, 0, go(f, a + 2, n - a - 6, EASE_IO));
  return (
    <Win i={1} url="NVIDIA/NOCA">
      <Stage3D shakes={[n]} cam={[[a, [0, 1.2, 7.2, 0, 1.0, 0]], [n, [0.9, 1.9, 7.4, 0, 1.4, 0]], [n + 30, [-0.6, 1.9, 6.6, 0, 1.4, 0]]]}>
        <mesh position={[0, -0.24, 0]}><cylinderGeometry args={[1.75, 1.85, 0.12, 60]} /><Mat color="#2B363D" /></mesh><mesh position={[0, -0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.4, 60]} /><meshBasicMaterial color="#05080A" /></mesh><mesh position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.42, 0.04, 10, 70]} /><meshBasicMaterial color={COL[1]} toneMapped={false} /></mesh>
        <group position={[0, y - 0.15, 0]} scale={0.95}><Mascot color={COL[1]} armLift={f > n ? 0.8 : 0.2} happy={f > n} hits={[n]} blinks={[n + 18]} turn={f < n ? (f - a) * 0.12 : 0}><group position={[0.5, 0.95, 0.2]}><Arrow3D position={[-0.35, 0.1 + Math.sin(f / 6) * 0.08, 0]} scale={0.85} /></group></Mascot></group>
        {[0, 1].map((i) => { const t = ((f - a) / 24 + i / 2) % 1; return <mesh key={i} position={[0, -0.1 + t * 2.6, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.4, 0.015, 8, 70]} /><meshBasicMaterial color={COL[1]} transparent opacity={(1 - t) * 0.7} toneMapped={false} /></mesh>; })}<Sparks at={n} from={[0, 1.4, 0.8]} n={34} color="#D5FFB8" />
      </Stage3D>
    </Win>
  );
};
const desk = (k: number) => (c: Ctx, w: number, h: number) => { c.fillStyle = "#2F6FA8"; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { c.fillStyle = COL[i]; c.beginPath(); c.roundRect(20, 20 + i * 54, 42, 42, 9); c.fill(); } if (k) { c.fillStyle = "#fff"; c.beginPath(); c.roundRect(92, 40, w - 120, h - 76, 12); c.fill(); put(c, "Báo cáo", 92 + (w - 120) / 2, 84, 40); c.fillStyle = "#B7C2C5"; [0, 1, 2].forEach((i) => c.fillRect(116, 124 + i * 30, (w - 170) * (1 - i * 0.2), 12)); } };
const web = (k: number) => (c: Ctx, w: number, h: number) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#DDE5E6"; c.fillRect(0, 0, w, 46); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(70, 9, w - 100, 28, 14); c.fill(); for (let i = 0; i < 3; i++) { c.fillStyle = k ? COL[i + 2] : "#E3EAEA"; c.beginPath(); c.roundRect(18 + i * ((w - 20) / 3), 66, (w - 56) / 3, 108, 10); c.fill(); } c.fillStyle = k ? COL[1] : "#C5CED1"; c.beginPath(); c.roundRect(w / 2 - 70, h - 66, 140, 44, 22); c.fill(); };
const term = (k: number) => (c: Ctx, w: number, h: number) => { c.fillStyle = "#0B1013"; c.fillRect(0, 0, w, h); c.font = `600 32px ${MONO}`; c.textAlign = "left"; c.textBaseline = "middle"; ["$ ls", "anh.png  ghi-chu", "$ chay thu"].forEach((t, i) => { if (i <= k) { c.fillStyle = i === 1 ? "#9FB0B5" : "#7BD13F"; c.fillText(t, 22, 46 + i * 54); } }); };
export const clickHits = () => [at(2, "trên máy") + 6, at(2, "trình duyệt") + 2, at(2, "terminal,")];
export const Hands: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "một agent") - 6, H = clickHits(), PX = [-1.5, 1.5, 0], PY = [2.25, 2.25, 0.72], t: [number, number[]][] = [[a, [2.6, 0.3]], [H[0] - 22, [0.5, 1.2]], [H[0] - 2, [-1.3, 2.25]], [H[0] + 8, [-1.3, 2.25]], [H[1] - 3, [1.6, 2.0]], [H[1] + 6, [1.6, 2.0]], [H[2] - 3, [0.3, 0.75]], [H[2] + 40, [0.3, 0.7]]], [cx, cy] = track(f, t), dn = H.some((h) => f >= h - 1 && f < h + 4);
  return (
    <Win i={1} title="Agent tự thao tác">
      <Stage3D shakes={H} cam={[[a, [1.2, 1.9, 9.2, 0, 1.5, 0]], [H[0], [-0.5, 1.9, 9.2, 0, 1.5, 0]], [H[1], [0.5, 1.9, 9.2, 0, 1.5, 0]], [H[2] + 26, [0, 1.8, 8.8, 0, 1.45, 0]]]}>
        {[desk, web, term].map((d, i) => { const on = f >= H[i], k = i === 2 ? Math.min(2, Math.floor(Math.max(0, f - H[2] + 4) / 6)) : on ? 1 : 0; return <group key={i} position={[PX[i], PY[i], i === 2 ? 0.1 : -0.5]} rotation={[0, -PX[i] * 0.09, 0]}><group scale={on ? 1 + 0.08 * Math.exp(-(f - H[i]) / 5) : 0.94}><Panel k={`scr${i}${k}`} w={i === 2 ? 2.1 : 2.2} h={i === 2 ? 1.15 : 1.35} draw={d(k)} frame={on ? COL[1] : "#3A464D"} /></group>{f >= H[i] && f < H[i] + 14 && <mesh position={[0.2, -0.1, 0.12]}><torusGeometry args={[0.1 + (f - H[i]) * 0.05, 0.025, 8, 40]} /><meshBasicMaterial color="#fff" transparent opacity={1 - (f - H[i]) / 14} toneMapped={false} /></mesh>}</group>; })}
        <Arrow3D position={[cx, cy, 0.75 - (dn ? 0.25 : 0)]} rotation={[0, 0, 0.08]} scale={0.95} color={COL[0]} />
        <group position={[-1.65, -0.3, 0.9]} rotation={[0, 0.5, 0]} scale={0.52}><Mascot color={COL[1]} armLift={0.55 + 0.4 * Math.sin(f / 3)} blinks={[a + 14, H[0] + 12]} happy={f > H[2]} /></group>
      </Stage3D>
    </Win>
  );
};
export const cageAt = () => at(2, "môi trường") + 2;
export const Sandbox: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "chạy trong") - 5, h = cageAt();
  return (
    <Win i={1} title="Môi trường cách ly">
      <Stage3D shakes={[h]} cam={[[a, [-1.4, 2.4, 8.3, 0, 1.3, 0]], [h, [0.3, 2.4, 8.3, 0, 1.3, 0]], [h + 36, [1.2, 2.2, 7.6, 0, 1.3, 0]]]}>
        <RBox size={[3.5, 0.2, 2.5]} r={0.06} position={[0, -0.2, 0]}><Mat color="#2B363D" /></RBox><Cage position={[0, -0.1, 0]} s={[3.3, 2.7, 2.3]} k={go(f, h - 10, 10, (t) => t * t)} color={COL[1]} />
        <group position={[-0.5, -0.1, 0.1]} scale={0.8}><Mascot color={COL[1]} armLift={0.5 + 0.3 * Math.sin(f / 4)} hits={[h]} happy={f > h} blinks={[a + 9]} /></group><group position={[0.95, 0.85, -0.2]} rotation={[0, -0.4, 0]}><Panel k="scr22" w={1.3} h={0.95} draw={term(2)} /></group>
        {f > h && <group position={[0, 2.85, 1.15]} scale={pop(f, h + 2)}><Block text="CÁCH LY" bg={COL[1]} size={[1.6, 0.48, 0.14]} h={0.34} /></group>}<Sparks at={h} from={[0, 1.2, 1.2]} n={28} color="#D5FFB8" />
      </Stage3D>
    </Win>
  );
};
export const idAt = () => at(2, "đừng giao") + 5;
export const LabOnly: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Đây là") - 6, lab = at(2, "thử nghiệm") - 2, d = at(2, "đừng giao") - 4, x = idAt(), g = Math.max(0, f - x - 3), k = go(f, d, 9);
  return (
    <Win i={1} title="Đồ thử nghiệm">
      <Stage3D shakes={[lab, x]} cam={[[a, [1.4, 2.0, 7.4, 0, 1.25, 0]], [lab, [0.5, 2.0, 7.2, 0, 1.25, 0]], [d, [-0.3, 2.0, 7.8, 0, 1.3, 0]], [x + 36, [0.4, 2.0, 7.4, 0, 1.3, 0]]]}>
        <RBox size={[4.8, 0.2, 1.7]} r={0.06} position={[0, -0.05, 0.4]}><Mat color="#DDE5E6" rough={0.5} /></RBox>
        {[[-1.75, COL[1], 0.85], [1.75, COL[5], 0.85], [1.05, COL[2], 0.6]].map(([q, c, s], i) => <Flask key={i} position={[q as number, 0.05, i === 2 ? 0.8 : 0.3]} color={c as string} scale={(s as number) * pop(f, a + 2 + i * 4)} />)}
        <group position={[-0.25, -0.1, -0.6]} scale={0.98}><Mascot color={COL[1]} armLift={f > x ? 0.15 : 0.6} hits={[lab, x]} blinks={[a + 14, x + 12]}>{[-0.34, 0.34].map((q) => <mesh key={q} position={[q, -0.62, 0.72]}><torusGeometry args={[0.3, 0.06, 12, 36]} /><Mat color={P.gear} rough={0.3} /></mesh>)}</Mascot></group>
        {f > lab && f < d + 6 && <group position={[0, 2.55, 0.2]} scale={pop(f, lab) * (1 - k)}><Block text="Cho người nghiên cứu" bg={COL[0]} size={[3.1, 0.52, 0.14]} h={0.33} /></group>}
        {k > 0 && <group position={[mix(3.5, 0.1, k) + g * 0.07, 1.0 + g * 0.1 - g * g * 0.012, 1.45 + g * 0.05]} rotation={[g * 0.06, 0, 0.05 - g * 0.05]}><Panel k="idcard" w={1.95} h={1.15} d={0.05} pad={0.03} frame="#FFFFFF" draw={(c: Ctx, w, h) => { c.fillStyle = "#EAF6F8"; c.fillRect(0, 0, w, h); c.fillStyle = "#0FB9D1"; c.fillRect(0, 0, w, 52); put(c, "TÀI KHOẢN THẬT", w / 2, 28, 34, "#fff", "center", 800); c.fillStyle = "#9FB0B5"; c.beginPath(); c.arc(76, 120, 30, 0, 7); c.fill(); c.beginPath(); c.arc(76, 212, 52, Math.PI, 0); c.fill(); [0, 1, 2].forEach((i) => c.fillRect(160, 92 + i * 36, 190 - i * 40, 16)); }} />{f > x && <Mark ok={false} position={[0, 0, 0.25]} scale={1.7 * (1 + 0.6 * Math.exp(-(f - x) / 3))} r={0.085} />}</group>}<Sparks at={x} from={[0.1, 1.1, 1.6]} n={22} color="#FF9BA1" />
      </Stage3D>
      {f > x && <Toast at={x + 4} y={38} tone="bad">Đừng giao tài khoản thật</Toast>}
    </Win>
  );
};

// ───────── 3. Cinetic ─────────
export const curtainAt = () => at(3, "Cinetic") - 1;
export const Cinema: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Thứ 3") - 6, h = curtainAt(), fr = at(3, "skill miễn") - 1, k = go(f, h, 16, EASE_IO);
  return (
    <Win i={2} url="Leonxlnx/cinetic">
      <Stage3D shakes={[fr]} cam={[[a, [0, 1.8, 8.6, 0, 1.6, 0]], [h, [0, 1.8, 8.2, 0, 1.6, 0]], [fr + 26, [0.5, 1.8, 7.3, 0, 1.55, 0]]]}>
        <Curtain open={k} color="#C2315C" z={-0.2} /><RBox size={[5.6, 0.3, 1.6]} r={0.05} position={[0, -0.18, 0.2]}><Mat color="#8D5F39" rough={0.7} /></RBox>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.9, 1.9, -0.6]} rotation={[0, 0, s * 0.35]}><coneGeometry args={[0.95, 4.2, 40, 1, true]} /><meshBasicMaterial color="#FFF0C0" transparent opacity={0.12 * k} side={2} depthWrite={false} toneMapped={false} /></mesh>)}
        <group position={[0, 2.25, -0.75]} scale={k}><Block text="Cinetic v3" bg={COL[2]} size={[2.7, 0.8, 0.24]} h={0.55} glow={0.2} /></group><group position={[-0.55, -0.03, -0.5]} scale={0.72}><Mascot color={COL[2]} happy={f > h + 8} armLift={0.9} hits={[fr]} /></group>
        {f > fr && <group position={[0.85, 0.5, 0.6]} rotation={[0, 0, -0.06]} scale={pop(f, fr)}><Block text="MIỄN PHÍ" bg={C.ok} size={[1.55, 0.5, 0.14]} h={0.33} /></group>}<Sparks at={h + 12} from={[0, 1.8, 0.3]} n={40} />
      </Stage3D>
    </Win>
  );
};
export const plugAt = () => [at(3, "Claude Code") - 1, at(3, "Codex") - 1];
export const actionAt = () => at(3, "làm video") - 1;
export const Shoot: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "giúp") - 4, H = plugAt(), s = actionAt(), w = f < s ? 0.9 : 0.9 + (f - s) * 0.045, R = 2.25, mv = at(3, "có chuyển") - 2;
  return (
    <Win i={2} title="Phim giới thiệu sản phẩm">
      <Stage3D shakes={[...H, s]} tint={1.1} cam={[[a, [0.4, 2.1, 8.0, 0, 1.1, 0]], [H[1] + 8, [0, 2.2, 8.4, 0, 1.15, 0]], [s + 6, [-1.3, 2.3, 8.6, 0, 1.15, 0]], [mv, [0.9, 2.2, 8.4, 0, 1.2, 0]], [mv + 32, [1.5, 1.9, 7.4, 0, 1.2, 0]]]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.29, 0]}><ringGeometry args={[R - 0.06, R + 0.06, 90]} /><meshBasicMaterial color={COL[2]} toneMapped={false} /></mesh>
        <Bottle position={[0, -0.3, 0]} color={f < s ? "#6E7C84" : blend(COL[0], COL[2], 0.5 + 0.5 * Math.sin((f - s) / 12))} spin={f < s ? 0.005 : 0.07} scale={1.05} />
        <group position={[Math.sin(w) * R, -0.3, Math.cos(w) * R * 0.8]} rotation={[0, w + Math.PI, 0]}><FilmCam scale={0.62} rec={f > s} /></group>
        {["Claude Code", "Codex"].map((t, i) => { const k = go(f, H[i] - 8, 9), sd = i ? 1 : -1; return f > H[i] - 8 && <group key={t}><group position={[sd * mix(4, 1.45, k), 2.55, -0.5]}><Block text={t} bg={i ? "#FFFFFF" : COL[3]} size={[i ? 1.25 : 1.95, 0.52, 0.18]} h={0.33} /></group><Cable k={go(f, H[i] + 2, 10)} color={i ? "#FFFFFF" : COL[3]} pts={[[sd * 1.4, 2.28, -0.5], [sd * 1.2, 1.4, -0.7], [sd * 0.9, 0.3, -0.5], [sd * 0.75, -0.15, -0.3]]} r={0.035} /></group>; })}
        {f > s && Array.from({ length: 10 }, (_, i) => { const t = ((f - s) / 32 + i / 10) % 1, q = i * 2.4; return <mesh key={i} position={[Math.cos(q + t * 2) * 1.1, t * 2.4, Math.sin(q + t * 2) * 1.1]} scale={0.05 * (1 - t) + 0.02}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color={COL[i % 6]} toneMapped={false} /></mesh>; })}<Sparks at={s} from={[0, 1.2, 0.6]} n={34} />
      </Stage3D>
    </Win>
  );
};
export const meterAt = () => at(3, "vẫn tính") - 2;
export const TaxiMeter: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Skill thì") - 6, fr = at(3, "thì miễn") + 4, m = at(3, "còn Claude") - 2, t = meterAt(), run = f < m ? 0 : (f - m) * (f < t ? 0.18 : 0.42);
  return (
    <Win i={2} title="Phần nào mất tiền?" mode="light">
      <Stage3D bg="#DCEBEC" ground="#C9DEDF" env={1} tint={0.25} shakes={[fr, t]} cam={[[a, [-1.5, 2.0, 7.6, -0.8, 1.3, 0]], [fr + 8, [-0.8, 2.0, 7.8, -0.5, 1.35, 0]], [m + 8, [0.4, 2.0, 8.6, 0, 1.45, 0]], [t + 32, [0.9, 2.0, 7.9, 0.15, 1.5, 0]]]}>
        <group position={[-1.3, -0.3, 0]}><Gift color={COL[2]} s={1.25} text="Skill" open={go(f, fr, 8)} /><group position={[0, 2.05 + 0.05 * Math.sin(f / 7), 0]} scale={pop(f, fr)}><Block text="MIỄN PHÍ" bg={C.ok} size={[1.65, 0.54, 0.16]} h={0.36} /></group></group>
        <group position={[1.15, -0.3 + fall(f, m, 5, 9), 0]}><Meter run={run} title="Claude Code / Codex" /></group>{f > t && <group position={[1.3, 0.42, 0.45]} scale={pop(f, t)}><Block text="VẪN TÍNH TIỀN" bg="#FF5A62" size={[2.35, 0.54, 0.16]} h={0.36} /></group>}
        {[0, 1, 2, 3, 4].map((i) => { const h = t + i * 8, q = lerp(f, h - 12, h); return q > 0 && q < 1 && <mesh key={i} position={[1.15, mix(5.2, 3.0, q * q), 0.1]} rotation={[Math.PI / 2, 0, f * 0.3]}><cylinderGeometry args={[0.24, 0.24, 0.08, 36]} /><Mat color={COL[0]} metal={0.6} rough={0.25} glow={0.2} /></mesh>; })}
        <group position={[-0.12, -0.3, 1.5]} rotation={[0, f < m ? -0.6 : 0.55, 0]} scale={0.44}><Mascot happy={f > fr && f < m} armLift={f < m ? 0.8 : 0.3} hits={[fr, t]} blinks={[m + 10, t + 12]} /></group><Sparks at={fr} from={[-1.3, 1.2, 0.5]} n={22} color="#33C75A" /><Dust at={m} />
      </Stage3D>
    </Win>
  );
};

// ───────── 4. Claude Opus 5.6 ─────────
export const buildAt = () => at(4, "Claude Opus") - 2;
export const Opus: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Thứ 4") - 6, h = buildAt(), N = 27;
  return (
    <Win i={3} url="anthropic.com">
      <Stage3D shakes={[h]} cam={[[a, [-1.5, 2.0, 8.2, 0, 1.4, 0]], [h, [0.2, 1.9, 7.9, 0, 1.45, 0]], [h + 46, [1.1, 1.9, 6.9, 0, 1.45, 0]]]}>
        <Podium pulseAt={h} ring={COL[3]} />
        {f < h + 2 && Array.from({ length: N }, (_, i) => { const t = go(f, a + 2 + i * 0.9, h - a - 24, EASE_IO), q = (i / N) * 12, r = mix(4, 0, t), g: V3 = [((i % 3) - 1) * 0.5, 1.0 + (Math.floor(i / 3) % 3) * 0.5, (Math.floor(i / 9) - 1) * 0.5]; return <group key={i} position={[g[0] + Math.cos(q + f / 16) * r, g[1] + Math.sin(q * 1.7) * r * 0.4, g[2] + Math.sin(q + f / 16) * r]} rotation={[(1 - t) * 4, (1 - t) * 5, 0]}><RBox size={[0.47, 0.47, 0.47]} r={0.07}><Mat color={i % 3 ? COL[3] : "#F3EDE2"} glow={0.2} /></RBox></group>; })}
        {f >= h && <><group position={[0, 1.55 + Math.sin(f / 10) * 0.05, 0]} rotation={[0, 0.25 * Math.sin(f / 18), 0]} scale={1 + 0.25 * Math.exp(-(f - h) / 5)}><RBox size={[2.9, 1.5, 0.9]} r={0.2}><Mat color="#F3EDE2" rough={0.35} glow={0.12} /></RBox><Txt text="Claude" h={0.55} color="#17181B" position={[0, 0.3, 0.46]} /><Txt text="Opus 5.6" h={0.55} color="#D9602B" position={[0, -0.3, 0.46]} /></group>{[0, 1].map((i) => <mesh key={i} position={[0, 0.55 - i * 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.5 + i * 0.2 + 0.05 * Math.sin(f / 7 + i), 0.02, 8, 80]} /><meshBasicMaterial color={COL[3]} transparent opacity={0.7} toneMapped={false} /></mesh>)}</>}
        <Sparks at={h} from={[0, 1.5, 0.6]} n={46} color="#FFD0B0" />
      </Stage3D>
    </Win>
  );
};
export const peakAt = () => at(4, "bảng điểm") - 3;
export const Summit: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "đứng đầu") - 6, h = peakAt(), nm = at(4, "Artificial") - 2, lc = at(4, "lúc ra") - 1, XS = [-2.1, -1.05, 0.15, 1.35, 2.25], HS = [1.15, 1.75, 2.75, 1.95, 1.3], R = XS.map((_, i) => go(f, a + [6, 3, 0, 4, 7][i], 14)), t = lerp(f, a + 6, h - 2), top = HS[2] - 0.36;
  return (
    <Win i={3} title="Bảng điểm trí tuệ">
      <Stage3D bg="#9CCFE4" ground="#7FB3A4" env={0.95} tint={0.25} shakes={[h]} cam={[[a, [-1.6, 1.4, 8.4, 0, 1.6, 0]], [h, [0.2, 2.2, 8.6, 0.1, 1.9, 0]], [lc + 26, [0.9, 2.5, 8.5, 0.1, 1.85, 0]]]}>
        <Peaks rise={R} xs={XS} hs={HS} colors={["#5F7F8A", "#547480", "#D9743F", "#4D6D79", "#64848F"]} />
        {[0, 1, 2].map((i) => <mesh key={i} position={[((f * 0.014 + i * 2.6) % 8) - 4, 3.3 + i * 0.35, -2.5]} scale={[1.1, 0.34, 0.4]}><sphereGeometry args={[0.7, 20, 14]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} /></mesh>)}
        <group position={[mix(1.0, 0.15, t), mix(0.2, top, t) + Math.abs(Math.sin(t * 16)) * 0.13 * (t < 1 ? 1 : 0), mix(1.5, 0.12, t)]} rotation={[0, f < h ? -0.6 : 0, 0]} scale={0.34}><Mascot run={t < 1 ? 1.6 : 0} armLift={f > h ? 0.95 : 0.5} happy={f > h} hits={[h]} /></group>
        {f > h - 6 && <Flag position={[0.5, top - 0.12 + fall(f, h, 2.5, 6), 0.1]} text="#1" color={COL[0]} h={1.15} />}
        {f > nm && <group position={[0.1, 0.62, 1.5]} scale={pop(f, nm)}><Block text="Artificial Analysis" bg="#FFFFFF" size={[2.9, 0.5, 0.14]} h={0.34} /></group>}<Sparks at={h} from={[0.2, top + 0.6, 0.4]} n={40} color="#FFF0B8" />
      </Stage3D>
      {f > lc && <Toast at={lc} y={38}>Tính lúc ra mắt</Toast>}
    </Win>
  );
};
export const payAt = () => at(4, "trả phí.") - 2;
export const PayGate: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Cái này") - 6, h = payAt(), t = go(f, h + 2, 14, EASE_IO);
  return (
    <Win i={3} title="Cần trả phí">
      <Stage3D shakes={[h]} cam={[[a, [-1.0, 1.9, 7.4, 0, 1.1, 0]], [h, [-0.4, 1.9, 7.1, 0, 1.15, 0]], [h + 36, [0.6, 1.9, 7.0, 0, 1.15, 0]]]}>
        <Turnstile position={[0.25, -0.3, 0]} turn={t} on={f > h} /><group position={[-0.5, -0.3, mix(1.1, -0.9, go(f, h + 6, 24, EASE_IO))]} rotation={[0, f < h + 6 ? 0.5 : Math.PI, 0]} scale={0.72}><Mascot armLift={0.7} run={f > h + 6 ? 1.2 : 0} hits={[h]} blinks={[a + 9]} /></group>
        {f < h + 2 && <mesh position={hop([-0.2, 1.3, 1.4], [1.3, 0.62, 0.8], lerp(f, h - 14, h), 0.7)} rotation={[Math.PI / 2, 0, f * 0.35]}><cylinderGeometry args={[0.24, 0.24, 0.08, 36]} /><Mat color={COL[0]} metal={0.6} rough={0.25} glow={0.25} /></mesh>}
        <group position={[0.3, 2.35, 0.3]} scale={pop(f, h - 3)}><Block text="TRẢ PHÍ" bg={COL[0]} size={[2.1, 0.66, 0.18]} h={0.46} /></group><Sparks at={h} from={[1.3, 0.9, 0.9]} n={24} />
      </Stage3D>
    </Win>
  );
};

// ───────── 5. Reverse API Engineer ─────────
const shop = (c: Ctx, w: number, h: number) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#B48CFF"; c.fillRect(0, 0, w, 74); put(c, "Trang web", 26, 40, 44, "#10181B", "left", 800); for (let i = 0; i < 6; i++) { const x = 24 + (i % 3) * ((w - 30) / 3), y = 98 + Math.floor(i / 3) * 176, q = (w - 84) / 3; c.fillStyle = blend(COL[i], "#FFFFFF", 0.35); c.beginPath(); c.roundRect(x, y, q, 106, 12); c.fill(); c.fillStyle = "#C5CED1"; c.fillRect(x, y + 118, q * 0.85, 14); c.fillRect(x, y + 142, q * 0.5, 14); } };
export const swingAt = () => at(5, "Reverse") + 1;
export const OpenUp: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Thứ 5") - 6, h = swingAt(), k = go(f, h, 18, EASE_IO), nt = at(5, "chú ý,") - 2;
  return (
    <Win i={4} url="kalil0321/reverse-api-engineer">
      <Stage3D shakes={[h + 14]} cam={[[a, [0, 1.8, 7.9, 0, 1.55, 0]], [h, [0.5, 1.8, 8.0, 0, 1.55, 0]], [h + 24, [1.0, 1.9, 8.8, 0.1, 1.7, 0]], [nt + 24, [-0.2, 1.9, 8.0, 0.2, 1.55, 0]]]}>
        <group position={[0.35, 1.5, -0.4]}><RBox size={[2.9, 2.5, 0.3]} r={0.08} position={[0, 0, -0.35]}><Mat color="#222B31" /></RBox>{([[-0.75, 0.55, 0.52, 0, 1], [0.1, 0.18, 0.44, 4, -1.2], [0.85, 0.62, 0.42, 1, 1.25], [-0.5, -0.6, 0.46, 2, -1.1], [0.52, -0.65, 0.55, 5, 0.95]] as const).map(([x, y, r, c, s], i) => <Cog key={i} position={[x, y, -0.08]} r={r} color={COL[c]} speed={0.055 * s * k} />)}
          <group position={[0, 1.32, 0.1]} rotation={[-k * 2.05, 0, 0]}><Panel k="shop" w={3.0} h={2.6} draw={shop} position={[0, -1.32, 0]} /></group></group>
        <group position={[1.5, -0.3, 1.35]} rotation={[0, -0.5, 0]} scale={0.56}><Mascot color={COL[4]} armLift={0.6} happy={f > h + 12} hits={[h + 14]} blinks={[a + 10, nt + 10]}><Magnifier r={0.42} position={[-0.9, -0.3, 0.7]} rotation={[0, 0, 1.2 + Math.sin(f / 8) * 0.15]} /></Mascot></group><Sparks at={h + 14} from={[0.35, 1.5, 0.2]} n={34} color="#E2D2FF" />
      </Stage3D>
    </Win>
  );
};
const REQ = ["GET /san-pham", "GET /gia-ban", "GET /danh-gia"];
export const reqHits = () => REQ.map((_, i) => at(5, "các yêu") + 4 + i * 13);
export const Listen: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "đọc các") - 6, H = reqHits();
  return (
    <Win i={4} title="Đọc các yêu cầu">
      <Stage3D shakes={H} cam={[[a, [-1.2, 2.1, 8.6, 0, 1.4, 0]], [H[1], [0.2, 2.1, 8.5, 0, 1.4, 0]], [H[2] + 26, [0.9, 2.1, 8.2, 0, 1.4, 0]]]}>
        <group position={[-1.85, 1.35, -0.3]} rotation={[0, 0.35, 0]}><Panel k="shop" w={1.45} h={1.9} draw={shop} /></group><Rack position={[2.0, -0.3, -0.3]} h={2.5} load={0.8} />
        <group position={[0.1, -0.3, 0]}>{[-0.75, 0.75].map((z) => <Beam key={z} a={[0, 0, z]} b={[0, 2.5, z]} color={COL[4]} r={0.07} />)}<Beam a={[0, 2.5, -0.75]} b={[0, 2.5, 0.75]} color={COL[4]} r={0.07} /><mesh position={[0, 1.25, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.5, 2.5]} /><meshBasicMaterial color={COL[4]} transparent opacity={0.16 + 0.3 * Math.max(...H.map((h) => (f >= h ? Math.exp(-(f - h) / 5) : 0)))} side={2} depthWrite={false} toneMapped={false} /></mesh></group>
        {REQ.map((t, i) => { const q = lerp(f, H[i] - 16, H[i] + 16), x = mix(-1.5, 1.8, q), rd = f >= H[i]; return q > 0 && q < 1 && <group key={t} position={[x, 1.1 + Math.sin(q * Math.PI) * 0.45, 0.1]} scale={Math.min(1, q * 6, (1 - q) * 6)}><Block text={rd ? "Đã đọc" : "Gói tin"} bg={rd ? COL[4] : "#FFFFFF"} size={[0.95, 0.44, 0.2]} h={0.26} /></group>; })}
        <group position={[0.1, -0.3, 1.6]} rotation={[0, 0.1 * Math.sin(f / 6), 0]} scale={0.52}><Mascot color={COL[4]} armLift={0.7} hits={H} blinks={[a + 12]} happy={f > H[2]} /></group>{H.map((h) => <Sparks key={h} at={h} from={[0.1, 1.6, 0.3]} n={12} color="#E2D2FF" />)}
      </Stage3D>
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center", gap: 14 }}>{REQ.map((t, i) => <div key={t} style={{ opacity: go(f, H[i], 6), scale: String(pop(f, H[i])), background: "#171D21", border: `2px solid ${COL[4]}`, borderRadius: 12, padding: "9px 14px", fontFamily: MONO, fontWeight: 600, fontSize: 27, color: "#E9DEFF", letterSpacing: "-1px", whiteSpace: "nowrap" }}>{t}</div>)}</div>
    </Win>
  );
};
const CODE: [string, string][] = [["# ví dụ", "#7C8A90"], ["import requests", "#8A4DE0"], ["", ""], ["def lay_san_pham(trang):", "#0A7C8E"], ["    r = requests.get(", "#10181B"], ["        f\"{API}/san-pham\",", "#C2541C"], ["        params={\"trang\": trang})", "#C2541C"], ["    return r.json()", "#10181B"]];
export const codeAt = () => at(5, "viết sẵn") - 3;
export const doneAt = () => at(5, "gọi API.") + 6;
export const WriteCode: React.FC = () => {
  const f = useCurrentFrame(), s = codeAt(), d = doneAt(), tot = CODE.reduce((a, [t]) => a + t.length, 0); let left = Math.floor(lerp(f, s, d - 6) * tot);
  return (
    <Win i={4} mode="light" title="goi_api.py">
      <div style={{ position: "absolute", inset: 0, background: "#FBFDFD", padding: "44px 40px", boxSizing: "border-box", fontFamily: MONO, fontSize: 38, fontWeight: 600, letterSpacing: "-1.4px" }}>
        {CODE.map(([t, c], i) => { const n = Math.max(0, Math.min(t.length, left)), here = left >= 0 && left <= t.length && n < tot; left -= t.length; return <div key={i} style={{ height: 76, display: "flex", alignItems: "center", whiteSpace: "pre" }}><span style={{ width: 58, color: "#B5C2C6", fontWeight: 500 }}>{i + 1}</span><span style={{ color: c }}>{t.slice(0, n)}</span>{here && n > 0 && n < t.length && <span style={{ width: 17, height: 44, background: COL[4], marginLeft: 3 }} />}</div>; })}
      </div>
      <div style={{ position: "absolute", right: 0, bottom: 0, width: 330, height: 300 }}><Mini f={f} d={d} s={s} /></div>
      <Toast at={d} tone="ok" y={700}>Code gọi API đã sẵn</Toast>
    </Win>
  );
};
const Mini: React.FC<{ f: number; d: number; s: number }> = ({ f, d, s }) => <svg viewBox="0 0 110 100" width="100%" height="100%"><g transform={`translate(0 ${f > d ? -Math.abs(Math.sin((f - d) / 5)) * 7 : 0})`}><rect x="30" y="76" width="11" height="14" rx="4" fill="#9C6FF0" /><rect x="68" y="76" width="11" height="14" rx="4" fill="#9C6FF0" /><rect x="14" y={50 + (f > s ? Math.sin(f * 1.3) * 4 : 0)} width="12" height="18" rx="6" fill="#9C6FF0" /><rect x="84" y={50 + (f > s ? Math.cos(f * 1.3) * 4 : 0)} width="12" height="18" rx="6" fill="#9C6FF0" /><rect x="22" y="28" width="66" height="52" rx="12" fill="#B48CFF" /><rect x="31" y="38" width="48" height="28" rx="6" fill="#141519" />{f > d ? <path d="M41 55q5-8 10 0M59 55q5-8 10 0" stroke="#fff" strokeWidth="3.500" fill="none" strokeLinecap="round" /> : [44, 61].map((x) => <rect key={x} x={x} y={f % 50 < 4 ? 51 : 45} width="5.500" height={f % 50 < 4 ? 2 : 14} rx="2.700" fill="#fff" />)}</g></svg>;
export const allowAt = () => at(5, "được phép,") - 1;
export const banAt = () => at(5, "nhiều trang") + 2;
export const Permit: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Chỉ nên") - 6, ok = allowAt(), v = at(5, "vì nhiều") - 5, b = banAt(), s = go(f, v, 12, EASE_IO), x = -s * 4.8;
  return (
    <Win i={4} title="Trang nào được dùng?">
      <Stage3D shakes={[ok, b]} cam={[[a, [1.3, 1.9, 8.0, 0, 1.45, 0]], [ok, [0.3, 1.9, 7.8, 0, 1.45, 0]], [b, [-0.3, 1.9, 8.3, 0, 1.45, 0]], [b + 32, [0.7, 1.9, 7.8, 0, 1.4, 0]]]}>
        <group position={[x, 0, 0]}><group position={[0.55, 1.45, -0.4]}><Panel k="shop" w={2.5} h={2.2} draw={shop} frame={f > ok ? C.ok : "#3A464D"} />{f > ok && <Mark ok position={[0.95, 0.85, 0.35]} scale={1.3 * pop(f, ok)} r={0.11} />}</group>{f > ok && <group position={[0.55, 0.15, 0.7]} scale={pop(f, ok)}><Block text="Được phép" bg={C.ok} size={[1.75, 0.5, 0.15]} h={0.35} /></group>}<group position={[-1.3, -0.3 + (f > ok ? Math.abs(Math.sin(f / 5)) * 0.2 : 0), 0.9]} rotation={[0, 0.5, 0]} scale={0.66}><Mascot color={COL[4]} happy={f > ok} armLift={0.75} hits={[ok]} blinks={[a + 9]} /></group></group>
        {s > 0 && <group position={[x + 4.8, 0, 0]}>{[-1.55, 0, 1.55].map((q, i) => <group key={q} position={[q, 1.5, -0.8 - Math.abs(q) * 0.1]} rotation={[0, -q * 0.12, 0]}><Panel k="shop" w={1.4} h={1.6} draw={shop} frame={f > b ? "#FF5A62" : "#3A464D"} /><mesh position={[0, 0, 0.08]}><planeGeometry args={[1.4, 1.6]} /><meshBasicMaterial color="#2A0C10" transparent opacity={0.6 * go(f, b + i * 4, 6)} /></mesh></group>)}{[-1.55, 0, 1.55].map((q, i) => <StopSign key={q} position={[q, -0.3 + fall(f, b + i * 5, 4, 7), 0.15]} scale={0.72} />)}<group position={[0.75, -0.3, 1.7]} rotation={[0, Math.PI - 0.2, f > b ? 0.08 * Math.sin(f / 2) * Math.exp(-(f - b) / 14) : 0]} scale={0.5}><Mascot color={COL[4]} armLift={f > b ? 0.95 : 0.3} hits={[b]} /></group></group>}<Sparks at={ok} from={[1.4, 2.2, 0.2]} n={26} color="#BFFFD2" /><Sparks at={b} from={[0, 1.4, 0.6]} n={24} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};

// ───────── 6. GLM-5.4 ─────────
export const vaultAt = () => at(6, "công khai") - 1;
export const OpenVault: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Cuối cùng,") - 6, h = vaultAt(), n = at(6, "GLM-5.4,") - 2, k = go(f, h - 8, 34, EASE_IO);
  return (
    <Win i={5} url="huggingface.co/zai-org">
      <Stage3D shakes={[h + 4, n]} cam={[[a, [-1.3, 1.8, 8.3, 0, 1.6, 0]], [h, [-0.3, 1.8, 8.0, 0, 1.6, 0]], [n, [0.8, 1.8, 8.0, 0, 1.6, 0]], [n + 34, [0.4, 1.8, 7.1, 0, 1.6, 0]]]}>
        <group position={[0.1, 1.5, -0.6]}><Vault open={k}><DotBall n={900} r={0.72} k={go(f, h + 6, 20)} colors={[COL[5], "#FFFFFF", "#9CC6FF"]} position={[0, 0.12, 0.35]} /></Vault></group>
        {k > 0.5 && <pointLight position={[0.25, 1.6, 1]} intensity={16 * k} color="#FFE9A8" />}{f > n && <group position={[-0.25, 0.3, 1.1]} scale={pop(f, n)}><Block text="GLM-5.4" bg={COL[5]} size={[2.0, 0.66, 0.2]} h={0.48} glow={0.2} /></group>}
        <group position={[1.5, -0.3, 1.25]} rotation={[0, -0.5, 0]} scale={0.52}><Mascot happy={f > h + 14} armLift={0.5 + 0.4 * Math.sin(f / 4)} hits={[h + 4]} blinks={[a + 12]} /></group><Sparks at={n} from={[0.25, 1.3, 1]} n={36} color="#CFE3FF" />
      </Stage3D>
    </Win>
  );
};
export const bigAt = () => at(6, "754 tỷ") - 2;
export const Params: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "mô hình 754") - 6, h = bigAt(), k = go(f, a, h + 16 - a), n = Math.round(754 * go(f, a + 4, h + 10 - a));
  return (
    <Win i={5} title="Số tham số">
      <Stage3D env={0.5} shakes={[h]} cam={[[a, [0.4, 1.5, 7.4, 0, 1.6, 0]], [h + 8, [-0.4, 1.8, 9.2, 0, 1.75, 0]], [h + 46, [0.7, 1.8, 8.5, 0, 1.75, 0]]]}>
        <DotBall n={3400} r={1.55} k={k} colors={[COL[5], "#9CC6FF", "#FFFFFF", P.hero]} position={[0, 1.95, -0.5]} /><group position={[0, 1.95, 1.25]} scale={1 + 0.15 * Math.exp(-Math.max(0, f - h) / 5)}><RBox size={[2.35, 0.86, 0.16]} r={0.08}><Mat color="#10181B" /></RBox><Txt text={`${n} tỷ`} h={0.68} color={COL[0]} position={[0, 0, 0.09]} /></group>
        <group position={[-1.3, -0.3, 1.5]} rotation={[0, 0.5, 0]} scale={0.4}><Mascot armLift={0.8} blinks={[h + 12]} /></group>
      </Stage3D>
    </Win>
  );
};
export const loopHits = () => { const s = at(6, "chạy lặp") - 2; return [s, s + 22]; };
export const Loop: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "cho một") - 6, H = loopHits(), g0 = at(6, "nhóm lớp") - 2, Y = (i: number) => 3.0 - i * 0.52, grp = (i: number) => i >= 2 && i <= 4, hot = go(f, g0, 8), T: [number, number[]][] = [[a, [0, 3.6]], [H[0] - 8, [0, Y(2) + 0.25]], [H[0] + 6, [0, Y(4) - 0.1]], [H[0] + 9, [1.75, Y(4) - 0.1]], [H[0] + 17, [1.75, Y(2) + 0.2]], [H[1] - 1, [0, Y(2) + 0.2]], [H[1] + 12, [0, Y(4) - 0.1]], [H[1] + 24, [0, -0.1]]], [bx, by] = track(f, T), n = f >= H[1] ? 2 : f >= H[0] ? 1 : 0;
  return (
    <Win i={5} title="Một nhóm lớp chạy 2 lần">
      <Stage3D shakes={H} cam={[[a, [-1.7, 2.4, 9.0, 0, 1.65, 0]], [H[0], [-0.5, 2.2, 9.4, 0, 1.65, 0]], [H[1] + 30, [0.8, 2.2, 9.1, 0, 1.6, 0]]]}>
        {Array.from({ length: 7 }, (_, i) => { const q = grp(i); return <group key={i} position={[0, Y(i) + fall(f, a + 4 + (6 - i) * 2, 3, 8), 0]}><RBox size={[2.5, 0.16, 1.5]} r={0.05}><Mat color={q ? blend("#5C6B74", COL[5], hot) : "#4A5860"} glow={q ? hot * 0.25 : 0} opacity={0.92} /></RBox></group>; })}
        {hot > 0 && <group><Beam a={[1.45, Y(2) + 0.2, 0.4]} b={[1.75, Y(2) + 0.2, 0.4]} color={COL[0]} r={0.045} /><Beam a={[1.75, Y(4) - 0.1, 0.4]} b={[1.75, mix(Y(4) - 0.1, Y(2) + 0.2, hot), 0.4]} color={COL[0]} r={0.045} /><Beam a={[1.45, Y(4) - 0.1, 0.4]} b={[1.75, Y(4) - 0.1, 0.4]} color={COL[0]} r={0.045} /><mesh position={[1.36, Y(2) + 0.2, 0.4]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.13, 0.26, 16]} /><Mat color={COL[0]} glow={0.3} /></mesh></group>}
        <mesh position={[bx, by, 0.95]}><sphereGeometry args={[0.2, 30, 20]} /><meshBasicMaterial color="#FFF3C0" toneMapped={false} /></mesh><pointLight position={[bx, by, 1.4]} intensity={7} color="#FFE08A" />
        {n > 0 && <group key={n} position={[-1.5, Y(3), 1.0]} scale={pop(f, H[n - 1]) * 1.1}><Block text={`Lần ${n}`} bg={COL[0]} size={[1.15, 0.56, 0.16]} h={0.38} /></group>}{H.map((h) => <Sparks key={h} at={h} from={[0, Y(3), 1]} n={18} />)}
      </Stage3D>
    </Win>
  );
};
export const liftAt = () => at(6, "nhưng nặng") + 2;
export const Heavy: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Tải về") - 6, fr = at(6, "về miễn") + 4, l = liftAt(), d = at(6, "hàng trăm") + 6, v = at(6, "gần như") - 5, sv = at(6, "máy chủ.") - 3, up = go(f, l - 4, 12, EASE_IO) * (1 - go(f, d, 6, (t) => t * t)), y = 0.5 + up * 1.45 + (up > 0.5 ? Math.sin(f * 1.6) * 0.04 : 0), s = go(f, v, 12, EASE_IO), x = -s * 5.4;
  return (
    <Win i={5} title="Tải về rồi chạy ở đâu?">
      <Stage3D shakes={[fr, d + 6, sv]} cam={[[a, [1.3, 1.9, 8.2, 0, 1.35, 0]], [l, [0.3, 1.9, 8.8, 0, 1.45, 0]], [d + 8, [-0.4, 1.9, 8.6, 0, 1.3, 0]], [v + 12, [0, 2.1, 9.0, 0, 1.5, 0]], [sv + 34, [0.7, 2.1, 8.3, 0, 1.5, 0]]]}>
        <group position={[x, 0, 0]}><group position={[0, -0.3, -0.1]} scale={[0.95, f > d + 5 && f < d + 40 ? 0.95 - 0.25 * Math.exp(-(f - d - 5) / 9) : 0.95, 0.95] as unknown as number}><Mascot armLift={mix(0.3, 1.05, up)} happy={f > fr && f < l - 8} blinks={[l + 4, d + 8, d + 14, d + 22]} /></group><group position={[0, y, 0.85]} rotation={[0, 0, up > 0.5 ? Math.sin(f * 0.9) * 0.05 : 0]}><Barbell text={f < l - 4 ? "GLM-5.4" : "hàng trăm GB"} color={COL[5]} ly={mix(-0.4, 0.52, up)} /></group>{f > fr && f < l + 4 && <group position={[0, 2.55, 0.5]} scale={pop(f, fr) * (1 - go(f, l - 6, 8))}><Block text="Tải miễn phí" bg={C.ok} size={[2.1, 0.58, 0.16]} h={0.4} /></group>}</group>
        {s > 0 && <group position={[x + 5.4, 0, 0]}>{[-1.85, 0, 1.85].map((q, i) => <Rack key={q} position={[q, -0.3, -0.5]} h={2.35} load={f > sv ? 0.95 : 0.3} seed={i} />)}<group position={[0, 2.95 + fall(f, sv, 3, 8), -0.1]}><Barbell text="hàng trăm GB" color={COL[5]} /></group>{f > sv && <group position={[0, 0.2, 0.9]} scale={pop(f, sv + 2)}><Block text="MÁY CHỦ" bg={COL[0]} size={[1.9, 0.56, 0.16]} h={0.4} /></group>}<group position={[-1.5, -0.3, 1.5]} rotation={[0, 0.5, 0]} scale={0.46}><Mascot happy={f > sv} armLift={0.8} /></group></group>}<Dust at={d + 6} n={22} r={2} /><Sparks at={sv} from={[0, 2.4, 0.6]} n={28} />
      </Stage3D>
    </Win>
  );
};

export const keyHits = () => [at(7, "Lưu video") + 3, at(7, "follow") + 3, at(7, "bình luận") + 3, at(7, "và chia") + 5];
/** Sáu cái tên dưới cửa sổ ở cuối video. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1372, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 4, 9); return <div key={it.name} style={{ height: 84, borderRadius: 42, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 11, paddingLeft: 12, fontFamily: SANS, fontWeight: 600, fontSize: 25.5, letterSpacing: "-0.9px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap", boxSizing: "border-box" }}><div style={{ width: 56, height: 56, borderRadius: 28, background: "#10181B", padding: 13, boxSizing: "border-box", flexShrink: 0 }}>{it.icon}</div>{it.name}</div>; })}</div>;
};
