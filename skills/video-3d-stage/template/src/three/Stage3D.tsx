import React, { createContext, useContext, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { blend, L, P } from "../theme";
import { rnd, track } from "../lib";

/** Mốc máy quay: [frame, [x, y, z, nhìn-x, nhìn-y, nhìn-z]]. Hai mốc cùng frame = cắt cứng sang góc mới. */
export type CamKeys = [number, number[]][];

/** Vị trí máy quay ở frame f (hiểu cả các lần cắt cứng). */
const camAt = (keys: CamKeys, f: number) => {
  let from = 0, to = keys.length;
  for (let i = 1; i < keys.length; i++) if (keys[i][0] === keys[i - 1][0]) { if (f >= keys[i][0]) from = i; else { to = i; break; } }
  return track(f, keys.slice(from, to));
};
/** Chiếu một điểm 3D ra toạ độ trong ruột cửa sổ, để đặt nhãn/khung 2D bám đúng vật 3D. `k` = số px ứng với 1 đơn vị 3D tại điểm đó. */
export const project = (keys: CamKeys, f: number, point: [number, number, number], fov = 32) => {
  const w = L.win.w, h = L.win.h - L.bar, [x, y, z, lx, ly, lz] = camAt(keys, f);
  const cam = new THREE.PerspectiveCamera(fov, w / h, 0.1, 80);
  cam.position.set(x, y, z); cam.lookAt(lx, ly, lz); cam.updateMatrixWorld();
  const v = new THREE.Vector3(...point), d = cam.position.distanceTo(v);
  v.project(cam);
  return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, k: h / (2 * d * Math.tan((fov * Math.PI) / 360)) };
};

const Rig: React.FC<{ keys: CamKeys; shakes?: number[]; env: number }> = ({ keys, shakes = [], env }) => {
  const f = useCurrentFrame();
  const { camera, scene, gl } = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  }, [gl, scene]);
  scene.environmentIntensity = env;
  const [x, y, z, lx, ly, lz] = camAt(keys, f);
  const sh = shakes.reduce((a, s) => (f >= s && f < s + 9 ? a + Math.exp(-(f - s) / 2.6) : a), 0);
  camera.position.set(x + sh * 0.09 * Math.sin(f * 9), y - sh * 0.16 * Math.cos(f * 7), z);
  camera.lookAt(lx, ly, lz);
  camera.updateProjectionMatrix();
  return null;
};

/** Cảnh 3D vừa khít ruột cửa sổ: phông tối, sàn nhám, đèn spot trên, ám xanh bên trái, ám ấm bên phải (tint = độ đậm hai màu ám; bg/ground = màu phông và sàn khi cần cảnh sáng). */
export const Stage3D: React.FC<{ cam: CamKeys; shakes?: number[]; fov?: number; floor?: boolean; env?: number; tint?: number; bg?: string; ground?: string; children: React.ReactNode }> = ({ cam, shakes, fov = 32, floor = true, env = 0.42, tint = 1, bg = blend(P.dark, "#FFFFFF", 0.018), ground = blend(P.dark, "#FFFFFF", 0.13), children }) => (
  <ThreeCanvas width={L.win.w} height={L.win.h - L.bar} camera={{ fov, near: 0.1, far: 80 }} shadows="percentage" gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.12 }}>
    <color attach="background" args={[bg]} />
    <fog attach="fog" args={[bg, 13, 26]} />
    <Rig keys={cam} shakes={shakes} env={env} />
    <hemisphereLight args={["#C9D3FF", "#1A1410", 0.42]} />
    <spotLight castShadow position={[1.6, 9, 6.5]} angle={0.5} penumbra={0.9} intensity={190} color="#FFF0E0" shadow-mapSize={[1024, 1024]} shadow-bias={-0.0006} shadow-radius={6} />
    <pointLight position={[-6, 2.2, 1.5]} intensity={46 * tint} color={P.lampL} />
    <pointLight position={[6, 2.6, -1]} intensity={38 * tint} color={P.lampR} />
    {floor && (
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={ground} roughness={0.82} metalness={0.1} envMapIntensity={0.25} />
      </mesh>
    )}
    {children}
  </ThreeCanvas>
);

// ───────── Vật liệu: đặc hoặc "hologram" (khung dây xanh) ─────────
const Holo = createContext(0);
/** amount 0 = vật thật, 1 = bản vẽ khung dây xanh ("phần còn thiếu"). */
export const Hologram: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => <Holo.Provider value={amount}>{children}</Holo.Provider>;

export const Mat: React.FC<{ color: string; metal?: number; rough?: number; glow?: number; opacity?: number }> = ({ color, metal = 0, rough = 0.55, glow = 0, opacity = 1 }) => {
  const h = useContext(Holo);
  return h > 0.5
    ? <meshBasicMaterial key="holo" color={P.accent} wireframe transparent opacity={0.42} toneMapped={false} depthWrite={false} />
    : <meshStandardMaterial key="solid" color={color} metalness={metal} roughness={rough} emissive={color} emissiveIntensity={glow} transparent={opacity < 1} opacity={opacity} />;
};

export const RBox: React.FC<{ size: [number, number, number]; r?: number; position?: [number, number, number]; rotation?: [number, number, number]; children: React.ReactNode }> = ({ size, r = 0.06, children, ...p }) => {
  const g = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 4, r), [size[0], size[1], size[2], r]);
  return <mesh castShadow receiveShadow geometry={g} {...p}>{children}</mesh>;
};

/** Bục tròn có vòng đèn. */
export const Podium: React.FC<{ ring?: string; pulseAt?: number }> = ({ ring = blend(P.accent, "#FFFFFF", 0.5), pulseAt }) => {
  const f = useCurrentFrame();
  const k = pulseAt === undefined || f < pulseAt ? 0 : Math.exp(-(f - pulseAt) / 6);
  return (
    <group>
      <mesh receiveShadow castShadow position={[0, -0.17, 0]}><cylinderGeometry args={[1.95, 2.05, 0.3, 96]} /><meshStandardMaterial color="#1B1B1F" roughness={0.6} metalness={0.4} /></mesh>
      <mesh receiveShadow position={[0, 0, 0]}><cylinderGeometry args={[1.6, 1.62, 0.05, 96]} /><meshStandardMaterial color="#2A2A2F" roughness={0.75} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}><torusGeometry args={[1.95, 0.028 + k * 0.02, 12, 128]} /><meshBasicMaterial color={ring} toneMapped={false} /></mesh>
      {k > 0.02 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}><ringGeometry args={[1.95 + (1 - k) * 3, 2.05 + (1 - k) * 3.2, 96]} /><meshBasicMaterial color={ring} transparent opacity={k * 0.7} toneMapped={false} /></mesh>}
    </group>
  );
};

/** Bụi mềm toả ngang sàn khi vật rơi xuống. */
export const Dust: React.FC<{ at: number; n?: number; r?: number }> = ({ at, n = 16, r = 1.5 }) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 20) return null;
  const t = 1 - Math.pow(1 - f / 20, 3);
  return <>{Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd(i), d = r + t * (0.9 + rnd(i + 9));
    return <mesh key={i} position={[Math.cos(a) * d, 0.08 + t * 0.35 * rnd(i + 3), Math.sin(a) * d]} scale={0.09 + t * 0.12}><sphereGeometry args={[1, 12, 12]} /><meshBasicMaterial color="#B9BAC4" transparent opacity={0.3 * (1 - f / 20)} depthWrite={false} /></mesh>;
  })}</>;
};

/** Tia lửa / chấm sáng bắn ra khi "cạch" vào vị trí. */
export const Sparks: React.FC<{ at: number; from: [number, number, number]; n?: number; color?: string; speed?: number }> = ({ at, from, n = 26, color = "#FFE1A8", speed = 1 }) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 22) return null;
  return <>{Array.from({ length: n }, (_, i) => {
    const a = rnd(i) * Math.PI * 2, v = (0.05 + rnd(i + 40) * 0.12) * speed, up = 0.05 + rnd(i + 80) * 0.11;
    return <mesh key={i} position={[from[0] + Math.cos(a) * v * f, from[1] + up * f - 0.0075 * f * f, from[2] + Math.sin(a) * v * f]} scale={0.022 * (1 - f / 23)}><sphereGeometry args={[1, 6, 6]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>;
  })}</>;
};
