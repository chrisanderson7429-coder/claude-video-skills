import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, C, L, MONO, P, SANS } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { CheckDot, Cursor, Toast, Window } from "../../components/Window";
import { Dust, Mat, RBox, Sparks, Stage3D } from "../../three/Stage3D";
import { Mascot } from "../../three/Props";
import { Beam, Block, fall, Mic, Txt, V3 } from "../../three/Kit";
import { hop, Panel, put } from "../../three/KitWork";
import { FilmCam, Magnifier, Mark } from "../../three/KitStudio";
import { Gift, Meter } from "../../three/KitNews";
import { Padlock } from "../../three/KitDesk";
import { Guy, lerp, Tag } from "../../three/Cast";
import { ChartRail, City, Clapper, Clay, Coin, curveY, Globe, House, Iceberg, layerAt, LineBox, PARTS, PhoneStack, Piggy, Pin, Speaker, StickMan, Tape, TimelineWall, Toolbox, Tree } from "../../three/KitFilm";

const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
export const ITEMS = ([
  ["Hoạt hình 3D", "#4C9BFF", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM4 12h16M12 4c-5 5-5 11 0 16M12 4c5 5 5 11 0 16", "/zach-3d-films"],
  ["Người que", "#FFC542", "M12 3a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM12 8v7M6.500 11h11M12 15l-4 6M12 15l4 6", "/stick-figure"],
  ["Tối giản", "#DDE6EA", "M4 20v-4h4v4M10 20v-8h4v8M16 20V8h4v12M18 3.500v1", "/minimalistic-graphics"],
  ["Bản đồ 3D", "#FF6B73", "M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "/map-route"],
  ["Tách lớp 3D", "#B48CFF", "M12 3l9 4-9 4-9-4zM3 12l9 4 9-4M3 17l9 4 9-4", "/breakdown"],
  ["Biểu đồ đường", "#2FD08F", "M4 4v16h16M7 16c5 0 7-3 11-10", "/graph"],
] as const).map(([name, color, d, cmd]) => ({ name, color, cmd, icon: ico(d, cmd === "/minimalistic-graphics" ? "#93A4AC" : color) }));
const COL = ITEMS.map((i) => i.color);
const Dot: React.FC<{ i?: number }> = ({ i }) => (i === undefined ? <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} /> : <div style={{ width: 26, height: 26 }}>{ITEMS[i].icon}</div>);
const Win: React.FC<{ i?: number; title?: string; url?: string; mode?: "dark" | "light"; children: React.ReactNode }> = ({ i, title, url, mode = "dark", children }) => <Window mode={mode} icon={<Dot i={i} />} title={title ?? (i === undefined ? "claude-animation-skills" : ITEMS[i].name)} url={url}>{children}</Window>;
type Ctx = CanvasRenderingContext2D;

/** Hình thu nhỏ của 6 kiểu, tự vẽ. */
const mini = (i: number) => (c: Ctx, w: number, h: number) => {
  c.fillStyle = ["#0E1D3A", "#FFD98A", "#050607", "#EEF3F5", "#14181D", "#FFFFFF"][i]; c.fillRect(0, 0, w, h); c.lineCap = "round"; c.lineJoin = "round"; const cx = w / 2;
  if (i === 0) { c.fillStyle = "#2E86D9"; c.beginPath(); c.arc(cx, h * 0.55, w * 0.34, 0, 7); c.fill(); c.fillStyle = "#46B564"; [[-0.12, 0.47, 0.13], [0.13, 0.6, 0.12], [-0.05, 0.68, 0.07]].forEach(([x, y, r]) => { c.beginPath(); c.arc(cx + x * w, y * h, r * w, 0, 7); c.fill(); }); c.fillStyle = "#fff"; for (let k = 0; k < 22; k++) c.fillRect(rnd(k) * w, rnd(k + 40) * h * 0.32, 4, 4); }
  if (i === 1) { c.fillStyle = "#E0A04E"; c.fillRect(0, h * 0.72, w, h); c.strokeStyle = "#1B1E22"; c.lineWidth = 11; c.fillStyle = "#fff"; c.beginPath(); c.arc(cx, h * 0.34, w * 0.17, 0, 7); c.fill(); c.stroke(); c.beginPath(); ([[cx, h * 0.46], [cx, h * 0.66], [cx - 34, h * 0.82]] as const).forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.moveTo(cx, h * 0.66); c.lineTo(cx + 34, h * 0.82); c.moveTo(cx - 48, h * 0.44); c.lineTo(cx, h * 0.52); c.lineTo(cx + 48, h * 0.42); c.stroke(); }
  if (i === 2) { c.strokeStyle = "#fff"; c.lineWidth = 3; [0.2, 0.32, 0.44, 0.58].forEach((q, k) => c.strokeRect(20 + k * 38, h - q * h, 30, q * h + 9)); c.fillStyle = "#fff"; c.beginPath(); c.arc(20 + 3 * 38 + 15, h * 0.36, 11, 0, 7); c.fill(); }
  if (i === 3) { c.fillStyle = "#CFD9DE"; for (let x = 0; x < 5; x++) for (let y = 0; y < 8; y++) c.fillRect(8 + x * 38, 8 + y * 40, 27, 28); c.strokeStyle = "#2F7FF0"; c.lineWidth = 11; c.beginPath(); c.moveTo(40, h); c.lineTo(40, h * 0.6); c.lineTo(117, h * 0.6); c.lineTo(117, h * 0.3); c.stroke(); c.fillStyle = "#E5383B"; c.beginPath(); c.arc(117, h * 0.25, 19, 0, 7); c.fill(); }
  if (i === 4) ["#DDF3FF", "#2F6FE8", "#B9C3C9", "#FFC542", "#00A9C7"].forEach((k, q) => { const y = h * (0.24 + q * 0.13); c.fillStyle = k; c.beginPath(); c.moveTo(cx, y - 30); c.lineTo(cx + 62, y); c.lineTo(cx, y + 30); c.lineTo(cx - 62, y); c.fill(); });
  if (i === 5) { put(c, "9.999", 20, h * 0.24, 54, "#10181B", "left", 800); c.strokeStyle = "#1FA34A"; c.lineWidth = 10; c.beginPath(); c.moveTo(22, h * 0.82); c.bezierCurveTo(w * 0.6, h * 0.8, w * 0.65, h * 0.72, w - 24, h * 0.42); c.stroke(); }
};
const Screen: React.FC<{ i: number; position?: V3; rotation?: V3; scale?: number }> = ({ i, ...p }) => <Panel k={`mini${i}`} w={0.95} h={1.6} d={0.1} pad={0.05} frame={COL[i]} draw={mini(i)} {...p} />;

// ───────── 0. Mở đầu ─────────
export const jamAt = () => at(0, "tắc,") - 1;
export const Knot: React.FC = () => {
  const f = useCurrentFrame(), k = at(0, "một ý") - 2, j = jamAt(), tight = 1 - 0.16 * go(f, j, 8), pull = f < j ? Math.sin(f / 2.4) * 0.12 : 0;
  return (
    <Win title="Giải thích sao đây?">
      <Stage3D shakes={[k, j]} cam={[[0, [-1.5, 2.0, 7.0, 0.1, 1.5, 0]], [k, [0.4, 2.1, 7.9, 0, 1.55, 0]], [j + 14, [1.0, 2.0, 7.0, 0.1, 1.5, 0]]]}>
        <group position={[0.45, 1.65, -0.3]} rotation={[0.2, f * (f < j ? 0.045 : 0.012), 0.15 + pull * 0.4]} scale={tight}><mesh castShadow><torusKnotGeometry args={[0.82, 0.2, 220, 22, 3, 5]} /><Mat color={f > j ? "#FF5A62" : P.accent} rough={0.35} glow={0.12} /></mesh></group>
        <Beam a={[-0.95, 0.35, 0.95]} b={[0.05 + pull, 1.1, 0.35]} color={f > j ? "#FF5A62" : P.accent} r={0.075} /><Tag at={k} text="Ý khó" bg="#FFFFFF" p={[0.5, 2.85, 1.0]} h={0.42} r={-0.04} />
        <Guy x={-1.18} rz={f < j ? 0.16 + pull : 0} armLift={f < j ? 0.35 + pull * 2 : 0.95} blinks={[20, 52, j + 8]} hits={[j]} turn={0.1 * Math.sin(f / 4)} />{f > j && <Tag at={j} text="Tắc!" bg="#FF5A62" p={[0.55, 0.15, 1.0]} h={0.5} w={1.45} r={0.05} />}<Sparks at={j} from={[0.45, 1.6, 0.6]} n={28} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};
export const LostCam: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "quay thì") - 5, h = at(0, "biết quay") - 2, r = Math.sin((f - a) / 6) * 1.5;
  return (
    <Win title="Quay cái gì bây giờ?">
      <Stage3D shakes={[h]} cam={[[a, [2.0, 2.4, 7.2, 0, 1.2, 0]], [h + 30, [-0.8, 2.1, 7.6, 0, 1.35, 0]]]}>
        <group position={[0.2, -0.3, -0.1]} rotation={[0, r, 0]} scale={1.15}><FilmCam rec /></group>{[[-1.4, 2.6], [1.5, 2.9], [0.2, 3.2], [1.75, 1.7]].map(([x, y], i) => f > a + 4 + i * 5 && <group key={i} position={[x, y + 0.08 * Math.sin(f / 5 + i), -0.4]} rotation={[0, 0, 0.15 * Math.sin(f / 6 + i * 2)]} scale={pop(f, a + 4 + i * 5)}><Txt text="?" h={0.9} color={["#FFC542", "#4C9BFF", "#FF7AA8", "#2FD08F"][i]} position={[0, 0, 0]} /></group>)}
        <Guy armLift={0.95} turn={r * 0.25} blinks={[a + 14]} />
      </Stage3D>
    </Win>
  );
};
export const coinHits = () => Array.from({ length: 6 }, (_, i) => at(0, "thuê dựng") + 4 + i * 6);
export const Pay: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "thuê dựng") - 5, h = at(0, "tốn tiền,") - 2, e = lerp(f, a + 6, h + 12);
  return (
    <Win title="Thuê dựng hoạt hình">
      <Stage3D shakes={[h]} cam={[[a, [-1.7, 2.0, 7.2, 0, 1.2, 0]], [h, [0.2, 2.1, 7.9, 0, 1.45, 0]], [h + 30, [0.9, 2.0, 7.3, 0, 1.4, 0]]]}>
        <group position={[0.2, -0.28, -0.1]} rotation={[0, -0.5 + 0.06 * Math.sin(f), 0]}><Piggy empty={e} /></group>
        {Array.from({ length: 22 }, (_, i) => { const t = lerp(f, a + 2 + i * 2.2, a + 20 + i * 2.2); return t > 0 && t < 1 && <Coin key={i} position={hop([0.2, 1.5, -0.1], [2.6 + rnd(i) * 0.5, 3.3 + rnd(i + 9), -0.5], t, 0.5)} rotation={[t * 7, t * 9 + i, 0]} scale={1.1} />; })}
        <Tag at={h} text="Tốn tiền" bg="#FF5A62" p={[0, 2.85, 0.1]} h={0.52} w={2.3} r={-0.04} /><Guy armLift={0.9 + 0.1 * Math.sin(f / 2)} color={P.hero} hits={[h]} blinks={[a + 12, h + 14]} />
      </Stage3D>
    </Win>
  );
};
export const offAt = () => at(0, "tắt máy.") - 1;
export const Editor: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "tự mở") - 5, t = at(0, "dòng thời") - 2, h = offAt(), pw = f < h ? 1 : Math.max(0, 1 - (f - h) / 12);
  return (
    <Win title="Phần mềm dựng phim">
      <Stage3D shakes={[t, h]} cam={[[a, [0.6, 1.0, 5.9, -0.5, 1.0, 0]], [t, [1.4, 1.3, 7.8, 0, 1.75, 0]], [h, [-0.6, 1.6, 8.6, 0, 1.7, 0]], [h + 24, [-0.9, 1.7, 7.9, 0, 1.6, 0]]]}>
        <group position={[0.1, 1.85, -1.3]} scale={1.05}><TimelineWall power={pw} shift={(f - a) * 0.035} /></group><Guy x={-0.9} z={1.0} s={0.5} ry={f < h ? 0.35 : 0.2} armLift={f < h ? 0.25 : 0.95} hits={[t, h]} blinks={[a + 18, t + 20, h + 10]} turn={0.15 * Math.sin(f / 5)} />
        {f < h && <Tag at={t} text="Dòng thời gian" bg="#FFFFFF" p={[0.65, 0.2, 0.9]} h={0.36} w={2.45} />}<Tag at={h + 4} text="Tắt máy" bg="#8D9AA0" p={[0.7, 0.2, 0.9]} h={0.42} w={1.95} />
      </Stage3D>
    </Win>
  );
};
export const boxAt = () => at(0, "claude animation") - 2;
export const Kit: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Có một") - 5, l = a + 12, cc = at(0, "Claude Code") - 2, h = boxAt(), o = go(f, h, 9);
  return (
    <Win url="artemnovitckii/claude-animation-skills">
      <Stage3D shakes={[l, h]} cam={[[a, [-1.6, 2.4, 7.4, 0, 1.1, 0]], [cc, [0.3, 2.3, 7.7, 0, 1.2, 0]], [h, [0.2, 2.5, 8.7, 0, 1.6, 0]], [h + 46, [-0.9, 2.3, 8.0, 0, 1.65, 0]]]}>
        <group position={[0.48, -0.28 + fall(f, l, 4.5, 10), -0.1]} rotation={[0, -0.12, 0]} scale={0.9}><Toolbox color={P.accent} open={o} text="claude animation skills" /></group>
        {ITEMS.map((it, i) => { const s = h + 4 + i * 4, k = pop(f, s), g = (i / 6) * 6.283 + f / 38; return f > s && <group key={it.name} position={[0.25 + Math.cos(g) * 1.45 * Math.min(1, k), mix(0.9, 2.35 + 0.35 * Math.sin(g), Math.min(1, k)), -0.2 + Math.sin(g) * 0.35]} scale={0.5 * k}><Screen i={i} /></group>; })}
        {f < h && <Tag at={at(0, "mã nguồn") - 2} text="Mã nguồn mở" bg={C.ok} p={[0.25, 2.35, 0]} h={0.42} w={2.65} />}{f < h && <Tag at={cc} text="cho Claude Code" bg="#FFFFFF" p={[0.25, 1.65, 0.2]} h={0.34} w={2.4} />}
        <Guy x={-1.4} s={0.48} armLift={f > h ? 0.95 : 0.4} hits={[l]} happy={f > h} blinks={[a + 24, cc + 8]} /><Dust at={l} /><Sparks at={h} from={[0.25, 1.2, 0]} n={40} />
      </Stage3D>
    </Win>
  );
};
export const riseAt = () => at(0, "nó dựng") - 1;
const CMD = "/graph lượt theo dõi";
export const Type: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "bạn gõ") - 5, h = riseAt(), v = at(0, "video dọc") - 1, n = Math.floor(lerp(f, a + 3, h - 5) * CMD.length), k = go(f, h, 16, EASE_IO), pc = Math.round(lerp(f, h, v + 12) * 100);
  return (
    <Win title="Gõ lệnh, máy tự dựng">
      <Stage3D shakes={[h, v + 12]} cam={[[a, [-0.9, 1.6, 6.9, -0.1, 1.15, 0]], [h, [0.3, 1.9, 7.6, 0.1, 1.45, 0]], [v + 40, [1.1, 2.0, 7.8, 0.2, 1.6, 0]]]}>
        <group position={[mix(0.1, -0.85, k), 1.35, mix(0, -0.7, k)]} rotation={[0, mix(0, 0.25, k), 0]}><Panel k={`cmd${n}`} w={2.95} h={1.75} frame="#3C4A52" draw={(c: Ctx, w, H) => { c.fillStyle = "#0B1013"; c.fillRect(0, 0, w, H); c.fillStyle = "#1B252B"; c.fillRect(0, 0, w, 52); ["#FF5F57", "#FEBC2E", "#28C840"].forEach((q, i) => { c.fillStyle = q; c.beginPath(); c.arc(32 + i * 32, 26, 10, 0, 7); c.fill(); }); c.textAlign = "left"; c.textBaseline = "middle"; c.font = `600 38px ${MONO}`; c.fillStyle = "#FF8A4C"; c.fillText(">", 28, 130); c.fillStyle = "#FFFFFF"; c.fillText(CMD.slice(0, n), 66, 130); c.fillStyle = "#8C9AA1"; c.font = `500 32px ${MONO}`; if (n >= CMD.length) { c.fillText("lệnh + ý tưởng", 66, 198); } }} /></group>
        {k > 0 && <group position={[1.18, mix(-1.4, 1.6, k), 0.3]} rotation={[0, -0.22, 0]}><Screen i={5} scale={1.55} />{pc < 100 && <group position={[0, -1.02, 0.25]}><RBox size={[1.5, 0.14, 0.06]} r={0.028}><Mat color="#3C4A52" /></RBox><RBox size={[Math.max(0.1, 1.5 * pc / 100), 0.14, 0.08]} r={0.03} position={[-0.75 + 0.75 * Math.max(0.067, pc / 100), 0, 0.01]}><Mat color={C.ok} glow={0.4} /></RBox></group>}{pc >= 100 && <Mark ok position={[0.6, -1.0, 0.3]} scale={0.8 * pop(f, v + 12)} />}</group>}
        <Tag at={v} text="Video dọc" bg={C.ok} p={[1.0, 3.1, 0.35]} h={0.36} w={1.9} /><Guy x={-1.35} z={1.1} s={0.5} armLift={0.5 + 0.35 * Math.sin(f / 2)} happy={f > v} hits={[h]} blinks={[a + 16]} />
      </Stage3D>
    </Win>
  );
};
export const sixAt = () => at(0, "6 kiểu") - 2;
export const Six: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Đây là") - 5, h = sixAt();
  return (
    <Win title="6 kiểu đáng thử">
      <Stage3D shakes={[h]} cam={[[a, [0, 2.9, 9.8, 0, 1.3, 0]], [h, [0, 2.3, 8.8, 0, 1.4, 0]], [h + 44, [0, 1.9, 7.6, 0, 1.4, 0]]]}>
        <mesh position={[0, -0.2, -0.3]}><cylinderGeometry args={[2.1, 2.2, 0.2, 70]} /><Mat color="#2F3B42" /></mesh>{ITEMS.map((it, i) => { const g = (i / 6) * 6.283 + (f - a) / 15; return <group key={it.name} position={[Math.sin(g) * 1.6, 0.85 + (1 - pop(f, a + 1 + i * 2)) * 1.5, -0.3 + Math.cos(g) * 1.6]} rotation={[0, g, 0]}><Screen i={i} scale={0.98} /></group>; })}
        <Tag at={h} text="6 kiểu" bg={P.accent} p={[0, 2.85, 0]} h={0.6} w={2.3} /><group position={[0, -0.1, -0.3]} scale={0.55}><Mascot armLift={0.9} happy hits={[h]} /></group><Sparks at={h} from={[0, 2.7, 0.3]} n={30} />
      </Stage3D>
    </Win>
  );
};

// ───────── Bảng clap đầu mỗi kiểu ─────────
const HEAD: [number, string, string][] = [[1, "Đầu tiên", "hoạt hình"], [2, "Thứ 2", "người que,"], [3, "Thứ 3", "đồ họa"], [4, "Thứ 4", "bản đồ"], [5, "Thứ 5", "tách lớp"], [6, "Cuối cùng", "biểu đồ"]];
export const clapAt = (i: number) => at(HEAD[i][0], HEAD[i][1]) + 6;
export const nameAt = (i: number) => at(HEAD[i][0], HEAD[i][2]) - 1;
const CAMS: V3[] = [[-2.0, 1.8, 6.9], [2.2, 2.6, 6.8], [-1.2, 3.0, 6.9], [2.0, 1.2, 6.9], [-2.2, 2.4, 6.8], [1.5, 2.9, 6.9]];
export const Clap: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame(), t = clapAt(i), a = t - 11, h = nameAt(i), c = CAMS[i], open = f < t - 3 ? 0.55 + 0.45 * lerp(f, a, t - 4) : Math.max(0, 1 - (f - t + 3) / 3), side = i % 2 ? 1 : -1;
  return (
    <Win i={i} title={`Kiểu ${i + 1} / 6`}>
      <Stage3D shakes={[t, h]} cam={[[a, [c[0], c[1], c[2] + 0.6, 0, 1.5, 0]], [h, [c[0] * 0.25, 1.95, 7.9, 0, 1.52, 0]], [h + 40, [-c[0] * 0.3, 1.9, 7.5, 0, 1.52, 0]]]}>
        <group position={[0, 1.75 + 0.3 * Math.exp(-Math.max(0, f - t) / 4) * (f > t ? -0.3 : 0), -0.2]} rotation={[0, side * 0.08, side * 0.025]}><Clapper open={open} color={COL[i]} no={`Kiểu ${i + 1}`} cmd={ITEMS[i].cmd} /></group>
        <Guy x={side * 1.35} z={1.0} s={0.48} ry={-side * 0.5} armLift={f < t ? 0.95 : 0.55} color={i === 2 ? "#F1F5F6" : COL[i]} hits={[t]} happy={f > h} blinks={[h + 12]} /><Tag at={h} text={ITEMS[i].name} bg={COL[i]} p={[-side * 0.42, 0.18, 1.05]} h={0.36} />
        <Sparks at={t} from={[-0.2, 2.7, 0.2]} n={22} color={COL[i]} />
      </Stage3D>
    </Win>
  );
};

// ───────── 1. Trái Đất ngừng quay ─────────
export const stopAt = () => at(1, "ngừng quay.") - 1;
const ON: [number, number][] = [[-1.05, 0.62], [-0.45, 1.02], [0.15, 0.55], [0.75, 0.95], [1.35, 0.5], [2.2, 0.8], [3.0, 0.6], [3.9, 0.9], [4.6, 0.55], [5.3, 1.0]];
export const Earth: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "ví dụ") - 5, h = stopAt(), R = 1.5, w = 0.055, th = w * (Math.min(f, h) - h), g = Math.max(0, f - h), sh = g > 0 ? Math.exp(-g / 7) * Math.sin(g * 1.6) * 0.06 : 0;
  return (
    <Win i={0} title="Nếu Trái Đất ngừng quay?">
      <Stage3D bg="#0A1430" ground="#0A1430" floor={false} shakes={[h]} cam={[[a, [-1.2, 2.6, 8.4, 0, 1.35, 0]], [h, [0.1, 2.5, 7.6, 0, 1.5, 0]], [h + 12, [0.5, 2.5, 8.6, 0.2, 1.6, 0]], [h + 46, [1.0, 2.4, 8.0, 0.25, 1.6, 0]]]}>
        {Array.from({ length: 90 }, (_, i) => <mesh key={i} position={[(rnd(i) - 0.5) * 13, 1.5 + (rnd(i + 100) - 0.5) * 9, -6 - rnd(i + 200) * 2]}><circleGeometry args={[0.015 + 0.03 * rnd(i + 300), 8]} /><meshBasicMaterial color="#FFFFFF" fog={false} /></mesh>)}
        <group position={[sh, 1.15, 0]}><Globe r={R} spin={th + 1.9} />
          {ON.map(([lo, la], i) => { const v = g * (0.05 + 0.02 * rnd(i)), up = g * 0.022 * (1 + rnd(i + 3)); return <group key={i} rotation={[0, th + lo, 0]}><group rotation={[Math.PI / 2 - la, 0, 0]}><group position={[v, R - 0.02 + up, 0]} rotation={[g * 0.05 * (rnd(i) - 0.5), 0, -g * 0.11]} scale={0.48}>{i % 3 === 0 ? <House color={["#FFFFFF", "#FFE2B0", "#FFD0E0", "#CFE3FF"][i % 4]} /> : i % 3 === 1 ? <Tree /> : <group scale={0.6}><Mascot color={[COL[1], P.hero, COL[4]][Math.floor(i / 3) % 3]} armLift={f > h ? 1 : 0.3} /></group>}</group></group></group>; })}</group>
        {f > h && Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[-2 + ((g * 0.22 + i * 0.9) % 5), 0.3 + rnd(i) * 2.6, 1.7]}><boxGeometry args={[0.8, 0.02, 0.02]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.5 * Math.exp(-g / 30)} /></mesh>)}
      </Stage3D>
      {f > h && <Toast at={h + 3} y={706}>Mọi thứ văng theo đà</Toast>}
    </Win>
  );
};

// ───────── 2. Người que ─────────
export const stickHits = () => [at(2, "kịch bản,") - 2, at(2, "lời đọc,") - 2, at(2, "nhạc") - 2, at(2, "hiệu ứng") - 1];
export const Stick: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "có kịch") - 5, H = stickHits(), n = H.filter((h) => f >= h).length;
  const arms: [number, number] = n === 0 ? [-0.8, -0.8] : n === 1 ? [-0.5, 0.5] : n === 2 ? [-0.9, 0.25] : n === 3 ? [0.7 + 0.5 * Math.sin(f / 2.5), 0.7 - 0.5 * Math.sin(f / 2.5)] : [1.0, 1.0];
  return (
    <Win i={1} title="Phim người que">
      <Stage3D bg="#FFDF9A" ground="#E6AA5A" env={1} tint={0.15} shakes={H} cam={[[a, [-1.0, 1.7, 7.5, 0, 1.45, 0]], [H[2], [0.3, 1.8, 8.0, 0, 1.6, 0]], [H[3] + 30, [0.6, 1.7, 7.2, 0, 1.6, 0]]]}>
        <mesh position={[-2.0, 3.1, -5]}><circleGeometry args={[0.8, 40]} /><meshBasicMaterial color="#FF9D5C" toneMapped={false} fog={false} /></mesh>{[-2.9, 0.4, 3.2].map((x, i) => <mesh key={x} position={[x, -0.3, -4.5]}><circleGeometry args={[1.5 + i * 0.3, 40, 0, Math.PI]} /><meshBasicMaterial color={i % 2 ? "#8CCB7A" : "#6FB868"} toneMapped={false} fog={false} /></mesh>)}
        <group position={[0, -0.28 + (n >= 3 ? Math.abs(Math.sin(f / 4)) * 0.2 : 0), 0]}><StickMan arms={arms} walk={n === 3 ? f / 3 : 0} open={n === 2 || n === 4 ? 0.5 + 0.5 * Math.sin(f / 2) : 0} scale={1.0} /></group>
        {n >= 1 && <group position={[1.35, 1.75, 0.1]} rotation={[0, -0.15, 0.08]} scale={pop(f, H[0])}><Panel k="kb" w={1.0} h={1.3} d={0.05} pad={0.03} frame="#1B1E22" draw={(c: Ctx, w, h) => { c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h); put(c, "Kịch bản", w / 2, 36, 38, "#1B1E22", "center", 800); c.fillStyle = "#9AA7AD"; for (let i = 0; i < 5; i++) c.fillRect(20, 74 + i * 34, (w - 40) * (i % 2 ? 0.65 : 1), 12); }} /></group>}
        {n >= 2 && <group position={[-1.3, 1.25, 0.3]} scale={0.5 * pop(f, H[1])}><Mic glow={0.5 + 0.5 * Math.sin(f / 2)} /></group>}{n >= 2 && n < 4 && <Tag at={H[1]} text="Lời đọc" bg="#FFFFFF" p={[-1.3, 2.5, 0.3]} h={0.28} w={1.25} />}
        {n >= 3 && [0, 1, 2, 3].map((i) => { const q = ((f - H[2]) / 34 + i / 4) % 1; return <group key={i} position={[(i - 1.5) * 0.9, 2.2 + q * 1.1, -0.3]} rotation={[0, 0, 0.25 * Math.sin(f / 5 + i)]} scale={Math.sin(Math.PI * q)}><Txt text={i % 2 ? "♪" : "♫"} h={0.62} color={["#E5383B", "#2F6FD8", "#1B9E66", "#8E5BFF"][i]} position={[0, 0, 0]} /></group>; })}
        {n >= 4 && <group position={[1.0, 0.45, 0.9]} rotation={[0, 0, -0.08]} scale={0.66 * pop(f, H[3]) * (1 + 0.06 * Math.sin(f))}><mesh position={[0, 0, -0.06]}><circleGeometry args={[0.95, 9]} /><meshBasicMaterial color="#E5383B" /></mesh><mesh position={[0, 0, -0.05]} rotation={[0, 0, 0.35]}><circleGeometry args={[0.82, 9]} /><meshBasicMaterial color="#FFC542" /></mesh><Txt text="BÙM!" h={0.55} color="#1B1E22" position={[0, 0, 0]} /></group>}
      </Stage3D>
    </Win>
  );
};
export const lapHits = () => { const s = at(2, "nên phải") - 1, e = at(2, "qua vài"); return [s, (s + e) / 2 + 3, e + 6].map(Math.round); };
export const Pottery: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Hai kiểu") - 5, H = lapHits(), k = [0, 1, 2].reduce((s, i) => s + go(f, H[i], 9) / 3, 0.0), n = H.filter((h) => f >= h).length;
  return (
    <Win title="Phải chỉnh vài lượt">
      <Stage3D shakes={H} cam={[[a, [-1.5, 2.3, 7.6, 0, 1.3, 0]], [H[0], [0.2, 2.2, 7.6, 0, 1.4, 0]], [H[2] + 32, [1.0, 2.0, 7.0, 0.1, 1.45, 0]]]}>
        <group position={[0.3, -0.25, -0.2]}><Clay k={k} color={blend("#B9835A", COL[1], k)} /></group>{f < H[0] && <Tag at={a + 12} text="2 kiểu đầu: video hoàn chỉnh" bg="#FFFFFF" p={[0.05, 2.75, 0]} h={0.3} w={4.0} />}
        {n > 0 && <group key={n} position={[0.3, 2.9, 0]} scale={pop(f, H[n - 1])}><Block text={`Lượt ${n}`} bg={[COL[3], COL[1], C.ok][n - 1]} size={[1.75, 0.7, 0.18]} h={0.48} /></group>}
        <Guy x={-1.3} z={0.85} armLift={0.35 + 0.15 * Math.sin(f / 2)} blinks={[a + 14, H[1] + 6]} happy={n > 2} hits={H} />{H.map((h) => <Sparks key={h} at={h} from={[0.3, 1.2, 0.8]} n={16} />)}
      </Stage3D>
    </Win>
  );
};

// ───────── 3. Trắng đen tối giản ─────────
const BH = [0.4, 0.75, 1.15, 1.6, 2.1];
export const hopHits = () => { const s = at(3, "một chấm") + 2; return BH.map((_, i) => s + i * 10); };
export const Mono: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "các bậc") - 5, H = hopHits(), q = at(3, "kèm một") - 1, X = (i: number) => -1.6 + i * 0.8, i = Math.max(0, H.filter((h) => f >= h).length - 1), n = Math.min(4, i + 1), p0: V3 = [X(i), BH[i] + 0.14, 0], p1: V3 = [X(n), BH[n] + 0.14, 0], b: V3 = f < H[0] ? [X(0), BH[0] + 0.14 + fall(f, H[0], 3, 12), 0] : i < 4 ? hop(p0, p1, lerp(f, H[i] + 2, H[i] + 10), 0.45) : p0;
  return (
    <Win i={2} title="Trắng đen tối giản">
      <Stage3D bg="#030405" ground="#030405" floor={false} env={0.2} tint={0} cam={[[a, [-3.2, 1.6, 7.0, -0.6, 0.9, 0]], [H[0], [-1.2, 1.9, 7.4, -0.2, 1.3, 0]], [H[4], [0.9, 2.4, 7.8, 0.1, 1.55, 0]], [H[4] + 50, [-0.5, 2.0, 8.4, 0, 1.5, 0]]]}>
        {BH.map((h, k) => { const g = go(f, a - 8 + k * 6, 16, EASE_IO); return g > 0 && <LineBox key={k} position={[X(k), -0.3, 0]} w={0.72} h={Math.max(0.01, (h + 0.3) * g)} d={0.72} />; })}
        {f > H[0] - 12 && <group position={b}><mesh><sphereGeometry args={[0.13, 26, 20]} /><meshBasicMaterial color="#FFFFFF" toneMapped={false} /></mesh><pointLight intensity={2} color="#FFFFFF" /></group>}{H.map((h, k) => { const g = (f - h) / 14; return g > 0 && g < 1 && <mesh key={k} position={[X(k), BH[k] + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.2 + g * 0.8}><ringGeometry args={[0.56, 0.6, 50]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={1 - g} /></mesh>; })}
        {f > H[4] && Array.from({ length: 26 }, (_, k) => { const g = k * 2.4 + f / 60, r = 0.5 + rnd(k) * 0.9, o = go(f, H[4], 20); return <mesh key={k} position={[X(4) + Math.cos(g) * r * o, BH[4] + 0.35 + Math.sin(g) * r * o * 0.8, -0.2]}><circleGeometry args={[0.018, 8]} /><meshBasicMaterial color="#FFFFFF" /></mesh>; })}
      </Stage3D>
      <div style={{ position: "absolute", top: 92, left: 0, right: 0, textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: 46, letterSpacing: "-0.5px", color: "#FFFFFF", opacity: go(f, q, 14), translate: `0 ${(1 - go(f, q, 14)) * 16}px` }}>Mỗi bước nhỏ đều đáng giá.</div>
    </Win>
  );
};

// ───────── 4. Bản đồ 3D ─────────
export const pinAt = () => at(4, "rơi xuống") + 4;
export const Map3D: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "đường đi") - 5, h = pinAt(), k = go(f, a + 3, h - a - 10, EASE_IO);
  return (
    <Win i={3} title="Đường đi tự vẽ">
      <Stage3D bg="#C9DAE2" ground="#C9DAE2" floor={false} env={0.45} tint={0.05} shakes={[h]} cam={[[a, [-2.5, 3.6, 4.6, -1.3, 0.2, 1.0]], [a + 34, [-0.9, 5.0, 4.3, -0.3, 0.1, 0.1]], [h, [1.0, 4.8, 4.5, 0.4, 0.35, -0.4]], [h + 24, [1.5, 4.0, 4.3, 0.75, 0.4, -0.6]]]}>
        <City k={k} rise={go(f, a - 6, 16)} n={6} />{f > h - 9 && <group position={[1.55, 0.03 + fall(f, h, 3.5, 9), -0.93]} scale={[1, 1 - 0.3 * Math.exp(-Math.max(0, f - h) / 3) * (f >= h ? 1 : 0), 1] as unknown as number}><Pin scale={0.85} /></group>}
        {f > h && [0, 6].map((d) => { const g = (f - h - d) / 20; return g > 0 && g < 1 && <mesh key={d} position={[1.55, 0.06, -0.93]} rotation={[-Math.PI / 2, 0, 0]} scale={0.3 + g * 1.1}><ringGeometry args={[0.5, 0.58, 50]} /><meshBasicMaterial color="#E5383B" transparent opacity={1 - g} /></mesh>; })}
      </Stage3D>
      <div style={{ position: "absolute", left: 34, top: 34, background: "#fff", borderRadius: 24, padding: "16px 26px", boxShadow: "0 12px 34px rgba(30,60,80,.2)", fontFamily: SANS, color: "#10181B" }}><div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-1px" }}>{f >= h ? "Đã tới" : `${Math.max(1, Math.ceil(9 * (1 - k)))} phút`}</div><div style={{ fontSize: 26, fontWeight: 500, color: "#5D6B70" }}>{f >= h ? "Tiệm bánh mì" : `còn ${(2.8 * (1 - k)).toFixed(1).replace(".", ",")} km`}</div></div>
    </Win>
  );
};
export const fakeAt = () => at(4, "hình minh") - 1;
export const notAt = () => at(4, "không phải") - 1;
export const Model: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Thành phố") - 5, h = fakeAt(), n = notAt();
  return (
    <Win i={3} title="Chỉ là mô hình">
      <Stage3D shakes={[h, n]} cam={[[a, [1.0, 3.5, 7.0, 0.1, 0.95, 0]], [h, [0.2, 2.9, 8.3, 0, 1.4, 0]], [n + 34, [-0.8, 2.6, 7.9, 0, 1.45, 0]]]}>
        <RBox size={[3.1, 0.2, 2.3]} r={0.06} position={[0.35, 0.5, -0.2]}><Mat color="#C98F55" /></RBox>{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => <Beam key={`${x}${z}`} a={[0.35 + x * 1.3, -0.3, -0.2 + z * 0.9]} b={[0.35 + x * 1.3, 0.45, -0.2 + z * 0.9]} color="#8A6242" r={0.08} />)}
        <group position={[0.35, 0.68, -0.2]} rotation={[0, 0.25 + 0.2 * Math.sin(f / 20), 0]} scale={0.42}><City k={1} n={4} /><Pin position={[1.55, 0.05, -0.93]} scale={1.2} /></group>
        {f < n ? <Tag at={h} text="Hình minh họa" bg={COL[1]} p={[0.25, 2.6, -0.2]} h={0.48} w={2.95} /> : <group position={[0.15, 2.6, -0.1]} rotation={[0, 0, -0.03]} scale={pop(f, n)}><Block text="Không phải bản đồ thật" bg="#FF5A62" size={[4.0, 0.72, 0.16]} h={0.43} /></group>}
        <Guy armLift={f > n ? 0.95 : 0.3} x={-1.4} z={1.0} s={0.58} hits={[h, n]} blinks={[a + 14, n + 12]}><Magnifier r={0.38} position={[1.15, -0.1, 0.6]} rotation={[0, 0, 1.2]} /></Guy><Sparks at={n} from={[0.2, 2.6, 0.2]} n={20} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};

// ───────── 5. Tách lớp ─────────
export const burstAt = () => at(5, "bung ra") - 1;
export const partHits = () => PARTS.map((_, i) => at(5, "phần nào") - 4 + i * 5);
export const Explode: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "một chiếc") - 5, h = burstAt(), H = partHits(), k = go(f, h, 22, EASE_IO);
  return (
    <Win i={4} title="Từng lớp của chiếc điện thoại">
      <Stage3D shakes={[h]} cam={[[a, [-1.5, 2.2, 6.0, 0, 1.3, 0]], [h, [-0.2, 2.0, 6.8, 0, 1.45, 0]], [H[0], [0.3, 1.8, 8.6, 0.25, 1.55, 0]], [H[5] + 24, [1.1, 1.9, 8.0, 0.25, 1.55, 0]]]}>
        <PhoneStack k={k} position={[mix(0, -0.5, k), 1.55, -0.1]} rotation={[0, mix(0.5, 0.3, k) + Math.sin(f / 25) * 0.08, 0]} />
        {PARTS.map((t, i) => { const q = layerAt(i, k), y = 1.55 + q[1]; return f > H[i] && <group key={t}><Beam a={[0.1, y, q[2] - 0.1]} b={[mix(0.1, 1.05, go(f, H[i], 5)), y, 0.25]} color="#FFFFFF" r={0.014} /><group position={[1.55, y, 0.25]} scale={pop(f, H[i] + 2)}><Block text={t} bg={["#DDF3FF", "#7FA8FF", "#D3D9DE", "#6FD9A5", "#FFC542", "#5FD0E6"][i]} size={[1.2, 0.36, 0.1]} h={0.24} /></group></group>; })}<Sparks at={h} from={[0, 1.5, 0.4]} n={26} color="#D9C8FF" />
      </Stage3D>
    </Win>
  );
};
export const onlyAt = () => at(5, "chỉ là") - 1;
export const OnlyPhone: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Hiện mẫu") - 5, h = onlyAt();
  return (
    <Win i={4} title="Mẫu có sẵn">
      <Stage3D shakes={[h]} cam={[[a, [-1.9, 1.9, 7.9, -0.3, 1.4, 0]], [h, [0.2, 1.9, 8.2, 0, 1.45, 0]], [h + 36, [0.4, 1.8, 7.3, 0, 1.4, 0]]]}>
        {[-1.45, 0, 1.45].map((x, i) => <group key={x} position={[x, -0.3, -0.3]}><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.6, 0.66, 0.6, 50]} /><Mat color={i === 1 ? blend("#3C4A52", COL[4], go(f, h, 8) * 0.8) : "#2F3B42"} /></mesh>{i === 1 && f > h && <mesh position={[0, 2.0, 0]}><coneGeometry args={[0.9, 3.4, 40, 1, true]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.12} side={2} depthWrite={false} /></mesh>}</group>)}
        <group position={[0, 1.2 + 0.05 * Math.sin(f / 8), -0.3]} rotation={[0, f / 22, 0]} scale={0.62 + 0.12 * go(f, h, 8)}><PhoneStack k={0.22 + 0.1 * Math.sin(f / 10)} /></group>
        <group position={[-1.45, 0.85, -0.3]} rotation={[0, 0.4, 0]}><RBox size={[0.95, 0.06, 0.62]} r={0.02} position={[0, 0, 0]}><Mat color="#56636B" /></RBox><group position={[0, 0.02, -0.3]} rotation={[-0.25, 0, 0]}><RBox size={[0.95, 0.64, 0.05]} r={0.02} position={[0, 0.33, 0]}><Mat color="#6C7880" /></RBox></group></group>
        <group position={[1.45, 0.95, -0.3]} rotation={[0, -0.4, 0]}><RBox size={[0.85, 0.55, 0.35]} r={0.08}><Mat color="#56636B" /></RBox><mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.22, 0.25, 30]} /><Mat color="#3A464D" /></mesh><RBox size={[0.25, 0.12, 0.2]} r={0.04} position={[-0.2, 0.32, 0]}><Mat color="#6C7880" /></RBox></group>
        {f > h && [-1.45, 1.45].map((x, i) => <group key={x} position={[x, 1.25, 0.25]} scale={0.75 * pop(f, h + 4 + i * 4)}><Padlock open={0} /></group>)}<Tag at={h} text="Chỉ có điện thoại" bg={COL[4]} p={[0, 2.95, 0]} h={0.46} w={3.3} />
      </Stage3D>
    </Win>
  );
};

// ───────── 6. Biểu đồ ─────────
const RW = 3.5;
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const Chart: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "chạy cùng") - 6, e = at(6, "tăng dần.") + 8, k = 0.03 + 0.97 * go(f, a + 2, e - a, (t) => t * t * (3 - 2 * t)), t = Math.min(0.97, k), y = curveY(t), sl = Math.atan2(curveY(t + 0.015) - curveY(t - 0.015), 0.03 * RW), n = 120 + 99880 * Math.pow(k, 2.6);
  return (
    <Win i={5} mode="light" title="Số liệu chạy thành phim">
      <Stage3D bg="#EAF2F2" ground="#DDE8E8" env={1} tint={0.1} shakes={[e]} cam={[[a, [-2.4, 1.3, 5.6, -1.2, 0.75, 0]], [a + 34, [-1.2, 1.7, 7.4, -0.4, 1.35, 0]], [e, [1.3, 2.4, 8.6, 0.1, 1.85, 0]], [e + 24, [0.8, 2.3, 8.2, 0.1, 1.85, 0]]]}>
        <ChartRail k={k} w={RW} color="#1FA34A" /><group position={[(t - 0.5) * RW, y + 0.02, 0]} rotation={[0, 0, sl]}><RBox size={[0.66, 0.26, 0.56]} r={0.07} position={[0, 0.24, 0]}><Mat color="#FF5A62" rough={0.3} /></RBox><group position={[0, 0.26, 0]} rotation={[0, 0.85, 0]} scale={0.34}><Mascot armLift={1} happy /></group></group>
        {f > e - 2 && <Sparks at={e - 2} from={[1.6, 2.7, 0.3]} n={40} color="#FFC542" />}
      </Stage3D>
      <div style={{ position: "absolute", left: 40, top: 30, fontFamily: SANS, color: "#0B0B0C" }}><div style={{ fontSize: 34, fontWeight: 600, color: "#5D6B70" }}>Lượt theo dõi</div><div style={{ fontSize: 118, fontWeight: 800, letterSpacing: "-5px", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>{fmt(n)}</div></div><Toast at={a + 12} y={718}>Số ví dụ</Toast>
    </Win>
  );
};
export const realAt = () => at(6, "số thật") - 1;
export const RealData: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Nhớ đưa") - 5, h = realAt(), g = Math.max(0, f - h);
  return (
    <Win i={5} title="Đưa số thật">
      <Stage3D shakes={[h]} cam={[[a, [1.5, 2.0, 7.5, 0, 1.35, 0]], [h, [0, 2.0, 7.9, 0, 1.45, 0]], [h + 42, [-0.8, 1.9, 7.3, 0, 1.4, 0]]]}>
        <mesh position={[0.35, 0.05, -0.2]}><cylinderGeometry args={[1.45, 1.55, 0.7, 60]} /><Mat color="#3C4A52" /></mesh><mesh position={[0.35, 0.41, -0.2]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.42, 0.04, 10, 70]} /><meshBasicMaterial color={f > h ? COL[5] : "#FF5A62"} toneMapped={false} /></mesh>
        <group position={[0.35 + g * 0.16, 1.05 + g * 0.1 - g * g * 0.004, -0.2 + g * 0.03]} rotation={[g * 0.06, 0.15 * Math.sin(f / 6), -g * 0.17]}>{g < 40 && <Block text="Số bịa" bg="#FF5A62" size={[2.1, 1.05, 0.5]} h={0.52} />}</group>{f > h - 8 && <group position={[0.35, 1.05 + fall(f, h, 4, 8), -0.2]} rotation={[0, -0.1, 0]}><Block text="Số thật" bg={COL[5]} size={[2.3, 1.15, 0.55]} h={0.58} /></group>}
        {f > h + 8 && <Mark ok position={[1.5, 2.15, 0.2]} scale={1.1 * pop(f, h + 8)} r={0.11} />}<Guy armLift={f > h ? 0.95 : 0.5} color={COL[5]} hits={[h]} happy={f > h} blinks={[a + 10]} /><Sparks at={h} from={[0.35, 1, 0.3]} n={34} color="#BFFFD2" /><Dust at={h} />
      </Stage3D>
    </Win>
  );
};

// ───────── 7. Cài đặt ─────────
export const setHits = () => [at(7, "máy Mac") - 1, at(7, "ffmpeg,") - 1, at(7, "Node") - 1, at(7, "và Python,") + 3, at(7, "tải repo") - 1, at(7, "chạy file") - 1];
export const Setup: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "Về cài") - 8, H = setHits(), on = (i: number) => f >= H[i], cl = "git clone …/claude-animation-skills", ins = "./install.sh", n1 = Math.floor(Math.max(0, f - H[4]) * 1.7), n2 = Math.floor(Math.max(0, f - H[5]) * 1.5);
  const chip = (i: number, t: string, s: string, w: string) => { const e = go(f, a + 3 + i * 3, 9); return <div key={t} style={{ width: w, height: 150, borderRadius: 26, background: "#fff", border: `4px solid ${on(i) ? "#8BD6A2" : "#DCE6E5"}`, boxSizing: "border-box", padding: "20px 26px", position: "relative", opacity: e, translate: `0 ${(1 - e) * 40}px`, scale: String(on(i) ? 1 + 0.05 * Math.exp(-(f - H[i]) / 5) : 1) }}><div style={{ fontSize: 45, fontWeight: 800, letterSpacing: "-1.5px", whiteSpace: "nowrap" }}>{t}</div><div style={{ fontSize: 28, fontWeight: 500, color: "#5D6B70", marginTop: 6 }}>{s}</div>{on(i) && <div style={{ position: "absolute", right: 20, top: 20, scale: String(pop(f, H[i])) }}><CheckDot size={46} /></div>}</div>; };
  return (
    <Win mode="light" title="Cần chuẩn bị gì?">
      <div style={{ position: "absolute", inset: 0, background: "#EEF4F3", padding: 32, boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>{chip(0, "Mac hoặc Linux", "hệ điều hành", "100%")}{chip(1, "ffmpeg", "ghép video", "calc(33.33% - 12px)")}{chip(2, "Node", "bản 18 trở lên", "calc(33.33% - 12px)")}{chip(3, "Python", "từ bản 3.9", "calc(33.33% - 12px)")}</div>
        <div style={{ marginTop: 22, height: 360, borderRadius: 26, background: "#10181B", padding: "28px 32px", boxSizing: "border-box", fontFamily: MONO, fontWeight: 600, fontSize: 33, lineHeight: 1.6, opacity: go(f, a + 14, 10), whiteSpace: "nowrap" }}><div style={{ display: "flex", gap: 11, marginBottom: 14 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}</div>{on(4) ? <div style={{ color: "#fff" }}><span style={{ color: "#FF8A4C" }}>$ </span>{cl.slice(0, n1)}</div> : <div style={{ color: "#fff" }}><span style={{ color: "#FF8A4C" }}>$ </span>{f % 16 < 9 ? "▌" : ""}</div>}{on(5) && <div style={{ color: "#fff", fontSize: 56, marginTop: 10 }}><span style={{ color: "#FF8A4C" }}>$ </span>{ins.slice(0, n2)}</div>}{on(5) && n2 > ins.length + 3 && <div style={{ color: "#4BE07A", fontSize: 36 }}>Cài xong</div>}{on(5) && n2 > ins.length + 3 && <div style={{ display: "flex", gap: 22, fontSize: 26 }}>{[0, 1, 3, 5].map((i, q) => { const t = H[5] + 12 + q * 5; return <span key={i} style={{ color: ["#7FB6FF", "#FFD06B", "", "#FF8F95", "", "#5FE3AC"][i], opacity: go(f, t, 5), translate: `0 ${(1 - go(f, t, 7)) * 18}px` }}>{ITEMS[i].cmd}</span>; })}</div>}</div>
      </div>
      <Cursor x={track(f, [[a, [840]], [H[0], [700]], [H[1], [200]], [H[2], [480]], [H[3], [760]], [H[4], [620]], [H[5] + 20, [800]]])[0]} y={track(f, [[a, [740]], [H[0], [120]], [H[1], [290]], [H[2], [290]], [H[3], [290]], [H[4], [480]], [H[5] + 20, [560]]])[0]} hand press={H.some((h) => f >= h - 1 && f < h + 3)} />
    </Win>
  );
};
const MORE = ["/vox", "/low-poly", "/sims", "/ps2", "/dan-koe", "/minecraft"];
export const moreHits = () => MORE.map((_, i) => at(7, "còn nhiều") + i * 4);
export const Berg: React.FC = () => {
  const f = useCurrentFrame(), a = at(7, "Trong repo") - 5, H = moreHits(), d = go(f, H[0] - 6, 26, EASE_IO), SP: V3[] = [[-0.85, -0.65, 1.0], [0.85, -0.6, 1.0], [-1.0, -1.35, 1.05], [0.75, -1.3, 1.1], [-0.82, -2.0, 1.0], [0.85, -1.98, 0.95]];
  return (
    <Win title="Còn nhiều kiểu khác">
      <Stage3D bg={blend("#8FD3F2", "#0E4A78", d)} ground="#0B3A60" floor={false} env={0.9} tint={0.1} cam={[[a, [-1.2, 1.5, 6.6, 0, 0.75, 0]], [H[0] - 8, [-0.3, 1.1, 7.2, 0, 0.4, 0]], [H[3], [0.4, -0.3, 9.6, 0, -0.3, 0]], [H[5] + 30, [0.8, -0.3, 9.2, 0, -0.3, 0]]]}>
        <group position={[0, 0.06 * Math.sin(f / 12), 0]} rotation={[0, 0, 0.02 * Math.sin(f / 14)]}><Iceberg /><group position={[0, 1.2, 0.1]} scale={0.42}><Mascot armLift={0.9} happy={f > H[0]} blinks={[a + 12]} /></group><group position={[0.02, 0.5, 0.78]}><Block text="6 kiểu" bg={P.accent} size={[1.2, 0.42, 0.1]} h={0.3} /></group>{MORE.map((t, i) => f > H[i] && <group key={t} position={SP[i]} scale={pop(f, H[i])}><Block text={t} bg={["#FFC542", "#FF7AA8", "#FFFFFF", "#B48CFF", "#2FD08F", "#FFFFFF"][i]} size={[t.length * 0.14 + 0.35, 0.44, 0.12]} h={0.28} /></group>)}</group>
        {Array.from({ length: 16 }, (_, i) => { const q = (f / 70 + rnd(i)) % 1; return <mesh key={i} position={[(rnd(i + 20) - 0.5) * 5, -3.2 + q * 3.1, 1.4]}><sphereGeometry args={[0.03 + 0.04 * rnd(i + 40), 10, 8]} /><meshBasicMaterial color="#D6F2FF" transparent opacity={0.6} /></mesh>; })}
      </Stage3D>
    </Win>
  );
};

// ───────── 8. Nhớ 3 điều ─────────
export const threeHits = () => { const s = at(8, "3 điều.") - 2; return [s - 4, s + 2, s + 8]; };
export const Three: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "Nhớ 3") - 6, H = threeHits();
  return (
    <Win title="Nhớ 3 điều">
      <Stage3D shakes={H} cam={[[a, [-1.6, 1.4, 7.6, 0, 1.3, 0]], [H[2], [0.2, 1.9, 8.2, 0, 1.45, 0]], [H[2] + 26, [0.6, 1.9, 7.5, 0, 1.45, 0]]]}>
        {H.map((h, i) => <group key={h} position={[(i - 1) * 1.45, 1.05 + fall(f, h, 4.5, 8), -0.2]} rotation={[0, (1 - i) * 0.12, (i - 1) * -0.03]}><RBox size={[1.25, 1.9, 0.4]} r={0.14}><Mat color={[COL[3], COL[1], COL[5]][i]} glow={0.12} /></RBox><Txt text={String(i + 1)} h={1.35} color="#10181B" position={[0, 0, 0.21]} /></group>)}<Tag at={H[2] + 2} text="Nhớ 3 điều" bg="#FFFFFF" p={[0, 2.85, 0]} h={0.5} w={2.6} />
        <Guy x={0} z={1.25} s={0.42} ry={0} armLift={0.95} hits={H} blinks={[H[2] + 12]} />{H.map((h, i) => <Sparks key={h} at={h} from={[(i - 1) * 1.45, 0.3, 0.3]} n={14} />)}
      </Stage3D>
    </Win>
  );
};
const No: React.FC<{ n: number; text: string; at: number; bg: string; p?: V3; w: number }> = ({ n, text, at: a, bg, p = [0, 3.0, 0], w }) => { const f = useCurrentFrame(); return f > a ? <group position={p} scale={pop(f, a)}><group position={[-w / 2 - 0.08, 0, 0.06]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.4, 0.4, 0.2, 40]} /><Mat color="#10181B" /></mesh><Txt text={String(n)} h={0.5} color={bg} position={[0, 0, 0.11]} /></group><Block text={text} bg={bg} size={[w, 0.66, 0.16]} h={0.42} position={[0.2, 0, 0]} /></group> : null; };
export const muteAt = () => at(8, "video không") - 1;
export const Mute: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "4 kiểu") - 5, h = muteAt(), m = go(f, h, 7);
  return (
    <Win title="Điều 1: không có tiếng">
      <Stage3D shakes={[h]} cam={[[a, [-1.6, 1.9, 7.9, 0, 1.45, 0]], [h, [0.2, 1.9, 8.5, 0, 1.6, 0]], [h + 40, [0.9, 1.9, 7.9, 0, 1.6, 0]]]}>
        {[2, 3, 4, 5].map((i, q) => <group key={i} position={[-1.65 + q * 0.58, 1.55 - Math.abs(q - 1.5) * 0.12, -0.9 + Math.abs(q - 1.5) * 0.15]} rotation={[0, (1.5 - q) * 0.12, 0]} scale={0.62 * pop(f, a + 2 + q * 4)}><Screen i={i} /></group>)}
        <group position={[1.3, -0.28, 0]} rotation={[0, -0.3, f < h ? 0.03 * Math.sin(f) : 0]} scale={0.8}><Speaker mute={m} color={COL[3]} /></group>{f > h && <group position={[1.18, 0.9, 1.0]}><Mark ok={false} scale={1.7 * pop(f, h)} /></group>}
        <No n={1} text="Video không tiếng" at={h} bg={COL[3]} w={3.1} /><Guy x={-1.2} z={1.05} armLift={f > h ? 0.2 : 0.8} blinks={[a + 14, h + 12]} hits={[h]} /><Sparks at={h} from={[1.1, 1.2, 0.8]} n={24} color="#FF9BA1" />
      </Stage3D>
    </Win>
  );
};
export const enAt = () => at(8, "là tiếng Anh,") + 2;
export const English: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "Giọng đọc") - 5, h = enAt();
  return (
    <Win title="Điều 2: giọng đi kèm">
      <Stage3D shakes={[h]} cam={[[a, [1.5, 1.8, 7.2, 0, 1.4, 0]], [h, [0, 1.9, 8.3, 0, 1.6, 0]], [h + 34, [-0.8, 1.9, 7.9, 0, 1.6, 0]]]}>
        <group position={[0.35, -0.28, -0.1]} scale={0.95}><Mic glow={0.5 + 0.5 * Math.sin(f / 2)} /></group>{["Hello!", "So...", "Today"].map((t, i) => { const q = ((f - a) / 36 + i / 3) % 1, s = i % 2 ? 1 : -1; return <group key={t} position={[0.35 + s * (0.5 + q * 1.0), 1.5 + q * 0.9, 0.3]} scale={Math.sin(Math.PI * q)}><Block text={t} bg={["#FFFFFF", COL[0], "#FFFFFF"][i]} size={[1.0, 0.42, 0.12]} h={0.28} /></group>; })}
        <No n={2} text="Giọng kèm: tiếng Anh" at={h} bg={COL[1]} w={3.5} /><Guy armLift={0.4} blinks={[a + 12, h + 10]} hits={[h]} turn={0.15 * Math.sin(f / 8)} /><Sparks at={h} from={[0.35, 2.2, 0.3]} n={18} />
      </Stage3D>
    </Win>
  );
};
export const tapeAt = () => at(8, "file giọng") + 3;
export const fixAt = () => at(8, "phụ đề.") + 2;
export const Vietnam: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "làm tiếng") - 5, h = tapeAt(), s = at(8, "soát lại") - 4, x = fixAt(), k = go(f, h - 9, 9, (t) => t * t), ok = f >= x;
  return (
    <Win title="Làm tiếng Việt">
      <Stage3D shakes={[h, x]} cam={[[a, [-1.5, 2.0, 7.6, 0, 1.35, 0]], [h, [-0.2, 2.0, 7.9, 0, 1.4, 0]], [s + 8, [0.3, 2.0, 8.3, 0, 1.55, 0]], [x + 24, [0.9, 1.9, 7.8, 0.1, 1.55, 0]]]}>
        <group position={[0.3, -0.28, -0.4]}><RBox size={[2.9, 1.25, 1.2]} r={0.12} position={[0, 0.62, 0]}><Mat color="#3C4A52" /></RBox><RBox size={[1.95, 0.14, 0.5]} r={0.04} position={[0, 1.24, 0.1]}><Mat color="#0B1013" /></RBox><Txt text="Giọng Việt" h={0.3} color={f > h ? "#4BE07A" : "#6C7880"} position={[0, 0.5, 0.61]} /></group>
        {(f < s + 2) && <group position={[0.3, mix(3.6, 1.42, k), -0.3]} rotation={[0, 0, (1 - k) * 0.2]}><Tape text="Giọng của bạn" color={COL[1]} /></group>}
        {f > s && <group position={[0.3, 2.3, 0]} scale={pop(f, s)}><Panel k={`sub${ok}`} w={3.3} h={1.1} d={0.1} frame={ok ? C.ok : "#FF5A62"} draw={(c: Ctx, w, H) => { c.fillStyle = "#10181B"; c.fillRect(0, 0, w, H); put(c, "Phụ đề", w / 2, 48, 36, "#8C9AA1", "center", 600); put(c, ok ? "Bánh mì nóng giòn" : "Bánh mỳ nóng dòn", w / 2, 132, 70, ok ? "#FFFFFF" : "#FF9BA1", "center", 800); }} />{!ok && <Magnifier r={0.42} position={[mix(-1.1, 1.0, lerp(f, s, x)), -0.1, 0.5]} />}{ok && <Mark ok position={[1.55, -0.5, 0.3]} scale={0.9 * pop(f, x)} r={0.11} />}</group>}
        <Guy armLift={f < h ? 0.95 : 0.5} hits={[h]} happy={ok} blinks={[a + 14, h + 12]} /><Sparks at={h} from={[0.3, 1.2, 0.2]} n={22} /><Sparks at={x} from={[0.4, 2.2, 0.4]} n={22} color="#BFFFD2" />
      </Stage3D>
    </Win>
  );
};
export const planAt = () => at(8, "theo gói") - 1;
export const Cost: React.FC = () => {
  const f = useCurrentFrame(), a = at(8, "Và bộ") - 5, g = at(8, "miễn phí, nhưng") - 1, c = at(8, "nhưng Claude") - 2, h = planAt();
  return (
    <Win title="Điều 3: chi phí">
      <Stage3D shakes={[g, h]} cam={[[a, [-1.7, 1.9, 7.3, -0.5, 1.2, 0]], [g, [-0.8, 1.9, 8.1, -0.2, 1.4, 0]], [c + 14, [0.4, 1.9, 8.7, 0.1, 1.6, 0]], [h + 36, [0.9, 1.9, 8.1, 0.1, 1.6, 0]]]}>
        <group position={[-0.75, -0.28, -0.3]} rotation={[0, 0.2, 0]}><Gift color={COL[5]} s={1.15} text="0đ" open={0} /></group><Tag at={g} text="Skill miễn phí" bg={COL[5]} p={[-0.75, 1.65, 0]} h={0.34} w={2.1} />
        <group position={[1.15, -0.3, -0.4]} scale={0.82 * (f > c ? pop(f, c) : 0.001)}><Meter run={Math.max(0, f - c) / 30} title="Claude Code" /></group><No n={3} text="Vẫn tính theo gói" at={h} bg="#FF8A4C" w={3.1} p={[0, 3.05, 0]} />
        <Guy x={-1.35} z={1.2} s={0.46} armLift={f > c ? 0.9 : 0.5} happy={f < c} hits={[g, h]} blinks={[c + 8]} /><Sparks at={h} from={[1.1, 1.8, 0.3]} n={20} />
      </Stage3D>
    </Win>
  );
};

export const keyHits = () => [at(9, "Lưu video") + 3, at(9, "follow") + 3, at(9, "bình luận") + 3, at(9, "và chia") + 5];
/** Sáu kiểu dưới cửa sổ ở cuối video. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1366, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 3, 9); return <div key={it.name} style={{ height: 74, borderRadius: 37, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 15, paddingLeft: 10, fontFamily: SANS, fontWeight: 600, fontSize: 33, letterSpacing: "-1px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap", boxSizing: "border-box" }}><div style={{ width: 52, height: 52, borderRadius: 26, background: "#10181B", padding: 12, boxSizing: "border-box", flexShrink: 0 }}>{it.icon}</div>{it.name}</div>; })}</div>;
};
