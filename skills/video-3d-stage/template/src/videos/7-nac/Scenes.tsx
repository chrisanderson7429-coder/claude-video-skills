import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, C, L, MONO, P, SANS } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { CheckDot, Cursor, Toast, Window } from "../../components/Window";
import { Dust, Mat, RBox, Sparks, Stage3D } from "../../three/Stage3D";
import { Mascot } from "../../three/Props";
import { Beam, Block, fall, Txt, V3 } from "../../three/Kit";
import { hop, Panel, PaperPlane, put } from "../../three/KitWork";
import { Magnifier, Mark, Stamp } from "../../three/KitStudio";
import { Cage, Turnstile } from "../../three/KitNews";
import { Envelope, TearCalendar } from "../../three/KitDesk";
import { AlarmClock, Barrow, BigButton, ClimbWall, Dart, DartBoard, Dial, Domino, DrinkTank, EightBall, FishBowl, Kart, Loco, Mug, Packer, Rails, Wagon } from "../../three/KitSteps";

const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
export const ITEMS = ([
  ["Hỏi đáp", "#FFC542", "M4 5h16v11H10l-4 4v-4H4zM9 9h6M9 12h4"],
  ["Dặn trước bối cảnh", "#4C9BFF", "M6 3h9l4 4v14H6zM9 9h6M9 13h7M9 17h5"],
  ["Nối công cụ", "#FF7AA8", "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"],
  ["Hẹn lịch", "#2FD08F", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.500l3 2M4 4L2 6M20 4l2 2"],
  ["Công cụ riêng", "#B48CFF", "M3 5h18v14H3zM3 9h18M7 13h4M7 16h7"],
  ["Nhiều agent", "#FF8A4C", "M12 4a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM5 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM19 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM10.500 9L6.500 15M13.500 9l4 6"],
  ["Đóng gói skill", "#5BE0E6", "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"],
] as const).map(([name, color, d]) => ({ name, color, icon: ico(d, color) }));
const COL = ITEMS.map((i) => i.color);
const Dot: React.FC<{ i?: number }> = ({ i }) => (i === undefined ? <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} /> : <div style={{ width: 26, height: 26 }}>{ITEMS[i].icon}</div>);
const Win: React.FC<{ i?: number; title?: string; mode?: "dark" | "light"; children: React.ReactNode }> = ({ i, title, mode = "dark", children }) => <Window mode={mode} icon={<Dot i={i} />} title={title ?? (i === undefined ? "Claude của bạn" : `Nấc ${i + 1}: ${ITEMS[i].name}`)}>{children}</Window>;
const lerp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
type Ctx = CanvasRenderingContext2D;
/** Linh vật đứng ở góc, đã chừa mép. */
const Guy: React.FC<{ x?: number; y?: number; z?: number; s?: number; ry?: number } & React.ComponentProps<typeof Mascot>> = ({ x = -1.3, y = -0.3, z = 0.9, s = 0.54, ry = 0.5, ...m }) => <group position={[x, y, z]} rotation={[0, ry, 0]} scale={s}><Mascot {...m} /></group>;
const Tag: React.FC<{ at: number; text: string; bg: string; p: V3; h?: number; w?: number; r?: number }> = ({ at: a, text, bg, p, h = 0.36, w, r = 0 }) => { const f = useCurrentFrame(); return f > a ? <group position={p} rotation={[0, 0, r]} scale={pop(f, a)}><Block text={text} bg={bg} size={[w ?? text.length * h * 0.47 + 0.35, h * 1.55, 0.16]} h={h} /></group> : null; };

// ───────── 0. Mở đầu ─────────
const TELL: [string, string][] = [["mình làm", "Nghề gì"], ["bán gì,", "Bán gì"], ["thích viết", "Viết kiểu nào"]];
export const tellHits = () => TELL.map(([p]) => at(0, p) + 12);
export const Fish: React.FC<{ near?: boolean }> = ({ near }) => {
  const f = useCurrentFrame(), a = near ? at(0, "mình làm") - 5 : 0, k = at(0, "kể lại") - 2, H = tellHits();
  return (
    <Win title={near ? "Kể xong lại quên" : "Ngày nào cũng vậy"}>
      <Stage3D shakes={near ? H : [k]} cam={near ? [[a, [1.5, 2.1, 7.3, 0.1, 1.45, 0]], [H[1], [0.1, 2.1, 7.7, 0.1, 1.5, 0]], [H[2] + 24, [-0.9, 2.1, 7.2, 0.15, 1.45, 0]]] : [[0, [-1.5, 2.5, 7.6, -0.1, 1.45, 0]], [k, [0.2, 2.2, 8.2, 0, 1.5, 0]], [k + 30, [0.8, 2.1, 7.6, 0, 1.45, 0]]]}>
        <FishBowl position={[0.6, near ? 1.0 : 0.95, -0.1]} r={1.25} label="Claude" />
        {!near && <TearCalendar position={[-1.15, 2.2, -1.1]} scale={0.68} from={-3} every={2.6} max={365} color={P.accent} title="Ngày thứ" />}
        {near && TELL.map(([p, t], i) => { const s = at(0, p) - 2, q = lerp(f, s, H[i]); return f > s && q < 1 && <group key={t} position={hop([-1.1, 1.0, 0.9], [0.6, 2.0, 0], q, 1.1)} rotation={[0, 0, (1 - q) * 0.3 - q * 0.5]} scale={Math.min(1, q * 5) * (1 - q * 0.35)}><Block text={t} bg={["#FFC542", "#FF7AA8", "#FFFFFF"][i]} size={[t.length * 0.16 + 0.4, 0.5, 0.14]} h={0.34} /></group>; })}
        {near && H.map((h, i) => <React.Fragment key={h}><Sparks at={h} from={[0.6, 2.0, 0.2]} n={16} color="#9BE6FA" />{f > h + 3 && f < h + 22 && <group position={[0.6 + (i - 1) * 0.35, 2.35 + (f - h) * 0.02, 0.3]} scale={pop(f, h + 3) * (1 - lerp(f, h + 15, h + 22))}><Txt text="?" h={0.75} color="#FFC542" position={[0, 0, 0]} /></group>}</React.Fragment>)}
        {!near && <Tag at={k} text="Kể lại từ đầu" bg="#FFC542" p={[-0.95, 0.95 + 0.04 * Math.sin(f / 5), 1.0]} h={0.3} w={1.75} r={0.05} />}
        <Guy armLift={0.55 + 0.4 * Math.sin(f / 3)} blinks={[14, 46, a + 26, a + 60]} hits={near ? H : [k]} turn={0.08 * Math.sin(f / 5)} />
      </Stage3D>
    </Win>
  );
};
export const Haul: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "rồi chép") - 5, d = at(0, "sửa cả") - 2, T = 30, q = ((f - a) / T) % 1, x = mix(-0.9, 1.5, q);
  const screen = (t: string, c: string) => (x2: Ctx, w: number, h: number) => { x2.fillStyle = "#FBFBF8"; x2.fillRect(0, 0, w, h); x2.fillStyle = c; x2.fillRect(0, 0, w, 62); put(x2, t, w / 2, 33, 38, "#10181B", "center", 800); x2.fillStyle = "#C4CED1"; for (let i = 0; i < 5; i++) x2.fillRect(22, 90 + i * 36, (w - 44) * (i % 2 ? 0.7 : 1), 15); };
  return (
    <Win title="Chép ra ngoài rồi sửa">
      <Stage3D cam={[[a, [-1.7, 2.2, 7.6, -0.2, 1.3, 0]], [d, [0.3, 2.2, 8.4, 0, 1.35, 0]], [d + 30, [1.3, 2.2, 7.8, 0.15, 1.35, 0]]]}>
        <group position={[-1.35, 1.95, -1.0]} rotation={[0, 0.2, 0]}><Panel k="hc" w={1.55} h={1.35} draw={screen("Claude", "#FFC9A8")} /></group><group position={[1.35, 1.95, -1.0]} rotation={[0, -0.2, 0]}><Panel k="hw" w={1.55} h={1.35} draw={screen("File của bạn", "#BFE0FF")} /></group>{[-1.35, 1.35].map((v) => <Beam key={v} a={[v, -0.3, -1]} b={[v, 1.3, -1]} color="#56636B" r={0.07} />)}
        <group position={[x, -0.3 + Math.abs(Math.sin(f / 2.5)) * 0.05, 0.55]} scale={0.8}><Barrow spin={f * 0.3} load={1} /></group><Guy x={x - 1.3} z={0.7} s={0.5} ry={0.95} run={1} armLift={0.3} blinks={[a + 10, a + 30]} />
        {Array.from({ length: 6 }, (_, i) => { const t = ((f / 18 + i / 6) % 1); return <group key={i} position={[x + 0.1 - t * 1.1, 1.0 + t * 1.1 - t * t * 2, 0.5 + t * 0.5]} rotation={[t * 5, i, t * 4]}><RBox size={[0.36, 0.02, 0.28]} r={0.005}><Mat color="#FFFFFF" glow={0.15} /></RBox></group>; })}
        <Tag at={d} text="Sửa cả buổi" bg="#FF5A62" p={[0, 3.0, -0.3]} h={0.4} w={2.3} r={-0.04} />
      </Stage3D>
    </Win>
  );
};
export const sipAt = () => at(0, "thong thả") - 2;
export const Cafe: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Trong khi") - 5, h = sipAt();
  return (
    <Win title="Người ta thì...">
      <Stage3D bg="#FFD9A8" ground="#E9B27C" env={1} tint={0.25} shakes={[h]} cam={[[a, [-1.6, 2.6, 8.0, 0, 1.5, 0]], [h, [0.3, 2.5, 7.9, 0, 1.6, 0]], [h + 48, [1.1, 2.3, 7.1, 0, 1.6, 0]]]}>
        <mesh position={[1.7, 3.3, -5]}><circleGeometry args={[1.0, 44]} /><meshBasicMaterial color="#FFF1C9" toneMapped={false} fog={false} /></mesh>
        {[0, 1, 2].map((i) => { const q = ((f / 70 + i / 3) % 1), x = mix(-3.6, 3.6, q); return <group key={i} position={[x, -0.3 + Math.abs(Math.sin(f / 3 + i)) * 0.06, -2.2]} rotation={[0, 1.1, 0]} scale={0.55}><Mascot color={[COL[1], COL[2], COL[3]][i]} run={1} armLift={1}><RBox size={[0.8, 0.5, 0.8]} r={0.06} position={[0, 0.28, 0]}><Mat color="#FFFFFF" /></RBox></Mascot></group>; })}
        <Mug position={[0, -0.28, 0.2]} color={P.hero} scale={1.05}><group position={[0, -0.42 + 0.06 * Math.sin(f / 8), 0.1]} rotation={[-0.12, 0.12 * Math.sin(f / 15), 0.06 * Math.sin(f / 10)]} scale={0.86}><Mascot color={COL[0]} happy armLift={0.55 + 0.1 * Math.sin(f / 9)} /></group></Mug>
        <Tag at={h} text="Thong thả..." bg="#FFFFFF" p={[0, 0.5, 1.75]} h={0.36} w={2.0} /><Sparks at={h} from={[0, 1.6, 1]} n={18} color="#FFF1C9" />
      </Stage3D>
    </Win>
  );
};
export const kartAt = () => at(0, "mà ở") + 2;
export const Race: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Chênh nhau") - 5, e = at(0, "giỏi hơn,") - 3, h = kartAt(), v = (f - a) * 0.12, go2 = go(f, h + 4, 26, EASE_IO), bx = -0.45 - go2 * 0.85, yx = 0.7 + go2 * 0.55;
  return (
    <Win title="Chênh nhau ở đâu?">
      <Stage3D shakes={[h]} cam={[[a, [3.4, 2.1, 6.9, 0.3, 1.0, 0]], [e, [1.2, 2.2, 7.7, 0.1, 1.25, 0]], [h, [-0.3, 2.2, 7.9, 0, 1.3, 0]], [h + 34, [-1.5, 2.4, 8.2, 0, 1.3, 0]]]}>
        <RBox size={[14, 0.06, 2.9]} r={0.02} position={[0, -0.3, 0]}><Mat color="#3A454C" rough={0.9} /></RBox>{Array.from({ length: 12 }, (_, i) => <RBox key={i} size={[0.7, 0.02, 0.1]} r={0.005} position={[-7 + ((((i * 1.2 - v * 1.4) % 14) + 14) % 14), -0.25, 0]}><Mat color="#FFFFFF" glow={0.3} /></RBox>)}{Array.from({ length: 20 }, (_, i) => <RBox key={i} size={[0.7, 0.12, 0.14]} r={0.03} position={[-7 + ((((i * 0.7 - v * 1.4) % 14) + 14) % 14), -0.24, -1.45]}><Mat color={i % 2 ? "#FF5A62" : "#FFFFFF"} /></RBox>)}
        <group position={[yx, -0.27 + (f < h ? 0 : 0.42), -0.72]} rotation={[0, 1.05, 0]} scale={0.66}><Mascot color={COL[0]} run={f < h ? 1 : 0} armLift={f < h ? 0.3 : 0.7} happy={f > h} /></group>{f > h - 8 && <group position={[yx, -0.27 + fall(f, h, 4, 8), -0.72]}><Kart color={COL[0]} spin={f * 0.7} /></group>}{f > h + 4 && Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[yx - 1.5 - ((f * 0.3 + i * 0.5) % 2.6), 0.1 + rnd(i) * 0.9, -0.7 + (rnd(i + 5) - 0.5) * 0.8]}><boxGeometry args={[0.7, 0.025, 0.025]} /><meshBasicMaterial color="#FFE9B0" transparent opacity={0.8} /></mesh>)}
        <group position={[bx, -0.27, 0.72]} rotation={[0, 1.05, 0]} scale={0.66}><Mascot run={1} armLift={0.35 + (f > h ? 0.4 : 0)} blinks={[a + 20, h + 10]} /></group>
        {f < h && <Tag at={e - 22} text="Giỏi như nhau" bg="#FFFFFF" p={[0.3, 2.5, 0]} h={0.36} w={2.3} />}<Tag at={h + 2} text="Cách dùng" bg={COL[0]} p={[yx - 0.2, 2.45, -0.5]} h={0.42} w={2.1} r={0.03} /><Sparks at={h} from={[0.35, 0.4, -0.4]} n={26} />
      </Stage3D>
    </Win>
  );
};
export const sweepHits = () => Array.from({ length: 7 }, (_, i) => at(0, "Có 7") + 2 + i * 3);
export const WhereAmI: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Có 7") - 5, H = sweepHits(), q = at(0, "mình đang") - 3, n = f < q ? H.reduce((s, h) => s + go(f, h - 2, 3), 0) : 4 + 2.6 * Math.sin((f - q) / 7) * Math.exp(-(f - q) / 90);
  return (
    <Win title="Núm vặn 7 nấc">
      <Stage3D shakes={[H[6]]} cam={[[a, [1.5, 1.9, 7.7, 0, 1.5, 0]], [H[6], [0, 1.9, 8.0, 0, 1.55, 0]], [q + 44, [-1.2, 1.9, 7.5, 0, 1.55, 0]]]}>
        <Dial position={[0.15, 1.65, -0.5]} n={Math.max(1, n)} lit={f < q ? Math.max(1, Math.round(n)) : 7} colors={COL} />
        <Guy x={-1.2} ry={0.4} armLift={f > q ? 0.95 : 0.5} hits={[H[6]]} blinks={[q + 12, q + 30]} turn={f > q ? 0.25 * Math.sin(f / 7) : 0} /><Tag at={q} text="Bạn ở nấc mấy?" bg="#FFFFFF" p={[0.5, 0.05, 1.0]} h={0.36} w={2.45} /><Sparks at={H[6]} from={[0.2, 1.6, 0.4]} n={30} />
      </Stage3D>
    </Win>
  );
};

// ───────── Núm vặn đầu mỗi nấc ─────────
const HEAD: [number, string, string][] = [[1, "Đầu tiên", "hỏi đáp."], [2, "Thứ 2", "dặn trước"], [3, "Thứ 3", "nối công"], [4, "Thứ 4", "hẹn lịch."], [5, "Thứ 5", "làm công"], [6, "Thứ 6", "chia việc"], [7, "Cuối cùng", "tự đóng"]];
export const turnAt = (i: number) => at(HEAD[i][0], HEAD[i][1]) + 5;
export const nameAt = (i: number) => at(HEAD[i][0], HEAD[i][2]) - 2;
const CAMS: [number, number, number][] = [[-2.2, 1.9, 6.6], [2.3, 2.6, 6.4], [-1.4, 3.0, 6.6], [2.0, 1.3, 6.5], [-2.4, 2.4, 6.4], [1.3, 3.1, 6.5], [0, 1.2, 5.6]];
export const Turn: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame(), a = turnAt(i) - 10, t = turnAt(i), h = nameAt(i), side = i < 4 ? 1 : -1, c = CAMS[i], up = lerp(f, h + 3, h + 13), long = i === 1, th = 0.4 * (long ? 0.86 : 1), over = Math.exp(-Math.max(0, f - t) / 4) * Math.sin(Math.max(0, f - t) * 1.1) * 0.35, n = i + go(f, t - 5, 5, EASE_IO) + (f > t ? over : 0), name = ITEMS[i].name;
  return (
    <Win i={i} title={`Nấc ${i + 1} / 7`}>
      <Stage3D shakes={[t, h]} cam={[[a, [c[0], c[1], c[2] + 0.8, 0, 1.55, 0]], [h, [c[0] * 0.25, 1.95, 7.7, 0, 1.6, 0]], [h + 36, [-c[0] * 0.35, 1.9, 7.2, 0, 1.55, 0]]]}>
        <Dial position={[0, 1.75, -0.5]} n={Math.max(1, n)} lit={f >= t ? i + 1 : i} colors={COL} />
        <Guy x={side * mix(1.35, long ? 1.15 : 0.75, up)} y={mix(-0.3, 0.2 + th * 0.78, up) + Math.sin(Math.PI * up) * 0.6} z={mix(0.75, 1.12, up)} s={mix(0.5, 0.42, up)} ry={-side * mix(0.55, 0.25, up)} color={COL[i]} armLift={f < t ? 0.2 + 0.7 * lerp(f, a, t) : 0.85} hits={[t, h + 13]} happy={f > h} blinks={[h + 14]} />
        <Tag at={h} text={name} bg={COL[i]} p={[0, 0.2, 1.1]} h={th} /><Sparks at={t} from={[0, 1.8, 0.3]} n={22} color={COL[i]} /><Sparks at={h} from={[0, 0.4, 1.2]} n={14} />
      </Stage3D>
    </Win>
  );
};

// ───────── 1. Hỏi đáp ─────────
export const ballAt = () => at(1, "chung chung.") - 2;
const QS: [string, number, number][] = [["Viết gì?", -1.35, 2.75], ["Bán sao?", 1.5, 2.95], ["Giá nào?", -1.45, 1.95], ["Ở đâu?", 1.6, 2.15]];
export const Ask: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Có gì") - 5, r = at(1, "và nhận") - 2, h = ballAt(), sh = f < h ? 1 : Math.exp(-(f - h) / 4);
  return (
    <Win i={0} title="Hỏi gì cũng trả lời">
      <Stage3D shakes={[h]} cam={[[a, [1.6, 1.9, 7.3, 0.1, 1.5, 0]], [r, [-0.3, 2.0, 7.9, 0.1, 1.6, 0]], [h + 34, [0.4, 1.8, 7.1, 0.1, 1.45, 0]]]}>
        <mesh position={[0.25, 0.0, -0.1]}><cylinderGeometry args={[0.72, 0.95, 0.5, 50]} /><Mat color="#3C4A52" /></mesh><group position={[0.25 + Math.sin(f * 1.5) * 0.06 * sh, 1.4 + Math.cos(f * 1.9) * 0.04 * sh, -0.1]} rotation={[0, Math.sin(f / 3) * 0.16 * sh, Math.sin(f * 1.3) * 0.08 * sh]}><EightBall ans={["Còn tùy", "nhé bạn"]} k={f > h ? pop(f, h) : 0} /></group>
        {QS.map(([t, x, y], i) => { const s = a + 6 + i * 9, q = lerp(f, s + 12, s + 26); return f > s && q < 1 && <group key={t} position={hop([x, y, 0.4], [0.25, 1.5, 0.9], q, 0.25)} scale={pop(f, s) * (1 - q * 0.8)}><Block text={t} bg={["#FFFFFF", COL[0], COL[2], "#FFFFFF"][i]} size={[1.25, 0.48, 0.14]} h={0.32} /></group>; })}
        <Guy armLift={f > h ? 0.15 : 0.9} blinks={[a + 20, h + 10, h + 18]} hits={[h]} /><Tag at={h + 5} text="Chung chung" bg="#9AA7AD" p={[0.5, 0.12, 1.15]} h={0.34} w={1.95} />
      </Stage3D>
    </Win>
  );
};

// ───────── 2. Dặn trước bối cảnh ─────────
const BRIEF: [string, string, string, string][] = [["bán gì,", "Bán gì", "Nến thơm làm tay", "#2F6FD8"], ["khách là", "Khách là ai", "Nữ 25 đến 35, hay mua quà tặng", "#D6457C"], ["giọng văn", "Giọng văn", "Ấm áp, câu ngắn, không hô hào", "#1B9E66"]];
export const briefHits = () => BRIEF.map(([p]) => at(2, p) - 2);
export const ProjectUI: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Tạo một") - 7, H = briefHits(), g = go(f, a + 4, 10), t = at(2, "Project") + 2, nm = "Tiệm nến của mình";
  const c = track(f, [[a, [820, 700]], [t, [300, 96]], [t + 12, [300, 96]], ...H.map((h, i): [number, number[]] => [h, [700, 300 + i * 168]])]);
  return (
    <Win i={1} mode="light" title="Project trên Claude">
      <div style={{ position: "absolute", inset: 0, background: "#EEF4F3", padding: 34, boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ height: 124, borderRadius: 28, background: "#fff", border: `4px solid ${f > t ? "#FF8A4C" : "#DCE6E5"}`, display: "flex", alignItems: "center", gap: 24, padding: "0 28px", boxSizing: "border-box", opacity: g, translate: `0 ${(1 - g) * 40}px` }}><div style={{ width: 70, height: 70, borderRadius: 20, background: "#FFE9DE", display: "flex", alignItems: "center", justifyContent: "center", color: "#D9602B" }}><svg viewBox="0 0 24 24" width={42} height={42} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round"><path d="M3 6h7l2 3h9v10H3z" /></svg></div><div><div style={{ fontSize: 26, fontWeight: 600, color: "#5D6B70" }}>Project mới</div><div style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-1.3px" }}>{nm.slice(0, Math.floor(Math.max(0, f - t) * 1.5))}&nbsp;</div></div></div>
        <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 16 }}>{BRIEF.map(([, k, v, col], i) => { const on = f >= H[i], e = go(f, a + 8 + i * 4, 9), n = Math.floor(Math.max(0, f - H[i]) * 1.9), cur = on && (i === 2 || f < H[i + 1]); return <div key={k} style={{ height: 152, borderRadius: 26, background: "#fff", border: `4px solid ${cur ? col : "#DCE6E5"}`, padding: "18px 28px", boxSizing: "border-box", opacity: e, translate: `0 ${(1 - e) * 40}px`, scale: String(cur ? 1 + 0.03 * Math.exp(-(f - H[i]) / 5) : 1), position: "relative" }}><div style={{ fontSize: 30, fontWeight: 700, color: col }}>{k}</div><div style={{ fontSize: 43, fontWeight: 600, letterSpacing: "-1.2px", marginTop: 8, whiteSpace: "nowrap" }}>{v.slice(0, n)}{cur && f % 14 < 8 && <span style={{ color: col }}>|</span>}</div>{on && n > v.length && <div style={{ position: "absolute", right: 26, top: 20, scale: String(pop(f, H[i] + Math.ceil(v.length / 1.9))) }}><CheckDot size={44} /></div>}</div>; })}</div>
      </div>
      <Cursor x={c[0]} y={c[1]} hand press={[t, ...H].some((h) => f >= h - 1 && f < h + 3)} /><Toast at={a + 16} y={718}>Thông tin ví dụ</Toast>
    </Win>
  );
};
export const slabAt = () => at(2, "CLAUDE.md.") - 2;
export const Slab: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Ai dùng") - 7, t = at(2, "Claude Code") - 2, h = slabAt(), n = Math.floor(lerp(f, h + 4, h + 26) * 4);
  return (
    <Win i={1} title="Dùng Claude Code">
      <Stage3D shakes={[t, h]} cam={[[a, [-1.7, 2.0, 7.4, -0.1, 1.5, 0]], [t + 14, [0.2, 2.0, 7.8, 0, 1.55, 0]], [h, [0.3, 2.0, 8.3, 0, 1.6, 0]], [h + 40, [1.2, 1.9, 7.4, 0.2, 1.55, 0]]]}>
        <group position={[mix(0.1, -0.95, go(f, h - 12, 12, EASE_IO)), 2.0, -1.2]} rotation={[0, 0.15, 0]} scale={pop(f, a + 2)}><Panel k={`term${f > t}`} w={2.9} h={1.9} draw={(c: Ctx, w, H) => { c.fillStyle = "#0B1013"; c.fillRect(0, 0, w, H); c.fillStyle = "#1B252B"; c.fillRect(0, 0, w, 52); ["#FF5F57", "#FEBC2E", "#28C840"].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(32 + i * 32, 26, 10, 0, 7); c.fill(); }); c.font = `600 50px ${MONO}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = "#FF8A4C"; if (f > t) c.fillText("> Claude Code", 34, 128); c.fillStyle = "#33424A"; [0, 1, 2].forEach((i) => c.fillRect(34, 190 + i * 52, 420 - i * 90, 20)); }} /></group>
        {f > h - 9 && <group position={[0.65, 1.42 + fall(f, h, 4, 9), 0]} rotation={[0, -0.16, 0]}><RBox size={[2.35, 3.0, 0.46]} r={0.16}><Mat color="#8E9AA0" rough={0.95} /></RBox><RBox size={[2.7, 0.3, 0.9]} r={0.08} position={[0, -1.56, 0]}><Mat color="#6E7B82" rough={0.95} /></RBox><Txt text="CLAUDE.md" h={0.44} color="#10181B" position={[0, 1.02, 0.24]} />{["Shop nến thơm", "Khách mua quà", "Giọng ấm áp", "Câu ngắn"].map((s, i) => i < n && <Txt key={s} text={s} h={0.34} color="#27343A" position={[0, 0.42 - i * 0.48, 0.24]} />)}{n < 4 && f > h + 4 && <Sparks at={h + 4 + n * 6} from={[0.3, 0.42 - n * 0.48, 0.4]} n={10} />}</group>}
        <Guy armLift={0.55 + 0.4 * Math.sin(f / 2.2)} color={COL[1]} hits={[h]} happy={f > h + 24} blinks={[a + 16]} /><Dust at={h} /><Sparks at={h} from={[0.6, 0, 0.6]} n={24} color="#CFD8DB" />
      </Stage3D>
    </Win>
  );
};

// ───────── 3. Nối công cụ ─────────
const WAG: [string, string, string, number][] = [["skill", "Skill", "#FFC542", 0], ["Gmail,", "Gmail", "#FF7C85", 0], ["Google Drive", "Drive", "#7EE0A8", 0], ["hay Canva,", "Canva", "#B9A2FF", 6]];
export const wagHits = () => WAG.map(([p, , , o]) => at(3, p) + 2 + o);
export const Train: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Thêm skill") - 6, H = wagHits(), v = (f - a) * 0.07, X = (i: number) => 1.9 - 1.72 - i * 1.5, e = H[3] + 8;
  return (
    <Win i={2} title="Skill và connector">
      <Stage3D shakes={H} cam={[[a, [3.4, 1.8, 6.3, 1.6, 1.0, 0]], [H[0], [1.5, 1.9, 7.2, 0.9, 1.0, 0]], [H[1], [-0.4, 1.9, 7.4, -0.5, 1.0, 0]], [H[2], [-1.8, 1.9, 7.4, -1.8, 1.0, 0]], [H[3], [-3.4, 1.9, 7.6, -3.2, 1.0, 0]], [e + 12, [-1.3, 2.9, 15.0, -1.2, 1.1, 0]]]}>
        <Rails shift={v} len={18} position={[-1, -0.18, 0]} /><group position={[1.9, -0.13 + 0.015 * Math.sin(f * 1.1), 0]}><Loco color={COL[2]} text="Claude" spin={v / 0.25} /></group>
        {WAG.map(([, t, c], i) => f > H[i] - 10 && <group key={t} position={[X(i) - (1 - go(f, H[i] - 10, 10, (q) => q * q)) * 3.5, -0.13 + 0.015 * Math.sin(f * 1.1 + i), 0]}><Wagon color={c} text={t} spin={v / 0.2} /></group>)}{H.map((h, i) => <Sparks key={h} at={h} from={[X(i) + 0.8, 0.4, 0.4]} n={18} />)}
        {Array.from({ length: 9 }, (_, i) => <group key={i} position={[-9 + ((((i * 2 - v * 1.2) % 18) + 18) % 18), -0.3, -2.6 - rnd(i)]}><Beam a={[0, 0, 0]} b={[0, 0.6, 0]} color="#8A6242" r={0.07} /><mesh position={[0, 1.1, 0]}><coneGeometry args={[0.5, 1.3, 9]} /><Mat color={blend("#2F8F6B", "#12303A", 0.3 + 0.3 * rnd(i))} /></mesh></group>)}
        <group position={[1.38, 1.53, 0]} rotation={[0, 0.9, 0]} scale={0.42}><Mascot armLift={0.9} happy hits={H} /></group>
      </Stage3D>
    </Win>
  );
};
export const bullAt = () => at(3, "đúng tài") - 1;
export const dropAt = () => at(3, "đoán mò.") - 2;
const MISS: [number, number, number][] = [[-1.5, 0.95, 0], [1.35, 0.75, 7], [-0.75, -1.25, 14]];
export const Darts: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "để Claude") - 5, h = bullAt(), d = dropAt(), T: V3 = [0.35, 1.85, -0.9], q = lerp(f, h - 9, h);
  return (
    <Win i={2} title="Làm đúng tài liệu">
      <Stage3D shakes={[h, d]} cam={[[a, [-0.9, 2.0, 7.9, 0, 1.55, 0]], [h, [0.5, 2.0, 7.7, 0.1, 1.6, 0]], [d, [0.2, 2.0, 8.1, 0.15, 1.6, 0]], [d + 34, [-0.7, 1.9, 7.5, 0.15, 1.6, 0]]]}>
        <RBox size={[4.6, 3.6, 0.2]} r={0.06} position={[0.1, 1.55, -1.25]}><Mat color="#33434C" rough={0.9} /></RBox><DartBoard position={[T[0], T[1], -1.02]} r={1.2} />
        {MISS.map(([x, y, o], i) => { const s = a - 6 + o * 0.6, t = lerp(f, s, s + 8), g = Math.max(0, f - d - i * 2); return <group key={i} position={[mix(-1.0, T[0] + x, t), Math.max(-0.2, mix(1.0, T[1] + y, t) - g * g * 0.014), mix(1.6, -1.1, t) + Math.min(0.9, g * 0.04)]} rotation={[g > 0 ? Math.min(1.5, g * 0.08) : 0.15 * (i - 1), 0.2 * (1 - i), 0]}><Dart color="#9AA7AD" /></group>; })}
        {f > h - 9 && <group position={[mix(-0.9, T[0], q), mix(1.1, T[1], q), mix(1.9, -0.88, q)]} rotation={[0.1 * Math.sin(f * 2) * Math.exp(-Math.max(0, f - h) / 6), 0, 0]}><Dart color={COL[2]} /></group>}
        <Tag at={h + 2} text="Tài liệu của bạn" bg={COL[2]} p={[0.6, 0.2, 0.3]} h={0.38} w={2.6} />{f > d && <group position={[-1.2, 2.85, -0.6]} scale={pop(f, d)}><Block text="Đoán mò" bg="#9AA7AD" size={[1.45, 0.5, 0.12]} h={0.33} /><Mark ok={false} position={[0.0, 0, 0.2]} scale={0.62} /></group>}
        <Guy x={-1.2} s={0.52} ry={f < h - 12 ? 0.3 : 0.55} armLift={0.9} hits={[h]} happy={f > h} color={COL[2]}>{f < h && <RBox size={[1.78, 0.34, 1.22]} r={0.06} position={[0, -0.58 + go(f, h - 12, 10) * 1.6, 0]}><Mat color="#F4F7F7" /></RBox>}</Guy><Sparks at={h} from={T} n={32} color="#FFD0E0" />
      </Stage3D>
    </Win>
  );
};

// ───────── 4. Hẹn lịch ─────────
export const ringAt = () => at(4, "sáng thứ") - 1;
export const Monday: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Ví dụ") - 5, h = ringAt(), sun = go(f, a, 34, EASE_IO);
  return (
    <Win i={3} title="Sáng thứ 2 hằng tuần">
      <Stage3D bg={blend("#3B4A7A", "#FFC39A", sun)} ground={blend("#39486F", "#F2B98C", sun)} env={0.7 + 0.3 * sun} tint={0.3} shakes={[h]} cam={[[a, [-1.3, 1.5, 7.3, 0, 1.5, 0]], [h, [0.2, 1.8, 7.6, 0, 1.6, 0]], [h + 34, [1.1, 1.9, 7.0, 0, 1.55, 0]]]}>
        <mesh position={[-1.9, mix(-1.2, 3.2, sun), -6]}><circleGeometry args={[1.25, 50]} /><meshBasicMaterial color="#FFF0B5" toneMapped={false} fog={false} /></mesh>
        <group position={[0.4, 1.32 + (f > h ? Math.abs(Math.sin(f * 0.9)) * 0.08 : 0), -0.2]} scale={1.08}><AlarmClock ring={f > h} color={COL[3]} day="Thứ 2" /></group><Guy armLift={f > h ? 0.95 : 0.1} hits={[h]} blinks={f < h ? [a, a + 4, a + 8] : [h + 20]} color={COL[3]} /><Sparks at={h} from={[0.4, 2.5, 0.2]} n={26} color="#FFF0B5" />
      </Stage3D>
    </Win>
  );
};
export const sumHits = () => [at(4, "tóm tắt") - 1, at(4, "liệt kê") - 1, at(4, "việc cần") + 2, at(4, "làm.") + 2];
export const Digest: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "tóm tắt") - 4, H = sumHits(), l = H[1], n = H.slice(1).filter((h) => f >= h).length, todo = ["Trả lời 3 khách", "Gửi báo giá", "Gọi xưởng in"];
  return (
    <Win i={3} title="Hộp thư thành việc cần làm">
      <Stage3D shakes={H.slice(1)} cam={[[a, [-1.9, 2.2, 7.3, -0.3, 1.45, 0]], [l, [0.2, 2.1, 7.9, 0.1, 1.55, 0]], [H[3] + 26, [1.1, 2.0, 7.3, 0.25, 1.55, 0]]]}>
        {Array.from({ length: 14 }, (_, i) => { const s = a + 2 + i * 2.1, q = lerp(f, s, s + 13); return q < 1 && <group key={i} position={hop([-1.75 + rnd(i) * 0.9, 0.1 + (i % 7) * 0.36, -0.6 + rnd(i + 20) * 0.5], [0.65, 1.7, -0.2], q, 0.7)} rotation={[q * 3, (rnd(i + 40) - 0.5) * 0.8, (rnd(i + 60) - 0.5) * 0.5]} scale={1 - q * 0.75}><Envelope w={0.95} color={["#FFFFFF", "#FFE3EC", "#DCEBFF"][i % 3]} seal={i % 4 === 0} /></group>; })}
        <group position={[0.65, 1.55, -0.3]} rotation={[0, -0.12, 0]}><Panel k={`todo${n}`} w={2.5} h={2.75} d={0.1} frame={COL[3]} draw={(c: Ctx, w, h) => { c.fillStyle = "#FBFEFC"; c.fillRect(0, 0, w, h); put(c, "Việc cần làm", 30, 64, 62, "#10181B", "left", 800, w - 50); todo.forEach((t, i) => { const y = 190 + i * 120; c.strokeStyle = i < n ? "#1FA34A" : "#C4CED1"; c.lineWidth = 7; c.strokeRect(32, y - 28, 54, 54); if (i < n) put(c, t, 108, y + 2, 50, "#10181B", "left", 600, w - 130); else { c.fillStyle = "#DCE4E6"; c.fillRect(108, y - 10, 300, 20); } }); }} /></group>
        <Guy armLift={0.5 + 0.4 * Math.sin(f / 3)} color={COL[3]} hits={H.slice(1)} happy={f > H[3]} blinks={[a + 22]} /><Sparks at={l} from={[0.65, 2.2, 0.2]} n={18} color="#BFFFD2" />
      </Stage3D>
      <Toast at={a + 8} y={718}>Ví dụ</Toast>
    </Win>
  );
};
export const payAt = () => at(4, "gói trả") - 1;
export const PayGate: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Phần này") - 5, h = payAt(), q = lerp(f, h - 12, h), w = go(f, h + 8, 18, EASE_IO);
  return (
    <Win i={3} title="Cần gói trả phí">
      <Stage3D shakes={[h]} cam={[[a, [-1.5, 2.0, 8.0, 0, 1.2, 0]], [h, [0.2, 2.1, 7.9, 0, 1.5, 0]], [h + 30, [0.8, 2.0, 7.3, 0, 1.55, 0]]]}>
        <group position={[0.35, -0.3, -0.3]}><Turnstile turn={w * 2.1} on={f > h} /></group><group position={[mix(-1.2, -0.2, w), -0.3, mix(1.0, -0.5, w) + 0.1]} rotation={[0, mix(0.5, 2.3, w), 0]} scale={0.56}><Mascot color={COL[3]} armLift={0.8} run={w > 0 && w < 1 ? 1 : 0} blinks={[a + 9]} hits={[h]} /></group>
        {f > h - 14 && f < h + 10 && <group position={hop([-1.0, 1.1, 1.2], [1.35, 0.75, 0.5], q, 0.9)} rotation={[0, q * 6.28, 0]} scale={1 - lerp(f, h + 3, h + 10)}><RBox size={[0.9, 0.5, 0.06]} r={0.02}><Mat color={COL[0]} glow={0.2} /></RBox><Txt text="VÉ" h={0.32} color="#10181B" position={[0, 0, 0.04]} /></group>}
        <Tag at={h} text="Cần gói trả phí" bg={COL[0]} p={[0, 2.65, 0.2]} h={0.52} w={3.4} /><Sparks at={h} from={[1.2, 1.0, 0.4]} n={24} />
      </Stage3D>
    </Win>
  );
};
export const lockAt = () => at(4, "đừng cho") + 1;
export const Draft: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "và chỉ") - 5, d = at(4, "soạn nháp,") - 2, h = lockAt(), k = go(f, h - 7, 8), rev = f < h ? lerp(f, d, h) : 0;
  return (
    <Win i={3} title="Chỉ soạn nháp">
      <Stage3D shakes={[d, h]} cam={[[a, [1.6, 2.1, 7.4, 0, 1.25, 0]], [d, [0.2, 2.1, 7.7, 0, 1.4, 0]], [h, [-0.2, 2.1, 8.5, 0, 1.5, 0]], [h + 40, [0.7, 2.0, 7.9, 0, 1.5, 0]]]}>
        <RBox size={[2.7, 0.24, 2.0]} r={0.08} position={[0.25, -0.15, -0.2]}><Mat color="#3C4A52" /></RBox>{[0, 1, 2].map((i) => <mesh key={i} position={[-0.45 + i * 0.7, -0.01, -0.2]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}><circleGeometry args={[0.15, 3]} /><meshBasicMaterial color={Math.floor(f / 5) % 3 === i ? COL[3] : "#55636B"} toneMapped={false} /></mesh>)}
        <group position={[0.2 + Math.sin(f * 1.7) * 0.03 * rev, 0.72 + 0.12 * Math.sin(f / 5) + rev * 0.25, -0.2]} rotation={[-0.15 * (1 + rev), Math.PI / 2 - 0.35, 0]} scale={1.55}><PaperPlane /></group>
        {f > h - 7 && <Cage position={[0.25, -0.03, -0.2]} s={[2.4, 1.85, 1.7]} k={k} color="#BFF0FF" />}
        {f < h && <Tag at={d} text="Bản nháp" bg="#FFFFFF" p={[0.25, 2.3, 0]} h={0.46} w={2.1} r={0.03} />}<Tag at={h} text="Đừng cho tự gửi" bg="#FF5A62" p={[0.15, 2.5, 0.2]} h={0.5} w={3.4} r={-0.02} />
        <Guy x={-1.35} z={1.15} s={0.5} color={COL[3]} armLift={f > h ? 0.95 : 0.45} hits={[h]} blinks={[a + 16, h + 14]} happy={f > h + 12} /><Sparks at={h} from={[0.25, 1.2, 0.8]} n={24} color="#BFF0FF" />
      </Stage3D>
    </Win>
  );
};

// ───────── 5. Công cụ riêng ─────────
const ORD: [string, string, string, string, string][] = [["DH-01", "Chị Hoa", "2 nến quế", "Đã giao", "#1FA34A"], ["DH-02", "Anh Nam", "1 hộp quà", "Đang gói", "#D98A00"], ["DH-03", "Chị Vy", "3 nến sả", "Đang giao", "#2F6FD8"], ["DH-04", "Anh Tú", "1 nến cam", "Mới", "#D6457C"]];
export const ordHits = () => ORD.map((_, i) => at(5, "theo dõi") + i * 7);
export const Orders: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "như bảng") - 7, H = ordHits(), b = at(5, "trên trình") - 2, n = at(5, "Không cần") - 2, cnt = H.filter((h) => f >= h).length, tab = go(f, b, 8);
  return (
    <Win i={4} mode="light" title="Công cụ của riêng bạn">
      <div style={{ position: "absolute", inset: 0, background: "#EEF4F3", padding: 30, boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ height: 66, borderRadius: 33, background: "#fff", border: `4px solid ${blend("#DCE6E5", "#8E5BFF", tab * Math.exp(-Math.max(0, f - b - 20) / 20))}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 16, padding: "0 24px", fontSize: 28, fontWeight: 600, color: "#5D6B70" }}><svg viewBox="0 0 24 24" width={30} height={30} fill="none" stroke="#1FA34A" strokeWidth={2.4}><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3" /></svg>Trình duyệt: bảng đơn hàng</div>
        <div style={{ display: "flex", gap: 14, marginTop: 18 }}>{[["Tổng đơn", String(cnt), "#8E5BFF"], ["Đã giao", String(Math.min(1, cnt)), "#1FA34A"], ["Chờ", String(Math.max(0, cnt - 1)), "#D98A00"]].map(([k, v, c]) => <div key={k} style={{ flex: 1, height: 134, borderRadius: 24, background: "#fff", border: "2px solid #DCE6E5", padding: "14px 22px", boxSizing: "border-box" }}><div style={{ fontSize: 26, fontWeight: 600, color: "#5D6B70" }}>{k}</div><div style={{ fontSize: 64, fontWeight: 800, color: c, lineHeight: 1.1, letterSpacing: "-2px" }}>{v}</div></div>)}</div>
        <div style={{ marginTop: 18, height: 432, borderRadius: 26, background: "#fff", border: "2px solid #DCE6E5", padding: "6px 26px", boxSizing: "border-box" }}>{ORD.map(([id, who, what, st, c], i) => { const e = pop(f, H[i]); return <div key={id} style={{ height: 103, display: "flex", alignItems: "center", borderBottom: i < 3 ? "2px solid #EDF2F2" : "none", opacity: f >= H[i] ? 1 : 0, scale: String(0.9 + 0.1 * e), whiteSpace: "nowrap" }}><div style={{ width: 300 }}><div style={{ fontSize: 37, fontWeight: 700, letterSpacing: "-1px" }}>{who}</div><div style={{ fontSize: 24, fontWeight: 500, color: "#7A888D", fontFamily: MONO }}>{id}</div></div><div style={{ flex: 1, fontSize: 33, fontWeight: 500 }}>{what}</div><div style={{ borderRadius: 30, padding: "11px 22px", background: blend(c, "#FFFFFF", 0.85), color: c, fontSize: 29, fontWeight: 700 }}>{st}</div></div>; })}</div>
      </div>
      <Cursor x={track(f, [[a, [820]], [H[3], [760]], [b, [420]], [n + 16, [520]]])[0]} y={track(f, [[a, [720]], [H[3], [640]], [b, [66]], [n + 16, [210]]])[0]} hand press={f >= b && f < b + 4} /><Toast at={n} y={718} tone="ok">Không cần biết code (số liệu ví dụ)</Toast>
    </Win>
  );
};
export const crashAt = () => at(5, "chạy thử") + 7;
export const realAt = () => at(5, "dữ liệu") - 1;
export const Crash: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "nhưng nhớ") - 6, h = crashAt(), o = at(5, "rồi mới") + 1, r = realAt(), q = lerp(f, a, h), sq = Math.exp(-Math.max(0, f - h) / 3) * (f >= h ? 1 : 0), x = f < h ? mix(-2.9, 0.15, q * q) : f < r + 8 ? 0.15 - 0.55 * go(f, h, 9) : -0.4 + 0.75 * go(f, r + 8, 24, EASE_IO), roll = Math.pow(Math.max(0, f - r - 8), 1.5) * 0.03, wall = go(f, o + 2, 10, EASE_IO);
  return (
    <Win i={4} title="Chạy thử trước đã">
      <Stage3D shakes={[h, r]} tint={1} cam={[[a, [-2.8, 1.8, 7.4, -0.8, 1.0, 0]], [h, [-0.2, 1.9, 7.7, 0.1, 1.25, 0]], [r, [0.4, 2.1, 8.3, 0.1, 1.45, 0]], [r + 44, [1.4, 2.0, 7.9, 0.2, 1.45, 0]]]}>
        <RBox size={[14, 0.05, 2.2]} r={0.02} position={[0, -0.3, 0]}><Mat color="#3A454C" rough={0.9} /></RBox>{Array.from({ length: 9 }, (_, i) => <RBox key={i} size={[0.6, 0.02, 0.1]} r={0.005} position={[-4.5 + ((((i * 1.1 - roll) % 9.9) + 9.9) % 9.9), -0.26, 0.75]}><Mat color="#FFFFFF" glow={0.3} /></RBox>)}{f > r + 10 && Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[x - 1.4 - ((f * 0.3 + i * 0.5) % 2.6), 0 + rnd(i) * 0.9, (rnd(i + 5) - 0.5) * 0.8]}><boxGeometry args={[0.7, 0.025, 0.025]} /><meshBasicMaterial color="#D9C8FF" transparent opacity={0.8} /></mesh>)}
        <group position={[1.75, -0.28 - wall * 2.4, 0]} rotation={[0, 0, sq * 0.1]}>{Array.from({ length: 5 }, (_, j) => <RBox key={j} size={[0.5, 0.4, 1.7]} r={0.05} position={[0, 0.22 + j * 0.42, 0]}><Mat color={j % 2 ? "#FFFFFF" : "#FF5A62"} /></RBox>)}</group>
        <group position={[x, -0.27, 0]}><Kart color={COL[4]} spin={x * 3.3 + roll * 3.3} squeeze={sq}><group position={[-0.25, 0.42 + (f > o ? 0 : 0), 0]} rotation={[0, 1.0, -sq * 0.5]} scale={0.5}><Mascot color={f < r ? COL[0] : P.hero} happy={f > r} armLift={f >= h ? 0.95 : 0.5} hits={[h, r]} />{f < r && <group position={[0, 1.02, 0.63]}>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0.52, 0.42, -0.02]} rotation={[0, 0, (i * Math.PI) / 2]}><circleGeometry args={[0.16, 20, 0, Math.PI / 2]} /><meshBasicMaterial color={i % 2 ? "#FFFFFF" : "#10181B"} /></mesh>)}</group>}</group></Kart></group>
        {f < r && <Tag at={a + 6} text="Dữ liệu thử" bg={COL[0]} p={[Math.max(-0.9, x) + 0.05, 2.25, 0.2]} h={0.44} w={2.35} />}<Tag at={r} text="Dữ liệu thật" bg={C.ok} p={[0, 2.45, 0.2]} h={0.48} w={2.75} />{f > o && f < r + 30 && <group position={[1.6, 2.7, 0]} scale={pop(f, o)}><Mark ok scale={0.9} r={0.11} /></group>}
        <Sparks at={h} from={[1.4, 0.5, 0.4]} n={44} /><Dust at={h} /><Sparks at={r} from={[0, 2.4, 0.3]} n={22} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

// ───────── 6. Nhiều agent ─────────
export const jobHits = () => [at(6, "tìm tài") - 1, at(6, "xử lý") - 1, at(6, "soát lại.") - 1];
export const Trio: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "một đứa") - 6, H = jobHits(), X = [-2.3, 0, 2.3], j = H.filter((h) => f >= h).length - 1, st = H[2] + 7, press = f > st ? Math.exp(-((f - st) % 14) / 4) : 0;
  return (
    <Win i={5} title="Mỗi đứa một việc">
      <Stage3D shakes={[...H, st]} cam={[[a, [-3.6, 1.8, 6.3, -2.2, 1.3, 0]], [H[0] + 20, [-2.0, 1.8, 6.0, -2.2, 1.3, 0]], [H[1], [-0.2, 1.8, 6.1, 0, 1.3, 0]], [H[1] + 24, [0.4, 1.8, 6.0, 0, 1.3, 0]], [H[2], [2.2, 1.8, 6.2, 2.3, 1.3, 0]], [H[2] + 20, [0, 2.6, 11.6, 0, 1.3, 0]]]}>
        {X.map((x, i) => <group key={x} position={[x, -0.3, 0]}><mesh position={[0, 0.06, 0]} receiveShadow><cylinderGeometry args={[1.08, 1.14, 0.12, 50]} /><Mat color={blend("#2B353B", [COL[1], COL[0], COL[2]][i], j === i || f > H[2] + 14 ? 0.55 : 0.12)} /></mesh><RBox size={[1.7, 0.1, 0.62]} r={0.04} position={[0, 0.66, 0.55]}><Mat color="#C98F55" /></RBox>{[-0.7, 0.7].map((q) => <Beam key={q} a={[q, 0.1, 0.55]} b={[q, 0.62, 0.55]} color="#8A6242" r={0.05} />)}<group position={[-0.15, 0.12, -0.3]} scale={0.72}><Mascot color={[COL[1], COL[0], COL[2]][i]} armLift={0.5 + 0.35 * Math.sin(f / 3 + i)} happy={f > H[2] + 14} hits={[H[i]]} blinks={[a + 9 + i * 13]} /></group></group>)}
        {[0, 1, 2, 3].map((i) => <RBox key={i} size={[0.3, 0.62, 0.08]} r={0.02} position={[X[0] - 0.6 + i * 0.34, 0.74, 0.45]} rotation={[0.12, 0, (i - 1.5) * 0.06]}><Mat color={["#FFFFFF", COL[0], "#FFFFFF", COL[3]][i]} /></RBox>)}<Magnifier r={0.32} position={[X[0] + Math.sin(f / 5) * 0.5, 0.85, 1.0]} />
        {[0.5, 0.85, 0.65, 1.15, 1.45].map((h, i) => { const k = go(f, H[1] + i * 3, 9); return <RBox key={i} size={[0.2, 0.05 + h * 0.62 * k, 0.2]} r={0.02} position={[X[1] + 0.05 + i * 0.25 - 0.6, 0.44 + (h * 0.62 * k) / 2, 0.8]}><Mat color={[COL[1], COL[2], COL[3], COL[4], COL[5]][i]} glow={0.15} /></RBox>; })}
        <RBox size={[0.85, 0.03, 0.55]} r={0.01} position={[X[2], 0.44, 0.58]}><Mat color="#FFFFFF" /></RBox><group position={[X[2], 0.62 + (1 - press) * 0.35, 0.62]} scale={0.62}><Stamp /></group>
        {["Tìm tài liệu", "Xử lý số liệu", "Soát lại"].map((t, i) => <Tag key={t} at={H[i]} text={t} bg={[COL[1], COL[0], COL[2]][i]} p={[X[i], 1.98, 0.1]} h={0.36} w={2.1} />)}{H.map((h, i) => <Sparks key={h} at={h} from={[X[i], 1.3, 0.8]} n={14} />)}
      </Stage3D>
    </Win>
  );
};
export const drainAt = () => at(6, "tốn hạn") - 2;
export const Drain: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Nhanh hơn,") - 5, h = drainAt(), lv = 0.95 - 0.12 * lerp(f, a, h) - 0.68 * go(f, h, 42, EASE_IO), M: V3[] = [[-1.15, 0.2, 0.05], [-0.68, 0.2, 1.28], [1.06, 0.2, 0.84]];
  return (
    <Win i={5} title="Hạn mức dùng">
      <Stage3D shakes={[a + 4, h]} cam={[[a, [-1.4, 2.6, 7.6, 0, 1.4, 0]], [h, [0.2, 2.4, 8.2, 0, 1.5, 0]], [h + 44, [1.1, 2.2, 7.7, 0, 1.45, 0]]]}>
        <group position={[0, -0.3, -0.5]}><DrinkTank level={lv} color={lv < 0.45 ? "#FF7A4D" : "#4FD0F0"} mouths={M.map((m): V3 => [m[0], m[1] + 0.3, m[2] + 0.5])} /></group>
        {([[-1.55, -0.1, 1.15, COL[1]], [-0.95, 1.0, 0.75, COL[0]], [1.35, 0.6, -0.9, COL[2]]] as [number, number, number, string][]).map(([x, z, ry, c], i) => <Guy key={i} x={x} z={z} ry={ry} s={0.56} color={c} armLift={0.4 + 0.3 * Math.abs(Math.sin(f / 2.5 + i))} happy={f < h} hits={[a + 4 + i * 2]} />)}
        {f < h && <Tag at={a + 4} text="Nhanh hơn" bg={C.ok} p={[0, 2.95, 0]} h={0.44} w={2.2} />}<Tag at={h} text="Tốn hạn mức hơn" bg="#FF7A4D" p={[0, 2.95, 0]} h={0.44} w={3.1} />
      </Stage3D>
    </Win>
  );
};

// ───────── 7. Đóng gói skill ─────────
export const feedHits = () => [at(7, "mẫu báo") + 8, at(7, "cách bạn") + 8];
export const boxAt = () => at(7, "thành skill,") + 1;
export const Pack: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "Đưa cho") - 5, H = feedHits(), w = at(7, "nhờ nó") - 2, b = boxAt(), out = go(f, b - 6, 10);
  return (
    <Win i={6} title="Máy đóng gói skill">
      <Stage3D shakes={[...H, b]} cam={[[a, [-1.6, 2.5, 7.9, -0.3, 1.5, 0]], [H[1], [-0.2, 2.4, 8.3, 0, 1.5, 0]], [b, [0.6, 2.0, 8.0, 0.2, 1.2, 0]], [b + 34, [1.1, 1.9, 7.9, 0.2, 1.1, 0]]]}>
        <group position={[-0.25, -0.28, -0.35]}><Packer color={COL[6]} work={f > H[0] ? (f < b ? 1 : 0.2) : 0.1} text="Claude" /></group>
        {["Mẫu báo cáo", "Cách bạn làm"].map((t, i) => { const q = lerp(f, H[i] - 16, H[i]); return f > H[i] - 16 && q < 1 && <group key={t} position={hop([-1.5, 1.2, 1.0], [-0.25, 1.75, -0.35], q, 1.35)} rotation={[q * 0.7, 0, (1 - q) * 0.25]} scale={Math.min(1, q * 4) * (1 - q * 0.4)}><RBox size={[1.3, 1.05, 0.07]} r={0.025}><Mat color={i ? COL[0] : "#FFFFFF"} /></RBox><Txt text={t} h={0.25} color="#10181B" position={[0, 0.25, 0.04]} />{[0, 1].map((j) => <RBox key={j} size={[0.95 - j * 0.3, 0.07, 0.02]} r={0.005} position={[-0.05 - j * 0.12, -0.05 - j * 0.2, 0.045]}><Mat color="#9AA7AD" /></RBox>)}</group>; })}
        <RBox size={[2.4, 0.2, 1.05]} r={0.06} position={[1.7, -0.1, -0.3]}><Mat color="#20262B" /></RBox>{f > b - 6 && <group position={[mix(0.5, 1.45, out), 0.45, -0.2 + 0.25 * out]} rotation={[0, -0.25, 0]} scale={0.6 + 0.4 * out + 0.2 * Math.exp(-Math.max(0, f - b) / 4)}><RBox size={[1.15, 0.9, 0.9]} r={0.07}><Mat color={COL[0]} glow={0.15} /></RBox><RBox size={[0.18, 0.92, 0.92]} r={0.02}><Mat color="#FFFFFF" /></RBox><Txt text="SKILL" h={0.34} color="#10181B" position={[0, 0, 0.475]} /></group>}
        <Guy x={-1.45} z={1.0} s={0.52} armLift={0.9} color={COL[6]} hits={H} happy={f > b} blinks={[a + 18, w]} /><Sparks at={H[0]} from={[-0.25, 2.1, 0]} n={14} /><Sparks at={H[1]} from={[-0.25, 2.1, 0]} n={14} /><Sparks at={b} from={[1.4, 0.8, 0.3]} n={36} color="#FFE9A8" />
      </Stage3D>
    </Win>
  );
};
export const pushAt = () => at(7, "gọi ra") - 1;
export const domHits = () => Array.from({ length: 5 }, (_, i) => pushAt() + 5 + i * 5);
export const Chain: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "lần sau") - 5, p = pushAt(), H = domHits(), e = H[4] + 7;
  return (
    <Win i={6} title="Gọi ra là chạy đúng quy trình">
      <Stage3D shakes={[p, e]} cam={[[a, [-3.7, 2.1, 6.9, -0.8, 0.75, 0]], [p + 6, [-3.3, 2.3, 7.6, -0.3, 0.85, 0]], [e, [-1.5, 2.4, 8.9, 0.05, 1.05, 0]], [e + 36, [-0.5, 2.2, 8.5, 0.1, 1.05, 0]]]}>
        <RBox size={[5.4, 0.12, 1.25]} r={0.05} position={[0.15, -0.28, 0]}><Mat color="#33434C" /></RBox><group position={[-1.75, -0.24, 0.15]} scale={0.85}><BigButton press={f > p ? Math.max(0.35, Math.exp(-(f - p) / 8)) : 0} text="Gọi skill" /></group>
        <group position={[-1.75, f < p ? 0.25 + fall(f, p, 1.7, 9) : 0.2 + Math.abs(Math.sin((f - p) / 6)) * 0.35 * Math.exp(-(f - p) / 30), 0.15]} rotation={[0, 0.3, 0]} scale={0.46}><Mascot color={COL[6]} armLift={0.9} hits={[p]} happy /></group>
        {H.map((h, i) => <Domino key={h} position={[-0.85 + i * 0.52, -0.22, 0]} text={String(i + 1)} color={COL[i]} k={go(f, h, 6, (t) => t * t)} />)}
        {f > e - 6 && <group position={[1.95, 1.05 + (1 - pop(f, e)) * -0.8, -0.4]} rotation={[0, -0.25, 0]} scale={pop(f, e - 3)}><Panel k="rep" w={1.55} h={2.0} frame={C.ok} draw={(c: Ctx, w, h) => { c.fillStyle = "#FBFEFC"; c.fillRect(0, 0, w, h); put(c, "Báo cáo", w / 2, 52, 56, "#10181B", "center", 800); [90, 150, 120, 190].forEach((b, i) => { c.fillStyle = [COL[1], COL[2], COL[3], COL[5]][i]; c.fillRect(36 + i * 62, 320 - b, 44, b); }); c.fillStyle = "#C4CED1"; c.fillRect(36, 342, 236, 14); }} /><Mark ok position={[0.6, -0.85, 0.25]} scale={0.75} /></group>}<Sparks at={p} from={[-1.7, 0.4, 0.3]} n={16} color="#FF9BA1" /><Sparks at={e} from={[1.9, 1.4, 0]} n={30} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

// ───────── 8. Từng nấc một ─────────
const HOLD: [number, number][] = [[-1.25, -1.15], [-0.35, -0.75], [0.55, -0.95], [1.25, -0.2], [0.35, 0.2], [-0.65, 0.45], [0.2, 1.2]];
export const slipAt = () => at(8, "lên đỉnh.") - 2;
export const stepAt = () => at(8, "nấc kế") - 2;
export const Climb: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "Không cần") - 6, j = at(8, "một phát") - 2, h = slipAt(), l = h + 13, u = at(8, "Đang ở") - 2, s = stepAt(), W: V3 = [0, 1.55, -0.6], P3 = (i: number): V3 => [W[0] + HOLD[i][0], W[1] + HOLD[i][1] - 0.02, 0.1], G0: V3 = [-1.2, -0.12, 0.9];
  const m: V3 = f < j ? G0 : f < h ? hop(G0, [0.2, 2.35, 0.3], lerp(f, j, h), 0.5) : f < l ? [0.2 + lerp(f, h, l) * -1.15, 2.35 - Math.pow(lerp(f, h, l), 2) * 2.4, mix(0.3, 0.9, lerp(f, h, l))] : f < u ? [-0.95, -0.05, 0.9] : f < u + 10 ? hop([-0.95, -0.05, 0.9], P3(2), lerp(f, u, u + 10), 0.6) : hop(P3(2), P3(3), lerp(f, s - 4, s + 6), 0.55);
  return (
    <Win title="Từng nấc một">
      <Stage3D shakes={[l, u + 10, s + 6]} cam={[[a, [-1.5, 1.6, 7.9, 0, 1.3, 0]], [h, [0.3, 2.2, 8.0, 0, 1.75, 0]], [l, [0.2, 1.9, 8.3, 0, 1.45, 0]], [s + 6, [0.8, 1.9, 7.6, 0.25, 1.35, 0]], [s + 40, [-0.3, 1.9, 7.2, 0.25, 1.35, 0]]]}>
        <ClimbWall position={W} w={4.1} h={3.6} holds={HOLD.map((p, i) => ({ at: p, color: COL[i], on: f > s ? (i === 3 ? 1 : i < 3 ? 0.5 : 0) : f > u + 8 ? (i < 3 ? 0.5 : 0) : 0.3 }))} /><RBox size={[3.6, 0.24, 1.3]} r={0.1} position={[-0.1, -0.2, 0.75]}><Mat color="#FF5A62" /></RBox>
        <group position={m} rotation={[0, f < u ? 0.3 : 0, f > h && f < l ? (f - h) * 0.22 : f >= l && f < u ? 0 : 0]} scale={0.48}><Mascot armLift={f > j && f < l ? 1 : 0.6} hits={[l, u + 10, s + 6]} happy={f > s} blinks={[a + 9, l + 6, l + 14]} /></group>
        {f < u && <Tag at={h} text="Đừng nhảy cóc" bg="#FF5A62" p={[0.75, 0.5, 1.0]} h={0.34} w={2.15} r={0.03} />}<Tag at={s} text="Nấc kế tiếp" bg={COL[3]} p={[0.15, 0.2, 1.2]} h={0.42} w={2.3} /><Dust at={l} /><Sparks at={s + 6} from={[1.25, 1.5, 0.3]} n={30} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};

export const keyHits = () => [at(9, "Lưu video") + 3, at(9, "follow") + 3, at(9, "bình luận") + 3, at(9, "và chia") + 5];
/** Bảy nấc dưới cửa sổ ở cuối video. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1362, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 3, 9); return <div key={it.name} style={{ height: 70, borderRadius: 35, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 13, padding: "0 24px 0 9px", fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: "-0.8px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap", boxSizing: "border-box" }}><div style={{ width: 50, height: 50, borderRadius: 25, background: it.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 29, flexShrink: 0 }}>{i + 1}</div>{it.name}</div>; })}</div>;
};
