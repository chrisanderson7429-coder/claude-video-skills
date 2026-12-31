// Linh vật của kênh: robot giáp navy, viền vàng, tai nghe phát sáng, mặt màn hình.
// Dùng thay cho Mascot: cùng props, vật gắn trên đầu đặt trong children (gốc ở đỉnh đầu, y = ROBOT_TOP).
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { go, mix } from "../lib";
import { squash } from "./Props";
import { canvasTex } from "./textures";

type V3 = [number, number, number];
export const ROBOT_TOP = 1.9;
const NAVY = "#1F2D54", DARK = "#10172B", GOLD = "#F2AE3D", CREAM = "#F3E6D3", CYAN = "#35D6FF";

/** Khối bầu dục vuông góc (superellipsoid): n = 2 là bầu dục, n càng lớn càng vuông. UV chiếu thẳng từ mặt trước. */
const ovoid = (r: V3, n = 2.5, patch: [number, number, number, number] = [0, Math.PI * 2, 0, Math.PI]) => {
  const g = new THREE.SphereGeometry(1, 56, 40, ...patch), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = Math.pow(Math.abs(x) ** n + Math.abs(y) ** n + Math.abs(z) ** n, -1 / n);
    p.setXYZ(i, x * k * r[0], y * k * r[1], z * k * r[2]); uv.setXY(i, (x * k + 1) / 2, (y * k + 1) / 2);
  }
  g.computeVertexNormals();
  return g;
};
/** Vật liệu có viền sáng xanh (rim light) để giáp tối vẫn tách khỏi nền tối. */
const armor = (color: string, metalness: number, roughness: number, rim: number) => {
  const m = new THREE.MeshStandardMaterial({ color, metalness, roughness });
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(0.10, 0.62, 0.95) * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.9) * ${rim.toFixed(2)};`); };
  m.customProgramCacheKey = () => `rim${rim}`;
  return m;
};
const makeMats = () => ({
  navy: armor(NAVY, 0.35, 0.28, 0.95), dark: armor(DARK, 0.4, 0.4, 0.45), cream: armor(CREAM, 0, 0.36, 0.12),
  gold: new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.72, roughness: 0.24, emissive: "#8A4B00", emissiveIntensity: 0.4 }),
  cyan: new THREE.MeshBasicMaterial({ color: CYAN, toneMapped: false }),
});
let mats: ReturnType<typeof makeMats> | null = null;
const M = () => (mats ??= makeMats());

type Mood = "open" | "blink" | "happy";
/** Mặt màn hình. glow = chỉ phần phát sáng (mắt, mày). */
const faceTex = (mood: Mood, glow: boolean) => canvasTex(`rb:${mood}:${glow}`, 1024, 672, (c) => {
  c.fillStyle = glow ? "#000" : "#070B16"; c.fillRect(0, 0, 1024, 672);
  if (!glow) {
    const g = c.createRadialGradient(512, 720, 40, 512, 720, 330); g.addColorStop(0, CREAM); g.addColorStop(0.45, "rgba(243,230,211,.9)"); g.addColorStop(1, "rgba(243,230,211,0)");
    c.save(); c.scale(1, 1); c.fillStyle = g; c.fillRect(0, 380, 1024, 292); c.restore();
  }
  c.lineCap = "round";
  for (const s of [-1, 1]) {
    const x = 512 + s * 196, y = 312;
    c.save(); c.translate(x, y); c.scale(1.12, 1.12);
    c.strokeStyle = CYAN; c.shadowColor = "#19B9FF"; c.shadowBlur = glow ? 34 : 0;
    if (mood === "open") {
      c.fillStyle = "#8CEBFF"; c.beginPath(); c.roundRect(-82, -98, 164, 196, 78); c.fill(); c.shadowBlur = 0;
      const g = c.createLinearGradient(0, -80, 0, 84); g.addColorStop(0, "#04101E"); g.addColorStop(0.5, "#063A5E"); g.addColorStop(1, "#1FC8FF");
      c.fillStyle = g; c.beginPath(); c.ellipse(-s * 8, 2, 60, 78, 0, 0, 7); c.fill();
      c.fillStyle = "#020811"; c.beginPath(); c.ellipse(-s * 8, -4, 35, 46, 0, 0, 7); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(16, -40, 21, 0, 7); c.fill(); c.beginPath(); c.arc(-26, 34, 9, 0, 7); c.fill();
    } else {
      c.lineWidth = 30; c.beginPath();
      if (mood === "happy") c.arc(0, 40, 74, Math.PI * 1.12, Math.PI * 1.88); else { c.moveTo(-66, 6); c.quadraticCurveTo(0, 26, 66, 6); }
      c.stroke();
    }
    c.lineWidth = 24; c.beginPath(); c.arc(s * 6, mood === "happy" ? -52 : -30, 118, Math.PI * (1.5 - 0.17), Math.PI * (1.5 + 0.17)); c.stroke();
    c.restore();
  }
  if (!glow) {
    c.strokeStyle = c.fillStyle = "#0A0E18"; c.lineWidth = 15; c.beginPath();
    if (mood === "happy") { c.moveTo(440, 492); c.quadraticCurveTo(512, 512, 584, 492); c.quadraticCurveTo(572, 584, 512, 584); c.quadraticCurveTo(452, 584, 440, 492); c.fill(); c.fillStyle = "#FF7C6B"; c.beginPath(); c.ellipse(512, 566, 34, 15, 0, 0, 7); c.fill(); }
    else { c.moveTo(440, 502); c.quadraticCurveTo(512, 562, 584, 502); c.stroke(); }
  }
});
const coinTex = () => canvasTex("rb:coin", 256, 256, (c) => {
  const g = c.createLinearGradient(40, 20, 210, 240); g.addColorStop(0, "#E79A1E"); g.addColorStop(0.5, "#A9620A"); g.addColorStop(1, "#D98B18"); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
  c.fillStyle = c.strokeStyle = "#FFE9A8"; c.shadowColor = "#FFD25E"; c.shadowBlur = 12;
  [[62, 160, 36], [110, 138, 58], [158, 112, 84]].forEach(([x, y, h]) => c.fillRect(x, y, 36, h));
  c.lineWidth = 13; c.lineCap = "round"; c.beginPath(); c.moveTo(58, 134); c.quadraticCurveTo(122, 122, 172, 70); c.stroke();
  c.beginPath(); c.moveTo(198, 42); c.lineTo(190, 96); c.lineTo(146, 54); c.fill();
});

// thân tiện tròn, dẹt theo z
const PROFILE: [number, number][] = [[0.02, 0.33], [0.24, 0.35], [0.28, 0.43], [0.3, 0.52], [0.36, 0.63], [0.42, 0.74], [0.42, 0.82], [0.34, 0.9], [0.18, 0.95], [0.02, 0.96]], FLAT = 0.74;
const front = (x: number, y: number, up = 0.006): THREE.Vector3 => {
  let i = 1; while (i < PROFILE.length - 1 && y > PROFILE[i][1]) i++;
  const [r0, y0] = PROFILE[i - 1], [r1, y1] = PROFILE[i], r = mix(r0, r1, (y - y0) / (y1 - y0));
  return new THREE.Vector3(x, y, r * FLAT * Math.sqrt(Math.max(0, 1 - (x / r) ** 2)) + up);
};
const makeGeo = () => {
  const line = (pts: [number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => front(x, y)), false, "centripetal"), 32, r, 8);
  const sides = [-1, 1];
  return {
    head: ovoid([0.74, 0.54, 0.6], 2.35), cream: ovoid([0.66, 0.465, 0.56], 2.6), visor: ovoid([0.535, 0.345, 0.52], 3.1),
    crest: ovoid([0.752, 0.552, 0.612], 2.35, [Math.PI * 0.44, Math.PI * 0.12, Math.PI * 0.02, Math.PI * 0.23]), crestEdge: ovoid([0.747, 0.546, 0.606], 2.35, [Math.PI * 0.415, Math.PI * 0.17, 0, Math.PI * 0.265]),
    crestGlow: ovoid([0.757, 0.557, 0.617], 2.35, [Math.PI * 0.465, Math.PI * 0.07, Math.PI * 0.205, Math.PI * 0.03]),
    torso: new THREE.LatheGeometry(PROFILE.map(([r, y]) => new THREE.Vector2(r, y)), 56),
    gold: sides.flatMap((s) => [line([[s * 0.3, 0.88], [s * 0.27, 0.78], [s * 0.2, 0.72]], 0.011), line([[s * 0.31, 0.6], [s * 0.2, 0.52], [s * 0.1, 0.47], [0, 0.46]], 0.011)]),
    glow: sides.map((s) => line([[s * 0.315, 0.66], [s * 0.28, 0.57], [s * 0.225, 0.46]], 0.017)),
    fore: ovoid([0.165, 0.2, 0.165], 2.5), fist: ovoid([0.125, 0.105, 0.135], 3), finger: ovoid([0.105, 0.05, 0.032], 2.6), thumb: ovoid([0.053, 0.055, 0.105], 2.4), plate: ovoid([0.05, 0.085, 0.11], 2.6),
    boot: ovoid([0.165, 0.13, 0.23], 2.8), sole: ovoid([0.175, 0.04, 0.24], 3), hip: ovoid([0.27, 0.1, 0.2], 2.6), shoulder: ovoid([0.16, 0.16, 0.16], 2.3), pad: ovoid([0.185, 0.18, 0.18], 2.3, [0, Math.PI * 2, 0, Math.PI * 0.5]),
  };
};
let geo: ReturnType<typeof makeGeo> | null = null;
const G = () => (geo ??= makeGeo());

const Ring: React.FC<{ r: number; t: number; m: THREE.Material; position?: V3; rotation?: V3; scale?: V3; arc?: number }> = ({ r, t, m, arc = Math.PI * 2, ...p }) => <mesh material={m} {...p}><torusGeometry args={[r, t, 12, 48, arc]} /></mesh>;

/** s = -1: bên trái màn hình. lift 0..1 giơ tay sang ngang rồi lên cao; thumb 0..1 đưa tay ra trước giơ ngón cái; swing = vung tay khi chạy. */
const Arm: React.FC<{ s: 1 | -1; lift: number; thumb: number; swing: number }> = ({ s, lift, thumb, swing }) => {
  const m = M(), g = G(), t = thumb;
  return (
    <group position={[s * 0.46, 0.82, 0]} rotation={[mix(swing, -0.72, t), 0, s * mix(0.22 + lift * 1.5, 0.42, t)]}>
      <mesh geometry={g.shoulder} material={m.dark} castShadow />
      <group rotation={[0, 0, s * 0.5]}><mesh geometry={g.pad} material={m.navy} castShadow /><Ring r={0.183} t={0.016} m={m.gold} rotation={[Math.PI / 2, 0, 0]} /></group>
      <mesh position={[0, -0.17, 0]} material={m.dark} castShadow><capsuleGeometry args={[0.085, 0.14, 6, 20]} /></mesh>
      <group position={[0, -0.28, 0]} rotation={[mix(-0.25 - Math.abs(swing) * 0.7, -1.1, t), 0, s * mix(0.1 + lift * 0.75, -0.42, t)]}>
        <mesh geometry={g.fore} material={m.navy} position={[0, -0.13, 0]} castShadow />
        <Ring r={0.152} t={0.018} m={m.gold} position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} />
        <Ring r={0.158} t={0.013} m={m.cyan} position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, s === 1 ? -0.9 : Math.PI - 0.9]} arc={1.8} />
        <Ring r={0.125} t={0.022} m={m.gold} position={[0, -0.275, 0]} rotation={[Math.PI / 2, 0, 0]} />
        {/* bàn tay nắm, ngón cái theo +z: tay đưa ra trước thì ngón cái chỉ lên */}
        <group position={[0, -0.38, 0]} scale={1.2}>
          <mesh geometry={g.fist} material={m.dark} castShadow />
          {[-0.095, -0.032, 0.032, 0.095].map((z) => <mesh key={z} geometry={g.finger} material={m.navy} position={[-s * 0.02, -0.085, z]} castShadow />)}
          <mesh geometry={g.plate} material={m.gold} position={[s * 0.095, -0.03, 0]} />
          <mesh geometry={g.thumb} material={m.navy} position={[s * 0.045, -0.045, 0.13 + 0.085 * t]} castShadow />
        </group>
      </group>
    </group>
  );
};

export const Robot: React.FC<{ hits?: number[]; blinks?: number[]; turn?: number; armLift?: number; happy?: boolean; run?: number; /** 0..1: giơ ngón cái (tay bên trái màn hình). */ thumb?: number; children?: React.ReactNode }> = ({ hits = [], blinks = [], turn = 0, armLift = 0, happy, run = 0, thumb = 0, children }) => {
  const f = useCurrentFrame(), m = M(), g = useMemo(G, []);
  const sy = squash(f, hits) + Math.sin(f / 11) * 0.008, sx = 1 + (1 - sy) * 0.6;
  const mood: Mood = blinks.some((b) => f >= b && f < b + 4) ? "blink" : happy ? "happy" : "open";
  const step = f * 0.75, sway = Math.sin(f / 19) * 0.025;
  return (
    <group rotation={[0, turn, 0]} scale={[sx, sy, sx]}>
      {[-1, 1].map((s) => {
        const ph = step + (s > 0 ? Math.PI : 0), up = run * 0.15 * Math.max(0, Math.sin(ph)), z = run * 0.24 * Math.cos(ph);
        return (
          <group key={s} position={[s * 0.19, up, z]}>
            <mesh material={m.dark} position={[-s * 0.03, 0.29, -z * 0.5]} castShadow><capsuleGeometry args={[0.085, 0.14, 6, 20]} /></mesh>
            <mesh geometry={g.boot} material={m.navy} position={[0, 0.14, 0.04]} castShadow />
            <mesh geometry={g.sole} material={m.gold} position={[0, 0.04, 0.045]} castShadow />
            <Ring r={0.118} t={0.018} m={m.gold} position={[0, 0.255, 0]} rotation={[Math.PI / 2, 0, 0]} />
            <mesh material={m.cyan} position={[0, 0.165, 0.265]}><boxGeometry args={[0.13, 0.02, 0.012]} /></mesh>
          </group>
        );
      })}
      <mesh geometry={g.hip} material={m.navy} position={[0, 0.37, 0]} castShadow />
      <group scale={[1, 1, FLAT]}><mesh geometry={g.torso} material={m.navy} castShadow receiveShadow /><Ring r={0.29} t={0.016} m={m.gold} position={[0, 0.43, 0]} rotation={[Math.PI / 2, 0, 0]} /><Ring r={0.235} t={0.024} m={m.gold} position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]} /></group>
      {g.gold.map((x, i) => <mesh key={i} geometry={x} material={m.gold} />)}
      {g.glow.map((x, i) => <mesh key={i} geometry={x} material={m.cyan} />)}
      <group position={[0, 0.68, 0.3]} rotation={[-0.1, 0, 0]}>
        <mesh material={m.gold} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.165, 0.175, 0.05, 48]} /></mesh>
        <mesh position={[0, 0, 0.027]}><circleGeometry args={[0.14, 48]} /><meshBasicMaterial map={coinTex()} toneMapped={false} /></mesh>
        <Ring r={0.15} t={0.017} m={m.gold} position={[0, 0, 0.026]} />
      </group>
      {([-1, 1] as const).map((s) => <Arm key={s} s={s} lift={armLift} thumb={s === -1 ? thumb : 0} swing={run * 0.75 * Math.cos(step + (s > 0 ? 0 : Math.PI))} />)}
      <mesh material={m.dark} position={[0, 0.96, 0]}><cylinderGeometry args={[0.15, 0.17, 0.16, 32]} /></mesh>
      <group position={[0, 1.0, 0]} rotation={[0, 0, sway + thumb * -0.07]}>
        <group position={[0, 0.36, 0]}>
          <mesh geometry={g.head} material={m.navy} castShadow />
          <mesh geometry={g.crestEdge} material={m.dark} /><mesh geometry={g.crest} material={m.gold} /><mesh geometry={g.crestGlow}><meshBasicMaterial color="#FFE7A0" toneMapped={false} /></mesh>
          <mesh geometry={g.cream} material={m.cream} position={[0, -0.045, 0.14]} castShadow />
          <mesh geometry={g.visor} position={[0, 0.0, 0.225]}><meshStandardMaterial key={mood} map={faceTex(mood, false)} emissiveMap={faceTex(mood, true)} emissive="#FFFFFF" emissiveIntensity={1.05} roughness={0.24} metalness={0.05} envMapIntensity={0.4} /></mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.72, -0.02, 0]} rotation={[0, 0, -s * Math.PI / 2]}>
              <mesh material={m.dark} castShadow><cylinderGeometry args={[0.27, 0.29, 0.16, 48]} /></mesh>
              <mesh material={m.navy} position={[0, 0.1, 0]} castShadow><cylinderGeometry args={[0.2, 0.265, 0.09, 48]} /></mesh>
              <Ring r={0.262} t={0.03} m={m.gold} position={[0, 0.055, 0]} rotation={[Math.PI / 2, 0, 0]} />
              <Ring r={0.145} t={0.02} m={m.cyan} position={[0, 0.145, 0]} rotation={[Math.PI / 2, 0, 0]} />
            </group>
          ))}
        </group>
        <group position={[0, ROBOT_TOP - 1.0, 0]}>{children}</group>
      </group>
    </group>
  );
};
/** Đưa giá trị từ a sang b mượt, bắt đầu ở frame `at` (dùng cho armLift, thumb). */
export const ease = (f: number, at: number, a = 0, b = 1, d = 9) => mix(a, b, go(f, at, d));

/** Mặt robot dạng icon phẳng, dùng ở nhãn và thanh tiêu đề. */
export const RobotIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><rect x="1" y="17" width="9" height="17" rx="4.5" fill={GOLD} /><rect x="38" y="17" width="9" height="17" rx="4.500" fill={GOLD} /><rect x="5" y="6" width="38" height="36" rx="16" fill="#2B3E73" /><rect x="8.500" y="12" width="31" height="28" rx="12.500" fill={CREAM} /><rect x="11.500" y="15" width="25" height="19" rx="8.500" fill="#070B16" /><rect x="15.500" y="19" width="6" height="9" rx="3" fill={CYAN} /><rect x="26.500" y="19" width="6" height="9" rx="3" fill={CYAN} /><rect x="21" y="5" width="6" height="7" rx="2" fill={GOLD} /></svg>
);
