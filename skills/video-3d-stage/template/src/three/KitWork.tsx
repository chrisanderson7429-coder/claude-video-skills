// Khối dựng cho chủ đề học tập / xin việc / hệ thống. Mọi mốc là frame tuyệt đối.
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { blend, P, SANS } from "../theme";
import { EASE_IO, go, mix, rnd } from "../lib";
import { Mat, RBox } from "./Stage3D";
import { Beam, Txt, V3 } from "./Kit";
import { canvasTex } from "./textures";

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;
type G = { position?: V3; rotation?: V3; scale?: number };

/** Tấm phẳng có mặt vẽ tay (bảng, màn hình, tờ giấy). `k` = khoá texture, đổi nội dung thì đổi khoá. 200 px = 1 đơn vị. */
export const Panel: React.FC<G & { k: string; w: number; h: number; draw: Draw; frame?: string; d?: number; pad?: number }> = ({ k, w, h, draw, frame = "#1A1C21", d = 0.1, pad = 0.07, ...p }) => {
  const W = Math.round(w * 200), H = Math.round(h * 200), map = canvasTex(`pn:${k}`, W, H, (c) => draw(c, W, H));
  return <group {...p}><RBox size={[w + pad * 2, h + pad * 2, d]} r={Math.min(0.06, d * 0.45)}><Mat color={frame} rough={0.4} /></RBox><mesh position={[0, 0, d / 2 + 0.006]}><planeGeometry args={[w, h]} /><meshBasicMaterial map={map} toneMapped={false} /></mesh></group>;
};

/** Cửa có biển tên; `open` 0..1 để lộ ánh sáng bên trong. Gốc ở chân cửa. */
export const Door: React.FC<G & { sign: string; open: number; color?: string }> = ({ sign, open, color = P.accent, ...p }) => (
  <group {...p}>
    <mesh position={[0, 1.3, -0.06]}><planeGeometry args={[1.5, 2.6]} /><meshBasicMaterial color={blend("#1A1206", "#FFE9BF", Math.min(1, open * 1.6))} toneMapped={false} /></mesh>
    {[-0.84, 0.84].map((x) => <RBox key={x} size={[0.18, 2.72, 0.3]} r={0.05} position={[x, 1.36, 0]}><Mat color="#E9E6DE" rough={0.5} /></RBox>)}
    <RBox size={[1.86, 0.18, 0.3]} r={0.05} position={[0, 2.72, 0]}><Mat color="#E9E6DE" rough={0.5} /></RBox>
    <group position={[-0.75, 0, 0.04]} rotation={[0, -open * 1.75, 0]}><RBox size={[1.48, 2.6, 0.1]} r={0.03} position={[0.75, 1.3, 0]}><Mat color={color} rough={0.5} /></RBox><mesh position={[1.3, 1.25, 0.1]}><sphereGeometry args={[0.07, 20, 14]} /><Mat color="#FFE1A8" metal={1} rough={0.2} /></mesh></group>
    <RBox size={[Math.max(1.5, sign.length * 0.2 + 0.4), 0.5, 0.16]} r={0.07} position={[0, 3.12, 0.05]}><Mat color="#12181C" rough={0.4} /></RBox>
    <Txt text={sign} h={0.36} position={[0, 3.12, 0.14]} />
    {open > 0.1 && <pointLight position={[0, 1.4, 0.7]} intensity={14 * open} color="#FFD9A0" />}
  </group>
);

/** Quyển sách nằm ngang, chữ ở gáy. Gốc ở đáy. */
export const Book: React.FC<G & { text: string; color: string; w?: number; h?: number }> = ({ text, color, w = 1.35, h = 0.32, ...p }) => (
  <group {...p}><RBox size={[w - 0.06, h - 0.1, 0.94]} r={0.02} position={[0.03, h / 2, -0.03]}><Mat color="#F4F1E8" rough={0.8} /></RBox>{[0.03, h - 0.03].map((y) => <RBox key={y} size={[w, 0.06, 1]} r={0.025} position={[0, y, 0]}><Mat color={color} rough={0.45} /></RBox>)}<RBox size={[w, h, 0.07]} r={0.03} position={[0, h / 2, 0.48]}><Mat color={color} rough={0.45} /></RBox><Txt text={text} h={h * 0.74} color="#10181B" position={[0, h / 2, 0.522]} /></group>
);

const planeGeo = () => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.6, -0.42, 0.06, -0.4, -0.05, 0, -0.4, 0, 0, 0.6, 0.05, 0, -0.4, 0.42, 0.06, -0.4, 0, 0, 0.6, -0.05, 0, -0.4, 0, -0.2, -0.4, 0, 0, 0.6, 0, -0.2, -0.4, 0.05, 0, -0.4], 3)); g.computeVertexNormals(); return g; };
/** Máy bay giấy, mũi hướng +z. */
export const PaperPlane: React.FC<G & { color?: string }> = ({ color = "#FFFFFF", ...p }) => { const g = useMemo(planeGeo, []); return <mesh geometry={g} castShadow {...p}><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} side={THREE.DoubleSide} flatShading roughness={0.7} /></mesh>; };

/** Khối băng bọc nhân vật; vỡ ở frame `breakAt`. `grow` 0..1 = đóng băng dần. */
export const Ice: React.FC<{ grow: number; breakAt?: number }> = ({ grow, breakAt = 1e6 }) => {
  const f = useCurrentFrame(), t = f - breakAt;
  if (grow <= 0) return null;
  if (t >= 0) return t > 30 ? null : <>{Array.from({ length: 30 }, (_, i) => { const a = rnd(i) * 6.28, v = 0.07 + rnd(i + 7) * 0.12; return <mesh key={i} position={[Math.cos(a) * (0.9 + v * t), Math.max(-0.2, 0.3 + rnd(i + 3) * 1.6 + (0.06 + rnd(i + 5) * 0.1) * t - 0.011 * t * t), Math.sin(a) * (0.6 + v * t) + 0.3]} rotation={[t * 0.2 + i, t * 0.15, i]} scale={(0.12 + rnd(i + 9) * 0.2) * (1 - t / 34)}><octahedronGeometry /><meshStandardMaterial color="#CFF3FF" emissive="#8FDFFF" emissiveIntensity={0.35} transparent opacity={0.8} roughness={0.1} /></mesh>; })}</>;
  return (
    <group scale={[1, grow, 1]}>
      <RBox size={[2.75, 2.15, 1.75]} r={0.14} position={[0, 0.98, 0]}><meshStandardMaterial color="#BDEBFF" emissive="#5CC8F2" emissiveIntensity={0.18} transparent opacity={0.36} roughness={0.04} metalness={0.1} depthWrite={false} /></RBox>
      {[[-1.05, 1.45, 0.5, 0.5], [-0.8, 1.3, 0.28, 0.5], [1.08, 0.7, 0.42, 0.5]].map(([x, y, l, r]) => <mesh key={x} position={[x, y, 0.89]} rotation={[0, 0, -r]}><planeGeometry args={[0.055, l]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} toneMapped={false} depthWrite={false} /></mesh>)}
      {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[-1.15 + i * 0.38, -0.02 - rnd(i) * 0.02, 0.86]} scale={[0.09, 0.16 + rnd(i) * 0.16, 0.09]}><coneGeometry args={[1, 1, 7]} /><meshStandardMaterial color="#DDF6FF" transparent opacity={0.8} /></mesh>)}
    </group>
  );
};

/** Người dùng tí hon. */
export const MiniUser: React.FC<G & { color: string }> = ({ color, ...p }) => <group {...p}><RBox size={[0.3, 0.36, 0.24]} r={0.07} position={[0, 0.2, 0]}><Mat color={color} rough={0.5} glow={0.1} /></RBox><RBox size={[0.22, 0.12, 0.04]} r={0.015} position={[0, 0.25, 0.12]}><Mat color="#141519" rough={0.3} /></RBox></group>;

/** Tủ máy chủ. `load` 0 = nhàn (xanh) .. 1 = quá tải (đỏ). Gốc ở đáy. */
export const Rack: React.FC<G & { load?: number; h?: number; seed?: number; name?: string }> = ({ load = 0, h = 2.2, seed = 0, name, ...p }) => {
  const f = useCurrentFrame(), n = Math.floor((h - 0.3) / 0.36);
  return <group {...p}><RBox size={[1.15, h, 0.95]} r={0.08} position={[0, h / 2, 0]}><Mat color={blend("#2A3038", "#7A2630", load * 0.8)} rough={0.4} metal={0.35} /></RBox>
    {Array.from({ length: n }, (_, i) => <group key={i} position={[0, 0.3 + i * 0.36, 0.48]}><RBox size={[0.95, 0.27, 0.05]} r={0.02}><Mat color="#11161B" rough={0.3} /></RBox>{[0, 1, 2].map((q) => <mesh key={q} position={[-0.34 + q * 0.13, 0, 0.032]}><circleGeometry args={[0.038, 16]} /><meshBasicMaterial color={load > 0.5 ? (Math.floor(f / 3 + q + i) % 2 ? "#FF5A62" : "#5A1D22") : Math.floor(f / 5 + q * 3 + i * 2 + seed) % 4 ? "#3BE07A" : "#1C5A35"} toneMapped={false} /></mesh>)}<mesh position={[0.22, 0, 0.032]}><planeGeometry args={[0.36, 0.05]} /><meshBasicMaterial color={load > 0.5 ? "#FF7C85" : P.hero} toneMapped={false} /></mesh></group>)}
    {name && <Txt text={name} h={0.34} position={[0, h + 0.26, 0.2]} />}</group>;
};

/** Mũ cử nhân, gốc ở đáy mũ. */
export const GradCap: React.FC<{ color?: string }> = ({ color = "#20242C" }) => { const f = useCurrentFrame(); return <group><mesh position={[0, 0.16, 0]} castShadow><cylinderGeometry args={[0.62, 0.7, 0.34, 40]} /><Mat color={color} rough={0.6} /></mesh><group rotation={[0, Math.PI / 4, 0]} position={[0, 0.38, 0]}><RBox size={[1.75, 0.09, 1.75]} r={0.035}><Mat color={color} rough={0.55} /></RBox></group><mesh position={[0, 0.45, 0]}><sphereGeometry args={[0.08, 16, 12]} /><Mat color={P.gear} glow={0.3} /></mesh><Beam a={[0, 0.45, 0]} b={[0.95, 0.44, 0.5]} color={P.gear} r={0.022} /><group position={[0.95, 0.44, 0.5]} rotation={[Math.sin(f / 7) * 0.16, 0, Math.sin(f / 6) * 0.2]}><Beam a={[0, 0, 0]} b={[0, -0.5, 0]} color={P.gear} r={0.022} /><mesh position={[0, -0.58, 0]}><cylinderGeometry args={[0.05, 0.085, 0.24, 14]} /><Mat color={P.gear} glow={0.3} /></mesh></group></group>; };

/** Mũ bảo hộ công trường, gốc ở vành. */
export const HardHat: React.FC<{ color?: string }> = ({ color = P.gear }) => <group><mesh castShadow scale={[0.92, 0.62, 0.78]}><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mat color={color} rough={0.3} /></mesh><mesh castShadow position={[0, 0.02, 0.1]} scale={[1.06, 1, 1]}><cylinderGeometry args={[1, 1.02, 0.07, 48]} /><Mat color={color} rough={0.3} /></mesh>{[-0.28, 0, 0.28].map((x) => <mesh key={x} position={[x, 0.02, 0]} scale={[1, 0.67 - Math.abs(x) * 0.2, 0.83]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[1, 0.05, 10, 40, Math.PI]} /><Mat color={blend(color, "#FFFFFF", 0.25)} rough={0.3} /></mesh>)}</group>;

/** Nhảy cung từ a sang b, t 0..1. */
export const hop = (a: V3, b: V3, t: number, up = 0.7): V3 => { const e = EASE_IO(Math.max(0, Math.min(1, t))); return [mix(a[0], b[0], e), mix(a[1], b[1], e) + Math.sin(Math.PI * e) * up, mix(a[2], b[2], e)]; };

/** Lưới đóng góp kiểu GitHub dựng thành cột. `val(cột, hàng)` 0..1 = độ cao và độ đậm. */
export const Contrib: React.FC<{ nx: number; nz: number; k: number; val: (x: number, z: number) => number; s?: number }> = ({ nx, nz, k, val, s = 0.3 }) => {
  const mesh = useMemo(() => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.5 }), nx * nz); m.frustumCulled = false; m.castShadow = true; return m; }, [nx, nz]);
  const M = new THREE.Matrix4(), C = new THREE.Color();
  for (let i = 0; i < nx * nz; i++) { const x = i % nx, z = Math.floor(i / nx), v = val(x, z) * go(k * nx, x, 2.5), h = 0.07 + v * 1.15; M.makeScale(s * 0.86, h, s * 0.86).setPosition((x - (nx - 1) / 2) * s, h / 2, (z - (nz - 1) / 2) * s); mesh.setMatrixAt(i, M); mesh.setColorAt(i, C.set(v < 0.02 ? "#2B353B" : blend("#0E6B3A", "#4BEB82", v))); }
  mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return <primitive object={mesh} />;
};

/** Chữ thường trên canvas. */
export const put = (c: CanvasRenderingContext2D, t: string, x: number, y: number, size: number, color = "#10181B", align: CanvasTextAlign = "center", weight = 700, max?: number) => { c.fillStyle = color; c.font = `${weight} ${size}px ${SANS}`; c.textAlign = align; c.textBaseline = "middle"; c.fillText(t, x, y, max); };
