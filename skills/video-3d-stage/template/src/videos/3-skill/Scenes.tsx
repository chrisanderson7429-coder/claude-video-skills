import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, C, L, MONO, P, SANS } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { CheckDot, Cursor, Toast, Window } from "../../components/Window";
import { Dust, Mat, Podium, RBox, Sparks, Stage3D } from "../../three/Stage3D";
import { Mascot } from "../../three/Props";
import { Beam, Block, Clock, fall, Txt, V3 } from "../../three/Kit";
import { hop, MiniUser, Panel, put } from "../../three/KitWork";
import { Cable, Core, Magnifier, Mark, Pencil, Scissors } from "../../three/KitStudio";
import { BarberPole, Bakery, Cabinet, ChefHat, Envelope, Keyboard, Lounge, PaperRoll, PegWall, Plug, Siren, TearCalendar, Toggle, WeekBoard } from "../../three/KitDesk";

const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
export const ITEMS = ([
  ["Prompt Master", "#FFC542", "M4 20l4.500-1L20 7.500 16.500 4 5 15.500zM14 6.500l3.500 3.500M4 4h6M4 8h3.500"],
  ["Stop Slop", "#4C9BFF", "M6 4a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM8 8l12 9.500M8 16L20 6.500"],
  ["Gmail + Calendar", "#FF7AA8", "M3 6h18v12.500H3zM3 6.500l9 7 9-7"],
  ["Last30Days", "#2FD08F", "M4 5.500h16V20H4zM4 10h16M8 3v4M16 3v4M10 15h4"],
] as const).map(([name, color, d]) => ({ name, color, icon: ico(d, color) }));
const COL = ITEMS.map((i) => i.color);
const Dot: React.FC<{ i?: number }> = ({ i }) => (i === undefined ? <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} /> : <div style={{ width: 26, height: 26 }}>{ITEMS[i].icon}</div>);
const Win: React.FC<{ i?: number; title?: string; url?: string; mode?: "dark" | "light"; children: React.ReactNode }> = ({ i, title, url, mode = "dark", children }) => <Window mode={mode} icon={<Dot i={i} />} title={title ?? (i === undefined ? "Claude của bạn" : ITEMS[i].name)} url={url}>{children}</Window>;
const lerp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
type Ctx = CanvasRenderingContext2D;

// ───────── 0. Mở đầu ─────────
const TYPED = "viết bài đi", KEYS = "QWERTYASDFGHZXCVBN", HITK = [7, 16, 4, 13, 9, 2];
export const stepHits = () => HITK.map((_, i) => 3 + i * 8);
export const Typing: React.FC = () => {
  const f = useCurrentFrame(), H = stepHits(), kp = (i: number): V3 => [((HITK[i] % 6) - 2.5) * 0.78, 0.42, (Math.floor(HITK[i] / 6) - 1) * 0.82], c = Math.max(0, H.filter((h) => f >= h).length - 1), nx = Math.min(HITK.length - 1, c + 1), t = f < H[0] ? 1 : lerp(f, H[c] + 2, H[nx]), q = hop(kp(c), kp(nx), t, c === nx ? 0 : 0.8), n = Math.min(TYPED.length, Math.floor(f / 4) + 1);
  return (
    <Win>
      <Stage3D shakes={H} cam={[[0, [2.2, 3.3, 8.0, 0, 1.2, 0]], [24, [0.6, 3.3, 8.2, 0, 1.2, 0]], [52, [-0.9, 3.0, 7.8, 0, 1.2, 0]]]}>
        <Keyboard position={[0, 0, 0.35]} letters={KEYS} color={P.hero} lit={(i) => Math.max(0, ...HITK.map((k, j) => (k === i && f >= H[j] ? Math.exp(-(f - H[j]) / 6) : 0)))} />
        <group position={[q[0], q[1] - 0.06, q[2] + 0.35]} rotation={[0, 0.15 * Math.sin(f / 5), 0]} scale={0.62}><Mascot hits={H} armLift={0.5 + 0.4 * Math.sin(Math.PI * t)} blinks={[20, 44]} /></group>
        <group position={[0, 2.6, -1.3]}><RBox size={[4.1, 0.95, 0.18]} r={0.085}><Mat color="#FFFFFF" /></RBox><Txt text={TYPED.slice(0, n)} h={0.5} color="#10181B" position={[-0.15, 0, 0.1]} />{f % 16 < 9 && <mesh position={[-0.05 + n * 0.125, 0, 0.1]}><planeGeometry args={[0.05, 0.5]} /><meshBasicMaterial color={P.hero} /></mesh>}</group>
      </Stage3D>
    </Win>
  );
};
export const Scroll: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "nhận về") - 5, v = at(0, "chung chung,") - 2, len = 0.9 + (f - a) * 0.095;
  return (
    <Win title="Claude trả lời">
      <Stage3D cam={[[a, [1.4, 2.2, 7.4, 0, 1.0, 0]], [v, [-0.6, 3.0, 8.6, 0, 0.9, 1]], [v + 30, [-1.3, 3.0, 8.4, 0, 0.9, 1]]]}>
        <PaperRoll position={[0.2, -0.3, -1.1]} len={len} text="bla bla bla..." />
        <group position={[-1.65, -0.3 + Math.abs(Math.sin(f / 4)) * 0.08, 0.9]} rotation={[0, 0.7, 0]} scale={0.66}><Mascot armLift={0.9} blinks={[a + 20, v + 10]} turn={0.15 * Math.sin(f / 7)} /></group>
        {[0, 1, 2].map((i) => { const h = v + i * 5; return f > h && <group key={i} position={[[-1.3, 0.25, 1.65][i], 2.75 - (i % 2) * 0.35 + 0.06 * Math.sin(f / 6 + i), -0.3]} rotation={[0, 0, (i - 1) * -0.1]} scale={pop(f, h)}><Block text="chung chung" bg="#8D9AA0" size={[1.6, 0.44, 0.14]} h={0.28} /></group>; })}
      </Stage3D>
    </Win>
  );
};
const genericPage = (c: Ctx, w: number, h: number) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); put(c, "Bài viết", 34, 56, 54, "#10181B", "left"); c.fillStyle = "#C4CED1"; for (let i = 0; i < 8; i++) c.fillRect(34, 112 + i * 44, (w - 68) * (i % 3 === 2 ? 0.55 : 0.85 + 0.15 * rnd(i)), 18); };
export const alarmAt = () => at(0, "máy viết,") - 1;
export const Alarm: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "đọc phát") - 5, h = alarmAt(), sc = ((f - a) / 22) % 1;
  return (
    <Win title="Đọc lại bài">
      <Stage3D shakes={[h]} tint={f > h ? 1.3 : 1} cam={[[a, [-1.3, 2.0, 7.3, 0, 1.5, 0]], [h, [0.3, 2.1, 7.9, 0, 1.65, 0]], [h + 30, [0.8, 2.0, 7.4, 0, 1.6, 0]]]}>
        <group position={[0.35, 1.35, -0.3]}><Panel k="gen" w={2.4} h={2.6} draw={genericPage} frame={f > h ? "#FF5A62" : "#DDE3E4"} />{f < h && <mesh position={[0, mix(1.2, -1.2, sc), 0.12]}><planeGeometry args={[2.5, 0.06]} /><meshBasicMaterial color={P.hero} toneMapped={false} /></mesh>}{f > h && <group position={[0, -0.25, 0.25]} rotation={[0, 0, 0.14]} scale={1 + 0.7 * Math.exp(-(f - h) / 3)}><Block text="MÁY VIẾT" bg="#FF5A62" size={[2.15, 0.66, 0.14]} h={0.46} /></group>}<Siren position={[0, 1.38, 0]} on={f > h} /></group>
        <group position={[-1.3, -0.3, 0.8]} rotation={[0, 0.6, 0]} scale={0.6}><Mascot armLift={f > h ? 0.95 : 0.3} hits={[h]} blinks={[a + 12, h + 12]}>{f < h && <Magnifier r={0.4} position={[0.95, -0.4, 0.6]} />}</Mascot></group><Sparks at={h} from={[0.35, 1.3, 0.3]} n={22} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};
export const Rub: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "thế là") - 6, k = Math.sin(f / 2.6), y = 0.55 - ((f - a) % 40) * 0.028;
  return (
    <Win title="Sửa tay lần thứ n">
      <Stage3D cam={[[a, [1.4, 2.2, 7.6, 0, 1.45, 0]], [a + 30, [-0.5, 2.1, 8.0, 0, 1.45, 0]], [a + 62, [-0.9, 2.1, 7.9, 0, 1.4, 0]]]}>
        <group position={[0.5, 1.4, -0.4]} rotation={[0, -0.1, 0]}><Panel k="gen" w={2.5} h={2.7} draw={genericPage} frame="#DDE3E4" />{[0, 1, 2].map((i) => <Beam key={i} a={[-1.0, 0.55 - i * 0.44, 0.08]} b={[-1.0 + 1.9 * lerp(f, a + 6 + i * 14, a + 16 + i * 14), 0.55 - i * 0.44 + 0.04, 0.08]} color="#FF5A62" r={0.03} />)}<group position={[k * 0.7, y, 0.28]} rotation={[0, 0, 0.3 + k * 0.12]}><RBox size={[0.95, 0.5, 0.34]} r={0.08}><Mat color="#FF7AA8" /></RBox><RBox size={[0.5, 0.52, 0.36]} r={0.05} position={[0.26, 0, 0]}><Mat color={P.hero} /></RBox></group></group>
        {Array.from({ length: 10 }, (_, i) => { const t = ((f / 16 + i / 10) % 1); return <mesh key={i} position={[0.5 + k * 0.5 + (rnd(i) - 0.5) * 1.2, 1.3 + y * 0.5 - t * 1.3, 0.3 + t * 0.7]} rotation={[t * 6, i, 0]} scale={0.045}><boxGeometry args={[2, 0.8, 0.8]} /><meshBasicMaterial color="#FFB3CB" /></mesh>; })}
        <group position={[-1.35, -0.3, 0.9]} rotation={[0, 0.65, k * 0.05]} scale={0.72}><Mascot armLift={0.6 + 0.35 * k} blinks={[a + 10, a + 18, a + 34, a + 46]} /></group><group position={[-1.55, 2.6, -0.8]} scale={0.6}><Clock speed={0.6} /></group>
      </Stage3D>
    </Win>
  );
};
export const Chill: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "rồi tự") - 6, h = at(0, "người ta") - 2;
  return (
    <Win title="Nhà hàng xóm">
      <Stage3D bg="#8FD0EA" ground="#F0D9A4" env={1} tint={0.25} cam={[[a, [-1.8, 1.9, 6.6, -1.1, 1.0, 0.8]], [h, [0.1, 2.1, 8.6, 0.1, 1.25, 0]], [h + 46, [0.9, 2.0, 7.8, 0.25, 1.2, 0]]]}>
        <mesh position={[2.1, 3.4, -5]}><circleGeometry args={[0.75, 40]} /><meshBasicMaterial color="#FFE27A" toneMapped={false} fog={false} /></mesh>
        <Lounge position={[0.75, -0.3, -0.6]} scale={1.05}><group position={[0.3, 0.1, 0.12]} rotation={[0, 0.3, 0.3]} scale={0.6}><Mascot color={COL[0]} happy armLift={0.15 + 0.1 * Math.sin(f / 9)}>{[-0.31, 0.31].map((x) => <group key={x} position={[x, -0.58, 0.72]}><mesh><circleGeometry args={[0.25, 32]} /><meshBasicMaterial color="#FF7A4D" toneMapped={false} /></mesh><mesh position={[-0.08, 0.08, 0.01]} rotation={[0, 0, 0.7]}><planeGeometry args={[0.06, 0.2]} /><meshBasicMaterial color="#FFE0D2" toneMapped={false} /></mesh><mesh><torusGeometry args={[0.26, 0.045, 10, 36]} /><Mat color="#FFFFFF" /></mesh></group>)}<RBox size={[0.16, 0.07, 0.07]} r={0.02} position={[0, -0.55, 0.73]}><Mat color="#FFFFFF" /></RBox></Mascot></group></Lounge>
        <group position={[2.05, -0.3, 0.3]}><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.38, 0.38, 0.6, 30]} /><Mat color="#C98F55" /></mesh><mesh position={[0, 0.84, 0]}><cylinderGeometry args={[0.19, 0.13, 0.46, 26]} /><Mat color="#FF8A4C" glow={0.3} /></mesh><Beam a={[0, 0.9, 0]} b={[0.16, 1.35, 0]} color="#fff" r={0.02} /></group>
        {Array.from({ length: 7 }, (_, i) => <RBox key={i} size={[0.34, 1.15, 0.1]} r={0.04} position={[-2.55 + i * 0.4, 0.25, 1.1]}><Mat color="#FFFFFF" /></RBox>)}<RBox size={[2.9, 0.14, 0.08]} r={0.02} position={[-1.35, 0.35, 1.02]}><Mat color="#E3E8EA" /></RBox>
        <group position={[-1.3, 0.5 + 0.06 * Math.sin(f / 5), 0.5]} rotation={[0, 0.75, 0]} scale={0.72}><Mascot armLift={0.25} blinks={[a + 14, h + 12, h + 30]} turn={0.1 * Math.sin(f / 8)} /></group>{f > h + 6 && <group position={[-1.3, 2.25, 0.6]} scale={pop(f, h + 6)}><Txt text="?" h={0.85} color="#E5383B" position={[0, 0, 0]} /></group>}
      </Stage3D>
    </Win>
  );
};
const SPOT: V3[] = [[-1.5, 2.25, 0], [0, 2.25, 0], [1.5, 2.25, 0], [1.5, 0.95, 0]];
export const snapHits = () => { const s = at(0, "3 skill") - 1; return [s, s + 8, s + 16, at(0, "1 kết nối")]; };
export const Bare: React.FC<{ full?: boolean }> = ({ full }) => {
  const f = useCurrentFrame(), a = at(0, full ? "Có 3" : "Nhiều khi") - 6, e = at(0, "chưa trang") - 2, H = snapHits(), end = at(0, "rất đáng") - 2;
  const col = [0, 1, 3, 2]; // ba skill trước, kết nối sau
  return (
    <Win title={full ? "Đồ nghề cho Claude" : "Góc đồ nghề"}>
      <Stage3D shakes={full ? H : [e]} cam={full ? [[a, [-1.3, 1.9, 8.6, 0, 1.55, 0]], [H[2], [0.3, 1.9, 8.8, 0, 1.55, 0]], [end + 40, [1.1, 1.9, 7.9, 0, 1.5, 0]]] : [[a, [0.3, 1.5, 5.9, -0.55, 0.75, 0.4]], [e - 12, [-0.2, 1.6, 6.4, -0.4, 0.85, 0.3]], [e + 4, [0.5, 1.9, 8.8, 0, 1.55, 0]], [e + 44, [1.2, 1.9, 8.2, 0, 1.5, 0]]]}>
        <PegWall position={[0, 1.6, -0.8]} w={4.9} h={3.3}>{SPOT.map((s, i) => <group key={i} position={[s[0], s[1] - 1.6, 0.08]}>{([[0, 0.46, 1.12, 0.03], [0, -0.46, 1.12, 0.03], [0.56, 0, 0.03, 0.92], [-0.56, 0, 0.03, 0.92]] as const).map(([x, y, w, h], q) => <mesh key={q} position={[x, y, 0]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#F4E3CF" transparent opacity={0.75} /></mesh>)}</group>)}</PegWall>
        {full && SPOT.map((s, i) => f > H[i] - 9 && <group key={i} position={[s[0], s[1], s[2] - 0.5 + fall(f, H[i], 4.5, 9)]} rotation={[0, (1 - go(f, H[i] - 9, 9)) * 2, 0]} scale={1 + 0.25 * Math.exp(-Math.max(0, f - H[i]) / 5)}><group>{i < 3 ? <><RBox size={[1.12, 0.92, 0.3]} r={0.1}><Mat color={COL[col[i]]} rough={0.4} glow={0.15} /></RBox><Txt text="Skill" h={0.36} color="#10181B" position={[0, 0, 0.16]} /></> : <><RBox size={[1.12, 0.92, 0.3]} r={0.1}><Mat color={COL[2]} rough={0.4} glow={0.15} /></RBox><Txt text="Kết nối" h={0.31} color="#10181B" position={[0, 0, 0.16]} /></>}</group></group>)}
        <group position={[-0.75, -0.3 + (full && f > end ? Math.abs(Math.sin(f / 5)) * 0.25 : 0), 0.6]} rotation={[0, full ? 0.1 : 0.15, 0]} scale={0.82}><Mascot happy={full && f > H[2]} armLift={full ? 0.8 : f > e ? 0.95 : 0.2} hits={full ? H : [e]} blinks={[a + 12, a + 40]} /></group>
        {!full && f > e && SPOT.map((s, i) => <group key={i} position={[s[0], s[1], -0.6]} scale={pop(f, e + i * 4)}><Txt text="?" h={0.62} color="#F4E3CF" position={[0, 0, 0]} /></group>)}{full && H.map((h, i) => <Sparks key={h} at={h} from={[SPOT[i][0], SPOT[i][1], 0]} n={14} color={COL[col[i]]} />)}
      </Stage3D>
    </Win>
  );
};

// ───────── 1. Prompt Master ─────────
export const chefAt = () => at(1, "Prompt") - 2;
export const Master: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Đầu tiên") - 6, l = a + 10, h = chefAt();
  return (
    <Win i={0} url="nidhinjs/prompt-master">
      <Stage3D shakes={[l, h]} cam={[[a, [-1.5, 1.9, 8.2, 0, 1.5, 0]], [h, [-0.3, 2.0, 8.0, 0, 1.6, 0]], [h + 36, [1.0, 1.9, 7.2, 0, 1.55, 0]]]}>
        <Podium pulseAt={h} ring={COL[0]} /><group position={[0, fall(f, l, 4.5, 9), 0]}><Mascot color={COL[0]} hits={[l, h]} happy={f > h} armLift={f > h ? 0.8 : 0.3} blinks={[l + 12]}>{f > l && <group position={[0, fall(f, h, 3, 8), 0]}><ChefHat /></group>}<Pencil len={0.9} color="#FFFFFF" position={[1.15, -1.1, 0.4]} rotation={[0, 0, -0.25 + 0.12 * Math.sin(f / 5)]} /></Mascot></group>
        {f > h && <group position={[0, 0.25, 1.35]} scale={pop(f, h)}><Block text="Prompt Master" bg="#FFFFFF" size={[2.75, 0.62, 0.18]} h={0.45} /></group>}<Dust at={l} /><Sparks at={h} from={[0, 2.2, 0.5]} n={34} />
      </Stage3D>
    </Win>
  );
};
export const shopAt = () => at(1, "khai trương") - 2;
export const HalfShop: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Bạn nhờ") - 6, h = at(1, "dang dở,") - 2, s = shopAt(), b = 0.5 * go(f, a + 6, 30) * (1 - 0) + 0.5 * go(f, s, 14);
  return (
    <Win i={0} title="Một ý còn dang dở">
      <Stage3D shakes={[h, s]} cam={[[a, [-1.6, 2.0, 7.8, 0, 1.2, 0]], [h, [0.2, 2.0, 8.3, 0, 1.3, 0]], [s + 36, [0.9, 2.1, 8.2, 0.05, 1.35, 0]]]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.29, 0]}><circleGeometry args={[2.9, 60]} /><meshStandardMaterial color={blend(P.dark, COL[0], 0.16)} roughness={0.9} /></mesh>
        <Bakery position={[0.45, -0.28, -0.3]} build={b} sign="Tiệm bánh" />{f < s && Array.from({ length: 5 }, (_, i) => { const t = ((f / 20 + i / 5) % 1); return <group key={i} position={hop([-1.4, 0.9, 1], [0.45 + (i - 2) * 0.4, 1.6, -0.1], t, 0.9)} rotation={[t * 4, 0, t * 3]} scale={1 - t * 0.3}><RBox size={[0.42, 0.28, 0.42]} r={0.04}><Mat color="#F2C79A" /></RBox></group>; })}
        {f > h && f < s + 4 && <group position={[0.45, 2.55, 0.2]} scale={pop(f, h) * (1 - go(f, s - 4, 6))}><Block text="Còn dang dở..." bg="#FFFFFF" size={[2.1, 0.52, 0.14]} h={0.34} /></group>}
        <group position={[-1.35, -0.3, 0.9]} rotation={[0, 0.5, 0]} scale={0.6}><Mascot armLift={0.55 + 0.35 * Math.sin(f / 3)} happy={f > s} hits={[s]} blinks={[a + 20, h + 10]} /></group><Sparks at={s} from={[0.45, 1.8, 0.4]} n={40} />
      </Stage3D>
      {f > s && <Toast at={s + 4} y={706}>Ví dụ: bài khai trương</Toast>}
    </Win>
  );
};
const ASK = ["Mở ngày nào?", "Ở đâu?", "Có ưu đãi gì?"];
export const askHits = () => { const s = at(1, "nó hỏi lại,") - 4; return [s, s + 15, s + 30]; };
export const Ask3: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Thiếu thông") - 6, H = askHits(), m = at(1, "tối đa") - 2;
  return (
    <Win i={0} title="Hỏi lại cho rõ">
      <Stage3D shakes={[...H, m]} cam={[[a, [-1.2, 1.9, 7.0, -0.7, 1.1, 0]], [H[0], [-0.3, 2.0, 8.3, 0, 1.5, 0]], [m, [0.3, 2.0, 8.8, 0, 1.6, 0]], [m + 30, [0.9, 2.0, 8.3, 0, 1.6, 0]]]}>
        <group position={[-1.35, -0.3, 0.5]} rotation={[0, 0.45, 0]} scale={0.84}><Mascot color={COL[0]} hits={H} armLift={0.45 + 0.2 * Math.sin(f / 5)} blinks={[a + 9]}><ChefHat /></Mascot></group>
        {ASK.map((t, i) => { const k = pop(f, H[i]), d = H[i] + 11; return f > H[i] && <group key={t} position={[0.85, 2.7 - i * 0.92, 0]} scale={k}><RBox size={[2.5, 0.68, 0.2]} r={0.1}><Mat color={f > d ? "#E4FBEA" : "#FFFFFF"} /></RBox><Txt text={t} h={0.34} color="#10181B" position={[-0.2, 0, 0.11]} /><mesh position={[-1.3, -0.14, 0]} rotation={[0, 0, 1.9]}><coneGeometry args={[0.13, 0.34, 4]} /><Mat color="#FFFFFF" /></mesh>{f > d && <Mark ok position={[0.95, 0, 0.2]} scale={0.42 * pop(f, d)} r={0.13} />}</group>; })}
        {f > m && <group position={[-1.35, 2.45, 0.5]} scale={pop(f, m)}><Block text="Tối đa 3" bg={COL[0]} size={[1.5, 0.58, 0.18]} h={0.4} /></group>}<Sparks at={m} from={[-1.3, 2.4, 0.8]} n={16} />
      </Stage3D>
    </Win>
  );
};
const PROMPT: [string, string][] = [["Vai trò", "Người viết cho tiệm bánh nhỏ"], ["Việc", "Bài khai trương, khoảng 120 chữ"], ["Thông tin", "Thứ Bảy, 8 giờ, mua 1 tặng 1"], ["Giọng", "Gần gũi, như chủ tiệm kể"], ["Tránh", "Câu sáo rỗng, chữ in hoa"]];
export const rowHits = () => PROMPT.map((_, i) => at(1, "câu lệnh đầy") - 2 + i * 7);
export const toolAt = () => at(1, "đúng công") - 2;
export const FullPrompt: React.FC = () => {
  const f = useCurrentFrame(), H = rowHits(), t = toolAt(), tools = ["Claude", "ChatGPT", "Midjourney"];
  return (
    <Win i={0} mode="light" title="Câu lệnh đầy đủ">
      <div style={{ position: "absolute", inset: 0, background: "#EEF4F3", padding: 38, boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ display: "flex", gap: 14, height: 76 }}>{tools.map((n, i) => { const on = f >= t && i === 0; return <div key={n} style={{ flex: 1, borderRadius: 38, border: `3px solid ${on ? "#D9602B" : "#D3DEDD"}`, background: on ? "#FFE9DE" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 32, fontWeight: 700, letterSpacing: "-0.8px", color: on ? "#B8481A" : "#5D6B70", scale: String(on ? 1 + 0.08 * Math.exp(-(f - t) / 5) : 1) }}>{on && <CheckDot size={30} />}{n}</div>; })}</div>
        <div style={{ marginTop: 24, height: 548, borderRadius: 26, background: "#fff", border: "2px solid #DCE6E5", padding: "20px 34px", boxSizing: "border-box" }}>
          {PROMPT.map(([k, v], i) => { const g = go(f, H[i], 9), n = Math.floor(Math.max(0, f - H[i]) * 2.6); return <div key={k} style={{ height: 101, display: "flex", flexDirection: "column", justifyContent: "center", borderBottom: i < 4 ? "2px solid #EDF2F2" : "none", opacity: g, translate: `${(1 - g) * -30}px 0` }}><span style={{ fontSize: 27, fontWeight: 700, color: ["#C98A00", "#2F6FD8", "#D6457C", "#1B9E66", "#D9402B"][i] }}>{k}</span><span style={{ fontSize: 37, fontWeight: 600, letterSpacing: "-0.9px", marginTop: 4, whiteSpace: "nowrap" }}>{v.slice(0, n)}</span></div>; })}
        </div>
      </div>
      <Cursor x={track(f, [[H[0], [760, 700]], [t - 3, [160, 84]], [t + 30, [170, 90]]])[0]} y={track(f, [[H[0], [700]], [t - 3, [84]], [t + 30, [92]]])[0]} hand press={f >= t - 1 && f < t + 3} /><Toast at={t + 10} y={706} tone="ok">Câu lệnh đã sẵn (ví dụ)</Toast>
    </Win>
  );
};

// ───────── 2. Stop Slop ─────────
export const slopAt = () => at(2, "Stop") - 2;
export const Barber: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Thứ 2") - 6, l = a + 10, h = slopAt(), sn = Math.abs(Math.sin(f / 2.5));
  return (
    <Win i={1} url="hardikpandya/stop-slop">
      <Stage3D shakes={[l, h]} cam={[[a, [1.6, 1.8, 7.9, 0, 1.4, 0]], [h, [0.4, 1.9, 7.9, 0, 1.45, 0]], [h + 32, [-0.8, 1.9, 7.3, 0, 1.45, 0]]]}>
        <Podium pulseAt={h} ring={COL[1]} /><BarberPole position={[1.55, 0, -0.2]} scale={0.95} /><group position={[-0.35, fall(f, l, 4.5, 9), 0]}><Mascot color={COL[1]} hits={[l, h]} armLift={0.8} happy={f > h} blinks={[l + 10]}><group position={[-1.2, -0.15, 0.5]} rotation={[0, 0, 2.6]}><Scissors open={sn} scale={0.7} /></group></Mascot></group>
        {f > h && <group position={[-0.1, 0.3, 1.35]} scale={pop(f, h)}><Block text="Stop Slop" bg="#FFFFFF" size={[2.1, 0.64, 0.18]} h={0.47} /></group>}<Dust at={l} /><Sparks at={h} from={[0, 1.6, 0.8]} n={30} color="#CFE3FF" />
      </Stage3D>
    </Win>
  );
};
const SLOP = ["Trong thời đại số...", "Không thể phủ nhận...", "Giải pháp toàn diện", "Nâng tầm trải nghiệm"];
export const cutHits = () => [at(2, "và cắt") - 1, at(2, "nghe là") + 2, at(2, "mở bài") + 2, at(2, "sáo rỗng.")];
export const Cutting: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "chuyên soát") - 6, H = cutHits(), c = H.filter((h) => f >= h + 6).length, Y = (i: number) => 2.72 - i * 0.66, i = Math.min(3, c), sy = track(f, [[a, [3.9]], ...H.flatMap((h, q): [number, number[]][] => [[h - 7, [Y(q)]], [h + 5, [Y(q)]]]), [H[3] + 20, [3.9]]])[0];
  return (
    <Win i={1} title="Cắt câu nghe là biết AI">
      <Stage3D shakes={H} cam={[[a, [-1.3, 2.0, 9.2, 0.1, 1.55, 0]], [H[1], [0.2, 2.0, 9.4, 0.1, 1.55, 0]], [H[3] + 24, [0.8, 1.9, 8.8, 0.05, 1.5, 0]]]}>
        {[-1.95, 1.95].map((x) => <Beam key={x} a={[x, -0.3, -0.3]} b={[x, 3.25, -0.3]} color="#8D989F" r={0.05} />)}
        {SLOP.map((t, q) => { const g = Math.max(0, f - H[q]), sg = f >= H[q] ? g * g * 0.012 : 0; return <group key={t}><group position={[0, Y(q) - sg, -0.1 + g * 0.04]} rotation={[g * 0.05, 0, g * (q % 2 ? 0.035 : -0.035)]}>{f < H[q] + 40 && <><RBox size={[3.1, 0.48, 0.07]} r={0.02}><Mat color={f >= H[q] ? "#FF9BA1" : "#FFFFFF"} /></RBox><Txt text={t} h={0.32} color="#10181B" position={[0, 0, 0.04]} /></>}</group>{[-1, 1].map((s) => <Beam key={s} a={[s * 1.55, Y(q), -0.12]} b={[s * (f >= H[q] ? 1.75 : 1.95), Y(q) + (f >= H[q] ? -0.12 : 0), -0.28]} color="#C9CDD4" r={0.014} />)}<Sparks at={H[q]} from={[1.4, Y(q), 0.2]} n={12} color="#FFFFFF" /></group>; })}
        <group position={[1.75, sy, 0.25]} rotation={[0, 0, -Math.PI / 2]}><Scissors open={1 - go(f, H[i] - 3, 3) * (f < H[i] + 6 ? 1 : 0)} scale={0.85} /></group>
        {f > H[3] + 4 && <group position={[0, 1.35, 0.2]} scale={pop(f, H[3] + 4)}><RBox size={[3.3, 0.66, 0.16]} r={0.07}><Mat color={C.ok} glow={0.12} /></RBox><Txt text="Bánh ra lò lúc 6 giờ sáng" h={0.36} color="#FFFFFF" position={[0, 0, 0.09]} /></group>}
        <group position={[-1.35, -0.3, 1.0]} rotation={[0, 0.35, 0]} scale={0.52}><Mascot color={COL[1]} hits={H} armLift={0.6 + 0.3 * Math.sin(f / 4)} happy={f > H[3]} /></group>
      </Stage3D>
      {f > H[3] + 8 && <Toast at={H[3] + 8} y={706}>Câu ví dụ</Toast>}
    </Win>
  );
};
export const enAt = () => at(2, "tiếng Anh,") - 2;
export const addAt = () => at(2, "thêm danh") - 2;
const HATE = ["Hơn cả một chiếc bánh", "Đánh thức vị giác", "Trọn vẹn yêu thương"];
export const OwnList: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Có điều") - 6, h = enAt(), vn = at(2, "viết tiếng Việt") - 4, d = addAt(), n = HATE.filter((_, i) => f >= d + 6 + i * 8).length, s = go(f, vn, 12, EASE_IO);
  return (
    <Win i={1} title="Viết tiếng Việt thì sao?">
      <Stage3D shakes={[h, d]} cam={[[a, [-1.2, 2.0, 7.6, 0, 1.45, 0]], [h, [0.2, 2.0, 7.9, 0, 1.5, 0]], [vn + 12, [0.3, 2.0, 8.7, 0, 1.5, 0]], [d + 42, [0.9, 1.9, 8.0, 0, 1.45, 0]]]}>
        <group position={[mix(0.1, -1.35, s), mix(1.45, 1.75, s), -0.3]} rotation={[0, mix(-0.15, 0.25, s), 0]} scale={mix(1, 0.72, s)}><RBox size={[2.5, 2.7, 0.42]} r={0.08}><Mat color="#2F6FD8" rough={0.5} /></RBox><RBox size={[0.24, 2.72, 0.44]} r={0.05} position={[-1.15, 0, 0]}><Mat color="#1F4FA3" /></RBox><Txt text="Bộ quy tắc" h={0.42} position={[0.1, 0.75, 0.22]} /><Txt text="Stop Slop" h={0.34} color="#CFE3FF" position={[0.1, 0.28, 0.22]} />{f > h && <group position={[0.1, -0.55, 0.3]} rotation={[0, 0, 0.06]} scale={1 + 0.6 * Math.exp(-(f - h) / 3)}><Block text="TIẾNG ANH" bg={COL[0]} size={[2.15, 0.68, 0.12]} h={0.45} /></group>}</group>
        {s > 0 && <group position={[mix(4, 1.0, s), 1.45, 0]} rotation={[0, -0.15, 0]}><Panel k={`hate${n}`} w={2.55} h={2.7} d={0.08} pad={0.05} frame="#DDE3E4" draw={(c: Ctx, w, H) => { c.fillStyle = "#FFFDF0"; c.fillRect(0, 0, w, H); c.fillStyle = "#FF5A62"; c.fillRect(0, 0, w, 86); put(c, "Câu mình ghét", w / 2, 46, 52, "#fff", "center", 800); HATE.forEach((t, i) => { if (i < n) { put(c, t, 28, 162 + i * 120, 41, "#10181B", "left", 600, w - 56); c.strokeStyle = "#E5383B"; c.lineWidth = 7; c.beginPath(); c.moveTo(24, 168 + i * 120); c.lineTo(w - 40, 158 + i * 120); c.stroke(); } }); }} /><RBox size={[0.8, 0.24, 0.16]} r={0.05} position={[0, 1.4, 0.06]}><Mat color="#8D989F" metal={0.6} /></RBox>{f > d && <Pencil len={0.9} color={COL[1]} position={[mix(-0.9, 1, ((f - d) % 9) / 9), 0.45 - Math.min(2, n) * 0.6, 0.15]} rotation={[0.6, 0, -0.9]} />}</group>}
        <group position={[mix(-1.4, -1.3, s), -0.3, 0.9]} rotation={[0, 0.45, 0]} scale={0.54}><Mascot hits={[d]} armLift={0.6} happy={f > d + 20} blinks={[a + 14, vn + 10]} /></group><Sparks at={h} from={[0.1, 1.1, 0.3]} n={18} />
      </Stage3D>
    </Win>
  );
};

// ───────── 3. Gmail + Calendar ─────────
export const plugHits = () => [at(3, "Gmail") + 4, at(3, "Calendar,") + 2];
export const Connect: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Thứ 3") - 6, H = plugHits(), b = at(3, "có sẵn") - 2;
  return (
    <Win i={2} title="Kết nối Google">
      <Stage3D shakes={[...H, b]} cam={[[a, [0.2, 1.8, 7.2, 0, 1.3, 0]], [H[0], [-0.5, 1.9, 9.0, 0, 1.5, 0]], [H[1], [0.5, 1.9, 9.0, 0, 1.5, 0]], [b + 32, [0.2, 1.9, 8.2, 0, 1.45, 0]]]}>
        <group position={[0, 1.35 + 0.04 * Math.sin(f / 9), 0]}><Core on={0.35 + 0.65 * go(f, H[1], 8)} scale={1.05} /></group>
        {[0, 1].map((i) => { const s = i ? 1 : -1, k = go(f, H[i] - 12, 12, (t) => t * t), x = s * mix(3.6, 1.22, k), y = 1.35 + (1 - k) * 1.1; return f > H[i] - 20 && <group key={i}><group position={[x, y, 0.1]} rotation={[0, i ? Math.PI : 0, 0]} scale={0.8}><Plug color={COL[i ? 1 : 2]} /></group><Cable pts={[[x + s * 0.25, y, 0.1], [x + s * 0.75, y - 0.35, 0.3], [s * 1.95, 2.0, 0], [s * 1.75, 2.55, -0.3]]} color={COL[i ? 1 : 2]} r={0.05} /></group>; })}
        <group position={[-1.6, 2.85, -0.3]} scale={pop(f, H[0] - 18)}><Envelope w={1.35} color="#FFFFFF" seal /><Txt text="Gmail" h={0.32} position={[0, 0.68, 0.1]} /></group>
        <group position={[1.6, 2.8, -0.3]} scale={pop(f, H[1] - 18)}><RBox size={[1.15, 0.95, 0.2]} r={0.08}><Mat color="#FFFFFF" /></RBox><RBox size={[1.16, 0.26, 0.22]} r={0.05} position={[0, 0.36, 0]}><Mat color={COL[1]} /></RBox><Txt text="31" h={0.5} color="#10181B" position={[0, -0.12, 0.11]} /><Txt text="Calendar" h={0.32} position={[0, 0.73, 0.1]} /></group>
        {f > b && <group position={[0, 0.2, 1.1]} scale={pop(f, b)}><Block text="Có sẵn trong Claude" bg={C.ok} size={[2.9, 0.56, 0.16]} h={0.36} /></group>}{H.map((h, i) => <Sparks key={h} at={h} from={[i ? 0.9 : -0.9, 1.4, 0.3]} n={26} />)}
      </Stage3D>
    </Win>
  );
};
export const mailHits = () => [at(3, "đọc thư,") - 1, at(3, "xem lịch,") - 1, at(3, "giờ trống") - 2];
export const Organize: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Nó đọc") - 6, H = mailHits(), s = go(f, H[1] - 6, 11, EASE_IO);
  return (
    <Win i={2} title={f < H[1] - 2 ? "Đọc thư" : f < H[2] ? "Xem lịch" : "Tìm giờ trống"}>
      <Stage3D shakes={H} cam={[[a, [1.2, 1.9, 7.3, 0, 1.4, 0]], [H[1], [0, 1.9, 8.2, 0, 1.5, 0]], [H[2], [-0.3, 1.9, 7.9, 0.1, 1.55, 0]], [H[2] + 34, [0.4, 1.8, 6.9, 0.25, 1.5, 0]]]}>
        <group position={[-s * 5.5, 0, 0]}><group position={[0.35, 1.25, -0.1]} rotation={[0, -0.15, 0.03]}><Envelope w={2.2} open={go(f, H[0] - 4, 7)} letter={go(f, H[0], 9)} text="Chị Lan đặt bánh" /></group>{[0, 1, 2].map((i) => <group key={i} position={[1.7 + 0.1 * i, 0.35 + i * 0.22, -0.8 - i * 0.2]} rotation={[0, -0.4, 0.1 * i]}><Envelope w={1.1} color={["#FFE3EC", "#FFFFFF", "#DCEBFF"][i]} /></group>)}</group>
        <group position={[(1 - s) * 5.5 + 0.3, 1.55, -0.4]}><WeekBoard free={12} lit={go(f, H[2], 7)} k={go(f, H[1] - 2, 16)} label="Trống" colors={[COL[1], COL[2], COL[0], "#B48CFF"]} /></group>
        <group position={[-1.3, -0.3, 0.95]} rotation={[0, 0.5, 0]} scale={0.52}><Mascot color={COL[2]} hits={H} armLift={f > H[2] ? 0.95 : 0.5} happy={f > H[2]} blinks={[a + 10]} /></group><Sparks at={H[2]} from={[0.3, 1.25, 0.2]} n={24} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};
export const sealAt = () => at(3, "hẹn khách") + 4;
export const Invite: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "rồi soạn") - 5, h = sealAt(), n = Math.floor(lerp(f, a + 2, h - 4) * 4);
  return (
    <Win i={2} title="Soạn thư hẹn khách">
      <Stage3D shakes={[h]} cam={[[a, [-1.0, 2.0, 7.4, 0, 1.4, 0]], [h, [0.2, 2.0, 7.8, 0, 1.4, 0]], [h + 30, [0.8, 2.0, 7.3, 0, 1.35, 0]]]}>
        <group position={[0.15, 1.4, 0]} rotation={[0, 0, 0.02]}><Panel k={`inv${n}`} w={2.9} h={2.3} d={0.05} pad={0.03} frame="#FFD0E0" draw={(c: Ctx, w, H) => { c.fillStyle = "#FFFDF8"; c.fillRect(0, 0, w, H); ["Chào chị Lan,", "Mời chị ghé tiệm", "thử bánh 9 giờ", "thứ Năm nhé ạ!"].forEach((t, i) => i < n && put(c, t, 36, 66 + i * 92, 56, i === 2 ? "#D6457C" : "#10181B", "left", 600)); }} />{f < h && <Pencil len={1.1} color={COL[2]} position={[-1.1 + ((f - a) % 8) * 0.24, 0.8 - Math.min(3, n) * 0.46, 0.1]} rotation={[0.6, 0, -0.9]} />}{f > h && <mesh position={[1.1, -0.85, 0.12 + 0.6 * Math.exp(-(f - h) / 2)]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.28, 0.28, 0.08, 30]} /><Mat color="#E5383B" rough={0.35} /></mesh>}</group>
        <group position={[1.5, -0.3, 1.0]} scale={1.5}><MiniUser color={COL[0]} /></group><group position={[-1.3, -0.3, 0.9]} rotation={[0, 0.5, 0]} scale={0.52}><Mascot color={COL[2]} armLift={0.6 + 0.3 * Math.sin(f / 2.5)} happy={f > h} /></group><Sparks at={h} from={[1.2, 0.6, 0.4]} n={16} />
      </Stage3D>
      <Toast at={a + 4} y={706}>Thư ví dụ</Toast>
    </Win>
  );
};
export const askSendAt = () => at(3, "nó sẽ") - 1;
export const AskSend: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Mặc định") - 6, st = at(3, "trước khi") + 2, h = askSendAt(), y = at(3, "hỏi bạn,") + 8, x = track(f, [[a, [-3.2]], [st, [-1.0]], [y + 4, [-1.0]], [y + 22, [4.5]]])[0], up = go(f, y, 8);
  return (
    <Win i={2} title="Hỏi trước khi gửi">
      <Stage3D shakes={[st, h]} cam={[[a, [-1.2, 1.9, 8.2, 0, 1.3, 0]], [st, [-0.3, 2.0, 8.4, 0, 1.45, 0]], [h + 30, [0.7, 2.0, 8.0, 0.05, 1.5, 0]]]}>
        <RBox size={[9, 0.16, 1.2]} r={0.05} position={[0, -0.2, 0.3]}><Mat color="#2C363D" /></RBox><group position={[x, 0.55 + Math.abs(Math.sin(f / 4)) * 0.06, 0.4]}><Envelope w={1.35} seal /></group>
        <group position={[0.15, -0.3, 0.35]}><RBox size={[0.3, 1.3, 0.4]} r={0.06} position={[0, 0.65, -0.75]}><Mat color={P.gear} /></RBox><group position={[0, 1.05, -0.6]} rotation={[-up * 1.3, 0, 0]}>{[0, 1, 2, 3].map((i) => <RBox key={i} size={[0.14, 0.2, 0.42]} r={0.02} position={[0, 0, 0.2 + i * 0.42]}><Mat color={i % 2 ? "#FFFFFF" : "#FF5A62"} glow={0.1} /></RBox>)}</group></group>
        {f > h && <group position={[0.25, 2.4, 0.95]} scale={0.88 * pop(f, h)}><RBox size={[3.4, 1.55, 0.2]} r={0.1}><Mat color="#FFFFFF" /></RBox><Txt text="Gửi thư này nhé?" h={0.43} color="#10181B" position={[0, 0.36, 0.11]} /><group position={[-0.78, -0.35, 0.14 - (f > y && f < y + 6 ? 0.06 : 0)]}><Block text="Gửi" bg={C.ok} size={[1.35, 0.54, 0.14]} h={0.36} /></group><group position={[0.78, -0.35, 0.14]}><Block text="Khoan đã" bg="#D5DEE0" size={[1.45, 0.54, 0.14]} h={0.32} /></group></group>}
        <group position={[-1.35, -0.3, 1.35]} rotation={[0, 0.5, 0]} scale={0.5}><Mascot armLift={f > h ? 0.9 : 0.4} hits={[h]} blinks={[a + 14, h + 12]} happy={f > y} /></group><Sparks at={y} from={[-0.45, 2.1, 0.5]} n={18} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};
export const offAt = () => at(3, "tự chạy.") - 3;
export const AutoOff: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "và phần") - 5, t = at(3, "đừng bật") - 1, h = offAt(), on = go(f, a + 2, 9) * (1 - go(f, t, 7));
  return (
    <Win i={2} title="Chế độ tự chạy">
      <Stage3D shakes={[t, h]} cam={[[a, [1.0, 1.9, 7.2, 0, 1.45, 0]], [t, [0, 1.9, 7.9, 0, 1.5, 0]], [h + 30, [-0.5, 1.9, 7.8, 0, 1.45, 0]]]}>
        <RBox size={[3.9, 2.9, 0.3]} r={0.14} position={[0.1, 1.5, -0.7]}><Mat color="#27323A" /></RBox><Txt text="Tự chạy" h={0.5} position={[0.1, 2.5, -0.53]} /><Toggle position={[0.1, 1.5, -0.35]} on={on} scale={1.1} /><group position={[0.1, 0.55, -0.45]}><Txt text={on > 0.5 ? "BẬT" : "TẮT"} h={0.46} color={on > 0.5 ? "#FF7C85" : "#4BE07A"} position={[0, 0, 0]} /></group>
        {f > h && <group position={[1.5, 2.55, 0]} scale={pop(f, h)}><Mark ok scale={1} r={0.11} /></group>}
        <group position={[mix(1.55, 1.3, go(f, t - 6, 6)), -0.3 + Math.sin(Math.PI * lerp(f, t - 8, t + 6)) * 0.9, 0.8]} rotation={[0, -0.6, 0]} scale={0.58}><Mascot armLift={f > t - 8 ? 0.95 : 0.3} hits={[t + 6]} happy={f > h} blinks={[a + 9]} /></group><Sparks at={t} from={[-0.5, 1.5, 0.2]} n={20} color="#FF9BA1" />
      </Stage3D>
      {f > h && <Toast at={h} y={706} tone="bad">Đừng bật với thư và lịch</Toast>}
    </Win>
  );
};

// ───────── 4. Last30Days ─────────
export const Thirty: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Cuối cùng") - 6, h = at(4, "Last30Days.") - 2, q = at(4, "người ta") - 2, tp = at(4, "một chủ") - 2;
  return (
    <Win i={3} url="mvanhorn/last30days-skill">
      <Stage3D shakes={[h]} cam={[[a, [-1.4, 1.8, 7.3, 0, 1.45, 0]], [h, [0, 1.9, 7.8, 0, 1.5, 0]], [q, [0.7, 1.9, 8.4, 0, 1.55, 0]], [tp + 34, [-0.6, 1.9, 8.0, 0, 1.55, 0]]]}>
        <TearCalendar position={[0, 1.35, -0.3]} from={a + 3} every={3.1} max={30} color={COL[3]} title="Last30Days" />
        {[["Bánh mì?", -1.5, 2.8], ["Giá bột?", 1.5, 2.95], ["Ít đường?", -1.55, 1.75], ["Giao nhanh?", 1.45, 1.95]].map(([t, x, y], i) => f > q + i * 7 && <group key={t} position={[x as number, (y as number) + 0.05 * Math.sin(f / 7 + i), 0.2]} scale={pop(f, q + i * 7)}><Block text={t as string} bg={["#FFFFFF", COL[0], COL[2], "#FFFFFF"][i]} size={[(t as string).length * 0.13 + 0.35, 0.46, 0.16]} h={0.29} /></group>)}
        <group position={[-1.35, -0.3, 0.9]} rotation={[0, 0.5, 0]} scale={0.54}><Mascot color={COL[3]} armLift={0.5 + 0.4 * Math.abs(Math.sin(f / 5))} happy={f > q} blinks={[a + 14, h + 20]} /></group>{f > tp && <group position={[0.45, 0.0, 1.0]} scale={pop(f, tp)}><Block text="Chủ đề: tiệm bánh" bg={COL[3]} size={[2.55, 0.52, 0.16]} h={0.34} /></group>}<Sparks at={h} from={[0, 2.5, 0.3]} n={26} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};
export const drawHits = () => [at(4, "Reddit,") - 2, at(4, "Hacker") - 2, at(4, "GitHub") - 2];
export const sumAt = () => at(4, "tóm lại") - 1;
export const Dig: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "nó lục") - 5, H = drawHits(), s = sumAt(), k = go(f, s - 8, 12, EASE_IO), src = at(4, "kèm nguồn.") - 1;
  return (
    <Win i={3} title="Lục tìm rồi tóm lại">
      <Stage3D shakes={[...H, s]} cam={[[a, [-1.5, 2.1, 7.8, 0, 1.3, 0]], [H[2], [-0.3, 2.2, 8.3, 0, 1.35, 0]], [s + 4, [0.6, 2.1, 8.8, 0, 1.45, 0]], [s + 40, [0.2, 2.0, 8.2, 0, 1.45, 0]]]}>
        <group position={[mix(0.35, -1.35, k), -0.3, mix(-0.5, -1.0, k)]} rotation={[0, mix(-0.15, 0.3, k), 0]}><Cabinet names={["Reddit", "Hacker News", "GitHub"]} colors={["#FF8A4C", COL[0], "#DCE5E7"]} out={H.map((h) => go(f, h, 7) * (1 - 0.55 * k))} /></group>
        {H.map((h, i) => Array.from({ length: 4 }, (_, j) => { const t = lerp(f, h + 3 + j * 3, h + 19 + j * 3); return t > 0 && t < 1 && <group key={`${i}${j}`} position={hop([0.3, 2.0 - i * 0.8, 0.6], [1.9, 0.4 + j * 0.12, 1.3], t, 0.9)} rotation={[t * 3, t * 2, j]}><RBox size={[0.5, 0.64, 0.03]} r={0.01}><Mat color="#FFFFFF" glow={0.1} /></RBox></group>; }))}
        {k > 0 && <group position={[mix(4, 1.05, k), 1.5, 0.2]} rotation={[0, -0.15, 0]}><Panel k="sum" w={2.35} h={2.6} d={0.08} pad={0.05} frame={COL[3]} draw={(c: Ctx, w, h) => { c.fillStyle = "#FBFEFC"; c.fillRect(0, 0, w, h); put(c, "Tóm lại", 30, 60, 62, "#10181B", "left", 800); c.fillStyle = "#B9CCC4"; [0, 1, 2, 3, 4].forEach((i) => c.fillRect(30, 124 + i * 46, (w - 60) * (i % 2 ? 0.75 : 1), 18)); }} />{f > src && ["Nguồn 1", "Nguồn 2"].map((t, i) => <group key={t} position={[(i - 0.5) * 1.1, -0.92, 0.14]} scale={pop(f, src + i * 5)}><Block text={t} bg={i ? COL[0] : "#FF8A4C"} size={[1.0, 0.4, 0.1]} h={0.25} /></group>)}</group>}
        <group position={[mix(-1.55, -0.55, k), -0.3, 1.5]} rotation={[0, f < s ? 0.7 : 0.4, 0]} scale={0.54}><Mascot color={COL[3]} armLift={f < s ? 0.6 + 0.4 * Math.sin(f / 2) : 0.8} happy={f > s} hits={H} /></group><Sparks at={s + 4} from={[1, 1.6, 0.5]} n={28} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};
export const unlockAt = () => at(4, "bước thiết") + 1;
export const mostEnAt = () => at(4, "là tiếng Anh.") - 2;
export const Setup: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Thêm X") - 6, u = unlockAt(), e = at(4, "và nội") - 5, m = mostEnAt(), s = go(f, e, 12, EASE_IO), L = 1 - go(f, u, 7), N = 11;
  return (
    <Win i={3} title={f < e + 4 ? "Muốn thêm X, YouTube" : "Nội dung chủ yếu tiếng Anh"}>
      <Stage3D shakes={[u, m]} cam={[[a, [1.3, 1.9, 7.4, 0, 1.1, 0]], [u, [0.2, 1.9, 7.7, 0, 1.15, 0]], [e + 12, [0, 2.0, 8.4, 0, 1.45, 0]], [m + 32, [0.7, 2.0, 7.9, 0, 1.45, 0]]]}>
        <group position={[-s * 6, 0, 0]}><group position={[0.35, -0.3, -0.4]}><Cabinet names={["X", "YouTube"]} colors={["#FFFFFF", "#FF7C85"]} out={[go(f, u + 5, 8), go(f, u + 9, 8)]} lock={[L, L]} /></group>{f > u - 10 && <group position={[0.35, 2.15 + fall(f, u, 2, 8), 0.5]}><Block text="Chạy bước thiết lập" bg={COL[0]} size={[2.85, 0.56, 0.16]} h={0.36} /></group>}<group position={[-1.35, -0.3, 0.95]} rotation={[0, 0.5, 0]} scale={0.56}><Mascot color={COL[3]} armLift={0.6} hits={[u]} happy={f > u + 4} blinks={[a + 10]} /></group></group>
        {s > 0 && <group position={[(1 - s) * 6, 0, 0]}>{Array.from({ length: N }, (_, i) => { const vi = i === 4, x = ((i % 4) - 1.5) * 1.12 + (Math.floor(i / 4) % 2) * 0.2, y = 2.85 - Math.floor(i / 4) * 0.72; return <group key={i} position={[x, y + 0.05 * Math.sin(f / 7 + i), -0.3]} scale={pop(f, e + 6 + i * 2)}><Block text={vi ? "VI" : "EN"} bg={vi ? "#FF5A62" : f > m ? COL[1] : "#DCE5E7"} size={[0.92, 0.5, 0.16]} h={0.34} glow={f > m && !vi ? 0.2 : 0.05} /></group>; })}{f > m && <group position={[0.1, 0.35, 1.0]} scale={pop(f, m)}><Block text="Chủ yếu tiếng Anh" bg={COL[0]} size={[2.75, 0.6, 0.18]} h={0.4} /></group>}</group>}<Sparks at={u} from={[1, 1.1, 0.6]} n={22} /><Sparks at={m} from={[0, 1.6, 0.5]} n={20} color="#CFE3FF" />
      </Stage3D>
    </Win>
  );
};

// ───────── 5. Cách cài ─────────
export const stepUI = () => [at(5, "tải file") - 2, at(5, "vào Customize,") - 2, at(5, "chọn Skills") - 2, at(5, "tải lên,") - 1, at(5, "bật quyền") - 1];
export const Install: React.FC = () => {
  const f = useCurrentFrame(), H = stepUI(), n = H.filter((h) => f >= h).length, rows: [string, string][] = [["Tải file zip", "Prompt Master, Stop Slop"], ["Vào Customize", "trong ứng dụng Claude"], ["Chọn Skills", "mục quản lý skill"], ["Tải file zip lên", "Upload a skill"], ["Bật quyền chạy code", "trong phần cài đặt"]];
  const top = (i: number) => 32 + i * 148, c = track(f, [[H[0] - 20, [800, 760]], ...H.flatMap((h, i): [number, number[]][] => [[h, [770, top(i) + 74]], [h + 3, [770, top(i) + 74]]])]);
  return (
    <Win mode="light" title="Cài Prompt Master và Stop Slop">
      <div style={{ position: "absolute", inset: 0, background: "#EEF4F3", fontFamily: SANS, color: "#0B0B0C" }}>
        {rows.map(([t, s], i) => { const on = f >= H[i], cur = n - 1 === i, e = go(f, at(5, "Về cách") - 6 + i * 4, 9); return <div key={t} style={{ position: "absolute", left: 32, right: 32, top: top(i), height: 130, borderRadius: 26, background: "#fff", border: `4px solid ${cur ? P.accent : on ? "#BFE8CC" : "#DCE6E5"}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, paddingLeft: 26, opacity: e, translate: `0 ${(1 - e) * 40}px`, scale: String(cur ? 1 + 0.03 * Math.exp(-(f - H[i]) / 5) : 1), boxShadow: cur ? "0 14px 34px rgba(255,138,76,.22)" : "none" }}>
          <div style={{ width: 74, height: 74, borderRadius: 37, background: on ? "#1FA34A" : "#E3EBEB", color: on ? "#fff" : "#6B7A7F", fontSize: 40, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-1.3px", lineHeight: 1.15 }}>{t}</div><div style={{ fontSize: 28, fontWeight: 500, color: "#5D6B70", marginTop: 3 }}>{s}</div></div>
          {i === 4 ? <div style={{ width: 112, height: 62, borderRadius: 31, background: on ? "#1FA34A" : "#C9D5D5", marginRight: 30, position: "relative" }}><div style={{ position: "absolute", top: 6, left: 6 + 50 * go(f, H[4], 7), width: 50, height: 50, borderRadius: 25, background: "#fff" }} /></div> : on && <div style={{ marginRight: 34, scale: String(pop(f, H[i])) }}><CheckDot size={54} /></div>}
        </div>; })}
      </div>
      <Cursor x={c[0]} y={c[1]} hand press={H.some((h) => f >= h - 1 && f < h + 3)} />
    </Win>
  );
};
export const slotAt = () => at(5, "trên Claude") + 4;
export const IntoCode: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Last30Days thì") - 6, h = slotAt(), k = go(f, h - 10, 10, (t) => t * t), n = Math.floor(Math.max(0, f - h - 2) * 1.4), cmd = "/last30days tiệm bánh";
  return (
    <Win i={3} title="Cài trên Claude Code">
      <Stage3D shakes={[h]} cam={[[a, [-1.3, 2.3, 7.6, 0, 1.6, 0]], [h, [0.2, 2.1, 8.0, 0, 1.5, 0]], [h + 36, [0.6, 1.9, 8.0, 0, 1.4, 0]]]}>
        <group position={[0.15, 0, 0]}><RBox size={[3.5, 0.7, 1.9]} r={0.12} position={[0, 0.0, 0.1]}><Mat color="#3C4A52" rough={0.4} /></RBox><RBox size={[1.5, 0.06, 0.34]} r={0.02} position={[0, 0.35, 0.55]}><Mat color="#0B1013" /></RBox><Txt text="Claude Code" h={0.34} color="#FFB08A" position={[0, 0.0, 1.06]} />
          <Panel k={`cc${f > h ? Math.min(cmd.length, n) : -1}`} w={3.2} h={1.75} position={[0, 1.55, -0.6]} draw={(c: Ctx, w, H) => { c.fillStyle = "#0B1013"; c.fillRect(0, 0, w, H); c.font = `600 42px ${MONO}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = "#FF8A4C"; c.fillText("> Claude Code", 30, 62); if (f > h) { c.fillStyle = "#7BE0AE"; c.fillText(cmd.slice(0, n), 30, 150); if (n > cmd.length + 6) { c.fillStyle = "#9FB0B5"; c.fillText("Đang tìm...", 30, 236); } } }} />
          <group position={[0, mix(3.1, 0.74, k), 0.55]}><RBox size={[1.3, 0.85, 0.22]} r={0.07}><Mat color={COL[3]} glow={0.15} /></RBox><Txt text="Last30" h={0.28} color="#10181B" position={[0, 0.12, 0.12]} /><Txt text="Days" h={0.28} color="#10181B" position={[0, -0.18, 0.12]} /></group></group>
        <group position={[-1.4, -0.3, 1.2]} rotation={[0, 0.5, 0]} scale={0.5}><Mascot color={COL[3]} armLift={0.8} hits={[h]} happy={f > h} blinks={[a + 12]} /></group><Sparks at={h} from={[0.15, 0.6, 0.9]} n={30} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

// ───────── 6. Đọc SKILL.md ─────────
export const readAt = () => at(6, "đọc qua") - 1;
export const okAt = () => at(6, "hãy cài.") - 1;
export const ReadIt: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Skill là") - 6, r = readAt(), o = okAt(), y = track(f, [[r, [1.0]], [r + 18, [0.3]], [r + 38, [-0.4]], [o, [-0.75]]])[0], x = Math.sin(f / 6) * 0.65;
  return (
    <Win title="Đọc trước khi cài">
      <Stage3D shakes={[r, o]} cam={[[a, [1.6, 1.9, 8.2, 0, 1.5, 0]], [r, [0.2, 1.9, 8.2, 0.05, 1.55, 0]], [o, [-0.5, 1.9, 7.8, 0.1, 1.55, 0]], [o + 34, [0.5, 1.9, 7.4, 0.1, 1.5, 0]]]}>
        <group position={[0.55, 1.5, -0.4]} rotation={[0, mix(Math.PI * 0.85, -0.08, go(f, r - 10, 14, EASE_IO)), 0]}><Panel k="skillmd" w={2.9} h={2.95} d={0.1} frame={f > o ? C.ok : "#DDE3E4"} draw={(c: Ctx, w, h) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); c.fillStyle = "#10181B"; c.fillRect(0, 0, w, 108); put(c, "SKILL.md", 32, 58, 72, "#FFC542", "left", 800); ["Skill này làm gì?", "Chạy lệnh nào?", "Gửi dữ liệu đi đâu?"].forEach((t, i) => { put(c, t, 34, 168 + i * 140, 47, "#10181B", "left", 700, w - 60); c.fillStyle = "#C4CED1"; c.fillRect(34, 210 + i * 140, w - 90, 14); c.fillRect(34, 236 + i * 140, (w - 90) * 0.7, 14); }); }} /><group position={[0, 0, -0.07]} rotation={[0, Math.PI, 0]}><RBox size={[2.9, 2.95, 0.04]} r={0.01}><Mat color="#3C4A52" /></RBox><Txt text="Người khác viết" h={0.42} position={[0, 0.2, 0.04]} /><Txt text="?" h={0.9} color={COL[0]} position={[0, -0.6, 0.04]} /></group>
          {f > r + 2 && f < o && <Magnifier r={0.5} position={[x, y, 0.5]} />}{f > o && <Mark ok position={[1.05, -1.05, 0.3]} scale={1.3 * pop(f, o)} r={0.11} />}</group>
        <group position={[-1.35, -0.3, 0.95]} rotation={[0, 0.5, 0]} scale={0.58}><Mascot armLift={f > o ? 0.95 : 0.4} happy={f > o} hits={[o]} blinks={[a + 14, r + 14, r + 34]} turn={0.08 * Math.sin(f / 7)} /></group><Sparks at={o} from={[1.5, 0.7, 0.2]} n={30} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

export const keyHits = () => [at(7, "Lưu video") + 3, at(7, "follow") + 3, at(7, "bình luận") + 3, at(7, "và chia") + 5];
/** Bốn món dưới cửa sổ ở cuối video. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1372, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 4, 9); return <div key={it.name} style={{ height: 84, borderRadius: 42, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 16, paddingLeft: 13, fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: "-1px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap", boxSizing: "border-box" }}><div style={{ width: 56, height: 56, borderRadius: 28, background: "#10181B", padding: 13, boxSizing: "border-box", flexShrink: 0 }}>{it.icon}</div>{it.name}</div>; })}</div>;
};
