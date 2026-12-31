import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, L, P, SANS } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { CheckDot, Cursor, Toast, Window } from "../../components/Window";
import { Dust, Podium, RBox, Mat, Sparks, Stage3D } from "../../three/Stage3D";
import { Mascot } from "../../three/Props";
import { Beam, Block, fall, Txt, V3 } from "../../three/Kit";
import { Book, Contrib, Door, GradCap, HardHat, hop, Ice, MiniUser, Panel, PaperPlane, put, Rack } from "../../three/KitWork";

// ───────── 5 repo ─────────
const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
export const ITEMS = [
  { name: "Developer Roadmap", repo: "nilbuild/developer-roadmap", color: "#FFC542", d: "M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 6h7.500a3 3 0 0 1 0 6h-7a3 3 0 0 0 0 6H16" },
  { name: "Project Based Learning", repo: "practical-tutorials/project-based-learning", color: "#FF8A4C", d: "M3.500 5h17v14h-17zM3.500 9h17M8 12.300l2.300 1.900L8 16.100M13 16.100h3.500" },
  { name: "Coding Interview University", repo: "jwasham/coding-interview-university", color: "#B48CFF", d: "M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 7v3.500M6 16v-2.500a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V16" },
  { name: "System Design Primer", repo: "donnemartin/system-design-primer", color: "#4C9BFF", d: "M4 4h16v6.500H4zM4 13.500h16V20H4zM7.500 7.250h.01M7.500 16.750h.01M11 7.250h5.500M11 16.750h5.500" },
  { name: "Simplify: New Grad, Internships", repo: "SimplifyJobs/New-Grad-Positions", color: "#2FD08F", d: "M3.500 8h17v11.500h-17zM9 8V5h6v3M3.500 13h17M12 11.800v2.400" },
].map((x) => ({ ...x, icon: ico(x.d, x.color) }));
const COL = ITEMS.map((x) => x.color);
const Dot: React.FC = () => <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />;
/** Cửa sổ: có `i` thì thanh trên là địa chỉ repo để người xem tìm được. */
const Win: React.FC<{ i?: number; title?: string; mode?: "dark" | "light"; children: React.ReactNode }> = ({ i, title, mode = "dark", children }) => <Window mode={mode} icon={<Dot />} title={title} url={i === undefined ? undefined : ITEMS[i].repo}>{children}</Window>;
const HOOK = "Học code để đi làm";
const lerp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));

// ───────── 0. Mở đầu ─────────
export const doorAt = () => at(0, "đi xin việc") - 3;
export const Shaky: React.FC = () => {
  const f = useCurrentFrame(), d = doorAt(), run = at(0, "vẫn run"), bk = ["HTML", "CSS", "JS", "Java", "SQL", "Git"], D = [-4, 1, 6, 12, 18, 24];
  const amp = f > d ? 0.02 + 0.035 * go(f, run - 4, 8) : 0.004, j = Math.sin(f * 2.3) * amp;
  return (
    <Win title={HOOK}>
      <Stage3D shakes={[...D.slice(1), d]} cam={[[0, [1.2, 2.3, 7.0, 0.3, 1.9, 0]], [d - 4, [0.5, 2.6, 8.2, 0.3, 1.95, 0]], [d + 8, [-1.2, 2.5, 9.0, 0.35, 1.95, -0.6]], [d + 45, [-1.7, 2.3, 7.8, 0.2, 1.9, -0.4]]]}>
        <Door sign="PHỎNG VẤN" open={go(f, d, 12)} position={[1.55, -0.32, -2.1]} rotation={[0, -0.25, 0]} scale={1.2} />
        <group position={[-0.45 + j, -0.3, 0.2]} rotation={[0, f > d ? 0.3 : 0.05, 0]}>
          <Mascot hits={D} blinks={[D[5] + 8, d + 8, d + 20, run + 6]} armLift={0.6 + j * 4}>
            {bk.map((b, i) => { const wob = Math.sin(f * 0.32 + i * 0.35) * (0.006 + 0.012 * go(f, d, 20)) * i * i; const g = i > 2 ? Math.max(0, f - run - 4 - (5 - i) * 2) : 0, s = i % 2 ? 1 : -1; return f > D[i] - 9 && <group key={b} position={[wob + s * g * 0.09, i * 0.33 + fall(f, D[i], 3, 7) + g * 0.03 - g * g * 0.012, g * 0.05]} rotation={[g * 0.06, (rnd(i) - 0.5) * 0.4, -s * g * 0.1 + wob * 0.3]}><Book text={b} color={[P.gear, "#F4F4F2", P.accent, "#B48CFF", "#2FD08F", "#FF7AA8"][i]} /></group>; })}
          </Mascot>
        </group>
        <Sparks at={d} from={[1.4, 1.5, -1.4]} n={20} />
      </Stage3D>
    </Win>
  );
};

const cvDraw = (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); c.fillStyle = "#D5DBDC"; c.beginPath(); c.arc(92, 96, 52, 0, 7); c.fill(); put(c, "CV", 180, 96, 92, "#10181B", "left", 800);
  ["Kinh nghiệm", "Dự án", "Kỹ năng"].forEach((t, i) => { const y = 200 + i * 142; put(c, t, 42, y, 34, "#54626A", "left"); c.strokeStyle = "#BCC6C9"; c.lineWidth = 4; c.setLineDash([14, 12]); c.strokeRect(42, y + 28, w - 84, 72); });
};
export const EmptyCV: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "hồ sơ") - 5, t = f - a;
  return (
    <Win title="CV của bạn">
      <Stage3D shakes={[a + 8]} cam={[[a, [-0.8, 1.9, 6.9, -0.1, 1.55, 0]], [a + 42, [0.6, 1.8, 7.9, -0.15, 1.45, 0]]]}>
        <Podium pulseAt={a + 8} /><Dust at={a + 8} />
        <Panel k="cv0" w={2.1} h={3.05} draw={cvDraw} frame="#E3E7E7" position={[0.55, 1.6 + fall(f, a + 8, 3.2, 9), -0.2]} rotation={[0, -0.12, 0]} />
        <group position={[-1.25, 0, 0.7]} rotation={[0, 0.65, 0]} scale={0.72}><Mascot hits={[a + 8]} blinks={[a + 16, a + 26]} armLift={0} /></group>
        <group position={[2.6 - t * 0.13, 0.12 + Math.abs(Math.sin(t / 5)) * 0.5, 1.5]} rotation={[0, 0, t * 0.22]}>{Array.from({ length: 9 }, (_, i) => <mesh key={i} rotation={[i * 0.7, i * 1.1, i * 0.4]}><torusGeometry args={[0.3 - (i % 3) * 0.04, 0.014, 6, 24]} /><Mat color="#C79A5B" rough={0.9} /></mesh>)}</group>
      </Stage3D>
    </Win>
  );
};

const node = (c: CanvasRenderingContext2D, x: number, y: number, t: string, col: string, r = 44) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); put(c, t, x, y + 3, r, "#fff"); };
const line = (c: CanvasRenderingContext2D, p: number[]) => { c.strokeStyle = "#7B8A91"; c.lineWidth = 7; c.setLineDash([]); c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
const quizDraw = (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = "#F7F9F8"; c.fillRect(0, 0, w, h); put(c, "Đảo ngược cây nhị phân", w / 2, 66, 54);
  const N = [[w / 2, 180], [w * 0.3, 300], [w * 0.7, 300], [w * 0.18, 430], [w * 0.4, 430], [w * 0.6, 430], [w * 0.82, 430]];
  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => line(c, [...N[a], ...N[b]])); N.forEach(([x, y], i) => node(c, x, y, String([4, 2, 7, 1, 3, 6, 9][i]), i ? "#2F6F86" : "#E8642A"));
};
const Stand: React.FC<{ k: string; draw: typeof quizDraw }> = ({ k, draw }) => <group position={[0, -0.32, -1.5]}>{[-1.75, 1.75].map((x) => <mesh key={x} position={[x, 1.5, -0.1]} castShadow><cylinderGeometry args={[0.055, 0.055, 3, 16]} /><Mat color="#AEB6BD" metal={0.8} rough={0.3} /></mesh>)}<Panel k={k} w={4.2} h={2.6} draw={draw} frame="#C9D0D3" position={[0, 2.5, 0]} /></group>;
export const freezeAt = () => at(0, "đứng hình") + 1;
export const Freeze: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "phỏng vấn thì") - 5, z = freezeAt();
  return (
    <Win title="Phòng phỏng vấn">
      <Stage3D shakes={[z]} env={0.55} cam={[[a, [1.2, 2.2, 8.6, 0, 1.75, -0.6]], [z, [0.5, 1.9, 7.6, 0, 1.55, -0.4]], [z + 34, [-0.8, 1.9, 6.7, 0, 1.5, -0.3]]]}>
        <Stand k="quiz" draw={quizDraw} />
        <group position={[0, -0.3, 0.9]} scale={0.78}><Mascot hits={f < z ? [a + 4] : []} blinks={[a + 9]} armLift={f < z ? 0.3 + 0.3 * Math.sin(f / 2) : 0.75} /><Ice grow={go(f, z - 5, 7)} /></group>
        <Sparks at={z} from={[0, 1.0, 1.6]} n={34} color="#DDF6FF" /><Dust at={z} />
      </Stage3D>
    </Win>
  );
};

const phoneDraw = (c: CanvasRenderingContext2D, w: number, h: number) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0B3A45"); g.addColorStop(1, "#07161B"); c.fillStyle = g; c.fillRect(0, 0, w, h); put(c, "0", w / 2, h * 0.38, 210, "#fff"); put(c, "cuộc gọi", w / 2, h * 0.64, 58, "#BFD6DB", "center", 600); };
export const Silence: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "gửi CV") - 5, no = at(0, "chẳng ai") - 3;
  return (
    <Win title="Hộp thư đi">
      <Stage3D shakes={[no + 6]} cam={[[a, [-2.2, 2.2, 7.6, -0.1, 1.4, 0]], [no - 4, [-1.6, 2.3, 8.0, 0.1, 1.6, 0]], [no + 8, [0.4, 2.0, 7.8, -0.05, 1.4, 0]], [no + 40, [0.9, 1.9, 7.1, 0, 1.35, 0]]]}>
        <group position={[-1.15, -0.3, 0.4]} rotation={[0, f < no ? 0.9 : 0.55, 0]} scale={0.86}><Mascot armLift={f < no ? 0.35 + 0.55 * Math.abs(Math.sin((f - a) * 0.42)) : -0.1} blinks={[no + 14, no + 26]} /></group>
        {Array.from({ length: 9 }, (_, i) => { const t = (f - a + 4 - i * 4) / 30; if (t < 0 || t > 1) return null; return <PaperPlane key={i} position={[mix(-0.5, 2.6 + rnd(i) * 1.8, t), 1.0 + Math.sin(t * 2.4) * (1.3 + rnd(i + 2) * 0.9), mix(0.9, -7, t)]} rotation={[-0.5 + t * 0.7, Math.PI - 0.4 - rnd(i) * 0.3, Math.sin(f / 5 + i) * 0.3]} scale={1.05} />; })}
        <group position={[1.05, 1.3 + fall(f, no + 6, 4, 9), 0]} rotation={[0, -0.22, 0]}><Panel k="ph0" w={1.45} h={2.8} draw={phoneDraw} frame="#D8DDE0" d={0.2} pad={0.09} /></group><Dust at={no + 6} r={0.9} />
      </Stage3D>
    </Win>
  );
};

const TOPICS = ["React", "Java", "AI", "Go", "C++", "PHP"], PAD: V3[] = TOPICS.map((_, i) => [Math.cos(i * 1.047 + 0.5) * 2.35, -0.3, Math.sin(i * 1.047 + 0.5) * 2.0]);
export const badHit = () => at(0, "không phải") + 2;
export const Scatter: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Nhiều khi") - 5, b = badHit(), k = at(0, "mà là học") - 2, some = at(0, "mỗi nơi"), order = [0, 3, 1, 4, 2, 5], STEP = 10;
  const n = Math.floor((f - k) / STEP), u = ((f - k) % STEP) / STEP, pt = (i: number): V3 => (i < 0 ? [0, -0.3, 0] : [PAD[order[i % 6]][0] * 0.98, 0.12, PAD[order[i % 6]][2]]);
  const pos: V3 = f < k ? [0, -0.3, 0] : hop(pt(n - 1), pt(n), u * 1.25, 0.9), g = Math.max(0, f - b - 5);
  return (
    <Win title={HOOK}>
      <Stage3D shakes={[b]} cam={[[a, [1.0, 1.8, 6.4, 0, 1.35, 0]], [k - 5, [0.3, 1.9, 6.0, 0, 1.3, 0]], [k + 14, [-0.6, 4.7, 9.4, 0, 0.25, 0]], [some + 24, [0.7, 5.0, 9.0, 0, 0.2, 0]]]}>
        <group position={pos} rotation={[0, f < k ? 0.1 : Math.sin(f / 3) * 0.7, 0]} scale={mix(0.95, 0.62, go(f, k - 6, 12))}><Mascot hits={[b]} armLift={f > b && f < k ? 0.9 : 0.45} blinks={[a + 4]} run={f > k ? 1 : 0} />
          {f < k + 4 && <group position={[g * 0.16, 2.0 + fall(f, b, 3, 7) + g * 0.12 - g * g * 0.009, 0]} rotation={[0, 0, -g * 0.13]}><Block text="KÉM" bg="#FF5A62" size={[1.7, 0.72, 0.7]} /></group>}</group>
        <Sparks at={b + 5} from={[0, 1.8, 0.4]} n={16} />
        {TOPICS.map((t, i) => { const s = pop(f, k - 8 + i * 2), w = order.indexOf(i), hit = k + w * STEP + 8, fill = f > hit ? 0.1 + rnd(i) * 0.1 : 0; return f > k - 8 && <group key={t} position={PAD[i]} scale={s}><mesh receiveShadow position={[0, 0.02, 0]}><cylinderGeometry args={[0.78, 0.82, 0.12, 48]} /><Mat color={blend("#20282D", [...COL, "#FF7AA8"][i], f > hit ? 0.5 : 0.15)} /></mesh><group position={[0, 0.3, 0.86]}><Block text={t} bg={[...COL, "#FF7AA8"][i]} size={[1.15, 0.42, 0.2]} />
          <mesh position={[0, -0.32, 0.05]}><planeGeometry args={[1.15, 0.13]} /><meshBasicMaterial color="#38434A" /></mesh><mesh position={[-0.575 + 0.575 * fill, -0.32, 0.06]}><planeGeometry args={[1.15 * fill + 0.001, 0.13]} /><meshBasicMaterial color="#fff" toneMapped={false} /></mesh></group></group>; })}
      </Stage3D>
      <Toast at={some} y={40}>Mỗi thứ biết khoảng 10%</Toast>
    </Win>
  );
};

export const Lost: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "không biết") - 5, q = at(0, "tiếp theo") - 2, on = 0.35 + 0.3 * Math.sin(f / 2.5);
  return (
    <Win title={HOOK}>
      <Stage3D floor={false} cam={[[a, [-3.0, 2.6, 8.6, -0.9, 0.7, 0]], [q, [-1.8, 2.5, 8.8, -0.3, 0.9, 0]], [q + 30, [-0.9, 2.3, 8.2, -0.15, 0.95, 0]]]}>
        {[-3.9, -2.4, -0.9].map((x, i) => <RBox key={x} size={[1.25, 0.34, 1.25]} r={0.08} position={[x, -0.2 + Math.sin(f / 12 + i) * 0.03, 0]}><Mat color={i === 2 ? P.hero : "#56636B"} rough={0.5} /></RBox>)}
        {[-1.65, -3.15].map((x) => <Beam key={x} a={[x - 0.1, -0.2, 0]} b={[x + 0.12, -0.2, 0]} color="#8FA0A8" r={0.05} />)}
        <group position={[-0.9, 0, 0]} rotation={[0, track(f, [[a, [0.2]], [a + 14, [1.0]], [q + 10, [0.5]], [q + 26, [1.1]]])[0], -0.1 * go(f, q, 14)]} scale={0.8}><Mascot blinks={[a + 8, q + 12]} armLift={0.5 + 0.3 * Math.sin(f / 2.6)} /></group>
        {f > q - 4 && <group position={[1.35, 0, 0]} scale={pop(f, q - 4)}><mesh position={[0, -0.2, 0]}><boxGeometry args={[1.25, 0.34, 1.25, 3, 1, 3]} /><meshBasicMaterial color={P.accent} wireframe transparent opacity={on + 0.2} toneMapped={false} /></mesh><Txt text="?" h={1.9} color={P.accent} position={[0, 1.15 + Math.sin(f / 7) * 0.08, 0]} rotation={[0, -0.12, 0]} /></group>}
      </Stage3D>
    </Win>
  );
};

const JUMBLE = [3, 1, 4, 0, 2]; // chỗ đứng ban đầu của repo i
export const pathDrops = () => [0, 1, 2, 3, 4].map((i) => at(0, "Có 5") + i * 5);
export const Path: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Có 5") - 5, D = pathDrops(), so = at(0, "đi đúng") - 2, clear = at(0, "thì thành"), go1 = at(0, "từ lúc chọn") - 12, end = at(0, "nộp đơn") + 4;
  const st = (i: number): V3 => [(i - 2) * 1.32 - 0.5, i * 0.44, -i * 0.25], step = (end - go1) / 5, top = (i: number): V3 => { const p = st(i); return i > 4 ? [p[0] + 0.1, 4 * 0.44 + 0.72, p[2] - 0.2] : [p[0], p[1] + 0.72, p[2]]; };
  const n = Math.min(4, Math.floor((f - go1) / step)), m: V3 = f < go1 ? [st(0)[0] - 0.05, 0.72 + fall(f, clear + 8, 4, 10), 0] : hop(top(n), top(n + 1), ((f - go1) / step - n) * 1.2, 0.55);
  return (
    <Win title="Lộ trình 5 repo">
      <Stage3D shakes={[...D, clear + 8]} cam={[[a, [-0.8, 2.4, 9.6, 0, 0.7, 0]], [so, [0.3, 2.8, 10.6, 0, 0.8, 0]], [clear + 6, [-1.6, 3.0, 13.4, 0.25, 1.6, 0]], [go1 + 6, [-1.4, 2.9, 12.6, 0.25, 1.6, 0]], [end + 6, [0.5, 3.2, 11.4, 0.9, 1.9, -0.6]], [end + 24, [0.7, 3.2, 10.8, 1.0, 1.95, -0.6]]]}>
        {COL.map((c, i) => { const t = lerp(f, so + i * 3, so + i * 3 + 16), p = hop([(JUMBLE[i] - 2) * 1.32, fall(f, D[i], 4, 8), 0.4], st(i), t, 1.4 + 0.25 * i), lit = f > clear + i * 3; return f > D[i] - 8 && <group key={i} position={p} rotation={[0, (1 - EASE_IO(t)) * [0.5, -0.4, 0.3, -0.6, 0.2][i], 0]}><Block text={String(i + 1)} bg={c} size={[1.16, 1.0, 1.1]} h={0.8} glow={lit ? 0.32 : 0.08} position={[0, 0.2, 0]} />{t >= 1 && <mesh position={[0, -0.32 + (0.02 - p[1]) / 2 , 0]}><boxGeometry args={[1.0, Math.max(0.01, p[1] + 0.02), 0.95]} /><Mat color="#20292E" /></mesh>}</group>; })}
        {D.map((d, i) => <Dust key={d} at={d} n={7} r={0.5} />)}
        <Door sign="NỘP ĐƠN" open={go(f, end - 10, 12)} position={[3.55, 1.96, -1.5]} rotation={[0, -0.28, 0]} scale={0.8 * go(f, clear, 12)} />
        {f > clear && <RBox size={[2.2, 0.2, 1.6]} r={0.06} position={[3.4, 1.84, -1.1]}><Mat color="#2B363C" /></RBox>}
        {f > clear - 4 && <group position={m} rotation={[0, 0.5, 0]} scale={0.52}><Mascot hits={[clear + 8, ...[1, 2, 3, 4, 5].map((k) => Math.round(go1 + k * step - 2))]} armLift={0.7} happy={f > go1} /></group>}
        <Sparks at={end - 2} from={[3.2, 3.0, -0.9]} n={30} />
      </Stage3D>
    </Win>
  );
};

// ───────── 1. Developer Roadmap ─────────
const mapDraw = (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = "#FFF6DF"; c.fillRect(0, 0, w, h); c.strokeStyle = "#EAD9AE"; c.lineWidth = 3; for (let x = 40; x < w; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 40; y < h; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  put(c, "Developer Roadmap", w / 2, 74, 58);
  const X = [w * 0.5, w * 0.27, w * 0.73, w * 0.5, w * 0.27, w * 0.73], Y = [175, 285, 285, 395, 500, 500];
  c.lineWidth = 9; c.strokeStyle = "#1E7F96"; [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]].forEach(([a, b]) => { c.beginPath(); c.moveTo(X[a], Y[a]); c.lineTo(X[b], Y[b]); c.stroke(); });
  X.forEach((x, i) => { c.fillStyle = i % 3 === 0 ? "#FFC542" : "#FFFFFF"; c.strokeStyle = "#10181B"; c.lineWidth = 6; c.beginPath(); c.roundRect(x - 105, Y[i] - 34, 210, 68, 16); c.fill(); c.stroke(); c.fillStyle = "#8B9AA0"; c.fillRect(x - 62, Y[i] - 7, 124, 14); });
};
export const mapHit = () => at(1, "Developer") - 1;
export const MapDrop: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Đầu tiên") - 6, h = mapHit(), o = go(f, h + 3, 16), H = 2.85, y0 = 3.35;
  return (
    <Win i={0}>
      <Stage3D shakes={[h]} cam={[[a, [-1.8, 2.2, 7.6, 0, 1.6, 0]], [h, [-0.6, 2.2, 8.6, 0.1, 1.75, 0]], [h + 46, [1.0, 2.0, 7.9, 0.15, 1.75, 0]]]}>
        <Podium pulseAt={h} />
        <group position={[0.5, fall(f, h, 3.5, 9), -0.35]}>
          {[y0, y0 - 0.1 - H * o].map((y) => <group key={y} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]}><mesh castShadow><cylinderGeometry args={[0.13, 0.13, 3.5, 24]} /><Mat color="#B98A5E" rough={0.5} /></mesh>{[-1.8, 1.8].map((q) => <mesh key={q} position={[0, q, 0]}><sphereGeometry args={[0.18, 20, 14]} /><Mat color={P.gear} rough={0.3} /></mesh>)}</group>)}
          <group position={[0, y0 - 0.05, 0.05]} scale={[1, Math.max(0.01, o), 1]}><Panel k="map" w={3.2} h={H} draw={mapDraw} d={0.03} pad={0} frame="#EBDDB8" position={[0, -H / 2, 0]} /></group>
        </group>
        <group position={[-1.45, 0, 0.85]} rotation={[0, 0.55, 0]} scale={0.74}><Mascot hits={[h]} blinks={[a + 9, h + 24]} armLift={0.55} happy={f > h + 14} /></group><Sparks at={h} from={[0.5, 3.1, 0.3]} n={24} />
      </Stage3D>
    </Win>
  );
};
export const jobHits = () => [at(1, "frontend,"), at(1, "backend"), at(1, "AI engineer,")];
const webDraw = (c: CanvasRenderingContext2D, w: number, h: number) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#E3EAEA"; c.fillRect(0, 0, w, 40); ["#FF5F57", "#FEBC2E", "#28C840"].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(24 + i * 26, 20, 8, 0, 7); c.fill(); }); c.fillStyle = "#FFC542"; c.fillRect(18, 58, w - 36, 74); c.fillStyle = "#0FB9D1"; c.fillRect(18, 148, 74, 56); c.fillStyle = "#FF8A4C"; c.fillRect(106, 148, 74, 56); c.fillStyle = "#C9D3D5"; c.fillRect(196, 154, 80, 12); c.fillRect(196, 178, 60, 12); };
export const Choose: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Bạn chọn") - 5, J = jobHits(), X = [-2.05, 0, 2.05], cur = J.filter((j) => f >= j).length - 1, end = J[2] + 26;
  const mx = track(f, [[a, [0]], [J[0] - 6, [0]], [J[0] + 4, [X[0]]], [J[1] - 7, [X[0]]], [J[1] + 3, [0]], [J[2] - 6, [0]], [J[2] + 4, [X[2]]]])[0];
  return (
    <Win i={0}>
      <Stage3D env={0.36} shakes={J} cam={[[a, [0.8, 3.5, 10.4, 0, 0.95, 0]], [J[0], [-0.9, 3.4, 9.6, -0.2, 0.95, 0]], [J[1] + 4, [0, 3.4, 9.5, 0, 0.95, 0]], [J[2] + 4, [0.9, 3.4, 9.5, 0.2, 0.95, 0]], [end, [0.5, 3.4, 9.7, 0.1, 0.95, 0]]]}>
        {["Frontend", "Backend", "AI Engineer"].map((n, i) => { const on = go(f, J[i], 9), now = cur === i, y = on * 0.35, s = pop(f, a + 3 + i * 5); return <group key={n} position={[X[i], -0.3, -0.7]} scale={s}>
          <mesh castShadow receiveShadow position={[0, (0.55 + y) / 2, 0]}><cylinderGeometry args={[0.78, 0.84, 0.55 + y, 48]} /><Mat color={blend("#232B30", COL[i === 2 ? 2 : i ? 3 : 0], on * 0.75)} rough={0.45} /></mesh>
          <group position={[0, 0.6 + y + (now ? Math.abs(Math.sin((f - J[i]) / 6)) * 0.1 : 0), 0]} rotation={[0, now ? Math.sin((f - J[i]) / 9) * 0.45 : 0.1, 0]}>
            {i === 0 && <Panel k="web" w={1.45} h={1.1} draw={webDraw} frame="#2B333A" position={[0, 0.65, 0]} />}
            {i === 1 && <Rack h={1.38} scale={0.92} />}
            {i === 2 && <><RBox size={[1.05, 1.05, 0.42]} r={0.12} position={[0, 0.65, 0]}><Mat color="#B48CFF" rough={0.3} glow={0.12 + on * 0.3} /></RBox><Txt text="AI" h={0.72} color="#10181B" position={[0, 0.65, 0.22]} />{[-0.3, 0, 0.3].flatMap((q) => [[q, 0.05, 0], [q, 1.25, 0], [-0.6, 0.65 + q, 1], [0.6, 0.65 + q, 1]]).map(([x, yy, r], k) => <mesh key={k} position={[x, yy, 0]}><boxGeometry args={r ? [0.18, 0.08, 0.1] : [0.08, 0.18, 0.1]} /><Mat color={P.gear} metal={0.7} rough={0.3} /></mesh>)}</>}
          </group>
          <group position={[0, 0.42 + y, 0.95]}><Block text={n} bg={f >= J[i] ? COL[i === 2 ? 2 : i ? 3 : 0] : "#46525A"} size={[1.72, 0.44, 0.18]} h={0.31} /></group>
          {on > 0 && <mesh position={[0, 2.9, 0]}><coneGeometry args={[1.0, 4.2, 40, 1, true]} /><meshBasicMaterial color="#FFF1D0" transparent opacity={(now ? 0.13 : 0.045) * on} side={2} depthWrite={false} toneMapped={false} /></mesh>}
        </group>; })}
        <group position={[mx * 0.92, -0.3, 2.5]} rotation={[0, Math.sin(f / 9) * 0.15, 0]} scale={0.46}><Mascot run={f > J[0] - 6 && J.some((j) => f > j - 6 && f < j + 4) ? 1 : 0} armLift={0.55} blinks={[a + 14, J[1] + 14]} happy={f > J[2] + 6} /></group>
        {J.map((j, i) => <Sparks key={j} at={j} from={[X[i], 1.2, -0.2]} n={16} />)}
      </Stage3D>
    </Win>
  );
};
const ROAD = ["Internet", "HTML", "CSS", "JavaScript", "Git", "React"], RP: V3[] = [[-1.5, 0, 2.2], [0.5, 0, 1.3], [-1.1, 0, 0], [1.1, 0, -1.1], [-0.8, 0, -2.5], [1.3, 0, -3.7]];
export const roadHits = () => { const s = at(1, "học gì trước,") - 10, e = at(1, "học gì sau.") + 14; return ROAD.map((_, i) => Math.round(mix(s, e, i / 5))); };
export const Walk: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "rồi nhìn") - 5, R = roadHits(), n = R.filter((r) => f >= r).length - 1, tp = (i: number): V3 => [RP[i][0], 0.36, RP[i][2]];
  const m: V3 = n < 0 ? [RP[0][0], 0.36 + fall(f, R[0], 4, 9), RP[0][2]] : n >= 5 ? tp(5) : hop(tp(n), tp(n + 1), lerp(f, R[n] + 3, R[n + 1]), 0.75);
  return (
    <Win i={0}>
      <Stage3D shakes={R} env={0.5} cam={[[a, [0.5, 7.4, 7.6, 0, 0, -0.6]], [R[0], [-0.6, 5.0, 8.0, -0.2, 0.2, 0]], [R[3], [0.9, 4.6, 6.6, 0, 0.2, -1.0]], [R[5] + 16, [0.2, 4.3, 5.0, 0.3, 0.2, -2.4]]]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.31, -0.7]} receiveShadow><planeGeometry args={[5.6, 8.4]} /><meshStandardMaterial color={blend(P.dark, P.hero, 0.3)} roughness={0.95} /></mesh>
        {RP.slice(1).map((p, i) => { const q = RP[i], k = go(f, R[i] + 2, 10), A: V3 = [q[0], -0.2, q[2]]; return <React.Fragment key={i}><Beam a={A} b={[p[0], -0.2, p[2]]} color="#4A5B63" r={0.045} />{k > 0 && <Beam a={[A[0], -0.18, A[2]]} b={[mix(q[0], p[0], k), -0.18, mix(q[2], p[2], k)]} color={P.gear} r={0.07} />}</React.Fragment>; })}
        {ROAD.map((t, i) => { const on = f >= R[i], pr = on ? 0.18 * Math.exp(-(f - R[i]) / 5) : 0; return <group key={t} position={[RP[i][0], -pr, RP[i][2]]}><RBox size={[1.7, 0.56, 1.0]} r={0.12} position={[0, 0.02, 0]}><Mat color={on ? COL[0] : "#5B6970"} rough={0.4} glow={on ? 0.2 : 0} /></RBox><Txt text={t} h={0.37} color={on ? "#10181B" : "#E7EDEF"} position={[0, 0.02, 0.51]} /></group>; })}
        <group position={m} rotation={[0, 0.1 * Math.sin(f / 4), 0]} scale={0.5}><Mascot hits={R} armLift={0.6} happy={f > R[5]} blinks={[R[1] + 6]} /></group>
        {R.map((r, i) => <Sparks key={r} at={r} from={[RP[i][0], 0.4, RP[i][2] + 0.4]} n={10} />)}
      </Stage3D>
    </Win>
  );
};

// ───────── 2. Project Based Learning ─────────
export const hatHit = () => at(2, "Project") + 1;
export const Hat: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Thứ 2") - 6, h = hatHit();
  const knock = Math.max(0, f - h - 14), sw = Math.abs(Math.sin(knock * 0.33));
  return (
    <Win i={1}>
      <Stage3D shakes={[h]} cam={[[a, [1.8, 2.1, 7.2, 0, 1.35, 0]], [h, [0.8, 1.9, 6.9, 0.1, 1.4, 0]], [h + 48, [-0.9, 1.9, 6.9, 0.2, 1.35, 0]]]}>
        <Podium pulseAt={h} /><Dust at={h} />
        <group position={[-0.25, 0, 0]} rotation={[0, 0.15, 0]}><Mascot hits={[h]} blinks={[a + 8, h + 12]} armLift={0.35 + sw * 0.6} happy={f > h + 16}><group position={[0, -0.12 + fall(f, h, 3.8, 8), 0]} rotation={[-0.06, 0, 0]}><HardHat /></group></Mascot></group>
        <group position={[1.15, 0.75 + sw * 0.35, 0.75]} rotation={[0, 0, -0.05 - sw * 0.6]} scale={pop(f, h + 6)}><mesh position={[0, 0.25, 0]} castShadow><cylinderGeometry args={[0.055, 0.065, 1.1, 16]} /><Mat color="#C98F55" /></mesh><RBox size={[0.62, 0.3, 0.3]} r={0.06} position={[0, 0.85, 0]}><Mat color="#C9D0D6" metal={0.8} rough={0.25} /></RBox></group>
        <Sparks at={h} from={[0, 1.9, 0.5]} n={26} />
      </Stage3D>
    </Win>
  );
};
const LANGS = ["Python", "JavaScript", "Java", "Go", "Rust"];
export const partHits = () => { const s = at(2, "tự làm") - 6; return [0, 1, 2, 3, 4].map((i) => s + i * 6); };
export const langHits = () => LANGS.map((_, i) => at(2, "theo từng") - 4 + i * 4);
export const BuildApp: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "tổng hợp") - 5, p = partHits(), l = langHits();
  const PART: [V3, V3, string][] = [[[2.9, 0.26, 0.16], [0, 1.02, 0.14], P.accent], [[1.35, 0.95, 0.16], [-0.77, 0.3, 0.14], P.gear], [[1.35, 0.42, 0.16], [0.77, 0.56, 0.14], "#B48CFF"], [[1.35, 0.42, 0.16], [0.77, 0.04, 0.14], "#4C9BFF"], [[2.9, 0.4, 0.2], [0, -0.58, 0.16], "#2FD08F"]];
  return (
    <Win i={1}>
      <Stage3D shakes={[...p, l[0]]} cam={[[a, [1.4, 2.4, 8.4, -0.3, 1.5, 0]], [p[0], [0.6, 2.2, 8.6, -0.3, 1.45, 0]], [p[4], [-0.5, 2.2, 8.6, -0.25, 1.35, 0]], [l[2], [0.2, 2.6, 11.0, 0, 1.2, 0]], [l[4] + 16, [0.5, 2.5, 10.7, 0, 1.2, 0]]]}>
        <group position={[0, 1.85, -0.6]} rotation={[-0.06, 0, 0]}><RBox size={[3.3, 2.5, 0.12]} r={0.05}><Mat color="#EFF4F4" rough={0.5} /></RBox>
          {PART.map(([s, q, c], i) => { const t = go(f, p[i] - 8, 8, (x) => x * x); return <React.Fragment key={i}><mesh position={[q[0], q[1], 0.068]}><planeGeometry args={[s[0], s[1]]} /><meshBasicMaterial color="#D3DEDF" /></mesh>{f > p[i] - 8 && <RBox size={s} r={0.07} position={[q[0] + (1 - t) * (i % 2 ? 2.4 : -2.4), q[1] + (1 - t) * 1.2, q[2] + (1 - t) * 1.8]} rotation={[(1 - t) * 1.4, (1 - t) * 2, 0]}><Mat color={c} rough={0.4} glow={0.12} /></RBox>}</React.Fragment>; })}
          {f > p[4] && <Txt text="Chạy ứng dụng" h={0.26} color="#10181B" position={[0, -0.58, 0.275]} />}
        </group>
        <group position={[-2.35, -0.3, 0.5]} rotation={[0, 0.55, 0]} scale={0.68}><Mascot armLift={0.4 + 0.4 * Math.abs(Math.sin(f / 4))} blinks={[p[1], l[0]]} happy={f > p[4]}><group position={[0, -0.12, 0]}><HardHat /></group></Mascot></group>
        {LANGS.map((t, i) => f > l[i] - 8 && <group key={t} position={[(i - 2) * 1.22, -0.08 + fall(f, l[i], 4, 8), 1.7]} rotation={[0, (2 - i) * 0.06, 0]}><Block text={t} bg={COL[i]} size={[1.14, 0.46, 0.4]} h={0.3} /></group>)}
        {p.map((q, i) => <Sparks key={q} at={q} from={[PART[i][1][0], 1.85 + PART[i][1][1], -0.3]} n={8} />)}
      </Stage3D>
    </Win>
  );
};
const appDraw = (kind: number) => (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = ["#FFF7EE", "#0E1F26", "#F3EEFF"][kind]; c.fillRect(0, 0, w, h); put(c, ["Web bán hàng", "Chatbot", "App ghi chú"][kind], w / 2, 52, 44, kind === 1 ? "#fff" : "#10181B");
  if (kind === 0) for (let i = 0; i < 6; i++) { const x = 24 + (i % 3) * (w - 40) / 3, y = 98 + Math.floor(i / 3) * 122; c.fillStyle = COL[i % 5]; c.beginPath(); c.roundRect(x, y, (w - 88) / 3, 84, 12); c.fill(); c.fillStyle = "#CBB9A6"; c.fillRect(x, y + 94, 60, 10); }
  if (kind === 1) [[24, 250, "#1F3E4A"], [w - 224, 200, "#0FB9D1"], [24, 280, "#1F3E4A"], [w - 174, 150, "#0FB9D1"]].forEach(([x, l, k], i) => { c.fillStyle = k as string; c.beginPath(); c.roundRect(x as number, 96 + i * 62, l as number, 46, 22); c.fill(); });
  if (kind === 2) for (let i = 0; i < 4; i++) { c.strokeStyle = "#8C66E0"; c.lineWidth = 6; c.strokeRect(34, 104 + i * 58, 32, 32); c.fillStyle = "#B9A6E8"; c.fillRect(88, 113 + i * 58, 250 - i * 34, 15); if (i < 3) { c.beginPath(); c.moveTo(40, 120 + i * 58); c.lineTo(49, 130 + i * 58); c.lineTo(64, 106 + i * 58); c.stroke(); } }
};
export const projHits = () => [at(2, "Chỉ cần") + 6, at(2, "2 đến"), at(2, "3 dự án")];
export const Projects: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Chỉ cần") - 5, H = projHits(), real = at(2, "chạy được"), X = [-2.05, 0, 2.05];
  return (
    <Win i={1}>
      <Stage3D shakes={H} env={0.45} cam={[[a, [-1.7, 2.6, 9.4, -0.3, 1.15, 0]], [H[2], [0.4, 2.7, 10.2, 0, 1.15, 0]], [real + 26, [0.9, 2.6, 9.8, 0, 1.15, 0]]]}>
        {X.map((x, i) => { const on = go(f, H[i], 7), run = f > real; return <group key={x} position={[x, -0.3 + (run ? Math.abs(Math.sin(f / 5 + i)) * 0.1 : 0), -0.5]} rotation={[0, -x * 0.1, 0]}>
          <RBox size={[1.75, 0.5, 1.2]} r={0.1} position={[0, 0.25, 0]}><Mat color={blend("#2A333A", COL[i], on * 0.8)} rough={0.45} /></RBox>
          <group position={[0, 1.42, 0]}><Panel k={`app${i}`} w={1.72} h={1.62} draw={appDraw(i)} frame="#D9DFE2" />{on < 1 && <mesh position={[0, 0, 0.07]}><planeGeometry args={[1.72, 1.62]} /><meshBasicMaterial color="#0A1114" transparent opacity={0.93 * (1 - on)} /></mesh>}</group>
          <mesh position={[0.55, 0.27, 0.61]}><circleGeometry args={[0.1, 28]} /><meshBasicMaterial color={on > 0.4 ? "#3BE07A" : "#59333A"} toneMapped={false} /></mesh><Txt text={String(i + 1)} h={0.42} color="#10181B" position={[-0.5, 0.27, 0.61]} />
          <Sparks at={H[i]} from={[0, 1.6, 0.5]} n={14} /></group>; })}
        <group position={[track(f, [[a, [-2.05]], [H[0] + 4, [-2.05]], [H[1], [0]], [H[1] + 4, [0]], [H[2], [2.05]], [real, [2.05]], [real + 12, [0]]])[0], -0.3, 1.45]} scale={0.56}><Mascot hits={H} run={f < H[2] ? 1 : 0} armLift={0.7} happy={f > real - 4} blinks={[H[0] + 6]}><group position={[0, -0.12, 0]}><HardHat /></group></Mascot></group>
      </Stage3D>
      <Toast at={real} tone="ok" y={36}>Đang chạy thật</Toast>
    </Win>
  );
};
export const CVLink: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "rồi gắn") - 8, h = [0, 9, 18].map((k) => at(2, "gắn link") + k), nm = ["Web bán hàng", "Chatbot", "App ghi chú"];
  const c = track(f, [[a, [780, 760]], [h[0], [430, 400]], [h[1], [430, 494]], [h[2], [430, 588]], [h[2] + 12, [640, 700]]]);
  return (
    <Win i={1} mode="light">
      <div style={{ position: "absolute", inset: 0, background: "#E9F0EF" }} />
      <div style={{ position: "absolute", left: 92, top: 44, width: 720, height: 860, borderRadius: 18, background: "#fff", boxShadow: "0 18px 50px rgba(30,60,60,.16)", boxSizing: "border-box", padding: 48, fontFamily: SANS, color: "#0B0B0C", translate: `0 ${(1 - go(f, a, 12)) * 60}px` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}><div style={{ width: 116, height: 116, borderRadius: 58, background: P.hero, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 74, height: 40, borderRadius: 12, background: "#141519", display: "flex", gap: 16, alignItems: "center", justifyContent: "center" }}>{[0, 1].map((k) => <div key={k} style={{ width: 9, height: 20, borderRadius: 5, background: "#fff" }} />)}</div></div><div><div style={{ fontSize: 60, fontWeight: 800, letterSpacing: "-2px" }}>CV</div><div style={{ fontSize: 30, color: "#5D6B70", fontWeight: 500 }}>Lập trình viên mới</div></div></div>
        <div style={{ fontSize: 34, fontWeight: 700, margin: "44px 0 20px" }}>Dự án</div>
        {nm.map((t, i) => { const k = pop(f, h[i], 14), on = f >= h[i]; return <div key={t} style={{ height: 80, marginBottom: 14, borderRadius: 16, border: `3px ${on ? "solid" : "dashed"} ${on ? COL[i] : "#C5D0D1"}`, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 24px", gap: 18, background: on ? blend("#FFFFFF", COL[i], 0.12) : undefined }}>{on && <div style={{ display: "flex", alignItems: "center", gap: 18, width: "100%", translate: `${(1 - k) * 120}px 0`, opacity: Math.min(1, k * 1.5) }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#10181B" strokeWidth="2.3" strokeLinecap="round"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300" /></svg><span style={{ fontSize: 34, fontWeight: 600 }}>{t}</span><span style={{ marginLeft: "auto" }}><CheckDot size={38} /></span></div>}</div>; })}
        <div style={{ fontSize: 34, fontWeight: 700, margin: "24px 0 18px" }}>Kỹ năng</div><div style={{ display: "flex", gap: 14 }}>{[190, 140, 230].map((w) => <div key={w} style={{ width: w, height: 46, borderRadius: 23, background: "#E3EAEA" }} />)}</div>
      </div>
      <Cursor x={c[0]} y={c[1]} hand press={h.some((q) => f >= q - 1 && f < q + 3)} />
    </Win>
  );
};

// ───────── 3. Coding Interview University ─────────
export const capHit = () => at(3, "Coding") + 1;
export const Cap: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Thứ 3") - 6, h = capHit();
  return (
    <Win i={2}>
      <Stage3D shakes={[h]} cam={[[a, [-1.7, 1.7, 7.4, 0, 1.4, 0]], [h, [-0.7, 1.9, 6.4, 0, 1.45, 0]], [h + 52, [1.0, 2.0, 6.0, 0, 1.4, 0]]]}>
        <Podium pulseAt={h} /><Dust at={h} />
        <Mascot hits={[h]} blinks={[a + 9, h + 14, h + 40]} armLift={0.3 + 0.3 * go(f, h + 12, 10)} happy={f > h + 16} turn={0.15 * Math.sin(f / 12)}><group position={[0, -0.05 + fall(f, h, 4, 8), 0]} rotation={[0, (1 - go(f, h - 8, 8)) * 3, 0]}><GradCap /></group></Mascot>
        {[-1, 1].map((s) => [0, 1, 2].map((k) => { const t = h + 8 + k * 5 + (s > 0 ? 3 : 0); return f > t - 7 && <group key={`${s}${k}`} position={[s * 1.75, -0.02 + k * 0.34 + fall(f, t, 3, 7), -0.7]} rotation={[0, s * -0.3 + (rnd(k + s) - 0.5) * 0.3, 0]}><Book text={s < 0 ? ["Array", "Stack", "Graph"][k] : ["Hash", "Tree", "Sort"][k]} color={COL[(k + (s > 0 ? 3 : 0)) % 5]} w={1.2} /></group>; }))}
        <Sparks at={h} from={[0, 1.9, 0.5]} n={26} color="#E2D2FF" />
      </Stage3D>
    </Win>
  );
};
const TN: [number, number, string][] = [[0, 3.05, "8"], [-1.35, 2.05, "3"], [1.35, 2.05, "10"], [-2.0, 0.95, "1"], [-0.7, 0.95, "6"], [0.7, 0.95, "9"], [2.0, 0.95, "14"]];
export const Tree: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "lộ trình ôn") - 5, b = at(3, "cấu trúc") - 8;
  return (
    <Win i={2}>
      <Stage3D cam={[[a, [-1.8, 2.0, 9.2, 0, 1.6, 0]], [b + 34, [1.3, 2.2, 8.8, 0, 1.55, 0]]]}>
        {[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].map(([p, q]) => { const k = go(f, a + q * 3, 8); return <Beam key={q} a={[TN[p][0], TN[p][1], 0]} b={[mix(TN[p][0], TN[q][0], k), mix(TN[p][1], TN[q][1], k), 0]} color={f > b + q * 4 ? P.gear : "#6E7D86"} r={0.045} />; })}
        {TN.map(([x, y, t], i) => { const s = pop(f, a + i * 3), on = f > b + i * 4; return <group key={t} position={[x, y, 0]} scale={s * (on ? 1 + 0.25 * Math.exp(-(f - b - i * 4) / 4) : 1)}><mesh castShadow><sphereGeometry args={[0.42, 36, 26]} /><Mat color={on ? COL[2] : "#76838C"} rough={0.3} glow={on ? 0.35 : 0} /></mesh><Txt text={t} h={0.46} color={on ? "#10181B" : "#fff"} position={[0, 0, 0.44]} /></group>; })}
        <group position={[0, -0.3, 1.0]} scale={0.42} rotation={[0, Math.sin(f / 8) * 0.4, 0]}><Mascot armLift={0.9} happy blinks={[]}><group position={[0, -0.05, 0]}><GradCap /></group></Mascot></group>
      </Stage3D>
    </Win>
  );
};
const BAR = [6, 2, 8, 4, 1, 7, 3, 5];
export const sortAt = () => at(3, "thuật toán") - 2;
export const Sort: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "và thuật toán") - 4, s = sortAt();
  return (
    <Win i={2}>
      <Stage3D cam={[[a, [1.5, 2.0, 8.6, 0.1, 1.2, 0]], [s + 20, [0.2, 2.3, 9.3, 0.05, 1.2, 0]], [s + 48, [-0.6, 2.2, 8.9, 0.1, 1.2, 0]]]}>
        {BAR.map((v, i) => { const t = EASE_IO(lerp(f, s + (v - 1) * 2.6, s + (v - 1) * 2.6 + 11)), x = mix(i, v - 1, t) - 3.5, h = 0.3 + v * 0.31; return <group key={v} position={[x * 0.62, -0.3, Math.sin(Math.PI * t) * (v - 1 > i ? 1.1 : -0.9)]}><RBox size={[0.5, h, 0.5]} r={0.07} position={[0, h / 2, 0]}><Mat color={blend("#6E7D86", [P.hero, COL[2]][v % 2], 0.25 + 0.75 * t)} rough={0.35} glow={0.08 + t * 0.2} /></RBox><Txt text={String(v)} h={0.34} color="#10181B" position={[0, 0.24, 0.26]} /></group>; })}
        <RBox size={[1.5, 0.9, 1.1]} r={0.1} position={[-1.75, 0.13, -1.7]}><Mat color="#2B363C" /></RBox><group position={[-1.75, 0.58 + (f > s + 26 ? Math.abs(Math.sin(f / 5)) * 0.2 : 0), -1.7]} rotation={[0, 0.3, 0]} scale={0.62}><Mascot armLift={0.45 + 0.5 * Math.sin(f / 2.6)} happy={f > s + 30} blinks={[]}><group position={[0, -0.05, 0]}><GradCap /></group></Mascot></group><Sparks at={s + 31} from={[0.8, 2.4, 0.3]} n={24} />
      </Stage3D>
    </Win>
  );
};
const flagDraw = (c: CanvasRenderingContext2D, w: number, h: number) => { c.fillStyle = "#DA251D"; c.fillRect(0, 0, w, h); c.fillStyle = "#FFDD00"; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? h * 0.115 : h * 0.3, q = -Math.PI / 2 + (i * Math.PI) / 5; c.lineTo(w / 2 + Math.cos(q) * r, h / 2 + Math.sin(q) * r); } c.fill(); };
export const flipAt = () => at(3, "tiếng Việt.") - 6;
export const Viet: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "có cả") - 5, t = flipAt(), k = go(f, t, 12, EASE_IO);
  return (
    <Win i={2}>
      <Stage3D shakes={[t + 11]} cam={[[a, [1.2, 2.1, 7.0, 0, 1.75, 0]], [t + 30, [-0.5, 2.0, 6.2, 0, 1.8, 0]]]}>
        <Podium pulseAt={t + 11} />
        <group scale={0.68}><Mascot armLift={0.95} happy={f > t + 8} blinks={[a + 8]}><group position={[0, 0.72, 0]} rotation={[0, k * Math.PI, 0]}><RBox size={[4.1, 1.25, 0.5]} r={0.14}><Mat color={blend("#F4F4F2", COL[2], k)} rough={0.4} /></RBox><Txt text="English" h={0.86} color="#10181B" position={[0, 0, 0.26]} /><group position={[0, 0, -0.26]} rotation={[0, Math.PI, 0]}><Panel k="vn" w={0.9} h={0.6} draw={flagDraw} d={0.03} pad={0} position={[-1.42, 0, 0.02]} /><Txt text="Tiếng Việt" h={0.72} color="#10181B" position={[0.46, 0, 0.01]} /></group></group></Mascot></group>
        <Sparks at={t + 11} from={[0, 1.8, 0.6]} n={28} />
      </Stage3D>
    </Win>
  );
};
const listDraw = (c: CanvasRenderingContext2D, w: number, h: number) => { c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h); for (let y = 34, i = 0; y < h; y += 52, i++) { const head = i % 7 === 0; c.strokeStyle = "#8FA0A6"; c.lineWidth = 4; if (!head) c.strokeRect(34, y - 13, 26, 26); c.fillStyle = head ? "#8C66E0" : "#B7C2C5"; c.fillRect(head ? 34 : 78, y - (head ? 11 : 7), head ? 190 : 120 + rnd(i) * 120, head ? 22 : 14); } };
export const cutAt = () => at(3, "không cần") - 1;
export const LongList: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Đừng thấy") - 5, c = cutAt(), g = Math.max(0, f - c - 2), roll = go(f, a, 26, (t) => t), LOW = 1.75, UP = 11;
  return (
    <Win i={2}>
      <Stage3D shakes={[c]} cam={[[a, [-1.6, 1.0, 7.4, -0.1, 1.4, 0]], [a + 28, [-1.9, 0.7, 9.6, 0, 3.0, 0]], [c - 6, [-1.2, 1.1, 8.9, -0.1, 2.4, 0]], [c + 14, [0.2, 1.9, 8.2, -0.25, 1.15, 0]], [c + 50, [0.6, 1.9, 7.7, -0.25, 1.1, 0]]]}>
        <group position={[0.75, -0.3, -0.2]}><Panel k="ll0" w={1.7} h={LOW} draw={listDraw} d={0.03} pad={0} frame="#E8ECEC" position={[0, LOW / 2, 0]} />
          {g < 34 && <group position={[g * 0.03, LOW + g * 0.05 - g * g * 0.012 + (1 - roll) * 9, -g * 0.12]} rotation={[-g * 0.045, 0, g * 0.012]}><Panel k="ll1" w={1.7} h={UP} draw={listDraw} d={0.03} pad={0} frame="#E8ECEC" position={[0, UP / 2, 0]} /></group>}
          {f > c - 9 && f < c + 12 && <group position={[mix(2.6, -0.3, go(f, c - 9, 10)), LOW, 0.25]}>{[1, -1].map((s) => <group key={s} rotation={[0, 0, s * 0.42 * (1 - go(f, c - 3, 4))]}><RBox size={[1.5, 0.13, 0.05]} r={0.02} position={[-0.7, 0, s * 0.03]}><Mat color="#DDE3E7" metal={0.9} rough={0.2} /></RBox><mesh position={[0.42, s * -0.24, 0]}><torusGeometry args={[0.24, 0.07, 12, 30]} /><Mat color={P.accent} rough={0.4} /></mesh></group>)}</group>}</group>
        <group position={[-1.2, -0.3, 0.7]} rotation={[0, f < c ? 0.6 : 0.3, 0]} scale={0.84}><group rotation={[f < c ? -0.2 * go(f, a + 6, 12) : 0, 0, 0]}><Mascot hits={[c]} blinks={[a + 20, a + 26]} armLift={f < c ? 0.75 : 0.5} happy={f > c + 8}><group position={[0, -0.05, 0]}><GradCap /></group></Mascot></group></group>
        <Sparks at={c} from={[0.75, 1.5, 0.2]} n={26} color="#fff" />
      </Stage3D>
      <Toast at={at(3, "chính tác") + 2} y={706}>“You won't need to study as much as I did.”</Toast>
    </Win>
  );
};

// ───────── 4. System Design Primer ─────────
const CITY: [number, number, number][] = [[-2.6, -1.2, 2.6], [-1.35, -2.0, 3.3], [0, -2.6, 3.9], [1.35, -2.0, 3.1], [2.6, -1.2, 2.4]];
export const cityHits = () => CITY.map((_, i) => at(4, "System") - 4 + i * 5);
export const City: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Thứ 4") - 6, H = cityHits();
  return (
    <Win i={3}>
      <Stage3D shakes={H} cam={[[a, [0.9, 1.5, 6.6, 0, 1.3, 0]], [H[0], [0.6, 1.8, 8.0, 0, 1.7, -0.5]], [H[4] + 34, [-1.2, 2.2, 8.8, 0, 1.75, -0.6]]]}>
        <Podium pulseAt={H[4]} />{CITY.map(([x, z, h], i) => f > H[i] - 8 && <React.Fragment key={x}><Rack h={h} seed={i} position={[x, -0.32 + fall(f, H[i], 5, 8), z]} rotation={[0, -x * 0.13, 0]} /><Dust at={H[i]} n={6} r={0.4} /></React.Fragment>)}
        <group scale={0.88} position={[0, 0, 0.3]}><Mascot hits={H} blinks={[a + 9, H[4] + 14]} armLift={0.4} happy={f > H[4] + 4} turn={0.25 * Math.sin(f / 9)} /></group>
      </Stage3D>
    </Win>
  );
};
const Ball: React.FC<{ p: V3; c: string }> = ({ p, c }) => <mesh position={p}><sphereGeometry args={[0.13, 20, 14]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
export const Cache: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "giải thích") - 5, c = at(4, "dùng cache,"), saw = (t: number) => 1 - Math.abs(((t % 2) + 2) % 2 - 1);
  const M: V3 = [-2.05, 0.6, 0.7], K: V3 = [-0.35, 0.5, 0.8], DB: V3 = [2.0, 0.75, -1.5], to = (b: V3, t: number): V3 => [mix(M[0] + 0.6, b[0], t), mix(M[1], b[1], t) + Math.sin(Math.PI * t) * 0.7, mix(M[2], b[2], t)];
  return (
    <Win i={3}>
      <Stage3D shakes={[c - 2]} cam={[[a, [-0.4, 2.8, 9.2, -0.1, 0.9, 0]], [c + 20, [-0.8, 2.6, 8.5, -0.15, 0.9, 0]]]}>
        <group position={[M[0], -0.3, M[2]]} rotation={[0, 0.8, 0]} scale={0.68}><Mascot armLift={0.4} happy={f > c} blinks={[a + 6]} /></group>
        <group position={[DB[0], -0.3, DB[2]]}>{[0, 1, 2].map((i) => <mesh key={i} position={[0, 0.36 + i * 0.68, 0]} castShadow><cylinderGeometry args={[0.95, 0.95, 0.6, 48]} /><Mat color={i % 2 ? "#5E7C96" : "#44607A"} rough={0.4} metal={0.3} /></mesh>)}<Txt text="Database" h={0.42} position={[0, 2.5, 0.2]} /><Txt text="xa, chậm" h={0.32} color="#FF9BA1" position={[0, 1.05, 0.98]} /></group>
        {f > c - 11 && <group position={[K[0], -0.02 + fall(f, c - 2, 3.4, 8), K[2]]}><Block text="Cache" bg={P.gear} size={[1.35, 0.72, 0.8]} h={0.46} glow={0.25} /><Txt text="gần, nhanh" h={0.3} color="#8FF0B4" position={[0, 0.62, 0.3]} /></group>}
        <Ball p={to(DB, saw((f - a) / 24))} c="#FF7C85" />{f > c && <Ball p={to(K, saw((f - c) / 5))} c="#5CF08C" />}
        <Sparks at={c - 2} from={[K[0], 0.6, 1.2]} n={16} />
      </Stage3D>
    </Win>
  );
};
export const Queue: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "việc gì") - 5, jobs = ["Gửi email", "Nén ảnh", "Xuất PDF"];
  return (
    <Win i={3}>
      <Stage3D cam={[[a, [-0.8, 2.3, 8.8, 0.5, 0.95, 0]], [a + 48, [0.6, 2.2, 8.8, 0.65, 0.95, 0]]]}>
        <RBox size={[7, 0.3, 1.25]} r={0.1} position={[-0.6, 0.25, 0]}><Mat color="#252D33" rough={0.5} metal={0.4} /></RBox>{Array.from({ length: 16 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-4 + ((i * 0.44 + f * 0.05) % 7), 0.405, 0]}><planeGeometry args={[0.07, 1.1]} /><meshBasicMaterial color="#54636B" /></mesh>)}
        {Array.from({ length: 6 }, (_, i) => { const x = 1.75 - i * 1.32 + (f - a - 14) * 0.05; if (x > 2.7) return null; return <group key={i} position={[Math.min(x, 2.7), 0.72 + fall(f, a + 5 + i * 5, 3, 8), 0]}><Block text={jobs[i % 3]} bg={COL[i % 5]} size={[1.18, 0.6, 0.8]} h={0.27} /></group>; })}
        <group position={[2.65, -0.32, 0]}><RBox size={[1.6, 2.3, 1.7]} r={0.14} position={[0, 1.15, 0]}><Mat color="#3C6EA8" rough={0.4} /></RBox><Txt text="Xử lý dần" h={0.32} position={[0, 1.75, 0.87]} /><group position={[0, 1.1, 0.88]} rotation={[0, 0, -f * 0.09]}>{Array.from({ length: 8 }, (_, i) => <mesh key={i} rotation={[0, 0, i * 0.785]}><boxGeometry args={[0.15, 0.78, 0.05]} /><Mat color={P.gear} glow={0.2} /></mesh>)}<mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.28, 0.28, 0.08, 30]} /><Mat color={P.gear} glow={0.2} /></mesh></group></group>
        <group position={[-1.7, -0.3, 1.5]} rotation={[0, 0.5, 0]} scale={0.52}><Mascot armLift={0.4 + 0.4 * Math.sin(f / 3)} happy blinks={[]} /></group>
      </Stage3D>
    </Win>
  );
};
export const scaleAt = () => at(4, "thì xử lý") + 2;
export const Crowd: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "hệ thống") - 5, s = scaleAt(), hot = go(f, a + 14, 14) * (1 - go(f, s + 4, 10)), X = [-2.1, 0, 2.1], ps = [0, 1, 2].map((i) => s + [6, 0, 10][i]);
  return (
    <Win i={3}>
      <Stage3D shakes={[s, ps[0], ps[2]]} env={0.5} cam={[[a, [0.8, 2.6, 7.4, 0, 0.8, 0.4]], [s - 6, [-0.6, 3.6, 9.0, 0, 0.7, 0.6]], [s + 38, [0.5, 4.2, 9.6, 0, 0.6, 0.6]]]}>
        {X.map((x, i) => i === 1 ? <group key={x} position={[Math.sin(f * 2.4) * 0.05 * hot, 0, 0]}><Rack h={2.1} load={hot} position={[0, -0.32, -1.7]} /></group> : f > ps[i] - 8 && <React.Fragment key={x}><Rack h={2.1} seed={i} position={[x, -0.32 + fall(f, ps[i], 5, 8), -1.7]} /><Dust at={ps[i]} r={0.6} /></React.Fragment>)}
        {f > s - 8 && <group position={[0, 0.62 + fall(f, s, 4, 8), 0.1]}><Block text="Cân tải" bg={COL[3]} size={[1.7, 0.56, 0.6]} h={0.38} glow={0.25} /></group>}
        {f > s && X.map((x, i) => <Beam key={x} a={[0, 0.6, -0.2]} b={[x * go(f, ps[i], 8), 0.6, mix(-0.2, -1.2, go(f, ps[i], 8))]} color="#5CF08C" r={0.04} />)}
        {Array.from({ length: 46 }, (_, i) => { const q = i % 3, tx = f > s ? X[q] * 0.9 : 0, k = go(f, s + rnd(i) * 10, 18, EASE_IO), row = Math.floor(i / 9), t = go(f, a + rnd(i + 5) * 26, 22), x0 = (rnd(i) - 0.5) * 7, gx = ((i % 9) - 4) * 0.42 + (rnd(i + 1) - 0.5) * 0.16, x1 = mix(gx, tx + ((Math.floor(i / 3) % 4) - 1.5) * 0.4, k), z1 = mix(1.05 + row * 0.44, 1.05 + Math.floor(i / 12) * 0.5, k); return <MiniUser key={i} color={[...COL, P.hero, "#FF7AA8"][i % 7]} position={[mix(x0, x1, t), -0.3 + Math.abs(Math.sin(f * 0.6 + i)) * 0.12, mix(6.5, z1, t)]} rotation={[0, Math.PI + (rnd(i) - 0.5) * 0.5, 0]} scale={1.05} />; })}
      </Stage3D>
      <Toast at={a + 22} until={s - 2} tone="bad" y={40}>Quá tải</Toast><Toast at={s + 12} tone="ok" y={40}>Chia đều cho nhiều máy chủ</Toast>
    </Win>
  );
};
const sysDraw = (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = "#F7F9F8"; c.fillRect(0, 0, w, h); put(c, "Thiết kế hệ thống", w / 2, 62, 54);
  const B: [number, number, string, string][] = [[130, 290, "Người dùng", "#54626A"], [350, 290, "Cân tải", "#2F78D0"], [570, 200, "Máy chủ", "#1E8FA3"], [570, 380, "Hàng đợi", "#8C66E0"], [w - 90, 200, "Cache", "#D98A00"], [w - 90, 380, "Database", "#2B8A5C"]];
  [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5], [3, 5]].forEach(([a, b]) => line(c, [B[a][0], B[a][1], B[b][0], B[b][1]])); B.forEach(([x, y, t, k]) => { c.fillStyle = k; c.beginPath(); c.roundRect(x - 82, y - 40, 164, 80, 16); c.fill(); put(c, t, x, y + 2, 28, "#fff"); });
};
export const thawAt = () => at(4, "ý chính") - 2;
export const Thaw: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Người mới") - 5, t = thawAt(), yes = at(4, "đã trả lời");
  return (
    <Win i={3}>
      <Stage3D shakes={[t]} env={0.55} cam={[[a, [-0.8, 1.9, 6.7, 0, 1.45, -0.3]], [t, [-0.3, 1.8, 6.4, 0, 1.4, -0.3]], [t + 16, [0.6, 2.0, 7.7, 0, 1.6, -0.5]], [yes + 40, [1.0, 2.1, 7.2, 0, 1.6, -0.5]]]}>
        <Stand k="sys" draw={sysDraw} />
        <group position={[Math.sin(f * 2.2) * 0.03 * lerp(f, a + 8, t) * (f < t ? 1 : 0) - 0.5 * go(f, t + 6, 14), -0.3 + (f > yes ? Math.abs(Math.sin((f - yes) / 6)) * 0.22 : 0), 0.9]} rotation={[0, 0.2 * go(f, t + 6, 10), 0]} scale={0.78}><Mascot hits={[t]} happy={f > t + 4} armLift={f < t ? 0.75 : 0.65 + 0.25 * Math.sin(f / 4)} blinks={[]} /><Ice grow={1} breakAt={t} /></group>
        <Sparks at={t} from={[0, 1.0, 1.6]} n={40} color="#DDF6FF" speed={1.3} />
      </Stage3D>
    </Win>
  );
};

// ───────── 5. Simplify ─────────
const ROLE = ["Software Engineer", "Frontend Developer", "Data Analyst", "Backend Engineer", "ML Engineer", "QA Engineer", "Mobile Developer", "Data Engineer"], CITYN = ["New York", "Seattle", "Austin", "San Francisco", "Chicago", "Boston"];
const boardRow = (r: string, k: string, l: string, hk: number, hl: number) => (c: CanvasRenderingContext2D, w: number, h: number) => { c.fillStyle = "#12191D"; c.fillRect(0, 0, w, h); c.fillStyle = "#1C262B"; c.fillRect(0, h / 2, w, h / 2); c.fillStyle = "#0A0F12"; c.fillRect(0, h / 2 - 1.5, w, 3); put(c, r, 26, h / 2 + 2, 42, "#F2F5F5", "left", 600, 390); const chip = (x: number, ww: number, bg: string, ink: string, t: string) => { c.fillStyle = bg; c.beginPath(); c.roundRect(x, 11, ww, h - 22, 12); c.fill(); put(c, t, x + ww / 2, h / 2 + 2, 34, ink, "center", 700, ww - 16); }; chip(430, 220, hk ? "#2FD08F" : "#27343A", hk ? "#08130E" : "#8FE9C0", k); chip(668, 240, hl ? "#FFC542" : "#27343A", hl ? "#171003" : "#FFDF97", l); };
export const boardHit = () => at(5, "danh sách") + 1;
export const flips = () => { const s = at(5, "cập nhật") - 2; return [0, 1, 2, 3, 4].map((i) => s + i * 13); };
export const Jobs: React.FC<{ part: 0 | 1 | 2 }> = ({ part }) => {
  const f = useCurrentFrame(), a = at(5, "Cuối cùng") - 6, h = boardHit(), F = flips(), us = at(5, "Phần lớn") - 5, intern = at(5, "thực tập"), grad = at(5, "mới ra"), W = 4.6;
  const cam: [number, number[]][] = part === 0 ? [[a, [1.6, 2.0, 8.2, 0, 1.7, 0]], [h, [0.8, 2.1, 8.4, 0, 1.9, 0]], [F[0] - 4, [-0.4, 2.1, 8.0, 0, 1.95, 0]]] : part === 1 ? [[F[0] - 5, [-1.4, 2.3, 8.0, -0.15, 2.2, 0]], [intern, [0.2, 2.3, 7.8, 0.05, 2.2, 0]], [us, [0.6, 2.2, 8.2, 0, 2.1, 0]]] : [[us, [2.0, 2.3, 7.0, 0.7, 2.15, 0]], [us + 36, [1.0, 2.2, 8.4, 0.1, 2.0, 0]]];
  return (
    <Win i={4}>
      <Stage3D shakes={[h]} env={0.4} cam={cam}>
        <Podium pulseAt={h} /><Dust at={h} />
        <group position={[0, fall(f, h, 4.5, 9), -0.4]}>
          {[-1.7, 1.7].map((x) => <mesh key={x} position={[x, 0.4, -0.1]}><cylinderGeometry args={[0.07, 0.07, 1.1, 16]} /><Mat color="#AEB6BD" metal={0.8} rough={0.3} /></mesh>)}
          <RBox size={[W + 0.35, 3.3, 0.26]} r={0.1} position={[0, 2.35, -0.05]}><Mat color="#2A343A" rough={0.4} metal={0.3} /></RBox>
          <Txt text="Việc cho người mới" h={0.38} color="#8FE9C0" position={[0, 3.72, 0.1]} />
          {Array.from({ length: 6 }, (_, r) => { const fs = F.map((q) => q + r * 2), n = fs.filter((q) => f >= q + 3).length, last = fs.filter((q) => f >= q).pop(), t = last === undefined ? 1 : lerp(f, last, last + 6), g = r + n * 3, isI = g % 2 === 0;
            const hk = part === 1 && ((f >= intern && f < grad && isI) || (f >= grad && !isI)) ? 1 : 0, hl = part === 2 && f > us + 5 + r * 2 ? 1 : 0, role = ROLE[g % 8], kd = isI ? "Thực tập" : "Mới ra trường", lo = `${CITYN[(g * 5) % 6]}`;
            return <group key={r} position={[0, 3.24 - r * 0.45, 0.1]} rotation={[(t < 0.5 ? t : t - 1) * -Math.PI, 0, 0]}><Panel k={`jb:${role}${kd}${lo}${hk}${hl}`} w={W} h={0.4} draw={boardRow(role, kd, lo, hk, hl)} d={0.03} pad={0} frame="#0C1215" /></group>; })}
        </group>
        <group position={[part === 0 ? -1.55 : -1.75, 0, 1.2]} rotation={[0, 0.5, 0]} scale={0.62}><Mascot hits={[h]} blinks={[a + 8, h + 20, F[2]]} armLift={0.35 + 0.2 * Math.sin(f / 5)} happy={part === 1} /></group>
        <Sparks at={h} from={[0, 0.7, 0.9]} n={24} />
      </Stage3D>
    </Win>
  );
};
const JD: [string, number][][] = [[["Build web features with", 0], ["React", 1]], [["Write clean", 0], ["TypeScript", 2], ["code", 0]], [["Query data using", 0], ["SQL", 3]], [["Work with", 0], ["REST API", 4], ["and", 0], ["Git", 5]]];
const SK = ["React", "TypeScript", "SQL", "REST API", "Git"];
export const skillHits = () => { const s = at(5, "xem nhà") - 4, e = at(5, "kỹ năng gì.") + 4; return SK.map((_, i) => Math.round(mix(s, e, i / 4))); };
export const Skills: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "nên nếu") - 8, H = skillHits(), POS = [[610, 262], [400, 336], [480, 410], [390, 484], [655, 484]];
  const c = track(f, [[a, [760, 640]], ...H.flatMap((h, i): [number, number[]][] => [[h - 1, POS[i]], [h + 4, POS[i]]]), [H[4] + 16, [780, 600]]]);
  return (
    <Win i={4} mode="light">
      <div style={{ position: "absolute", inset: 0, background: "#E9F0EF", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ position: "absolute", left: 44, right: 44, top: 40, height: 520, borderRadius: 22, background: "#fff", border: "2px solid #DCE6E5", boxSizing: "border-box", padding: "34px 40px", translate: `0 ${(1 - go(f, a, 12)) * 50}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ width: 84, height: 84, borderRadius: 20, background: "#10181B", padding: 18, boxSizing: "border-box" }}>{ITEMS[4].icon}</div><div><div style={{ fontSize: 42, fontWeight: 700, letterSpacing: "-1.2px" }}>Software Engineer, New Grad</div><div style={{ fontSize: 28, color: "#5D6B70", fontWeight: 500, marginTop: 4 }}>Tin tuyển dụng (ví dụ)</div></div></div>
          <div style={{ marginTop: 40 }}>{JD.map((r, i) => <div key={i} style={{ height: 74, display: "flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 500, letterSpacing: "-0.8px" }}><div style={{ width: 11, height: 11, borderRadius: 6, background: "#A9B6B9", marginRight: 4 }} />{r.map(([t, k]) => { const g = k ? go(f, H[k - 1], 7) : 0; return <span key={t} style={{ position: "relative", fontWeight: k ? 700 : 500, padding: k ? "4px 12px" : 0 }}>{k > 0 && <span style={{ position: "absolute", inset: 0, borderRadius: 10, background: blend("#FFFFFF", COL[k - 1], 0.62), scale: `${g} 1`, transformOrigin: "0 50%" }} />}<span style={{ position: "relative" }}>{t}</span></span>; })}</div>)}</div>
        </div>
        <div style={{ position: "absolute", left: 44, right: 44, top: 594, fontSize: 36, fontWeight: 700, opacity: go(f, H[0], 8) }}>Kỹ năng cần học</div>
        <div style={{ position: "absolute", left: 44, right: 44, top: 656, display: "flex", flexWrap: "wrap", gap: 16 }}>{SK.map((s, i) => { const k = pop(f, H[i] + 5); return f >= H[i] + 5 && <div key={s} style={{ height: 68, borderRadius: 34, padding: "0 26px 0 14px", display: "flex", alignItems: "center", gap: 14, background: "#10181B", color: "#fff", fontSize: 34, fontWeight: 600, scale: String(k), translate: `0 ${(1 - Math.min(1, k)) * -90}px` }}><CheckDot size={40} />{s}</div>; })}</div>
      </div>
      <Cursor x={c[0]} y={c[1]} press={H.some((h) => f >= h && f < h + 4)} />
    </Win>
  );
};

// ───────── 6. Không đảm bảo, nhưng làm đều ─────────
export const breakAt = () => at(6, "đảm bảo") + 2;
export const NoPromise: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Không repo") - 6, b = breakAt(), g = Math.max(0, f - b - 1), half = (s: number) => <group position={[s * (1.2 + g * 0.035), 2.65 + g * 0.012 - g * g * 0.0055, 0]} rotation={[0, 0, -s * g * 0.028]}><RBox size={[2.38, 1.45, 0.3]} r={0.1}><Mat color={P.gear} rough={0.35} glow={0.15} /></RBox><Txt text={s < 0 ? "CÓ VIỆC" : "100%"} h={0.72} color="#17181B" position={[0, 0, 0.16]} /></group>;
  return (
    <Win title="Nói thật với bạn">
      <Stage3D shakes={[b]} cam={[[a, [1.4, 2.0, 9.4, 0, 1.75, 0]], [b, [0.5, 2.0, 9.0, 0, 1.75, 0]], [b + 40, [-0.7, 1.9, 8.4, 0, 1.45, 0]]]}>
        <Podium pulseAt={b} />{half(-1)}{half(1)}
        {f > b - 6 && g < 26 && <group position={[0, 2.65 + fall(f, b, 3.5, 6) - g * g * 0.004, 0.45]} rotation={[0, 0, 0.12]}><RBox size={[0.26, 1.9, 0.26]} r={0.06}><Mat color="#FF5A62" glow={0.3} /></RBox></group>}
        <group scale={0.8} position={[0, 0, 0.5]}><Mascot hits={[b]} blinks={[a + 8, b + 12, b + 26]} armLift={f > b ? 0.55 : 0.85} turn={f > b ? 0.22 * Math.sin((f - b) / 3.4) * Math.exp(-(f - b) / 26) : 0} /></group><Sparks at={b} from={[0, 2.6, 0.4]} n={34} />
      </Stage3D>
    </Win>
  );
};
export const Daily: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "nhưng làm") - 5, dif = at(6, "thì khác"), k = go(f, a + 2, dif + 14 - a, (t) => t), k2 = go(f, dif + 6, 22, (t) => t), NX = 20, S2 = 0.27, x = mix(-NX / 2, NX / 2 - 1, k) * S2, h = 0.1 + mix(0.32, 0.95, k) * 1.1;
  return (
    <Win title="Mỗi ô là một ngày">
      <Stage3D env={0.5} cam={[[a, [-3.6, 2.6, 6.2, -1.2, 0.5, -0.5]], [dif, [-0.6, 3.6, 8.0, 0.3, 0.5, 0]], [dif + 26, [0.6, 4.6, 9.4, 0, 0.35, 0.5]], [dif + 52, [0.9, 4.5, 9.0, 0, 0.35, 0.5]]]}>
        <group position={[0, -0.3, -0.9]}><Contrib nx={NX} nz={5} k={k} s={S2} val={(i, z) => Math.min(1, 0.22 + (i / NX) * 0.72 + rnd(i * 7 + z) * 0.12)} /><group position={[x, h + 0.12 + Math.abs(Math.sin(f * 0.42)) * 0.24, 0]} rotation={[0, 0.8, 0]} scale={0.46}><Mascot run={1} happy armLift={0.6} blinks={[]} /></group></group>
        <group position={[0, -0.3, 1.85]}><Contrib nx={NX} nz={5} k={k2} s={S2} val={(i, z) => (rnd(i * 13 + z * 3) > 0.86 ? 0.25 + rnd(i + z) * 0.3 : 0)} /></group>
        <group position={[-1.4, 0.1, 0.1]}><Block text="Đều mỗi ngày" bg="#2FD08F" size={[2.2, 0.4, 0.14]} h={0.3} /></group>
        {f > dif + 2 && <group position={[-0.95, 0.02, 2.85]} scale={pop(f, dif + 2)}><Block text="Theo cảm hứng" bg="#A9B6BC" size={[2.3, 0.4, 0.14]} h={0.3} /></group>}
      </Stage3D>
    </Win>
  );
};

export const keyHits = () => [at(7, "Lưu video") + 3, at(7, "follow") + 3, at(7, "bình luận") + 3, at(7, "và chia") + 5];
/** 5 repo đánh số dưới cửa sổ ở cuối video, để người xem chụp / lưu lại. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1372, display: "grid", gridTemplateColumns: "1fr 1.12fr", gap: 14 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 4, 9); return <div key={it.name} style={{ gridColumn: i === 4 ? "1 / 3" : undefined, justifySelf: i === 4 ? "center" : undefined, paddingRight: i === 4 ? 34 : 10, height: 72, borderRadius: 36, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 14, paddingLeft: 11, fontFamily: SANS, fontWeight: 600, fontSize: 29, letterSpacing: "-0.8px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap", boxSizing: "border-box" }}><div style={{ width: 48, height: 48, borderRadius: 24, background: it.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 28, flexShrink: 0 }}>{i + 1}</div>{it.name}</div>; })}</div>;
};
