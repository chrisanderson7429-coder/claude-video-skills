import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, L, MONO, P, SANS } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { Cursor, Toast, Window } from "../../components/Window";
import { CamKeys, Dust, Hologram, Podium, RBox, Mat, Sparks, Stage3D } from "../../three/Stage3D";
import { Mascot } from "../../three/Props";
import { Beam, Block, fall, Txt, V3 } from "../../three/Kit";
import { hop, Panel, put } from "../../three/KitWork";
import { Binoculars, Bot, BOTS, Bulb, Cable, Core, FilmCam, HamsterWheel, Magnifier, Mark, Pencil, PlayCard, Scissors, Stamp } from "../../three/KitStudio";

const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
const ICON = [
  "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300L20.500 20.500", "M2.500 12c2.500-4.500 5.700-6.500 9.500-6.500s7 2 9.500 6.500c-2.500 4.500-5.700 6.500-9.500 6.500s-7-2-9.500-6.500zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  "M4 20l4.500-1L20 7.500 16.500 4 5 15.500zM14 6.500l3.500 3.500", "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.500 20.500c.600-4 3.500-6 7.500-6s6.900 2 7.500 6",
  "M6 4a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM8 8l12 9.500M8 16L20 6.500", "M21 3L3 10.500l7 3 3 7zM21 3L10 13.500"];
export const ITEMS = BOTS.map((b, i) => ({ name: b.job, color: b.color, icon: ico(ICON[i], b.color) }));
const COL = BOTS.map((b) => b.color);
const Dot: React.FC<{ i?: number }> = ({ i }) => (i === undefined ? <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} /> : <div style={{ width: 26, height: 26 }}>{ITEMS[i].icon}</div>);
const Win: React.FC<{ i?: number; title?: string; url?: string; mode?: "dark" | "light"; children: React.ReactNode }> = ({ i, title, url, mode = "dark", children }) => <Window mode={mode} icon={<Dot i={i} />} title={title ?? (i === undefined ? "Làm kênh một mình" : `Trợ lý ${i + 1}: ${BOTS[i].job}`)} url={url}>{children}</Window>;
const lerp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
type Ctx = CanvasRenderingContext2D;

// ───────── 0. Mở đầu ─────────
export const Wheel: React.FC = () => {
  const f = useCurrentFrame(), q = at(0, "quay cuồng,");
  return (
    <Win>
      <Stage3D cam={[[0, [1.7, 1.7, 7.0, 0, 1.6, 0]], [q, [-0.6, 1.9, 8.6, 0, 1.65, 0]], [q + 26, [-1.6, 2.0, 7.8, 0, 1.65, 0]]]}>
        <group position={[0, 1.75, 0]}><HamsterWheel speed={0.11 + 0.05 * go(f, q - 6, 10)} />
          <group position={[Math.sin(f / 7) * 0.12, -1.66 + Math.abs(Math.sin(f * 0.75)) * 0.08, 0]} rotation={[0, 0.55, Math.sin(f * 0.4) * 0.05]} scale={0.88}><Mascot run={1.5} armLift={0.35 + 0.5 * Math.sin(f * 0.75)} blinks={[14, 34, 50]} /></group></group>
        {Array.from({ length: 12 }, (_, i) => { const t = ((f * 0.03 + i / 12) % 1); return <mesh key={i} position={[mix(3.4, -3.4, t), 0.3 + rnd(i) * 3, -1.6 - rnd(i + 3)]}><boxGeometry args={[0.7, 0.03, 0.03]} /><meshBasicMaterial color="#5C6C74" transparent opacity={Math.sin(t * Math.PI)} /></mesh>; })}
      </Stage3D>
    </Win>
  );
};

const STAGES = ["sáng nghĩ", "trưa ngó", "chiều viết", "tối quay,", "khuya ngồi", "xong còn"], CLOCK = ["07:00", "12:00", "16:00", "20:00", "23:30", "00:45"];
export const dayHits = () => STAGES.map((s) => at(0, s));
const SKY = ["#8CCBE6", "#5FB4DE", "#E89A6A", "#3A2F5C", "#0D1530", "#070B18"], GND = ["#8FB7A6", "#7FB39A", "#A97C64", "#3C3654", "#1D2740", "#141C2C"];
const sheet = (c: Ctx, w: number, h: number) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); put(c, "Kịch bản", w / 2, 60, 54); c.fillStyle = "#B7C2C5"; for (let i = 0; i < 7; i++) c.fillRect(40, 122 + i * 54, (w - 80) * (i % 3 === 2 ? 0.55 : 0.8 + 0.2 * rnd(i)), 18); };
const rival = (c: Ctx, w: number, h: number) => { c.fillStyle = "#12191D"; c.fillRect(0, 0, w, h); put(c, "Kênh đối thủ", w / 2, 50, 48, "#fff"); for (let i = 0; i < 6; i++) { const x = 28 + (i % 3) * ((w - 40) / 3), y = 98 + Math.floor(i / 3) * 142, ww = (w - 100) / 3; c.fillStyle = COL[i]; c.beginPath(); c.roundRect(x, y, ww, 112, 14); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(x + ww / 2 - 14, y + 36); c.lineTo(x + ww / 2 - 14, y + 76); c.lineTo(x + ww / 2 + 22, y + 56); c.fill(); } };
const editor = (c: Ctx, w: number, h: number) => { c.fillStyle = "#151C21"; c.fillRect(0, 0, w, h); c.fillStyle = "#0FB9D1"; c.fillRect(w * 0.25, 28, w * 0.5, 190); [[0, 0.3, 0], [0.32, 0.22, 4], [0.56, 0.36, 2]].forEach(([x, l, k]) => { c.fillStyle = COL[k]; c.fillRect(24 + x * (w - 48), 248, l * (w - 48), 48); }); [[0.05, 0.4, 5], [0.5, 0.4, 3]].forEach(([x, l, k]) => { c.fillStyle = COL[k]; c.fillRect(24 + x * (w - 48), 308, l * (w - 48), 34); }); c.fillStyle = "#fff"; c.fillRect(w * 0.44, 236, 5, 120); };
export const Day: React.FC = () => {
  const f = useCurrentFrame(), H = dayHits(), a = H[0] - 5, pos = track(f, [[a, [-0.25]], [H[0] + 2, [0]], ...H.slice(1).flatMap((h, i): [number, number[]][] => [[h - 7, [i]], [h + 3, [i + 1]]])])[0];
  const n = Math.max(0, H.filter((h) => f >= h - 3).length - 1), lo = Math.min(4, Math.floor(pos < 0 ? 0 : pos)), u = Math.max(0, pos) - lo, sky = blend(SKY[lo], SKY[lo + 1], u), gnd = blend(GND[lo], GND[lo + 1], u), moving = H.some((h) => f > h - 8 && f < h + 4), sun = pos / 2.6, mo = (pos - 2.6) / 2.6, X = (i: number) => (i - pos) * 5.2 + 0.55;
  const near = (i: number) => Math.abs(i - pos) < 0.95;
  return (
    <Win>
      <Stage3D bg={sky} ground={gnd} env={mix(0.8, 0.4, Math.min(1, pos / 4))} tint={mix(0.25, 1, Math.min(1, pos / 3))} cam={[[a, [0, 2.0, 9.0, 0, 1.6, 0]], [H[5] + 40, [0.2, 2.1, 8.8, 0, 1.6, 0]]]}>
        {sun < 1.1 && <mesh position={[mix(-4, 4.4, sun), 2.6 + Math.sin(Math.PI * Math.min(1, sun)) * 1.6, -6]}><circleGeometry args={[0.7, 40]} /><meshBasicMaterial color={blend("#FFE27A", "#FF9A5C", sun)} toneMapped={false} fog={false} /></mesh>}
        {mo > -0.1 && <group position={[mix(-4, 2.6, mo), 2.6 + Math.sin(Math.PI * Math.min(1, mo) * 0.6) * 1.5, -6]}><mesh><circleGeometry args={[0.55, 40]} /><meshBasicMaterial color="#F4EFD8" toneMapped={false} fog={false} /></mesh><mesh position={[0.24, 0.12, 0.02]}><circleGeometry args={[0.48, 40]} /><meshBasicMaterial color={sky} toneMapped={false} fog={false} /></mesh></group>}
        {near(0) && <group position={[X(0), -0.3, -0.5]}><Bulb scale={2.1} position={[0, 0.6 + Math.sin(f / 5) * 0.1, 0]} on={go(f, H[0] + 6, 5)} /></group>}
        {near(1) && <group position={[X(1), 1.4, -0.8]} rotation={[0, -0.15, 0]}><Panel k="rival" w={2.9} h={2.0} draw={rival} /></group>}
        {near(2) && <group position={[X(2), 1.35, -0.7]} rotation={[0, -0.15, 0]}><Panel k="sheet" w={2.1} h={2.6} draw={sheet} frame="#DDE3E4" /><Pencil position={[0.1 + Math.sin(f / 2) * 0.4, -0.25 - (f % 30) * 0.02, 0.12]} rotation={[0.7, 0, -1.0]} scale={0.8} /></group>}
        {near(3) && <group position={[X(3), -0.32, -0.6]}><FilmCam rec scale={1.15} rotation={[0, -0.75, 0]} /><group position={[1.35, 0, -0.5]}><Beam a={[0, 0, 0]} b={[0, 2.4, 0]} color="#7C8890" r={0.04} /><RBox size={[1.0, 1.0, 0.25]} r={0.08} position={[0, 2.6, 0]}><Mat color="#FFF3D6" glow={1} /></RBox><pointLight position={[-0.5, 2.4, 1]} intensity={16} color="#FFE9BF" /></group></group>}
        {near(4) && <group position={[X(4), 1.35, -0.7]}><Panel k="editor" w={3.0} h={1.85} draw={editor} /><mesh position={[0, -1.25, -0.1]}><cylinderGeometry args={[0.1, 0.14, 0.7, 16]} /><Mat color="#30333A" /></mesh><pointLight position={[-0.6, 0, 1.2]} intensity={10} color="#8FE3F2" /></group>}
        {near(5) && <group position={[X(5), 0, -0.4]}>{["Facebook", "TikTok", "YouTube"].map((t, i) => { const h = at(0, "đăng lên") + i * 7; return <group key={t} position={[(i - 1) * 1.25 + 0.1, 1.25, -Math.abs(i - 1) * 0.2]} scale={pop(f, h - 12)}><RBox size={[1.08, 2.1, 0.14]} r={0.08}><Mat color={f > h ? COL[[1, 3, 0][i]] : "#48545B"} glow={f > h ? 0.25 : 0} /></RBox><Txt text={t} h={0.25} position={[0, 0.72, 0.08]} />{f > h && <PlayCard color="#141C21" w={0.8} h={0.7} position={[0, -0.1, 0.1 + (1 - go(f, h, 7)) * 2.5]} />}</group>; })}</group>}
        <group position={[-1.4, -0.3 + (moving ? Math.abs(Math.sin(f * 0.75)) * 0.12 : 0), 0.9]} rotation={[0, moving ? 1.1 : 0.55, mix(0, 0.12, Math.min(1, pos / 5)) * Math.sin(f / 5)]} scale={0.74}><Mascot run={moving ? 1.6 : 0} armLift={mix(0.6, 0.05, pos / 5)} blinks={H.slice(2).flatMap((h) => [h + 8, h + 15])}>{n === 1 && <Binoculars position={[0, -0.58, 0.85]} />}</Mascot></group>
      </Stage3D>
      <Toast at={a} y={32}><span style={{ fontFamily: MONO, fontSize: 44, fontWeight: 700, color: P.gear }}>{CLOCK[n]}</span></Toast>
    </Win>
  );
};

export const downAt = () => at(0, "đuối") - 1;
export const Burnout: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Được vài") - 5, d = downAt(), s = at(0, "bỏ kênh.") + 2, k = 1 - go(f, a, d - a, (t) => t), cells = Math.ceil(k * 4), tip = go(f, d - 4, 9, (t) => t * t);
  return (
    <Win>
      <Stage3D env={mix(0.42, 0.24, tip)} shakes={[d + 5, s]} cam={[[a, [1.2, 2.1, 7.8, 0.1, 1.5, 0]], [d, [0.3, 2.0, 7.8, 0, 1.45, 0]], [s + 34, [-0.8, 2.2, 7.4, 0, 1.4, 0]]]}>
        <group position={[1.1, 1.35, -0.9]}><RBox size={[1.7, 2.9, 0.9]} r={0.16}><Mat color="#39444B" rough={0.4} metal={0.3} /></RBox><RBox size={[0.7, 0.24, 0.5]} r={0.06} position={[0, 1.55, 0]}><Mat color="#8D989F" /></RBox>{[0, 1, 2, 3].map((i) => <RBox key={i} size={[1.36, 0.54, 0.12]} r={0.05} position={[0, -1.03 + i * 0.68, 0.43]}><Mat color={i < cells ? (cells > 2 ? "#3BE07A" : cells > 1 ? P.gear : "#FF5A62") : "#1C2429"} glow={i < cells ? 0.5 : 0} /></RBox>)}</group>
        <group position={[-1.15 + tip * 0.75, -0.3 + tip * 0.72, 0.5 + tip * 0.5]} rotation={[0, 0.3 * (1 - tip), tip * 1.52]} scale={0.86}><Mascot armLift={mix(0.3, -0.1, tip)} blinks={[a + 8, a + 16, a + 24, ...Array.from({ length: 30 }, (_, i) => d + 5 + i * 4)]} /></group><Dust at={d + 5} r={1.1} />
        <group position={[0, fall(f, s, 3.2, 8), 1.0]} rotation={[0, 0, 0.05 * Math.sin((f - s) / 3) * Math.exp(-Math.max(0, f - s) / 14)]}><Beam a={[-1.2, 2.9, 0]} b={[-1.2, 6, 0]} color="#C9CDD4" r={0.018} /><Beam a={[1.2, 2.9, 0]} b={[1.2, 6, 0]} color="#C9CDD4" r={0.018} /><Block text="KÊNH TẠM NGƯNG" bg="#FF5A62" size={[3.4, 0.72, 0.16]} h={0.42} position={[0, 2.65, 0]} /></group>
      </Stage3D>
    </Win>
  );
};

const ring = (i: number, r: number, spin: number): V3 => { const t = (i / 6) * Math.PI * 2 + spin; return [Math.sin(t) * r, 0, Math.cos(t) * r]; };
export const teamHits = () => [0, 1, 2, 3, 4, 5].map((i) => at(0, "6 trợ lý") + i * 5);
export const coreAt = () => at(0, "xoay quanh") + 4;
export const Team: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Bạn có thể") - 5, sp = at(0, "chia việc"), H = teamHits(), c = coreAt(), tag = at(0, "mỗi trợ lý") - 3, spin = Math.max(0, f - c) * 0.011 + 0.26, R = 2.45;
  return (
    <Win title="Đội 6 trợ lý AI">
      <Stage3D shakes={[...H, c + 8]} cam={[[a, [0.6, 2.2, 7.4, 0, 1.7, 0]], [sp + 12, [0.2, 4.6, 9.6, 0, 0.5, 0]], [c + 10, [-0.6, 4.6, 9.8, 0, 0.5, 0]], [tag + 40, [0.5, 4.0, 9.8, 0, 0.55, 0]]]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} receiveShadow><circleGeometry args={[3.35, 80]} /><meshStandardMaterial color={blend(P.dark, P.hero, 0.24)} roughness={0.9} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.29, 0]}><ringGeometry args={[3.3, 3.37, 90]} /><meshBasicMaterial color={P.gear} toneMapped={false} /></mesh>
        {f < c + 4 ? <group position={[0, -0.3 + go(f, c - 8, 10, (t) => t * t) * 6, 0]} scale={0.8}><Mascot hits={[sp + 2]} blinks={[a + 8, a + 18]} armLift={0.8} happy={f > sp} /></group> : null}
        {f > c - 2 && <Core scale={0.85} position={[0, mix(-1, 0.72, go(f, c, 12)) + Math.sin(f / 10) * 0.06, 0]} />}
        {BOTS.map((b, i) => { const g = ring(i, R, spin), t = lerp(f, sp + i, sp + i + 14), q = hop([(i % 2 ? 0.28 : -0.28), 1.25 + Math.floor(i / 2) * 0.55, 0], [g[0], -0.05, g[2]], t, 1.2), on = f >= H[i]; return <React.Fragment key={b.job}>
          {f < H[i] + 3 && <group position={q} rotation={[0, t * 5, 0]}><RBox size={[0.52, 0.52, 0.52]} r={0.1}><Mat color={b.color} glow={0.2} /></RBox></group>}
          {f > H[i] - 8 && <group position={[g[0], -0.3 + fall(f, H[i], 4, 8), g[2]]} scale={0.5}><Bot i={i} hits={[H[i]]} armLift={0.4 + 0.2 * Math.sin(f / 5 + i)} happy={f > tag} blinks={[H[i] + 14]} /></group>}
          {f > c + 8 && <Beam a={[0, 0.3, 0]} b={[g[0] * 0.8, 0.12, g[2] * 0.8]} color={b.color} r={0.022} opacity={0.75} />}
          {f > tag + i * 2 && <group position={[g[0], -0.12, g[2] + 0.55]} scale={pop(f, tag + i * 2)}><Block text={b.job} bg={b.color} size={[b.job.length * 0.105 + 0.3, 0.3, 0.1]} h={0.22} /></group>}
          {on && <Dust at={H[i]} n={5} r={0.3} />}</React.Fragment>; })}
        <Sparks at={c + 8} from={[0, 1.2, 0.6]} n={26} />
      </Stage3D>
    </Win>
  );
};

const doc = (ok: boolean) => (c: Ctx, w: number, h: number) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); c.fillStyle = "#0FB9D1"; c.fillRect(30, 30, 190, 130); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(105, 65); c.lineTo(105, 125); c.lineTo(157, 95); c.fill(); c.fillStyle = "#B7C2C5"; [0, 1, 2].forEach((i) => c.fillRect(245, 40 + i * 40, 210 - i * 40, 16)); [0, 1].forEach((i) => c.fillRect(30, 190 + i * 38, 260 - i * 60, 16)); if (ok) { c.save(); c.translate(w - 150, h - 90); c.rotate(-0.16); c.strokeStyle = "#1E9E4A"; c.lineWidth = 9; c.beginPath(); c.roundRect(-128, -46, 256, 92, 16); c.stroke(); put(c, "ĐÃ DUYỆT", 0, 3, 46, "#1E9E4A", "center", 800); c.restore(); } };
export const stampAt = () => at(0, "người duyệt.") + 1;
export const Boss: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "còn bạn") - 5, h = stampAt(), lift = f < h ? mix(1.7, 0, go(f, h - 6, 6, (t) => t * t)) : 1.7 * go(f, h + 5, 12);
  return (
    <Win title="Bạn là người duyệt">
      <Stage3D shakes={[h]} cam={[[a, [1.4, 2.4, 7.2, 0, 1.45, 0]], [h, [0.4, 3.1, 7.4, 0, 1.15, 0.4]], [h + 34, [-0.5, 3.2, 7.1, 0, 1.1, 0.5]]]}>
        <RBox size={[4.4, 0.24, 2.3]} r={0.07} position={[0, 0.2, 1.0]}><Mat color="#B98A5E" rough={0.7} /></RBox>
        <group position={[0, 0.36, 1.1]} rotation={[-Math.PI / 2 + 0.28, 0, 0]}><Panel k={`doc${f >= h}`} w={2.5} h={1.55} draw={doc(f >= h)} d={0.04} pad={0} frame="#E1E6E6" position={[0, 0, 0.18]} /></group>
        <Stamp scale={0.72} position={[0.6 + lift * 0.42, 0.62 + lift * 0.72, 1.45 - lift * 0.35]} rotation={[0.28, 0, -lift * 0.12]} />
        <group position={[-0.1, 0.15, -0.55]}><Mascot hits={[h]} armLift={0.55 + lift * 0.25} happy={f > h + 4} blinks={[a + 10]}><group position={[0, 0.02, 0]}>{[-0.5, 0, 0.5].map((x) => <mesh key={x} position={[x, 0.36, 0.3]} castShadow><coneGeometry args={[0.2, 0.5, 4]} /><Mat color={P.gear} metal={0.5} rough={0.3} /></mesh>)}<RBox size={[1.45, 0.24, 0.5]} r={0.05} position={[0, 0.12, 0.3]}><Mat color={P.gear} metal={0.5} rough={0.3} /></RBox></group></Mascot></group>
        <Sparks at={h} from={[0.6, 0.8, 1.5]} n={30} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

// ───────── 1. Nghiên cứu ─────────
export const seekAt = () => at(1, "nghiên cứu,") - 2;
export const Seek: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Đầu tiên") - 6, h = a + 14, z = seekAt(), k = go(f, z - 6, 12, EASE_IO);
  return (
    <Win i={0}>
      <Stage3D shakes={[h]} cam={[[a, [1.5, 1.9, 7.4, 0, 1.35, 0]], [h, [0.8, 1.9, 6.8, 0, 1.3, 0]], [z + 28, [-0.7, 1.7, 5.7, 0.05, 1.25, 0]]]}>
        <Podium pulseAt={h} ring={COL[0]} /><Dust at={h} />
        <group position={[0, fall(f, h, 4, 9), 0]}><Bot i={0} gear={false} hits={[h]} blinks={[h + 8]} armLift={0.4} turn={0.1 * Math.sin(f / 9)} /></group>
        <group position={hop([1.75, 0.9, 0.9], [0.42, 1.08, 1.35], k, 0.3)} rotation={[0, 0, Math.sin(f / 10) * 0.05]} scale={pop(f, h + 4)}><Magnifier r={0.62} />{k > 0.6 && <><mesh position={[0, 0, -0.02]}><circleGeometry args={[0.6, 48]} /><meshBasicMaterial color="#141519" /></mesh><mesh position={[0.06 * Math.sin(f / 5), 0, 0.01]}><capsuleGeometry args={[0.17, 0.32, 8, 20]} /><meshBasicMaterial color="#fff" toneMapped={false} /></mesh></>}</group><Sparks at={h} from={[0, 0.5, 0.9]} n={20} />
      </Stage3D>
    </Win>
  );
};
const TALK: [string, number, number, number][] = [["mẹo Excel", -1.6, 2.75, 0.35], ["học tiếng Anh", -1.6, 1.12, 0.45], ["nồi chiên", 0.15, 1.55, 1], ["chạy bộ", 1.75, 2.5, 0.4], ["pha cà phê", -1.75, 0.4, 0.45], ["trồng rau", 1.85, 0.8, 0.45]];
export const hotAt = () => at(1, "bàn nhiều") - 2;
export const Topics: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "đi tìm") - 5, h = hotAt(), n = at(1, "trong ngách");
  const bx = track(f, [[a, [-2.4]], [a + 20, [-0.9]], [h - 4, [0.2]], [h + 6, [0.1]]])[0];
  return (
    <Win i={0}>
      <Stage3D shakes={[h]} cam={[[a, [-1.3, 2.2, 8.9, 0, 1.5, 0]], [h, [0.3, 2.2, 8.8, 0, 1.5, 0]], [n + 34, [0.9, 2.1, 8.3, 0.05, 1.5, 0]]]}>
        {TALK.map(([t, x, y0, v], i) => { const s = pop(f, a + 1 + i * 3), hot = i === 2, g = hot ? go(f, h - 4, 12) : 0, y = y0 + g * 0.35 + Math.sin(f / 9 + i) * 0.06, sc = s * (hot ? 0.95 + g * 0.55 : 0.85 - 0.12 * go(f, h - 4, 12)); return <group key={t} position={[x, y, -0.4 + g * 0.7]} scale={sc}><Block text={t} bg={hot ? blend("#E9EFF0", "#FF8A4C", g) : "#DCE5E7"} size={[t.length * 0.13 + 0.45, 0.56, 0.22]} h={0.33} glow={hot ? g * 0.35 : 0.03} /><mesh position={[-0.28, -0.36, 0]} rotation={[0, 0, Math.PI + 0.3]}><coneGeometry args={[0.13, 0.32, 4]} /><Mat color={hot ? blend("#E9EFF0", "#FF8A4C", g) : "#DCE5E7"} /></mesh>
          {hot && g > 0.2 && [-0.5, -0.17, 0.17, 0.5].map((q, k) => <mesh key={q} position={[q, 0.42 + 0.06 * Math.sin(f / 2 + k), 0]} scale={[1, 0.8 + 0.35 * Math.sin(f / 2.2 + k * 2), 1]}><coneGeometry args={[0.15, 0.5 * g, 10]} /><meshBasicMaterial color={k % 2 ? "#FFC542" : "#FF6B3C"} toneMapped={false} /></mesh>)}</group>; })}
        {f > n - 3 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1, -0.29, 0.9]} scale={go(f, n - 3, 12)}><ringGeometry args={[1.95, 2.05, 80]} /><meshBasicMaterial color={P.gear} toneMapped={false} /></mesh>}
        <Bot i={0} position={[bx, -0.3, 1.5]} rotation={[0, f < h ? 0.5 : 0.15, 0]} scale={0.6} run={f < h ? 1 : 0} happy={f > h} armLift={0.6} blinks={[a + 14]} /><Sparks at={h} from={[0.15, 2.0, 0.6]} n={26} />
      </Stage3D>
      <Toast at={n} y={36}>Chủ đề ví dụ</Toast>
    </Win>
  );
};
const CMD = "/last30days nồi chiên không dầu";
export const Last30: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Có thể") - 8, n = Math.floor(Math.max(0, f - a - 6) * 1.5), r = a + 32, rows: [string, number, string][] = [["Món nhanh cho người bận", 0.94, COL[4]], ["Lỗi khiến đồ ăn bị khô", 0.72, COL[0]], ["Vệ sinh nồi đúng cách", 0.55, COL[1]], ["So sánh các loại nồi", 0.36, COL[2]]];
  return (
    <Win i={0} mode="light" url="mvanhorn/last30days-skill">
      <div style={{ position: "absolute", inset: 0, background: "#E9F0EF", padding: 44, boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ height: 124, borderRadius: 22, background: "#10181B", display: "flex", alignItems: "center", padding: "0 32px", fontFamily: MONO, fontSize: 37, fontWeight: 600, color: "#F2F5F5", letterSpacing: "-1px", whiteSpace: "pre" }}><span style={{ color: P.gear }}>{CMD.slice(0, Math.min(n, 11))}</span>{CMD.slice(11, Math.max(11, n))}<span style={{ width: 18, height: 42, background: f % 20 < 12 ? "#fff" : "transparent", marginLeft: 6 }} /></div>
        <div style={{ marginTop: 26, height: 580, borderRadius: 22, background: "#fff", border: "2px solid #DCE6E5", boxSizing: "border-box", padding: "30px 36px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 32, fontWeight: 700 }}>Được bàn nhiều 30 ngày qua<span style={{ fontSize: 26, fontWeight: 500, color: "#6B7A7F" }}>ví dụ</span></div>
          {rows.map(([t, v, c], i) => { const k = go(f, r - 14 + i * 5, 14); return <div key={t} style={{ marginTop: 25, opacity: Math.min(1, k * 2) }}><div style={{ fontSize: 33, fontWeight: 600, letterSpacing: "-0.6px", marginBottom: 9 }}>{t}</div><div style={{ height: 24, borderRadius: 12, background: "#EDF2F2" }}><div style={{ height: 24, borderRadius: 12, width: `${v * k * 100}%`, background: c }} /></div></div>; })}
        </div>
      </div>
    <Toast at={r + 13} tone="ok" y={690}>Đã có danh sách đề tài</Toast>
    </Win>
  );
};

// ───────── 2. Soi đối thủ ─────────
export const Tower: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Thứ 2") - 6, h = at(2, "soi đối") - 2, sw = Math.sin((f - a) / 13) * 0.7;
  return (
    <Win i={1}>
      <Stage3D shakes={[a + 9]} cam={[[a, [-1.8, 1.0, 7.8, 0, 1.9, 0]], [h, [-0.6, 1.5, 7.9, 0, 2.0, 0]], [h + 34, [0.9, 1.9, 7.0, 0, 2.15, 0]]]}>
        <group position={[0, -0.32, -0.3]}>{[-0.75, 0.75].flatMap((x) => [-0.6, 0.6].map((z) => <Beam key={`${x}${z}`} a={[x * 1.35, 0, z * 1.35]} b={[x * 0.9, 1.75, z * 0.9]} color="#A9764A" r={0.075} />))}{[0.55, 1.2].map((y) => <Beam key={y} a={[-0.95 + y * 0.12, y, 0.72]} b={[0.95 - y * 0.12, y + 0.35, 0.72]} color="#8D5F39" r={0.05} />)}<RBox size={[2.3, 0.18, 1.8]} r={0.05} position={[0, 1.8, 0]}><Mat color="#C48E5C" rough={0.7} /></RBox></group>
        <group position={[0, 1.58 + fall(f, a + 9, 4, 9), -0.3]} rotation={[0, f > h ? sw : 0, 0]} scale={0.95}><Bot i={1} hits={[a + 9]} gear={f > h - 3} armLift={0.75} blinks={[a + 14]} /></group><Dust at={a + 9} />
      </Stage3D>
    </Win>
  );
};
const chan = (i: number) => (c: Ctx, w: number, h: number) => { c.fillStyle = blend("#10181B", COL[i % 6], 0.28); c.fillRect(0, 0, w, h); c.fillStyle = COL[i % 6]; c.beginPath(); c.arc(42, 40, 24, 0, 7); c.fill(); c.fillStyle = "#E6EEEF"; c.fillRect(80, 32, 110, 16); [0, 1, 2].forEach((k) => { c.fillStyle = blend(COL[(i + k) % 6], "#FFFFFF", 0.15); c.beginPath(); c.roundRect(16 + k * ((w - 20) / 3), 82, (w - 52) / 3, 74, 10); c.fill(); }); };
export const wallHits = () => Array.from({ length: 9 }, (_, i) => at(2, "mỗi ngày") - 2 + i * 4);
export const Wall: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "mỗi ngày") - 5, H = wallHits();
  return (
    <Win i={1}>
      <Stage3D env={0.36} cam={[[a, [-1.3, 1.8, 7.6, 0, 1.75, 0]], [a + 44, [0.9, 1.9, 8.6, 0, 1.7, 0]]]}>
        {H.map((h, i) => { const x = (i % 3) - 1, on = go(f, h, 5); return <group key={i} position={[x * 1.62, 3.05 - Math.floor(i / 3) * 1.08, -0.9 + Math.abs(x) * 0.3]} rotation={[0, -x * 0.28, 0]}><Panel k={`ch${i}`} w={1.42} h={0.88} draw={chan(i)} /><mesh position={[0, 0, 0.07]}><planeGeometry args={[1.42, 0.88]} /><meshBasicMaterial color="#070C0F" transparent opacity={0.94 * (1 - on)} /></mesh></group>; })}
        <Bot i={1} position={[0, -0.3, 1.5]} rotation={[0, Math.PI + 0.75 * Math.sin((f - a) / 6), 0]} scale={0.62} armLift={0.7} />
      </Stage3D>
    </Win>
  );
};
const VIEWS = [0.8, 1.05, 0.7, 0.95, 3.1, 0.85, 1.0];
export const overAt = () => at(2, "vượt mức") + 1;
export const Outlier: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "bài nào") - 5, h = overAt(), why = at(2, "và vì sao."), Y = 1.3, line = go(f, a + 6, 12);
  return (
    <Win i={1}>
      <Stage3D shakes={[h]} cam={[[a, [1.5, 2.1, 8.2, 0, 1.3, 0]], [h, [0.4, 2.3, 8.9, 0, 1.55, 0]], [why + 30, [-0.4, 2.2, 8.8, 0.05, 1.6, 0]]]}>
        {VIEWS.map((v, i) => { const big = i === 4, k = big ? mix(0.35, 1, go(f, h - 5, 10)) : 1, y = v * k * go(f, a + i * 2, 10), x = (i - 3) * 0.72; return <group key={i} position={[x, -0.3, -0.3]}><RBox size={[0.54, Math.max(0.1, y), 0.54]} r={0.045} position={[0, y / 2, 0]}><Mat color={big && f > h - 3 ? COL[4] : "#6C7C85"} rough={0.35} glow={big && f > h ? 0.3 : 0} /></RBox><PlayCard color={big && f > h - 3 ? COL[4] : "#4A5860"} w={0.56} h={0.42} position={[0, y + 0.32, 0.05]} /></group>; })}
        <mesh position={[0, Y - 0.3, -0.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[line, 1, 1]}><planeGeometry args={[5.4, 1.1]} /><meshBasicMaterial color={P.hero} transparent opacity={0.22} side={2} depthWrite={false} toneMapped={false} /></mesh><Beam a={[-2.7 * line, Y - 0.3, 0.27]} b={[2.7 * line, Y - 0.3, 0.27]} color={P.hero} r={0.025} />
        <Txt text="mức bình thường" h={0.3} color="#8FE9F5" position={[-1.2, 1.95, 0.45]} />
        <Bot i={1} position={[-1.45, -0.3, 1.5]} rotation={[0, 0.7, 0]} scale={0.48} armLift={f > h ? 0.8 : 0.3} hits={[h]} /><Sparks at={h} from={[0.72, 2.6, 0]} n={34} />
        {f > why - 2 && <group position={[1.65, 2.75, 0.4]} scale={pop(f, why - 2)}><Txt text="Vì sao?" h={0.55} color={P.gear} position={[0, 0, 0]} /></group>}
      </Stage3D>
    </Win>
  );
};
export const copyAt = () => at(2, "đừng chép") + 3;
export const Borrow: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Chỉ lấy") - 5, up = at(2, "ý tưởng") - 3, m = at(2, "cách làm,"), x = copyAt(), k = go(f, up, 14);
  return (
    <Win i={1}>
      <Stage3D shakes={[x]} cam={[[a, [-1.3, 2.3, 8.0, -0.6, 1.3, 0]], [m + 6, [-0.6, 2.3, 8.6, -0.4, 1.35, 0]], [x, [0.4, 2.2, 9.6, 0, 1.4, 0]], [x + 34, [0.6, 2.1, 9.3, 0.02, 1.4, 0]]]}>
        <group position={[-0.75, 0, -0.2]}><RBox size={[1.7, 1.0, 1.1]} r={0.1} position={[0, 0.2, 0]}><Mat color="#3A4A55" rough={0.4} /></RBox><Txt text="Bài hay" h={0.36} position={[0, 0.2, 0.56]} /><group position={[0, 0.72, -0.5]} rotation={[-1.9 * go(f, up - 6, 8), 0, 0]}><RBox size={[1.7, 0.12, 1.1]} r={0.04} position={[0, 0, 0.5]}><Mat color="#52656F" /></RBox></group>
          <Bulb position={[-0.38, 0.35 + k * 1.25, 0.1]} scale={0.85} on={k} />{f > m - 5 && <group position={[0.42, 1.75, 0.15]} rotation={[0, 0, f * 0.05]} scale={pop(f, m - 5) * 0.5}>{Array.from({ length: 8 }, (_, i) => <mesh key={i} rotation={[0, 0, i * 0.785]}><boxGeometry args={[0.26, 1.5, 0.22]} /><Mat color={P.hero} glow={0.2} /></mesh>)}<mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.56, 0.56, 0.24, 30]} /><Mat color={P.hero} glow={0.2} /></mesh></group>}
          {f > m + 4 && <Mark ok position={[0, 2.65, 0.2]} scale={pop(f, m + 4) * 0.75} />}</group>
        <Bot i={1} gear={false} position={[-1.95, -0.3, 0.9]} rotation={[0, 0.6, 0]} scale={0.52} happy={f < x} armLift={0.7} />
        {f > x - 12 && <group position={[1.5, 0, 0.1]} scale={pop(f, x - 12)}><RBox size={[1.6, 0.85, 1.1]} r={0.1} position={[0, 0.12, 0]}><Mat color="#8D989F" /></RBox>{[0, 1, 2].map((i) => { const t = go(f, x - 8 + i * 4, 10); return <Panel key={i} k="copy" w={0.95} h={1.15} draw={sheet} d={0.03} pad={0} frame="#DDE3E4" position={[(i - 1) * 0.36, 0.3 + t * (0.95 + i * 0.05), 0.1 + i * 0.12]} rotation={[0, 0, (1 - i) * 0.16]} />; })}{f > x && <Mark ok={false} position={[0, 1.25, 0.75]} scale={1.65 * (1 + 0.6 * Math.exp(-(f - x) / 3))} r={0.085} />}</group>}
        <Sparks at={x} from={[1.5, 1.4, 0.8]} n={18} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};

// ───────── 3. Viết kịch bản ─────────
export const penAt = () => at(3, "viết kịch") - 2;
export const Writer: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Thứ 3") - 6, h = penAt();
  return (
    <Win i={2}>
      <Stage3D shakes={[a + 9, h]} cam={[[a, [-1.6, 2.0, 7.4, 0, 1.4, 0]], [h, [-0.4, 2.1, 7.2, 0.2, 1.5, 0]], [h + 36, [1.0, 2.0, 6.6, 0.2, 1.4, 0]]]}>
        <Podium pulseAt={h} ring={COL[2]} /><Dust at={h} />
        <group position={[-0.35, fall(f, a + 9, 4, 9), 0]}><Bot i={2} gear={false} hits={[a + 9, h]} armLift={f > h ? 0.7 : 0.3} happy={f > h + 6} blinks={[a + 16]} turn={0.12} /></group>
        <Pencil position={[1.25, 0.05 + fall(f, h, 4.5, 8), 0.75]} rotation={[0, 0, -0.12 + 0.12 * Math.sin((f - h) / 3) * Math.exp(-Math.max(0, f - h) / 12)]} scale={1.05} /><Sparks at={h} from={[1.25, 0.2, 0.8]} n={24} color="#E2D2FF" />
      </Stage3D>
    </Win>
  );
};
const post = (i: number) => (c: Ctx, w: number, h: number) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); put(c, `Bài cũ ${i + 1}`, w / 2, 36, 38); c.fillStyle = COL[i % 6]; c.fillRect(20, 70, w - 40, 70); c.fillStyle = "#B7C2C5"; [0, 1, 2].forEach((k) => c.fillRect(20, 158 + k * 26, (w - 40) * (1 - k * 0.2), 12)); };
export const feedHits = () => [0, 1, 2, 3].map((i) => at(3, "vài bài") - 2 + i * 9);
export const Learn: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Đưa cho") - 5, H = feedHits(), v = at(3, "học giọng,") - 4;
  return (
    <Win i={2}>
      <Stage3D shakes={H} cam={[[a, [1.6, 2.4, 7.8, 0, 1.55, 0]], [H[3], [0.4, 2.3, 7.6, 0, 1.6, 0]], [v + 26, [-0.8, 2.0, 7.0, 0, 1.45, 0]]]}>
        <group position={[0, -0.3, 0]}><Bot i={2} gear={false} hits={H.map((h) => h + 9)} armLift={0.75} happy={f > v} blinks={[a + 6]}><RBox size={[1.35, 0.2, 0.8]} r={0.06} position={[0, 0.08, 0]}><Mat color="#2A3238" /></RBox><mesh position={[0, 0.185, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.12, 0.22]} /><meshBasicMaterial color="#070A0C" /></mesh></Bot></group>
        {H.map((h, i) => { const t = lerp(f, h - 10, h), dn = go(f, h, 10, (q) => q * q); if (f < h - 10 || dn >= 1) return null; const p = hop([i % 2 ? 3.4 : -3.4, 2.6, 1.2], [0, 2.25, 0], t, 0.8); return <group key={h} position={[p[0], p[1] - dn * 1.05, p[2]]} rotation={[0, (1 - t) * 2, 0]} scale={[1, 1 - dn * 0.7, 1] as unknown as number}><Panel k={`post${i}`} w={0.95} h={1.15} draw={post(i)} d={0.03} pad={0} frame="#DDE3E4" /></group>; })}
        {f > v && Array.from({ length: 17 }, (_, i) => { const h = (0.15 + 0.8 * Math.abs(Math.sin(i * 1.3 + f / 4) * Math.cos(i * 0.5 + f / 7))) * go(f, v, 8), x = (i - 8) * 0.3; return Math.abs(x) > 0.95 ? <mesh key={i} position={[x, 0.75, 0.7]}><boxGeometry args={[0.15, h, 0.15]} /><Mat color={COL[2]} glow={0.45} /></mesh> : null; })}<Sparks at={v} from={[0, 1.6, 0.7]} n={24} color="#E2D2FF" />
      </Stage3D>
      <Toast at={v + 2} y={40}>Đã học giọng của bạn</Toast>
    </Win>
  );
};
export const Draft: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "rồi nó") - 5, w = at(3, "viết nháp") - 4, end = at(4, "Thứ 4") - 8, LN = [2.3, 2.5, 1.5, 2.4, 2.1, 1.2], per = (end - w) / LN.length, cur = Math.min(LN.length - 1, Math.max(0, Math.floor((f - w) / per))), u = lerp(f, w + cur * per, w + (cur + 0.9) * per), Y = (i: number) => 0.55 - i * 0.38;
  return (
    <Win i={2}>
      <Stage3D cam={[[a, [-1.2, 2.2, 7.8, 0.1, 1.75, 0]], [end, [0.6, 2.1, 7.9, 0.1, 1.7, 0]]]}>
        <group position={[0.45, 1.75, -0.4]} rotation={[-0.08, -0.08, 0]}><Panel k="draft" w={3.1} h={3.2} draw={(c, W, H) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, W, H); put(c, "Kịch bản nháp", 46, 82, 62, "#10181B", "left"); c.fillStyle = "#B48CFF"; c.fillRect(46, 134, 190, 8); }} frame="#DDE3E4" />
          {LN.map((l, i) => { const k = i < cur ? 1 : i === cur ? u : 0; return f > w && k > 0 && <mesh key={i} position={[-1.3 + (l * k) / 2, Y(i), 0.075]}><planeGeometry args={[l * k, 0.13]} /><meshBasicMaterial color={i === 0 ? COL[4] : "#5D6C73"} toneMapped={false} /></mesh>; })}
          <Pencil len={0.95} color={COL[0]} position={[f < w ? -0.8 : -1.3 + LN[cur] * u, f < w ? 0.9 : Y(cur) + Math.sin(f * 1.7) * 0.05, 0.12]} rotation={[0.7, 0, -1.05]} /></group>
        <Bot i={2} gear={false} position={[-1.2, -0.3, 1.1]} rotation={[0, 0.65, 0]} scale={0.6} armLift={0.45 + 0.25 * Math.sin(f / 2)} happy={f > end - 24} blinks={[w + 10]} />
      </Stage3D>
    </Win>
  );
};

// ───────── 4. Avatar ─────────
const phoneBg = (c: Ctx, w: number, h: number) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFD9E6"); g.addColorStop(1, "#FF9DBF"); c.fillStyle = g; c.fillRect(0, 0, w, h); };
const AvatarPhone: React.FC<{ holo?: number; talk?: boolean; hits?: number[]; happy?: boolean }> = ({ holo = 0, talk = true, hits = [], happy }) => { const f = useCurrentFrame(); return <group><Panel k="avp" w={2.0} h={3.0} draw={phoneBg} frame="#1E252A" d={0.2} pad={0.1} /><group position={[0, -1.35, 0.42]} scale={0.8}><Hologram amount={holo}><Mascot hits={hits} happy={happy} armLift={talk ? 0.35 + 0.35 * Math.sin(f / 5) : 0.2} blinks={[]} /></Hologram></group></group>; };
export const solidAt = () => at(4, "avatar AI.") + 2;
export const Avatar: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Thứ 4") - 6, l = a + 10, ph = at(4, "tạo video") - 4, s = solidAt(), scan = ((f - ph) / 24) % 1;
  return (
    <Win i={3}>
      <Stage3D shakes={[l, ph, s]} cam={[[a, [-1.7, 2.2, 7.8, -0.5, 1.4, 0]], [ph, [-0.6, 2.2, 8.5, 0, 1.5, 0]], [s + 34, [0.6, 2.1, 8.3, 0.1, 1.5, 0]]]}>
        <Bot i={3} position={[-1.35, -0.3 + fall(f, l, 4, 9), 0.6]} rotation={[0, 0.5, 0]} scale={0.8} hits={[l]} armLift={0.5} happy={f > s} blinks={[l + 10, ph + 12]} /><Dust at={l} r={0.9} />
        {f > ph - 9 && <group position={[1.05, 1.45 + fall(f, ph, 4, 9), -0.3]} rotation={[0, -0.12, 0]}><AvatarPhone holo={f < s ? 1 : 0} hits={[s]} happy={f > s} />{f < s && f > ph && <mesh position={[0, mix(1.4, -1.4, scan), 0.95]}><planeGeometry args={[1.9, 0.05]} /><meshBasicMaterial color="#fff" transparent opacity={0.9} toneMapped={false} /></mesh>}</group>}
        <Dust at={ph} /><Sparks at={s} from={[1.05, 1.5, 0.7]} n={34} color="#FFD0E0" />
      </Stage3D>
    </Win>
  );
};
export const noAt = () => at(4, "không tự") + 2;
export const coinHits = () => [0, 1, 2].map((i) => at(4, "thường là") + 2 + i * 8);
export const Service: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Phần này") - 5, x = noAt(), sv = at(4, "bạn cần") + 4, on = at(4, "avatar riêng,") + 2, C3 = coinHits(), k = go(f, on - 10, 12);
  return (
    <Win i={3}>
      <Stage3D shakes={[x, sv, ...C3]} cam={[[a, [-1.0, 2.1, 6.8, -0.7, 1.15, 0]], [x + 6, [-0.6, 2.1, 7.2, -0.6, 1.15, 0]], [sv + 4, [0.2, 2.5, 9.0, 0.1, 1.3, 0]], [C3[2] + 16, [0.9, 2.3, 8.4, 0.2, 1.3, 0]]]}>
        <group position={[-1.5, 0.62, 0.1]}><Core on={1 - 0.75 * go(f, x, 6) * (1 - k)} /></group>
        {f > x && f < sv + 8 && <Mark ok={false} position={[-1.5, 0.66, 1.0]} scale={1.7 * (1 + 0.6 * Math.exp(-(f - x) / 3)) * (1 - go(f, sv, 7))} />}
        {f > sv - 9 && <group position={[1.5, -0.32 + fall(f, sv, 4.5, 9), -0.1]}><RBox size={[1.9, 2.3, 1.3]} r={0.14} position={[0, 1.15, 0]}><Mat color={COL[3]} rough={0.4} glow={0.1 + 0.2 * k} /></RBox><Txt text="Dịch vụ" h={0.36} color="#10181B" position={[0, 1.95, 0.66]} /><Txt text="avatar" h={0.36} color="#10181B" position={[0, 1.58, 0.66]} /><RBox size={[1.0, 0.72, 0.08]} r={0.03} position={[0, 0.95, 0.65]}><Mat color="#141519" /></RBox>{[-0.2, 0.2].map((q) => <mesh key={q} position={[q, 0.95, 0.7]}><capsuleGeometry args={[0.055, 0.14, 6, 14]} /><meshBasicMaterial color={k > 0.6 ? "#fff" : "#4B555B"} toneMapped={false} /></mesh>)}<RBox size={[0.8, 0.12, 0.24]} r={0.03} position={[0, 2.34, 0.1]}><Mat color="#30383E" /></RBox></group>}
        <Cable k={k} color={P.gear} pts={[[-0.75, 0.5, 0.3], [-0.3, -0.1, 0.7], [0.15, 0.3, 0.7], [0.56, 0.4, 0.3]]} r={0.07} /><Dust at={sv} /><Sparks at={on} from={[0.4, 0.4, 0.5]} n={18} />
        {C3.map((c) => { const t = lerp(f, c - 14, c); return f > c - 14 && f < c + 3 && <mesh key={c} position={[1.5, mix(4.8, 2.05, t * t), 0]} rotation={[Math.PI / 2, 0, f * 0.3]}><cylinderGeometry args={[0.32, 0.32, 0.09, 40]} /><Mat color={P.gear} metal={0.7} rough={0.25} glow={0.2} /></mesh>; })}
        <Bot i={3} position={[-0.05, -0.3, -1.3]} rotation={[0, f < sv ? -0.5 : 0.4, 0]} scale={0.72} armLift={f > on ? 0.8 : 0.1} happy={f > on} blinks={[x + 8]} />
      </Stage3D>
      <Toast at={C3[0]} y={706}>Thường là trả phí</Toast>
    </Win>
  );
};

// ───────── 5. Dựng ─────────
export const snipAt = () => at(5, "cắt đoạn") + 4;
export const subAt = () => at(5, "phụ đề") - 1;
export const gfxAt = () => at(5, "đồ họa,") - 3;
export const Editor3D: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Thứ 5") - 6, s = snipAt(), sb = subAt(), gx = gfxAt(), g = Math.max(0, f - s - 2), close = go(f, s + 8, 10, EASE_IO), CL: [number, number, string][] = [[-1.95, 1.1, COL[1]], [-0.75, 1.1, COL[5]], [0.35, 0.9, "#FF5A62"], [1.4, 1.0, COL[2]], [2.35, 0.7, COL[0]]];
  return (
    <Win i={4}>
      <Stage3D shakes={[s, sb]} cam={[[a, [1.4, 2.6, 8.4, 0.2, 1.4, 0]], [s, [0.2, 2.3, 7.9, 0.1, 1.2, 0]], [sb, [0, 2.4, 8.7, 0, 1.45, 0]], [gx + 26, [-0.7, 2.3, 8.1, 0, 1.5, 0]]]}>
        <group position={[0.62, 2.35, -0.9]}><Panel k="prev" w={3.0} h={1.75} draw={(c, w, h) => { const q = c.createLinearGradient(0, 0, w, h); q.addColorStop(0, "#1C6E80"); q.addColorStop(1, "#0C2B33"); c.fillStyle = q; c.fillRect(0, 0, w, h); }} /><group position={[-0.75, -0.8, 0.35]} scale={0.6}><Mascot happy armLift={0.4 + 0.3 * Math.sin(f / 4)} blinks={[]} /></group>
          {f > sb && <group position={[0, -0.68, 0.75]} scale={pop(f, sb)}><Block text="Xin chào mọi người" bg="#FFFFFF" size={[2.3, 0.34, 0.1]} h={0.25} /></group>}
          {f > gx && [0.35, 0.6, 0.95].map((v, i) => { const y = v * go(f, gx + i * 3, 9); return <RBox key={v} size={[0.24, Math.max(0.05, y), 0.16]} r={0.02} position={[0.45 + i * 0.34, -0.38 + y / 2, 0.3]}><Mat color={[COL[0], COL[4], COL[5]][i]} glow={0.25} /></RBox>; })}</group>
        <RBox size={[1.3, 1.1, 0.9]} r={0.08} position={[-1.75, 0.28, -0.6]}><Mat color="#2B363D" /></RBox><group scale={0.84} position={[-0.15, 0, 0.1]}><RBox size={[5.3, 0.14, 1.5]} r={0.05} position={[0.2, -0.12, 0.8]}><Mat color="#222B31" /></RBox>
        {CL.map(([x, w, c], i) => { const bad = i === 2, sh = i > 2 ? -close * 0.98 : 0; return <group key={i} position={[x + sh, 0.27 + fall(f, a + 6 + i * 3, 3, 7) - (bad ? g * g * 0.012 : 0), 0.6 + (bad ? g * 0.09 : 0)]} rotation={[bad ? g * 0.1 : 0, 0, bad ? -g * 0.04 : 0]}><RBox size={[w, 0.6, 0.4]} r={0.07}><Mat color={c} rough={0.4} glow={0.1} /></RBox>{bad ? <Txt text="ờ... à..." h={0.34} position={[0, 0, 0.21]} /> : Array.from({ length: Math.floor(w / 0.13) }, (_, q) => <mesh key={q} position={[-w / 2 + 0.1 + q * 0.13, 0, 0.206]}><planeGeometry args={[0.05, 0.1 + 0.34 * rnd(q + i * 9)]} /><meshBasicMaterial color="#10181B" transparent opacity={0.55} /></mesh>)}</group>; })}
        {f > sb - 7 && <group position={[-0.2, 0.09 + fall(f, sb, 3, 7), 1.18]}><Block text="Phụ đề" bg="#F4F4F2" size={[3.7, 0.28, 0.24]} h={0.22} /></group>}
        {f > s - 14 && f < s + 14 && <Scissors open={1 - go(f, s - 4, 4)} position={[-0.12, 1.55 + (1 - go(f, s - 14, 9)) * 3 + go(f, s + 6, 8) * 3, 0.95]} />}</group>
        <Bot i={4} position={[-1.75, 0.85, -0.6]} rotation={[0, 0.4, 0]} scale={0.72} armLift={0.5 + 0.3 * Math.sin(f / 3)} happy={f > s} blinks={[a + 14]} hits={[s]} /><Sparks at={s} from={[0.1, 0.6, 1]} n={22} color="#fff" /><Sparks at={gx + 6} from={[1.1, 2.6, 0]} n={18} />
      </Stage3D>
    </Win>
  );
};
const code = (c: Ctx, w: number, h: number) => { c.fillStyle = "#11181C"; c.fillRect(0, 0, w, h); const T: [string, string, number][] = [["<html>", "#FF8A4C", 0], ["<h1>Xin chào</h1>", "#8FE9F5", 1], ["<video src=...>", "#FFC542", 1], ["<p>Phụ đề</p>", "#B48CFF", 1], ["</html>", "#FF8A4C", 0]]; T.forEach(([t, k, i], n) => { c.fillStyle = k; c.font = `600 40px ${MONO}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(t, 36 + i * 36, 66 + n * 72); }); };
export const flipAt = () => at(5, "HyperFrames.") + 2;
export const Hyper: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "ví dụ") - 5, h = flipAt(), k = go(f, h - 6, 14, EASE_IO);
  return (
    <Win i={4} url="heygen-com/hyperframes">
      <Stage3D shakes={[h + 7]} cam={[[a, [-1.0, 1.9, 7.8, 0, 1.75, 0]], [h, [0, 2.0, 8.0, 0, 1.8, 0]], [h + 34, [0.6, 1.9, 7.6, 0, 1.75, 0]]]}>
        <Podium pulseAt={h + 7} ring={COL[4]} />
        <group position={[0.25, 2.1 + Math.sin(f / 10) * 0.05, -0.3]} rotation={[0, k * Math.PI, 0]}><Panel k="code" w={3.0} h={2.0} draw={code} /><group rotation={[0, Math.PI, 0]} position={[0, 0, -0.06]}><PlayCard color={COL[4]} w={3.14} h={2.14} /></group></group>
        <Bot i={4} position={[-1.35, 0, 1.1]} rotation={[0, 0.4, 0]} scale={0.6} armLift={0.6} happy={f > h} blinks={[a + 10]} /><Sparks at={h + 7} from={[0.25, 2.1, 0.4]} n={32} />
      </Stage3D>
      <Toast at={a + 4} until={h - 4} y={40}>Viết bằng HTML</Toast><Toast at={h + 6} tone="ok" y={40}>Xuất ra video</Toast>
    </Win>
  );
};

// ───────── 6. Đăng bài ─────────
const Rocket: React.FC<{ y: number; on: number }> = ({ y, on }) => { const f = useCurrentFrame(); return <group position={[0, y, 0]}><mesh position={[0, 1.0, 0]} castShadow><cylinderGeometry args={[0.42, 0.48, 1.5, 36]} /><Mat color="#F1F4F4" rough={0.35} /></mesh><mesh position={[0, 2.12, 0]} castShadow><coneGeometry args={[0.42, 0.75, 36]} /><Mat color={COL[5]} rough={0.35} /></mesh><mesh position={[0, 1.2, 0.44]}><circleGeometry args={[0.2, 3]} /><meshBasicMaterial color={COL[4]} toneMapped={false} /></mesh>{[0, 1, 2].map((i) => <group key={i} rotation={[0, i * 2.094 + 0.5, 0]}><RBox size={[0.09, 0.7, 0.5]} r={0.03} position={[0, 0.45, 0.6]}><Mat color={COL[5]} /></RBox></group>)}{on > 0 && [0, 1, 2].map((i) => <mesh key={i} position={[0, 0.05 - i * 0.22, 0]} rotation={[Math.PI, 0, 0]} scale={[1 - i * 0.24, on * (1.1 + 0.3 * Math.sin(f * 1.7 + i)), 1 - i * 0.24]}><coneGeometry args={[0.36, 1.1, 20]} /><meshBasicMaterial color={["#FF7A3C", "#FFC542", "#FFF3D0"][i]} transparent opacity={0.9} toneMapped={false} /></mesh>)}</group>; };
export const pressAt = () => at(6, "đồng ý,") - 1;
export const Launch: React.FC<{ part: 0 | 1 }> = ({ part }) => {
  const f = useCurrentFrame(), a = at(6, "Cuối cùng") - 6, l = a + 10, see = at(6, "Bạn xem,") - 5, p = pressAt(), t = Math.max(0, f - p - 3), go1 = f >= p;
  const cam: CamKeys = part === 0 ? [[a, [1.6, 1.8, 8.4, 0.2, 1.5, 0]], [see, [-0.4, 2.0, 7.9, 0.1, 1.5, 0]]] : [[see, [-1.4, 2.3, 8.3, -0.45, 1.05, 0.4]], [p, [-0.9, 2.2, 8.0, -0.4, 1.0, 0.4]], [p + 14, [-0.4, 2.3, 9.0, 0.1, 1.9, 0]], [p + 40, [-0.2, 2.6, 9.6, 0.1, 2.4, 0]]];
  return (
    <Win i={5}>
      <Stage3D shakes={[l, p, p + 4]} cam={cam}>
        <group position={[1.15, 0, -0.6]}><mesh position={[0, -0.18, 0]} castShadow receiveShadow><cylinderGeometry args={[1.15, 1.25, 0.28, 60]} /><Mat color="#2B353B" /></mesh><mesh position={[0, -0.03, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.15, 0.03, 10, 70]} /><meshBasicMaterial color={go1 ? "#3BE07A" : "#FF5A62"} toneMapped={false} /></mesh><Rocket y={0.12 + (go1 ? t * t * 0.012 : 0)} on={go1 ? 1 : 0} />{go1 && Array.from({ length: 14 }, (_, i) => { const q = Math.min(1, t / 22); return <mesh key={i} position={[Math.cos(i * 0.45) * (0.4 + q * (1.4 + rnd(i))), 0.05 + rnd(i) * 0.4 * q, Math.sin(i * 0.45) * (0.4 + q * 1.5)]} scale={0.2 + q * 0.3}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#D8DEE2" transparent opacity={0.55 * (1 - q * 0.8)} depthWrite={false} /></mesh>; })}</group>
        <Bot i={5} position={[part === 0 ? -0.75 : -0.35, -0.3 + (part === 0 ? fall(f, l, 4, 9) : 0), part === 0 ? 0.8 : 0.1]} rotation={[0, 0.3, 0]} scale={part === 0 ? 0.86 : 0.55} hits={[l]} armLift={go1 ? 0.85 : 0.3} happy={go1} blinks={[l + 10, see + 8]} />
        {part === 1 && <><group position={[-1.35, -0.32, 1.7]}><RBox size={[1.5, 0.5, 1.1]} r={0.1} position={[0, 0.25, 0]}><Mat color="#38444B" /></RBox><mesh position={[0, 0.58 - (f >= p ? 0.14 * Math.exp(-(f - p) / 10) : 0), 0]} castShadow><cylinderGeometry args={[0.44, 0.48, 0.26, 44]} /><Mat color={go1 ? "#3BE07A" : "#1F9E50"} glow={go1 ? 0.6 : 0.15} /></mesh><Txt text="ĐỒNG Ý" h={0.27} position={[0, 0.24, 0.556]} /></group>
          <group position={[-1.35, f < p ? 0.45 + mix(1.2, 0, go(f, p - 7, 7, (q) => q * q)) + (f < p - 7 ? 0.1 * Math.sin(f / 4) : 0) : 0.36 + Math.sin(Math.PI * lerp(f, p, p + 14)) * 0.4, 1.68]} rotation={[0, 0.2, 0]} scale={0.56}><Mascot hits={[p, p + 14]} armLift={0.7} happy={go1} blinks={[see + 6]} /></group></>}
        <Dust at={l} r={0.9} /><Sparks at={p} from={[-1.35, 0.5, 2.1]} n={24} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};
export const calHits = () => Array.from({ length: 7 }, (_, i) => at(6, "nó mới") + 6 + i * 6);
export const Calendar: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "nó mới") - 8, H = calHits(), cell: [number, number, string, number][] = [[0, 0, "Reels", 1], [2, 0, "TikTok", 3], [4, 0, "Shorts", 4], [1, 1, "Reels", 1], [3, 1, "TikTok", 3], [5, 1, "Shorts", 4], [6, 2, "Reels", 1]], CW = 113, CH = 176;
  const pt = (i: number) => [44 + cell[i][0] * (CW + 4) + CW / 2, 208 + cell[i][1] * (CH + 6) + CH / 2], c = track(f, [[a, [800, 760]], ...H.flatMap((h, i): [number, number[]][] => [[h, pt(i)], [h + 1, pt(i)]])]);
  return (
    <Win i={5} mode="light" url="gitroomhq/postiz-app">
      <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ position: "absolute", left: 44, right: 44, top: 36, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-1.4px" }}>Lịch đăng</span><span style={{ fontSize: 28, color: "#6B7A7F", fontWeight: 500 }}>minh họa</span></div>
        {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d, i) => <div key={d} style={{ position: "absolute", left: 44 + i * (CW + 4), top: 138, width: CW, textAlign: "center", fontSize: 30, fontWeight: 600, color: "#5D6B70" }}>{d}</div>)}
        {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ position: "absolute", left: 44 + (i % 7) * (CW + 4), top: 208 + Math.floor(i / 7) * (CH + 6), width: CW, height: CH, borderRadius: 14, background: "#F0F5F4", padding: "8px 12px", boxSizing: "border-box", fontSize: 24, fontWeight: 600, color: "#9AA8AC" }}>{i + 5}</div>)}
        {cell.map(([x, y, t, k], i) => { const s = pop(f, H[i]); return f >= H[i] && <div key={i} style={{ position: "absolute", left: 44 + x * (CW + 4) + 5, top: 208 + y * (CH + 6) + 46, width: CW - 10, height: CH - 54, borderRadius: 12, background: COL[k], scale: String(s), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}><div style={{ width: 0, height: 0, borderLeft: "26px solid #fff", borderTop: "16px solid transparent", borderBottom: "16px solid transparent" }} /><span style={{ fontSize: 25, fontWeight: 700, color: "#10181B" }}>{t}</span></div>; })}
      </div>
      <Cursor x={c[0]} y={c[1]} hand press={H.some((h) => f >= h - 1 && f < h + 3)} /><Toast at={H[6] + 5} tone="ok" y={680}>Đã lên lịch 7 bài</Toast>
    </Win>
  );
};

// ───────── 7. Nói thật: nối dây, duyệt, gắn nhãn ─────────
export const plugHits = () => { const s = at(7, "nhưng lúc") + 6, e = at(7, "từng công") + 12; return BOTS.map((_, i) => Math.round(mix(s, e, i / 5))); };
export const Wires: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "Nghe thì") - 6, bad = at(7, "nhưng lúc") - 3, H = plugHits(), n = H.filter((h) => f >= h).length, B = (i: number): V3 => [i < 3 ? -1.95 : 1.95, 2.75 - (i % 3) * 1.12, -0.3], fake = f < bad;
  return (
    <Win title="Nối đội trợ lý">
      <Stage3D shakes={[bad, ...H]} cam={[[a, [0.6, 2.0, 9.2, 0, 1.45, 0]], [bad, [0.2, 2.1, 9.4, 0, 1.45, 0]], [H[2], [-0.7, 2.2, 9.6, 0, 1.4, 0]], [H[5] + 14, [0.6, 2.2, 9.4, 0, 1.45, 0]]]}>
        <Core position={[0, 1.63, -0.4]} on={fake ? 1 : 0.3 + (0.7 * n) / 6} scale={0.85} />
        {BOTS.map((b, i) => { const p = B(i), on = fake || f >= H[i], g = Math.max(0, f - bad), k = fake ? 1 : go(f, H[i] - 9, 9), sd = i < 3 ? -1 : 1, e: V3 = [sd * 1.27, p[1], p[2] + 0.1]; return <React.Fragment key={b.job}>
          <group position={p} rotation={[0, -p[0] * 0.08, 0]}><RBox size={[1.35, 0.8, 0.6]} r={0.12}><Mat color={on ? b.color : "#46525A"} rough={0.4} glow={on ? 0.2 : 0} /></RBox><Txt text={b.job} h={0.23} color={on ? "#10181B" : "#C9D3D6"} position={[0, 0.02, 0.31]} /></group>
          {!fake && f < H[i] - 6 && <group position={[p[0] * 0.6 + ((i % 3) - 1) * 0.5, mix(p[1], -0.2, go(f, bad, 9, (t) => t * t)), 0.5 + (i % 3) * 0.35]} rotation={[0, g * 0.02 + i, 0]}><Cable r={0.05} color="#66747C" pts={[[-0.45, 0, 0], [-0.15, 0.05, 0.25], [0.15, 0, -0.2], [0.5, 0.03, 0.05]]} /></group>}
          {k > 0 && <Cable k={k} r={0.05} color={b.color} pts={[[sd * 0.62, 1.63 + (1 - (i % 3)) * 0.22, -0.3], [sd * 0.85, 1.63 + (1 - (i % 3)) * 0.3, 0.1], [sd * 1.05, mix(1.63, p[1], 0.8), 0.1], e]} />}<Sparks at={H[i]} from={[e[0], e[1], 0.5]} n={12} /></React.Fragment>; })}
        {(() => { const c = Math.min(5, n), to = B(c), fr = c ? B(c - 1) : ([0, 0, 0] as V3), t = lerp(f, c ? H[c - 1] + 2 : bad, H[c] ?? 1e6), p: V3 = fake ? [0, -0.3, 1.7] : [mix(fr[0], to[0], EASE_IO(t)) * 0.3, -0.3 + Math.sin(Math.PI * t) * 0.35, 1.75]; return <group position={p} rotation={[0, fake ? 0 : Math.PI * 0.85, 0]} scale={0.56}><Mascot happy={fake} armLift={fake ? 0.7 : 0.55 + 0.4 * Math.sin(f / 2.5)} run={fake ? 0 : 1} hits={[bad]} /></group>; })()}
      </Stage3D>
    </Win>
  );
};
export const checkHits = () => [0, 1, 2].map((i) => at(7, "chất lượng") + 6 + i * 13);
export const Quality: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "và chất") - 5, H = checkHits(), SP = 1.55, pos = track(f, [[a, [-0.4]], ...H.flatMap((h, i): [number, number[]][] => [[h - 3, [i]], [h + 4, [i]]]), [H[2] + 17, [3]]])[0], cyc = H.reduce((m, h) => (Math.abs(f - h) < Math.abs(f - m) ? h : m), H[0]), lift = Math.min(1, Math.abs(f - cyc) / 6);
  return (
    <Win title="Bạn duyệt từng bài">
      <Stage3D shakes={H} cam={[[a, [-1.0, 2.5, 7.8, 0, 1.2, 0]], [H[2] + 16, [0.9, 2.3, 7.2, 0.1, 1.2, 0]]]}>
        <RBox size={[8, 0.3, 1.3]} r={0.1} position={[0, 0.0, 0.6]}><Mat color="#252D33" metal={0.4} /></RBox>{Array.from({ length: 18 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-4 + ((i * 0.45 + pos * SP + 9) % 8), 0.155, 0.6]}><planeGeometry args={[0.07, 1.15]} /><meshBasicMaterial color="#54636B" /></mesh>)}
        {Array.from({ length: 6 }, (_, i) => { const bad = i === 1, h = H[i], done = h !== undefined && f >= h, g = bad && done ? Math.max(0, f - h - 3) : 0; return <group key={i} position={[(pos - i) * SP, 0.58 - g * g * 0.008 + g * 0.05, 0.6 + g * 0.11]} rotation={[g * 0.12 - 0.12, 0, g * 0.05]}><PlayCard color={done ? (bad ? "#FF5A62" : "#2FD08F") : COL[i % 3 === 0 ? 1 : 2]} w={1.12} h={0.8} />{done && <Mark ok={!bad} position={[0.38, 0.3, 0.16]} scale={0.42} r={0.13} />}</group>; })}
        <Stamp color={cyc === H[1] ? "#FF5A62" : "#33C75A"} position={[0, 1.08 + lift * 0.75, 0.6]} scale={0.8} />
        <RBox size={[1.7, 0.9, 1.0]} r={0.08} position={[-1.35, 0.15, -1.0]}><Mat color="#2B363D" /></RBox><group position={[-1.35, 0.6, -1.0]} rotation={[0, 0.45, 0]} scale={0.85}><Mascot hits={H} armLift={0.45 + lift * 0.4} happy={f > H[2]} blinks={[a + 4]} /></group>{H.map((h) => <Sparks key={h} at={h} from={[0, 0.9, 1.1]} n={12} />)}
      </Stage3D>
    </Win>
  );
};
export const labelAt = () => at(7, "gắn nhãn,") - 1;
export const Label: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "Ngoài ra,") - 6, vn = at(7, "Việt Nam,") - 2, h = labelAt();
  return (
    <Win title="Video AI mô phỏng người thật">
      <Stage3D shakes={[a + 9, h]} cam={[[a, [1.5, 2.0, 8.6, 0, 1.6, 0]], [h - 6, [0.4, 2.0, 8.4, 0, 1.6, 0]], [h + 22, [-0.35, 1.9, 8.0, 0, 1.55, 0]]]}>
        <Podium pulseAt={h} /><group position={[0, 1.75 + fall(f, a + 9, 4.5, 9), -0.2]}><AvatarPhone hits={[h]} /></group><Dust at={a + 9} />
        {f > vn && <group position={[-1.68, 2.35, -0.3]} rotation={[0, 0.15, 0]} scale={pop(f, vn)}><Beam a={[-0.62, -2.4, 0]} b={[-0.62, 0.5, 0]} color="#C9CDD4" r={0.03} /><Panel k="vnflag" w={1.15} h={0.77} d={0.03} pad={0} draw={(c, w, H) => { c.fillStyle = "#DA251D"; c.fillRect(0, 0, w, H); c.fillStyle = "#FFDD00"; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? H * 0.115 : H * 0.3, q = -Math.PI / 2 + (i * Math.PI) / 5; c.lineTo(w / 2 + Math.cos(q) * r, H / 2 + Math.sin(q) * r); } c.fill(); }} /></group>}
        {f > h - 8 && <group position={[0, 0.72, 1.05 + fall(f, h, 5, 8)]} rotation={[0, 0, 0.04]} scale={1 + 0.25 * Math.exp(-Math.max(0, f - h) / 4)}><Block text="VIDEO DO AI TẠO" bg={P.gear} size={[3.3, 0.72, 0.2]} h={0.44} glow={0.25} /></group>}<Sparks at={h} from={[0, 0.9, 1.3]} n={34} />
      </Stage3D>
    </Win>
  );
};
export const ownAt = () => at(7, "của chính") - 1;
export const OwnFace: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "nên nhớ") - 5, face = at(7, "chỉ dùng") - 2, no = at(7, "mặt,") + 1, v = at(7, "giọng của") - 3, ok = ownAt(), g = Math.max(0, f - no - 5), k = go(f, v, 9);
  return (
    <Win title="Chỉ dùng mặt, giọng của mình">
      <Stage3D shakes={[no, ok]} cam={[[a, [-1.2, 2.1, 8.6, 0, 1.4, 0]], [no, [0, 2.1, 8.7, 0, 1.45, 0]], [ok + 34, [0.8, 2.0, 8.2, 0, 1.45, 0]]]}>
        <group position={[-1.55, -0.3, 0.4]} rotation={[0, 0.35, 0]} scale={0.88}><Mascot armLift={0.4 + 0.2 * Math.sin(f / 5)} happy={f > ok} blinks={[a + 10, no + 10]} /></group><group position={[-1.55, -0.12, 1.55]}><Block text="Bạn" bg="#F4F4F2" size={[0.95, 0.36, 0.12]} h={0.28} /></group>
        <group position={[1.35, 1.35, -0.4]} rotation={[0, -0.2, 0]}><AvatarPhone hits={[ok]} happy={f > ok} /><group position={[0, -1.18, 1.05]}><Block text="Do AI tạo" bg={P.gear} size={[1.5, 0.36, 0.12]} h={0.27} /></group></group>
        {f > face - 8 && g < 40 && <group position={[0 + g * 0.02, 2.35 + fall(f, face, 3, 9) - g * g * 0.012 + g * 0.06, 1.0 + g * 0.05]} rotation={[g * 0.08, 0, -g * 0.05]} scale={0.62}><RBox size={[1.7, 1.3, 0.2]} r={0.09}><Mat color="#8996A0" /></RBox><RBox size={[1.28, 0.62, 0.08]} r={0.035} position={[0, 0.05, 0.1]}><Mat color="#141519" /></RBox>{[-0.3, 0.3].map((x) => <mesh key={x} position={[x, 0.05, 0.16]}><capsuleGeometry args={[0.068, 0.15, 6, 16]} /><meshBasicMaterial color="#fff" toneMapped={false} /></mesh>)}<Txt text="người khác" h={0.32} color="#10181B" position={[0, -0.45, 0.11]} />{f > no && <Mark ok={false} position={[0, 0, 0.35]} scale={1.9} r={0.07} />}</group>}
        {k > 0 && Array.from({ length: 13 }, (_, i) => <mesh key={i} position={[-0.62 + i * 0.105, 1.15, 0.5]}><boxGeometry args={[0.055, (0.1 + 0.75 * Math.abs(Math.sin(i * 1.4 + f / 3) * Math.cos(i * 0.4 + f / 8))) * k, 0.055]} /><meshBasicMaterial color={P.hero} toneMapped={false} /></mesh>)}
        {f > ok && <Mark ok position={[0, 2.35, 0.6]} scale={pop(f, ok) * 1.3} />}<Sparks at={ok} from={[0, 2.2, 0.7]} n={26} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

// ───────── 8. Từng khâu một ─────────
export const dropAt = () => at(8, "cùng lúc.") + 2;
export const Juggle: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "Đừng dựng") - 6, d = dropAt(), g = Math.max(0, f - d);
  return (
    <Win title="Đừng làm hết một lúc">
      <Stage3D shakes={[d + 8]} cam={[[a, [1.2, 2.0, 9.0, 0, 1.95, 0]], [d, [0.2, 2.0, 8.7, 0, 1.95, 0]], [d + 26, [-0.8, 2.0, 7.4, 0, 1.25, 0]]]}>
        <Podium /><group position={[g ? Math.sin(g / 2) * 0.05 * Math.exp(-g / 20) : Math.sin(f / 2.2) * 0.12, 0, 0]}><group scale={0.9}><Mascot armLift={g ? 0.2 : 0.8 + 0.25 * Math.sin(f * 0.9)} hits={[d + 6, d + 10]} blinks={[a + 8, d + 14, d + 20]} turn={g ? 0.3 * Math.sin(g / 3) * Math.exp(-g / 20) : 0} /></group></group>
        {COL.map((c, i) => { const w = (Math.min(f, d) * 0.1 + (i / 6) * Math.PI * 2), x0 = Math.cos(w) * 1.45, y0 = 2.75 + Math.sin(w) * 0.95, x = x0 + (i - 2.5) * 0.035 * Math.min(g, 24), y = Math.max(0.28, y0 + 0.06 * g - 0.02 * g * g); return <group key={c} position={[x, y, 0.35 + (i % 2) * 0.5 * Math.min(1, g / 12)]} rotation={[f * 0.06 * (y > 0.3 ? 1 : 0), 0, w]}><RBox size={[0.6, 0.6, 0.6]} r={0.11}><Mat color={c} glow={0.15} /></RBox></group>; })}<Dust at={d + 9} n={22} />
      </Stage3D>
    </Win>
  );
};
export const jamAt = () => at(8, "Kẹt khâu") + 6;
export const fixAt = () => at(8, "thì làm") + 6;
export const Fix: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "Kẹt khâu") - 5, j = jamAt(), x = fixAt(), X = (i: number) => (i - 2.5) * 0.98, JAM = 2, red = f >= j && f < x;
  return (
    <Win title="Sửa khâu đang kẹt trước">
      <Stage3D shakes={[x]} cam={[[a, [1.0, 2.7, 11.2, 0, 1.0, 0]], [j + 8, [-0.4, 2.5, 9.8, -0.2, 1.0, 0]], [x, [-0.5, 2.5, 9.6, -0.2, 1.0, 0]], [x + 34, [0.6, 2.7, 11.2, 0, 1.0, 0]]]}>
        <RBox size={[6.6, 0.22, 1.0]} r={0.08} position={[0, -0.02, 0.2]}><Mat color="#252D33" metal={0.4} /></RBox>
        {ITEMS.map((it, i) => { const bad = i === JAM && red, s = bad ? Math.sin(f * 2.3) * 0.03 : 0, lit = f >= x ? go(f, x + i * 3, 6) : 0; return <group key={i} position={[X(i) + s, 0.95, -0.15]}><RBox size={[0.82, 1.3, 0.9]} r={0.12}><Mat color={bad ? "#FF5A62" : it.color} rough={0.4} glow={bad ? 0.35 + 0.25 * Math.sin(f / 2) : 0.06 + lit * 0.25} /></RBox><Txt text={String(i + 1)} h={0.6} color="#10181B" position={[0, 0.1, 0.46]} /></group>; })}
        {Array.from({ length: 16 }, (_, i) => { const v = 0.085, free = (f - a) * v - i * 0.62 + 1.0 - 3.3, stop = X(JAM) - 0.55 - Math.max(0, i - 4) * 0.36, before = Math.min(free, i >= 4 ? stop : 99), after = f >= x ? Math.min((f - a) * v - i * 0.62 + 1.0 - 3.3, 99) : before, p = f >= x && i >= 4 ? mix(Math.min((x - a) * v - i * 0.62 + 1.0 - 3.3, stop), stop + (f - x) * 0.13 + 0.2, Math.min(1, (f - x) / 8)) : after; if (p < -3.4 || p > 3.4) return null; return <group key={i} position={[p, 0.25, 0.78]} rotation={[0, 0, -p * 2]}><mesh castShadow><sphereGeometry args={[0.16, 22, 16]} /><Mat color={red && i >= 4 && free > stop ? "#FF9BA1" : "#F4F4F2"} glow={0.25} /></mesh></group>; })}
        {red && [0, 1, 2].map((i) => { const t = ((f / 18 + i / 3) % 1); return <mesh key={i} position={[X(JAM) + (i - 1) * 0.2, 1.65 + t * 0.9, 0]} scale={0.12 + t * 0.16}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#AEB7BC" transparent opacity={0.5 * (1 - t)} depthWrite={false} /></mesh>; })}
        <group position={[track(f, [[a, [2.2]], [j + 4, [2.2]], [x - 6, [X(JAM) + 0.15]], [x + 6, [X(JAM) + 0.15]], [x + 20, [1.9]]])[0], -0.3 + (f > x + 6 ? Math.abs(Math.sin(f / 5)) * 0.2 : 0), 1.85]} rotation={[0, f < x - 4 ? -0.8 : f < x + 6 ? Math.PI : 0, 0]} scale={0.56}><Mascot run={f > j + 4 && f < x - 6 ? 1.4 : 0} armLift={f > x - 8 ? 0.8 : 0.4} happy={f > x} /></group>
        <Sparks at={x} from={[X(JAM), 1.0, 0.6]} n={34} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

export const keyHits = () => [at(9, "Lưu video") + 3, at(9, "follow") + 3, at(9, "bình luận") + 3, at(9, "và chia") + 5];
/** Sáu trợ lý đánh số dưới cửa sổ ở cuối video. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1372, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 4, 9); return <div key={it.name} style={{ height: 84, borderRadius: 42, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 13, paddingLeft: 13, fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: "-0.8px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap", boxSizing: "border-box" }}><div style={{ width: 56, height: 56, borderRadius: 28, background: "#10181B", padding: 13, boxSizing: "border-box", flexShrink: 0 }}>{it.icon}</div>{it.name}</div>; })}</div>;
};
