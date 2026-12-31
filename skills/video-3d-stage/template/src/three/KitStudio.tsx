// Khối dựng cho chủ đề làm nội dung / đội trợ lý AI. Mọi mốc là frame tuyệt đối.
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { blend, C, P } from "../theme";
import { Mat, RBox } from "./Stage3D";
import { Beam, Txt, V3 } from "./Kit";
import { Mascot } from "./Props";

type G = { position?: V3; rotation?: V3; scale?: number };
export const steel = <Mat color="#D3D9DE" metal={0.85} rough={0.25} />;

/** Dấu đúng / sai bằng khối. */
export const Mark: React.FC<G & { ok: boolean; r?: number }> = ({ ok, r = 0.09, ...p }) => <group {...p}>{ok ? <><Beam a={[-0.42, 0, 0]} b={[-0.12, -0.32, 0]} color={C.ok} r={r} /><Beam a={[-0.12, -0.32, 0]} b={[0.45, 0.36, 0]} color={C.ok} r={r} /><mesh position={[-0.12, -0.32, 0]}><sphereGeometry args={[r, 14, 10]} /><meshBasicMaterial color={C.ok} toneMapped={false} /></mesh></> : <><Beam a={[-0.38, -0.38, 0]} b={[0.38, 0.38, 0]} color={C.bad} r={r} /><Beam a={[-0.38, 0.38, 0]} b={[0.38, -0.38, 0]} color={C.bad} r={r} /></>}</group>;

/** Kính lúp, tâm mặt kính ở gốc. */
export const Magnifier: React.FC<G & { r?: number; tint?: string }> = ({ r = 0.6, tint = "#BFF3FF", ...p }) => <group {...p}><mesh castShadow><torusGeometry args={[r, r * 0.13, 14, 48]} /><Mat color={P.gear} rough={0.3} /></mesh><mesh><circleGeometry args={[r, 48]} /><meshBasicMaterial color={tint} transparent opacity={0.22} depthWrite={false} toneMapped={false} /></mesh><group rotation={[0, 0, -0.7]}><mesh castShadow position={[0, -r * 1.85, 0]}><cylinderGeometry args={[r * 0.13, r * 0.16, r * 1.5, 18]} /><Mat color="#30383E" rough={0.5} /></mesh></group></group>;

/** Ống nhòm, mặt kính hướng +z. */
export const Binoculars: React.FC<G & { lens?: string }> = ({ lens = "#9FE3FF", ...p }) => <group {...p}><RBox size={[0.3, 0.2, 0.3]} r={0.05}><Mat color="#20262B" /></RBox>{[-0.3, 0.3].map((x) => <group key={x} position={[x, 0, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.29, 0.21, 0.66, 32]} /><Mat color="#2B343A" rough={0.4} metal={0.3} /></mesh><mesh position={[0, 0, 0.335]}><circleGeometry args={[0.235, 32]} /><meshBasicMaterial color={lens} toneMapped={false} /></mesh><mesh position={[0, 0, 0.33]}><torusGeometry args={[0.26, 0.035, 10, 32]} /><Mat color={P.gear} rough={0.3} /></mesh></group>)}</group>;

/** Bút chì, đầu nhọn ở gốc, thân hướng lên +y. */
export const Pencil: React.FC<G & { color?: string; len?: number }> = ({ color = P.gear, len = 1.9, ...p }) => <group {...p}><mesh position={[0, 0.17, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.15, 0.34, 6]} /><Mat color="#EBCB9A" /></mesh><mesh position={[0, 0.05, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.05, 0.11, 6]} /><Mat color="#17181B" /></mesh><mesh position={[0, 0.34 + len / 2, 0]} castShadow><cylinderGeometry args={[0.15, 0.15, len, 6]} /><Mat color={color} rough={0.4} /></mesh><mesh position={[0, 0.4 + len, 0]}><cylinderGeometry args={[0.155, 0.155, 0.13, 20]} />{steel}</mesh><mesh position={[0, 0.55 + len, 0]}><cylinderGeometry args={[0.14, 0.15, 0.2, 20]} /><Mat color="#FF7AA8" /></mesh></group>;

/** Tai nghe chụp lên đầu nhân vật (gốc = đỉnh đầu). */
export const Headphones: React.FC<{ color?: string }> = ({ color = "#20262B" }) => <group position={[0, -0.62, 0]}><mesh scale={[1, 0.86, 1]}><torusGeometry args={[0.96, 0.08, 12, 40, Math.PI]} /><Mat color={color} rough={0.35} /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.32, 0.32, 0.22, 30]} /><Mat color={P.gear} rough={0.35} /></mesh>)}</group>;

/** Máy quay trên chân, ống kính hướng +z. */
export const FilmCam: React.FC<G & { rec?: boolean }> = ({ rec, ...p }) => { const f = useCurrentFrame(); return <group {...p}>{[[-0.5, 0.35], [0.5, 0.35], [0, -0.55]].map(([x, z]) => <Beam key={x} a={[0, 1.2, 0]} b={[x, 0, z]} color="#7C8890" r={0.035} />)}<RBox size={[0.8, 0.62, 1.0]} r={0.09} position={[0, 1.52, 0]}><Mat color="#2A3238" rough={0.4} /></RBox><mesh position={[0, 1.52, 0.65]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.27, 0.22, 0.4, 32]} /><Mat color="#161B1F" metal={0.4} rough={0.3} /></mesh><mesh position={[0, 1.52, 0.86]}><circleGeometry args={[0.21, 32]} /><meshBasicMaterial color="#8FD8F2" toneMapped={false} /></mesh>{[-0.24, 0.28].map((z) => <mesh key={z} position={[0, 2.08, z]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.28, 0.28, 0.16, 32]} /><Mat color="#3A444B" /></mesh>)}{rec && <mesh position={[0.28, 1.72, 0.52]}><circleGeometry args={[0.06, 18]} /><meshBasicMaterial color={f % 16 < 9 ? "#FF4D55" : "#5A2025"} toneMapped={false} /></mesh>}</group>; };

/** Con dấu lớn; gốc ở mặt đóng. */
export const Stamp: React.FC<G & { color?: string }> = ({ color = C.ok, ...p }) => <group {...p}><mesh position={[0, 0.1, 0]} castShadow><cylinderGeometry args={[0.62, 0.62, 0.2, 48]} /><Mat color={color} rough={0.4} glow={0.15} /></mesh><mesh position={[0, 0.5, 0]} castShadow><cylinderGeometry args={[0.16, 0.4, 0.62, 32]} /><Mat color="#C98F55" rough={0.5} /></mesh><mesh position={[0, 0.95, 0]} castShadow><sphereGeometry args={[0.3, 32, 22]} /><Mat color="#C98F55" rough={0.5} /></mesh></group>;

/** Bóng đèn ý tưởng. */
export const Bulb: React.FC<G & { on?: number }> = ({ on = 1, ...p }) => <group {...p}><mesh position={[0, 0.55, 0]}><sphereGeometry args={[0.5, 36, 26]} /><Mat color={blend("#5A646A", "#FFD45A", on)} rough={0.2} glow={on * 0.75} /></mesh><mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.27, 0.2, 0.32, 28]} /><Mat color="#C9D0D6" metal={0.8} rough={0.3} /></mesh>{on > 0.4 && <pointLight position={[0, 0.6, 0.8]} intensity={9 * on} color="#FFD45A" />}</group>;

export const Scissors: React.FC<G & { open: number }> = ({ open, ...p }) => <group {...p}>{[1, -1].map((s) => <group key={s} rotation={[0, 0, s * 0.42 * open]}><RBox size={[0.14, 1.5, 0.05]} r={0.02} position={[0, -0.7, s * 0.03]}>{steel}</RBox><mesh position={[s * 0.24, 0.42, 0]}><torusGeometry args={[0.24, 0.07, 12, 30]} /><Mat color={P.accent} rough={0.4} /></mesh></group>)}</group>;

/** Thẻ video có nút phát. */
export const PlayCard: React.FC<G & { color: string; w?: number; h?: number }> = ({ color, w = 0.9, h = 0.66, ...p }) => <group {...p}><RBox size={[w, h, 0.16]} r={0.07}><Mat color={color} rough={0.4} glow={0.12} /></RBox><mesh position={[0, 0, 0.09]}><circleGeometry args={[h * 0.27, 3]} /><meshBasicMaterial color="#FFFFFF" toneMapped={false} /></mesh></group>;

/** Dây cáp mềm qua các điểm, mọc dần theo k 0..1. */
export const Cable: React.FC<{ pts: V3[]; color: string; k?: number; r?: number }> = ({ pts, color, k = 1, r = 0.045 }) => {
  const key = JSON.stringify(pts), g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 60, r, 8), [key, r]);
  g.setDrawRange(0, Math.floor(60 * Math.max(0, Math.min(1, k))) * 48);
  return k <= 0 ? null : <mesh geometry={g} castShadow><Mat color={color} rough={0.5} glow={0.15} /></mesh>;
};

/** Khối trung tâm "Claude" có vòng sáng quay. */
export const Core: React.FC<G & { on?: number }> = ({ on = 1, ...p }) => { const f = useCurrentFrame(); return <group {...p}><RBox size={[1.5, 1.1, 1.1]} r={0.2}><Mat color={blend("#59636A", "#F3EDE2", on)} rough={0.35} glow={0.1 * on} /></RBox><Txt text="Claude" h={0.46} color="#17181B" position={[0, 0, 0.56]} />{on > 0.5 && [0, 1].map((i) => <mesh key={i} position={[0, -0.6 - i * 0.12, 0]} rotation={[Math.PI / 2, Math.sin(f / 14 + i) * 0.05, 0]}><torusGeometry args={[1.12 + i * 0.12, 0.02, 8, 80]} /><meshBasicMaterial color={i ? P.hero : P.gear} transparent opacity={0.8} toneMapped={false} /></mesh>)}</group>; };

/** Bánh xe chạy của chuột. Tâm ở gốc, quay theo f. */
export const HamsterWheel: React.FC<{ r?: number; speed?: number }> = ({ r = 1.75, speed = 0.09 }) => { const f = useCurrentFrame(); return <group>
  <group rotation={[0, 0, f * speed]}>{[-0.62, 0.62].map((z) => <mesh key={z} position={[0, 0, z]} castShadow><torusGeometry args={[r, 0.06, 12, 80]} /><Mat color={z > 0 ? P.accent : "#8D989F"} rough={0.35} /></mesh>)}{Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.032, 0.032, 1.24, 8]} />{steel}</mesh>; })}{[0, 1, 2].map((i) => <Beam key={i} a={[Math.cos(i * 1.047) * r, Math.sin(i * 1.047) * r, -0.62]} b={[-Math.cos(i * 1.047) * r, -Math.sin(i * 1.047) * r, -0.62]} color="#6F7B82" r={0.03} />)}</group>
  {[-1, 1].map((s) => <Beam key={s} a={[0, 0, -0.7]} b={[s * 1.1, -r - 0.32, -0.95]} color="#4D585F" r={0.06} />)}</group>; };

/** Sáu trợ lý: thân màu riêng + đồ nghề riêng. */
export const BOTS = [
  { job: "Nghiên cứu", color: "#FFC542" }, { job: "Soi đối thủ", color: "#4C9BFF" }, { job: "Viết kịch bản", color: "#B48CFF" }, { job: "Tạo avatar", color: "#FF7AA8" }, { job: "Dựng video", color: "#FF8A4C" }, { job: "Đăng bài", color: "#2FD08F" },
];
export const Bot: React.FC<G & { i: number; gear?: boolean } & React.ComponentProps<typeof Mascot>> = ({ i, gear = true, position, rotation, scale, children, ...m }) => {
  const f = useCurrentFrame();
  return <group position={position} rotation={rotation} scale={scale}><Mascot color={BOTS[i].color} {...m}>
    {gear && i === 0 && <Magnifier r={0.42} position={[0.98, -0.45, 0.62]} rotation={[0, 0, Math.sin(f / 9) * 0.12]} />}
    {gear && i === 1 && <Binoculars position={[0, -0.58, 0.85]} />}
    {gear && i === 2 && <Pencil len={1.0} color="#FFF3D6" position={[1.1, -1.15, 0.4]} rotation={[0, 0, -0.25 + Math.sin(f / 5) * 0.06]} />}
    {gear && i === 3 && <group position={[0, 0.02, 0]} rotation={[0, 0, 0.06]}><RBox size={[1.35, 0.3, 0.5]} r={0.05} position={[0, 0.16, 0]}><Mat color="#1E252A" /></RBox><group position={[-0.66, 0.34, 0]} rotation={[0, 0, 0.16 + 0.16 * Math.abs(Math.sin(f / 8))]}><RBox size={[1.35, 0.16, 0.5]} r={0.04} position={[0.67, 0.07, 0]}><Mat color="#F4F4F2" /></RBox>{[0.2, 0.62, 1.04].map((x) => <mesh key={x} position={[x, 0.07, 0.255]} rotation={[0, 0, -0.5]}><planeGeometry args={[0.14, 0.17]} /><meshBasicMaterial color="#1E252A" /></mesh>)}</group></group>}
    {gear && i === 4 && <Headphones />}
    {gear && i === 5 && <group><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.03, 0.03, 0.6, 10]} />{steel}</mesh><mesh position={[0, 0.64, 0]}><sphereGeometry args={[0.12, 20, 14]} /><meshBasicMaterial color={f % 20 < 11 ? "#FF6B73" : "#FFD0D3"} toneMapped={false} /></mesh>{[0, 1].map((k) => { const t = ((f / 26 + k / 2) % 1); return <mesh key={k} position={[0, 0.64, 0]}><torusGeometry args={[0.16 + t * 0.4, 0.018, 8, 36]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={(1 - t) * 0.8} toneMapped={false} /></mesh>; })}</group>}
    {children}
  </Mascot></group>;
};
