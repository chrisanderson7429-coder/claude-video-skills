import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { blend, P } from "../theme";
import { EASE_IO, go, mix, rnd } from "../lib";
import { Mat, RBox } from "./Stage3D";
import { canvasTex, pageTex, textTex } from "./textures";

type V3 = [number, number, number];

// ───────── Nhân vật ─────────
/** Khối vuông tí hon có màn hình làm mặt. Đỉnh đầu ở y = MASCOT_TOP để gắn phụ kiện. `hits` = các frame bị vật rơi trúng (bẹp rồi nảy). */
export const MASCOT_TOP = 1.62;
export const squash = (f: number, hits: number[]) => hits.reduce((a, h) => (f >= h && f < h + 24 ? a - 0.24 * Math.exp(-(f - h) / 5) * Math.cos((f - h) * 0.75) : a), 1);
export const Mascot: React.FC<{ color?: string; hits?: number[]; blinks?: number[]; turn?: number; armLift?: number; happy?: boolean; run?: number; children?: React.ReactNode }> = ({ color = P.hero, hits = [], blinks = [], turn = 0, armLift = 0, happy, run = 0, children }) => {
  const f = useCurrentFrame();
  const sy = squash(f, hits), sx = 1 + (1 - sy) * 0.6;
  const breathe = Math.sin(f / 11) * 0.012;
  const lid = blinks.some((b) => f >= b && f < b + 4) ? 0.12 : 1;
  return (
    <group rotation={[0, turn, 0]}>
      <group scale={[sx, sy + breathe, sx]}>
        {[-0.42, 0.42].map((x) => <RBox key={x} size={[0.34, 0.34, 0.42]} r={0.09} position={[x, 0.18 + run * 0.16 * Math.max(0, Math.sin(f * 0.75 + (x > 0 ? Math.PI : 0))), 0.04 + run * 0.3 * Math.cos(f * 0.75 + (x > 0 ? Math.PI : 0))]}><Mat color={color} rough={0.5} /></RBox>)}
        <RBox size={[1.7, 1.36, 1.15]} r={0.17} position={[0, 0.94, 0]}><Mat color={color} rough={0.48} /></RBox>
        <RBox size={[1.28, 0.66, 0.1]} r={0.045} position={[0, 1.02, 0.56]}><Mat color="#141519" rough={0.22} metal={0.2} /></RBox>
        {[-0.3, 0.3].map((x) => (
          <group key={x} position={[x, 1.03, 0.625]} scale={[1, lid, 1]}>
            {happy
              ? <mesh rotation={[0, 0, 0]}><torusGeometry args={[0.11, 0.035, 10, 24, Math.PI]} /><meshBasicMaterial color="#FFFFFF" toneMapped={false} /></mesh>
              : <mesh><capsuleGeometry args={[0.068, 0.15, 6, 16]} /><meshBasicMaterial color="#FFFFFF" toneMapped={false} /></mesh>}
          </group>
        ))}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.86, 0.95, 0]} rotation={[0, 0, s * (armLift * 1.5 - 0.35)]}>
            <RBox size={[0.42, 0.26, 0.32]} r={0.1} position={[s * 0.14, 0, 0]}><Mat color={color} rough={0.5} /></RBox>
          </group>
        ))}
      </group>
      <group position={[0, MASCOT_TOP * (sy + breathe), 0]}>{children}</group>
    </group>
  );
};

// ───────── Phụ kiện 1: động cơ não ─────────
const Flame: React.FC<{ seed: number; power: number }> = ({ seed, power }) => {
  const f = useCurrentFrame();
  if (power < 0.03) return null;
  const n = 0.75 + 0.35 * Math.sin(f * 1.3 + seed * 4) + 0.25 * rnd(Math.floor(f / 2) + seed * 13);
  const h = 0.62 * power * n;
  return (
    <group>
      <mesh position={[0, h / 2, 0]}><coneGeometry args={[0.105, h, 10]} /><meshBasicMaterial color="#FF7A1F" side={THREE.BackSide} toneMapped={false} /></mesh>
      <mesh position={[0, h * 0.3, 0]}><coneGeometry args={[0.068, h * 0.62, 10]} /><meshBasicMaterial color="#FFF6DC" toneMapped={false} /></mesh>
    </group>
  );
};
/** power 0..1 = lửa ống xả + tốc độ quay. icon = chữ/ký hiệu trên mặt đồng hồ. */
export const BrainEngine: React.FC<{ power?: number; accent?: string; icon?: string }> = ({ power = 0, accent = P.gear, icon = "AI" }) => {
  const f = useCurrentFrame();
  const pipes = useMemo(() => [-1, 1].flatMap((s) => [0, 1, 2].map((i) => {
    const z = 0.3 - i * 0.3;
    const curve = new THREE.CatmullRomCurve3([[0.42, 0.42, z], [0.72, 0.3, z], [1.0, 0.42, z * 1.1], [1.12, 0.78, z * 1.2], [1.17, 1.16 + i * 0.04, z * 1.25]].map(([x, y, q]) => new THREE.Vector3(s * x, y, q)));
    return { g: new THREE.TubeGeometry(curve, 40, 0.088, 16), end: curve.getPoint(1), k: `${s}${i}` };
  })), []);
  const shake = power * 0.012;
  const pos: V3 = [Math.sin(f * 2.7) * shake, Math.cos(f * 3.1) * shake, 0];
  return (
    <group position={pos}>
      <RBox size={[0.95, 0.3, 0.95]} r={0.05} position={[0, 0.15, 0]}><Mat color="#6E7078" metal={0.9} rough={0.32} /></RBox>
      <RBox size={[0.62, 0.55, 0.85]} r={0.07} position={[0, 0.5, 0]}><Mat color="#A9ABB3" metal={0.95} rough={0.26} /></RBox>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.4, 0.62, 0]} rotation={[0, 0, -s * 0.75]}>
          <RBox size={[0.42, 0.34, 0.98]} r={0.09}><Mat color={accent} rough={0.3} glow={0.08} /></RBox>
          {[-0.33, -0.11, 0.11, 0.33].map((z) => <RBox key={z} size={[0.46, 0.38, 0.07]} r={0.03} position={[0, 0, z]}><Mat color="#D9FBF6" rough={0.3} /></RBox>)}
        </group>
      ))}
      {pipes.map(({ g, end, k }, i) => (
        <group key={k}>
          <mesh geometry={g} castShadow><Mat color="#D7D9DF" metal={1} rough={0.16} /></mesh>
          <group position={end}><Flame seed={i} power={power} /></group>
        </group>
      ))}
      {/* mặt đồng hồ */}
      <group position={[0, 0.98, 0.32]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.36, 0.36, 0.16, 48]} /><Mat color="#C9CBD2" metal={1} rough={0.2} /></mesh>
        <mesh position={[0, 0, 0.085]}><circleGeometry args={[0.3, 48]} /><meshBasicMaterial color="#101114" /></mesh>
        <mesh position={[0, 0, 0.09]} scale={[0.72, 0.18, 1]}><planeGeometry /><meshBasicMaterial map={textTex(icon, accent)} transparent toneMapped={false} /></mesh>
      </group>
      {/* vòm kính + lõi sáng */}
      <mesh position={[0, 1.3, -0.1]}><icosahedronGeometry args={[0.27 + power * 0.03 * Math.sin(f / 2), 1]} /><Mat color={accent} glow={0.7 + power * 0.7} rough={0.4} /></mesh>
      <mesh position={[0, 1.3, -0.1]}><sphereGeometry args={[0.42, 32, 24]} /><Mat color="#DDF6FF" opacity={0.2} rough={0.05} /></mesh>
      <mesh position={[0, 0.3, 0.55]} rotation={[Math.PI / 2, f * (0.05 + power * 0.35), 0]} castShadow><cylinderGeometry args={[0.17, 0.17, 0.14, 8]} /><Mat color="#3A3B41" metal={0.8} rough={0.35} /></mesh>
    </group>
  );
};

// ───────── Phụ kiện 2: găng tay con trỏ ─────────
const FINGERS: [number, number, number, number][] = [[0, -0.12, 0.5, 0.52], [-0.17, 0.38, 0.15, 0.62], [0.0, 0.2, 0.15, 0.3], [0.16, 0.17, 0.15, 0.26], [-0.33, -0.02, 0.15, 0.36]];
/** Bàn tay kiểu con trỏ chuột: ruột đen viền trắng dày. Ngón trỏ hướng lên +y. */
export const Glove: React.FC<{ side?: 1 | -1 }> = ({ side = 1 }) => (
  <group scale={[side, 1, 1]}>
    {FINGERS.map(([x, y, w, h], i) => (
      <group key={i} position={[x, y, 0]} rotation={[0, 0, i === 4 ? 0.5 : 0]}>
        <RBox size={[w + 0.13, h + 0.13, 0.2]} r={0.095}><Mat color="#FFFFFF" rough={0.4} glow={0.25} /></RBox>
        <RBox size={[w, h, 0.26]} r={Math.min(0.12, w / 2 - 0.001)}><Mat color="#101013" rough={0.5} /></RBox>
      </group>
    ))}
  </group>
);

// ───────── Cần cẩu ─────────
/** Xích + móc vàng. Gốc toạ độ ở đáy móc. */
export const Crane: React.FC = () => (
  <group>
    {Array.from({ length: 24 }, (_, i) => <mesh key={i} position={[0, 0.62 + i * 0.17, 0]} rotation={[0, i % 2 ? Math.PI / 2 : 0, 0]} scale={[0.75, 1.15, 1]} castShadow><torusGeometry args={[0.085, 0.026, 8, 20]} /><meshStandardMaterial color="#C8CAD0" metalness={1} roughness={0.25} /></mesh>)}
    <RBox size={[0.26, 0.24, 0.2]} r={0.05} position={[0, 0.42, 0]}><Mat color="#FFC73A" rough={0.35} metal={0.3} /></RBox>
    <mesh position={[0, 0.16, 0]} rotation={[0, 0, -2.4]} castShadow><torusGeometry args={[0.14, 0.042, 12, 32, 4.9]} /><meshStandardMaterial color="#FFC73A" metalness={0.4} roughness={0.3} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * 0.19, -0.2, 0]} rotation={[0, 0, s * 0.72]}><cylinderGeometry args={[0.012, 0.012, 0.56, 6]} /><meshBasicMaterial color="#C9CAD0" /></mesh>)}
  </group>
);

// ───────── Đám vật bay ─────────
/** Trang tài liệu bay xoắn từ ngoài khung vào điểm `to` rồi bị hút mất. */
export const PageStorm: React.FC<{ from: number; until: number; to: V3; every?: number; life?: number; size?: number }> = ({ from, until, to, every = 3, life = 26, size = 1.15 }) => {
  const f = useCurrentFrame();
  const out: React.ReactNode[] = [];
  for (let i = 0, b = from; b < until; i++, b += every) {
    const t = (f - b) / life;
    if (t < 0 || t >= 1) continue;
    const side = i % 2 ? 1 : -1, e = t * t * (3 - 2 * t);
    const s: V3 = [side * (3.1 + rnd(i) * 1.4), 1.7 + rnd(i + 7) * 2.9, 1.7 + rnd(i + 3) * 1.6];
    const swirl = Math.sin(t * Math.PI) * 0.9;
    const k = size * (t > 0.7 ? 1 - (t - 0.7) / 0.3 * 0.94 : 1);
    out.push(
      <mesh key={i} castShadow position={[mix(s[0], to[0], e) + swirl * side * -0.35, mix(s[1], to[1], e) + swirl * 0.5, mix(s[2], to[2], e)]} rotation={[0.25 * Math.sin(i), side * (0.5 - e) * 1.1, side * (0.55 - t * 1.5) + rnd(i + 5) * 0.4]} scale={[k, k * 1.25, 1]}>
        <planeGeometry /><meshStandardMaterial map={pageTex(i)} side={THREE.DoubleSide} roughness={0.7} emissive="#ffffff" emissiveMap={pageTex(i)} emissiveIntensity={0.28} />
      </mesh>,
    );
  }
  return <>{out}</>;
};

export type TileDef = { bg: string; ink: string; label: string };
/** Các khối icon lơ lửng quanh nhân vật. `fallAt` = rơi lả tả; hologram thì để lại khung dây. */
export const OrbitTiles: React.FC<{ tiles: TileDef[]; from: number; fallAt?: number; center?: V3; ghost?: boolean }> = ({ tiles, from, fallAt = 1e6, center = [0, 1.9, 0], ghost }) => {
  const f = useCurrentFrame();
  return <>{tiles.map((d, i) => {
    const n = tiles.length, inn = go(f, from + i * 1.2, 9);
    if (inn <= 0) return null;
    const a = (i / n) * Math.PI * 2 + f * 0.006, row = [1.15, 0.35, -0.5, -1.05][i % 4], R = 2.15 + rnd(i) * 0.5;
    const g = Math.max(0, f - fallAt - rnd(i + 2) * 4);
    const x = center[0] + Math.cos(a) * R * inn, z = center[2] + Math.sin(a) * 0.9 - 0.3;
    const y = center[1] + row + Math.sin(f / 16 + i) * 0.06;
    const tex = canvasTex(`tile:${d.label}:${d.bg}`, 128, 128, (c) => { c.fillStyle = d.bg; c.fillRect(0, 0, 128, 128); c.fillStyle = d.ink; c.font = "700 66px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(d.label, 64, 70); });
    const yy = Math.max(-0.2, y + 0.05 * g - 0.022 * g * g);
    return (
      <group key={i}>
        {ghost && g > 0 && <mesh position={[x, y, z]} rotation={[0, 0, (rnd(i) - 0.5) * 0.4]}><boxGeometry args={[0.42, 0.42, 0.1]} /><meshBasicMaterial color={P.accent} wireframe transparent opacity={0.6} toneMapped={false} /></mesh>}
        <group position={[x + (yy > -0.2 ? 0.03 * g * (rnd(i + 8) - 0.5) : 0.4 * (rnd(i + 8) - 0.5)), yy, z]} rotation={[yy > -0.2 ? g * 0.14 * (rnd(i) - 0.5) : -Math.PI / 2 + 0.1, 0, (rnd(i) - 0.5) * 0.4 + (yy > -0.2 ? g * 0.1 * (rnd(i + 4) - 0.5) : 0)]} scale={inn}>
          <RBox size={[0.44, 0.44, 0.1]} r={0.045}><meshStandardMaterial color={d.bg} roughness={0.4} /></RBox>
          <mesh position={[0, 0, 0.056]}><planeGeometry args={[0.34, 0.34]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
        </group>
      </group>
    );
  })}</>;
};

// ───────── Đường bi: phễu bán hàng ─────────
const BALLS = ["#F4F4F2", "#F26A21", "#2F49E8", "#F3C93B", "#F0906B"];
export type RunStep = { label: string };
/** Máng trượt zíc-zắc 4 bậc. Trước fixAt: bậc cuối hở, bi rơi mất. Sau fixAt: miếng vá đáp vào, bi về cốc. */
export const MarbleRun: React.FC<{ from: number; fixAt: number; steps: string[]; goal: string; patch: string }> = ({ from, fixAt, steps, goal, patch }) => {
  const f = useCurrentFrame();
  const RAMP = 34, FALL = 7, GAP_T = 0.52, EVERY = 13;
  const yTop = 4.35, dy = 1.12, half = 1.5, slope = 0.17;
  const p = (s: number, t: number): V3 => { const dir = s % 2 ? -1 : 1; return [dir * mix(-half, half, t), yTop - s * dy - slope * half * 2 * (t - 0.5) + 0.17, 0.2]; };
  const cup: V3 = [-2.05, -0.12, 0.2];
  const balls: React.ReactNode[] = [];
  for (let i = -14; i < 60; i++) {
    const born = from + i * EVERY, age = f - born;
    if (age < 0) continue;
    const s = Math.floor(age / (RAMP + FALL)), r = age - s * (RAMP + FALL);
    let pos: V3 | null = null;
    if (s < 4) {
      const gapF = born + s * (RAMP + FALL) + RAMP * GAP_T;
      if (s === 3 && r > RAMP * GAP_T && gapF < fixAt) { // rơi qua lỗ hở
        const q = r - RAMP * GAP_T, a = p(3, GAP_T); pos = [a[0] - 0.035 * q, a[1] - 0.012 * q * q, 0.25]; if (pos[1] < -3) pos = null;
      } else if (r <= RAMP) pos = p(s, r / RAMP);
      else { const q = (r - RAMP) / FALL, a = p(s, 1), b = s < 3 ? p(s + 1, 0) : cup, sd = s % 2 ? -1 : 1; pos = [mix(a[0], b[0], q) + sd * Math.sin(q * Math.PI) * 0.28, mix(a[1], b[1], q * q), 0.2]; }
    } else { const landed = born + 4 * (RAMP + FALL); if (landed - RAMP * (1 - GAP_T) - FALL >= fixAt) { const k = ((i % 5) + 5) % 5; pos = [cup[0] + [-0.16, 0.15, 0, -0.12, 0.14][k], cup[1] + 0.02 + 0.13 * k, 0.2 + [0.1, 0.05, -0.12, -0.1, 0.12][k]]; } }
    if (pos) balls.push(<mesh key={i} castShadow position={pos}><sphereGeometry args={[0.15, 28, 20]} /><meshStandardMaterial color={BALLS[((i % 5) + 5) % 5]} roughness={0.25} /></mesh>);
  }
  const plank = (key: string, c: V3, len: number, rot: number) => (
    <group key={key} position={c} rotation={[0, 0, rot]}>
      <RBox size={[len, 0.07, 0.42]} r={0.02}><meshStandardMaterial color="#F6F6F4" roughness={0.6} emissive="#fff" emissiveIntensity={0.12} /></RBox>
      <RBox size={[len, 0.17, 0.05]} r={0.02} position={[0, 0.05, 0.2]}><meshStandardMaterial color="#FFFFFF" roughness={0.6} emissive="#fff" emissiveIntensity={0.12} /></RBox>
    </group>
  );
  const fix = go(f, fixAt - 9, 9, EASE_IO), gone = f >= fixAt - 2 ? f - fixAt + 2 : 0;
  const g = p(3, GAP_T), rotL = Math.atan(slope);
  return (
    <group>
      {steps.map((label, s) => {
        const dir = s % 2 ? -1 : 1, y = yTop - s * dy, rot = -dir * rotL;
        return (
          <group key={s}>
            {s < 3 ? plank(`${s}`, [0, y, 0.2], 3.05, rot) : [plank("3a", [0.86, y + slope * 0.86, 0.2], 1.3, rot), plank("3b", [-0.95, y - slope * 0.95, 0.2], 1.15, rot)]}
            <mesh position={[s % 2 ? 1.1 : -1.1, y - (s % 2 ? 0.17 : 0.13), 0.45]} rotation={[0, 0, rot]}><planeGeometry args={[1.45, 0.36]} /><meshBasicMaterial map={textTex(label)} transparent toneMapped={false} /></mesh>
          </group>
        );
      })}
      {/* con bọ ngồi ngay mép gãy */}
      {gone < 16 && (
        <group position={[g[0] - 0.42 - gone * 0.16, g[1] + 0.05 + gone * 0.09 - gone * gone * 0.014, 0.28]} rotation={[0, 0, rotL + gone * 0.3]}>
          <mesh castShadow scale={[0.32, 0.2, 0.22]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#E3131F" roughness={0.18} emissive="#a00" emissiveIntensity={0.35} /></mesh>
          <mesh position={[0.31, 0.0, 0]}><sphereGeometry args={[0.12, 24, 18]} /><meshStandardMaterial color="#111" roughness={0.3} /></mesh>
          {[[0.02, 0.1, 0.17], [-0.17, 0.06, 0.16], [-0.02, -0.02, 0.215]].map((q, i) => <mesh key={i} position={q as V3} scale={0.042}><sphereGeometry /><meshBasicMaterial color="#111" /></mesh>)}
          {[-0.14, 0, 0.14].map((x) => <mesh key={x} position={[x, -0.2, 0.16]} rotation={[0, 0, Math.sin(f / 2 + x * 20) * 0.35]}><cylinderGeometry args={[0.014, 0.014, 0.16, 6]} /><meshBasicMaterial color="#111" /></mesh>)}
          <pointLight position={[0, 0.2, 0.8]} color="#FF2030" intensity={1.5} distance={2.6} />
        </group>
      )}
      {/* miếng vá */}
      {fix > 0 && (
        <group position={[mix(1.6, 0, fix), mix(-2.6, 0, fix), mix(1.6, 0, fix)]}>
          {plank("fix", [-0.06, yTop - 3 * dy - slope * 0.06, 0.21], 0.98, rotL)}
          <RBox size={[0.66, 0.44, 0.06]} r={0.03} position={[0.02, yTop - 3 * dy - 0.36, 0.42]} rotation={[0, 0, rotL]}><meshStandardMaterial color="#FFFFFF" emissive="#fff" emissiveIntensity={0.2} /></RBox>
          <mesh position={[0.02, yTop - 3 * dy - 0.36, 0.456]} rotation={[0, 0, rotL]}><planeGeometry args={[0.62, 0.17]} /><meshBasicMaterial map={textTex(patch, "#1B1B1F")} transparent toneMapped={false} /></mesh>
        </group>
      )}
      {/* cốc đích */}
      <group position={[cup[0], cup[1] + 0.12, cup[2]]}>
        <mesh><cylinderGeometry args={[0.44, 0.35, 0.72, 40, 1, true]} /><meshStandardMaterial color="#7CFFA2" transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} /></mesh>
        <mesh position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.44, 0.018, 10, 48]} /><meshBasicMaterial color="#5BF08A" toneMapped={false} /></mesh>
        <mesh position={[0, -0.34, 0]}><cylinderGeometry args={[0.345, 0.345, 0.04, 40]} /><meshBasicMaterial color="#4BE07A" toneMapped={false} /></mesh>
        <mesh position={[0.98, -0.22, 0.2]}><planeGeometry args={[1.3, 0.33]} /><meshBasicMaterial map={textTex(goal, "#4BE07A")} transparent toneMapped={false} /></mesh>
      </group>
      <mesh position={[0, 2, -0.35]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial color={blend(P.dark, "#FFFFFF", 0.17)} roughness={0.9} envMapIntensity={0.2} /></mesh>
      {balls}
    </group>
  );
};
/** Tâm con bọ (toạ độ 3D), để đặt khung khoanh. */
export const BUG: [number, number, number] = [-0.4, 1.17, 0.28];
/** Số bi đã rơi / đã về đích tại frame f (đồng bộ với MarbleRun ở trên). */
export const runCount = (f: number, from: number, fixAt: number) => {
  let lost = 0, paid = 0;
  for (let i = -14; i < 60; i++) {
    const gap = from + i * 13 + 3 * 41 + 34 * 0.52;
    if (gap < fixAt && f > gap + 6 && gap > from) lost++;
    if (gap >= fixAt && f > from + i * 13 + 4 * 41) paid++;
  }
  return { lost, paid };
};
