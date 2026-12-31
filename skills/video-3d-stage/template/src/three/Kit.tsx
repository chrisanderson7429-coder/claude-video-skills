// Khối dựng dùng chung cho video tin tức / giới thiệu công cụ. Mọi mốc là frame tuyệt đối.
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { blend, inkOn, MONO, P, SANS } from "../theme";
import { go, mix, rnd } from "../lib";
import { Mat, RBox } from "./Stage3D";
import { canvasTex, pageTex } from "./textures";

export type V3 = [number, number, number];

/** Chữ phẳng trong không gian, cao `h`, bề ngang tự theo độ dài chữ. */
export const Txt: React.FC<{ text: string; h: number; color?: string; mono?: boolean; position?: V3; rotation?: V3 }> = ({ text, h, color = "#FFFFFF", mono, ...p }) => {
  const w = Math.ceil(text.length * 54 + 60);
  const map = canvasTex(`txt:${text}:${color}:${mono}`, w, 128, (c) => { c.fillStyle = color; c.font = `700 88px ${mono ? MONO : SANS}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, w / 2, 68, w - 8); });
  return <mesh {...p}><planeGeometry args={[(h * w) / 128, h]} /><meshBasicMaterial map={map} transparent toneMapped={false} depthWrite={false} /></mesh>;
};

/** Khối hộp có chữ ở mặt trước. */
export const Block: React.FC<{ text: string; bg: string; size: V3; h?: number; glow?: number; position?: V3; rotation?: V3 }> = ({ text, bg, size, h, glow = 0.06, ...p }) => (
  <group {...p}>
    <RBox size={size} r={Math.min(0.1, size[1] * 0.18)}><Mat color={bg} rough={0.42} glow={glow} /></RBox>
    <Txt text={text} h={h ?? size[1] * 0.62} color={inkOn(bg)} position={[0, 0, size[2] / 2 + 0.008]} />
  </group>
);

/** Thanh nối hai điểm. */
export const Beam: React.FC<{ a: V3; b: V3; r?: number; color: string; opacity?: number }> = ({ a, b, r = 0.012, color, opacity = 1 }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  if (len < 0.001) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh position={A.add(B).multiplyScalar(0.5)} quaternion={q} scale={[r, len, r]}><cylinderGeometry args={[1, 1, 1, 8]} /><meshBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} toneMapped={false} /></mesh>;
};

/** Hộp bao 3D (khung dây) quanh một vật. */
export const WireBox: React.FC<{ center: V3; size: V3; color: string; grow: number }> = ({ center: [x, y, z], size: [w, h, d], color, grow }) => {
  if (grow <= 0) return null;
  const c = (i: number): V3 => [x + ((i & 1) - 0.5) * w, y + (((i >> 1) & 1) - 0.5) * h, z + (((i >> 2) & 1) - 0.5) * d];
  return <>{[[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].map(([a, b]) => { const A = c(a), B = c(b); return <Beam key={`${a}${b}`} a={A} b={A.map((v, k) => mix(v, B[k], grow)) as V3} color={color} r={0.014} />; })}</>;
};

/** Bục/khối rơi xuống: trả về độ cao còn lại trước khi chạm (0 = đã chạm). */
export const fall = (f: number, at: number, from = 4, d = 7) => from * (1 - go(f, at - d, d, (t) => t * t));

// ───────── Máy chạy bộ ─────────
export const Treadmill: React.FC<{ speed?: number }> = ({ speed = 0.16 }) => {
  const f = useCurrentFrame(), LEN = 9;
  return (
    <group position={[0, 0, -1.6]}>
      <RBox size={[2.7, 0.22, LEN + 0.3]} r={0.06} position={[0, -0.16, 0]}><Mat color="#26282E" rough={0.5} metal={0.5} /></RBox>
      {Array.from({ length: 15 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.042, LEN / 2 - ((i * 0.6 + f * speed) % LEN)]}><planeGeometry args={[2.1, 0.13]} /><meshBasicMaterial color={blend(P.dark, "#FFFFFF", 0.32)} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 1.28, -0.02, 0]}><boxGeometry args={[0.05, 0.05, LEN + 0.2]} /><meshBasicMaterial color={P.accent} toneMapped={false} /></mesh>)}
    </group>
  );
};

/** Trang tin rơi như lá rồi chất đống quanh nhân vật. */
export const PagePile: React.FC<{ from: number; n?: number; every?: number }> = ({ from, n = 74, every = 1.15 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => {
    const t = (f - from - i * every) / 15;
    if (t < 0) return null;
    const a = i * 2.4, r = 1.15 + rnd(i) * 1.25, k = Math.min(1, t), e = k * k;
    const y1 = (i / n) * 1.25 * (1.5 - r * 0.42) + 0.04, z = Math.sin(a) * r * 0.8 + 0.25;
    return <mesh key={i} castShadow receiveShadow position={[Math.cos(a) * r + (1 - k) * Math.sin(i + f / 5) * 0.5, mix(5.2, y1, e), z]} rotation={[-Math.PI / 2 + (1 - k) * 1.1 + (rnd(i + 3) - 0.35) * 0.7, (rnd(i + 5) - 0.5) * 0.7, rnd(i + 1) * 6]}><planeGeometry args={[0.86, 1.08]} /><meshStandardMaterial map={pageTex(i)} emissive="#fff" emissiveMap={pageTex(i)} emissiveIntensity={0.2} side={THREE.DoubleSide} roughness={0.8} /></mesh>;
  })}</>;
};

/** Đồng hồ treo, kim quay nhanh. */
export const Clock: React.FC<{ speed?: number; position?: V3 }> = ({ speed = 0.22, position }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[1.05, 1.05, 0.16, 64]} /><Mat color={P.gear} rough={0.35} /></mesh>
      <mesh position={[0, 0, 0.085]}><circleGeometry args={[0.9, 64]} /><meshStandardMaterial color="#F7F5EE" emissive="#fff" emissiveIntensity={0.2} /></mesh>
      {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[Math.sin(i * 0.5236) * 0.74, Math.cos(i * 0.5236) * 0.74, 0.095]} scale={i % 3 ? 0.03 : 0.055}><circleGeometry /><meshBasicMaterial color="#17181B" /></mesh>)}
      {[[0.62, 0.05, 1], [0.42, 0.075, 1 / 12]].map(([l, w, k]) => <group key={l} rotation={[0, 0, -f * speed * k * 1.6]}><mesh position={[0, l / 2, 0.11]}><boxGeometry args={[w, l, 0.02]} /><meshBasicMaterial color="#17181B" /></mesh></group>)}
    </group>
  );
};

/** Phễu kính: trên đổ vào lộn xộn, dưới ra `out` viên đã chọn. */
export const Funnel: React.FC<{ from: number; outAt: number; colors: string[] }> = ({ from, outAt, colors }) => {
  const f = useCurrentFrame();
  const pal = ["#F4F4F2", "#6E7683", "#B9C0C9", "#3A414C"];
  return (
    <group>
      <mesh position={[0, 3.15, 0]}><cylinderGeometry args={[1.75, 0.36, 1.7, 48, 1, true]} /><meshStandardMaterial color="#BFF3FF" transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} roughness={0.05} /></mesh>
      <mesh position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.75, 0.045, 12, 72]} /><meshBasicMaterial color={P.accent} toneMapped={false} /></mesh>
      <mesh position={[0, 2.12, 0]}><cylinderGeometry args={[0.36, 0.36, 0.42, 40]} /><Mat color={P.hero} rough={0.35} /></mesh>
      {Array.from({ length: 80 }, (_, i) => {
        const t = (f - from - i * 1.3 + 26) / 24;
        if (t < 0 || t > 1) return null;
        const a = rnd(i) * 6.28 + t * 3, r = t < 0.45 ? 1.25 * rnd(i + 4) + 0.2 : mix(1.25 * rnd(i + 4) + 0.2, 0.1, (t - 0.45) / 0.55);
        return <group key={i} position={[Math.cos(a) * r, mix(6.2, 2.4, t), Math.sin(a) * r]} rotation={[t * 7, i, t * 4]}><RBox size={[0.27, 0.27, 0.27]} r={0.05}><Mat color={pal[i % 4]} /></RBox></group>;
      })}
      {colors.map((c, i) => {
        const t0 = outAt + i * 5, d = go(f, t0, 9, (t) => t * t), g = go(f, t0 + 7, 12);
        if (f < t0) return null;
        return <group key={c} position={[mix(0, (i - (colors.length - 1) / 2) * 0.84, g), mix(1.9, 0.28, d) + Math.sin(Math.PI * Math.min(1, g * 1.1)) * 0.22, mix(0, 1.1, g)]} rotation={[0, g * 6.28, 0]}><RBox size={[0.56, 0.56, 0.56]} r={0.13}><Mat color={c} rough={0.3} glow={0.28} /></RBox></group>;
      })}
    </group>
  );
};

/** Thẻ giá treo dây, quay để đổi mặt. */
export const PriceTag: React.FC<{ front: string; back: string; flip: number; position?: V3 }> = ({ front, back, flip, position }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} rotation={[0, 0, Math.sin(f / 13) * 0.05]}>
      <Beam a={[0, 1.0, 0]} b={[0, 4, 0]} color="#C9CDD4" r={0.018} />
      <group rotation={[0, flip * Math.PI, 0]}>
        <RBox size={[2.7, 1.7, 0.16]} r={0.075}><Mat color={P.gear} rough={0.4} glow={0.1} /></RBox>
        <mesh position={[0, 0.95, 0]}><torusGeometry args={[0.13, 0.04, 10, 28]} /><Mat color="#D7D9DF" metal={1} rough={0.2} /></mesh>
        <Txt text={front} h={1.15} color="#17181B" position={[0, -0.04, 0.09]} />
        <Txt text={back} h={0.95} color="#17181B" mono position={[0, -0.02, -0.09]} rotation={[0, Math.PI, 0]} />
      </group>
    </group>
  );
};

// ───────── Máy tính ở nhà ─────────
const Fan: React.FC<{ y: number; on: number }> = ({ y, on }) => {
  const f = useCurrentFrame();
  return (
    <group position={[0, y, 0.77]}>
      <mesh><torusGeometry args={[0.29, 0.035, 10, 40]} /><meshBasicMaterial color={on > 0.3 ? P.accent : "#4A4E57"} toneMapped={false} /></mesh>
      <group rotation={[0, 0, -f * 0.55 * on]}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} rotation={[0, 0, i * 1.2566]} position={[Math.sin(-i * 1.2566) * 0.13, Math.cos(i * 1.2566) * 0.13, 0]}><planeGeometry args={[0.1, 0.24]} /><meshStandardMaterial color="#AEB4BF" side={THREE.DoubleSide} /></mesh>)}</group>
    </group>
  );
};
/** Màn hình + thùng máy trên bàn. `on` = bật (0..1). `rows` = chữ trên màn hình. */
export const PcSet: React.FC<{ on: number; rows: string[]; children?: React.ReactNode }> = ({ on, rows, children }) => {
  const map = canvasTex(`pc:${rows.join("|")}`, 1024, 600, (c) => {
    c.fillStyle = blend(P.dark, P.hero, 0.24); c.fillRect(0, 0, 1024, 600);
    c.textBaseline = "middle"; c.textAlign = "center";
    rows.forEach((r, i) => { c.fillStyle = i ? "#BFD0D4" : "#FFFFFF"; c.font = `${i ? 600 : 700} ${i ? 58 : 104}px ${SANS}`; c.fillText(r, 512, 300 + (i - (rows.length - 1) / 2) * 128, 940); });
  });
  return (
    <group>
      <RBox size={[6.6, 0.16, 2.6]} r={0.06} position={[0, -0.09, 0]}><Mat color="#B98A5E" rough={0.7} /></RBox>
      <group position={[-0.75, 0, -0.1]}>
        <RBox size={[1.1, 0.07, 0.7]} r={0.03} position={[0, 0.03, 0]}><Mat color="#30333A" metal={0.6} rough={0.4} /></RBox>
        <mesh position={[0, 0.4, -0.08]} castShadow><cylinderGeometry args={[0.09, 0.11, 0.8, 20]} /><Mat color="#30333A" metal={0.6} rough={0.4} /></mesh>
        <RBox size={[3.1, 1.86, 0.14]} r={0.06} position={[0, 1.52, 0]}><Mat color="#1A1C21" rough={0.4} /></RBox>
        <mesh position={[0, 1.52, 0.075]}><planeGeometry args={[2.92, 1.68]} /><meshBasicMaterial color={blend("#0A0D10", "#FFFFFF", on)} map={map} toneMapped={false} /></mesh>
      </group>
      <group position={[1.75, 0.95, -0.1]} rotation={[0, -0.22, 0]}>
        <RBox size={[0.95, 1.86, 1.5]} r={0.07}><Mat color="#1E2026" rough={0.35} metal={0.4} /></RBox>
        <Fan y={0.48} on={on} /><Fan y={-0.28} on={on} />
        <mesh position={[0, -0.74, 0.76]}><planeGeometry args={[0.5, 0.045]} /><meshBasicMaterial color={on > 0.3 ? P.hero : "#3A3D45"} toneMapped={false} /></mesh>
      </group>
      {children}
    </group>
  );
};

/** Laptop nhỏ, mở về phía +z. */
export const Laptop: React.FC<{ color: string; on: number }> = ({ color, on }) => (
  <group>
    <RBox size={[0.78, 0.06, 0.52]} r={0.02} position={[0, 0.03, 0]}><Mat color="#C9CDD6" metal={0.5} rough={0.35} /></RBox>
    <group position={[0, 0.06, -0.25]} rotation={[-0.3, 0, 0]}>
      <RBox size={[0.78, 0.52, 0.04]} r={0.02} position={[0, 0.27, 0]}><Mat color="#C9CDD6" metal={0.5} rough={0.35} /></RBox>
      <mesh position={[0, 0.27, 0.023]}><planeGeometry args={[0.7, 0.44]} /><meshBasicMaterial color={blend("#12161A", color, on)} toneMapped={false} /></mesh>
    </group>
  </group>
);

/** Micro phòng thu, gốc ở chân đế. */
export const Mic: React.FC<{ glow?: number }> = ({ glow = 0 }) => (
  <group>
    <mesh position={[0, 0.05, 0]} castShadow><cylinderGeometry args={[0.55, 0.6, 0.1, 48]} /><Mat color="#33363D" metal={0.7} rough={0.35} /></mesh>
    <mesh position={[0, 0.6, 0]} castShadow><cylinderGeometry args={[0.055, 0.055, 1.1, 20]} /><Mat color="#C9CCD3" metal={1} rough={0.2} /></mesh>
    <mesh position={[0, 1.5, 0]} castShadow><capsuleGeometry args={[0.42, 0.7, 12, 40]} /><Mat color="#D5D8DE" metal={0.85} rough={0.28} /></mesh>
    {[1.72, 1.6, 1.48, 1.84, 1.96].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.425, 0.014, 8, 48]} /><meshBasicMaterial color="#5C616B" /></mesh>)}
    <mesh position={[0, 1.3, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.44, 0.05, 12, 48]} /><Mat color={P.gear} glow={0.25 + glow} rough={0.35} /></mesh>
  </group>
);

/** Rào chắn: tay chắn hạ xuống theo `down` 0..1. */
export const Gate: React.FC<{ down: number }> = ({ down }) => (
  <group>
    <RBox size={[0.5, 1.5, 0.5]} r={0.08} position={[-2.1, 0.75, 0]}><Mat color={P.gear} rough={0.4} /></RBox>
    <group position={[-2.1, 1.18, 0.32]} rotation={[0, 0, (1 - down) * 1.2]}>
      {Array.from({ length: 8 }, (_, i) => <mesh key={i} castShadow position={[0.3 + i * 0.52, 0, 0]}><boxGeometry args={[0.52, 0.2, 0.1]} /><meshStandardMaterial color={i % 2 ? "#FFFFFF" : "#FF5A62"} roughness={0.4} emissive={i % 2 ? "#fff" : "#FF5A62"} emissiveIntensity={0.15} /></mesh>)}
    </group>
  </group>
);

/** Phím bấm lớn có icon SVG ở mặt trên. `press` 0..1. */
export const Key3D: React.FC<{ path: string; label: string; color: string; press: number; lit: number; position: V3 }> = ({ path, label, color, press, lit, position: [x, y, z] }) => {
  const ink = "#10181B", map = canvasTex(`key:${path}:${ink}`, 256, 256, (c) => { c.scale(256 / 24, 256 / 24); c.strokeStyle = ink; c.lineWidth = 2; c.lineCap = c.lineJoin = "round"; c.stroke(new Path2D(path)); });
  return (
    <group position={[x, y - press * 0.24, z]}>
      <RBox size={[1.26, 0.56, 1.5]} r={0.12} position={[0, 0.28, 0]}><Mat color={color} rough={0.38} glow={0.05 + lit * 0.18} /></RBox>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.568, 0.12]}><planeGeometry args={[0.72, 0.72]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>
      <Txt text={label} h={0.3} color={ink} position={[0, 0.27, 0.758]} />
    </group>
  );
};

/** Biển ô vuông nhỏ (mỗi ô một token) sáng dần từ giữa ra. */
export const TokenSea: React.FC<{ k: number; nx?: number; nz?: number }> = ({ k, nx = 96, nz = 80 }) => {
  const f = useCurrentFrame();
  const mesh = useMemo(() => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshBasicMaterial({ toneMapped: false }), nx * nz); m.frustumCulled = false; return m; }, [nx, nz]);
  const M = new THREE.Matrix4(), off = new THREE.Color(blend(P.dark, "#FFFFFF", 0.1)), cols = [P.hero, P.accent, P.gear, "#FFFFFF"].map((c) => new THREE.Color(c)), C = new THREE.Color();
  for (let i = 0; i < nx * nz; i++) {
    const x = (i % nx) - nx / 2 + 0.5, z = Math.floor(i / nx) - nz / 2, d = Math.hypot(x, z * 1.1) / 58, on = Math.max(0, Math.min(1, (k * 1.12 - d) * 9));
    M.setPosition(x * 0.29, on * 0.12 * Math.sin(f / 5 - d * 26) - 0.2, z * 0.29);
    mesh.setMatrixAt(i, M); mesh.setColorAt(i, C.copy(off).lerp(cols[rnd(i) < 0.62 ? 0 : rnd(i + 9) < 0.45 ? 1 : rnd(i + 5) < 0.6 ? 2 : 3], on));
  }
  mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return <primitive object={mesh} />;
};

const mediaTex = (kind: "photo" | "film", i: number) => canvasTex(`md:${kind}${i % 3}`, 512, 384, (c) => {
  const sky = [["#8FD3F0", "#F7C9A0", "#3C8C6B"], ["#F5A36C", "#FFE2A8", "#7A4E8C"], ["#B7D6F5", "#FFFFFF", "#4F79B8"]][i % 3];
  const film = kind === "film", m = film ? 58 : 22;
  c.fillStyle = film ? "#141518" : "#FFFFFF"; c.fillRect(0, 0, 512, 384);
  const g = c.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
  c.fillStyle = g; c.fillRect(m === 58 ? 20 : m, m, 512 - (film ? 40 : 2 * m), 384 - 2 * m);
  c.fillStyle = sky[2]; c.beginPath(); c.moveTo(film ? 20 : m, 384 - m); c.lineTo(170, 170); c.lineTo(270, 270); c.lineTo(350, 200); c.lineTo(512 - (film ? 20 : m), 384 - m); c.fill();
  c.fillStyle = "#FFF6D8"; c.beginPath(); c.arc(380, 118, 30, 0, 7); c.fill();
  if (film) { c.fillStyle = "#F4F4F2"; for (let x = 24; x < 500; x += 52) { c.fillRect(x, 16, 28, 26); c.fillRect(x, 342, 28, 26); } c.beginPath(); c.moveTo(222, 140); c.lineTo(222, 244); c.lineTo(312, 192); c.fill(); }
});
/** Dòng dữ liệu bay vào một điểm: chữ, ảnh hoặc video. */
export const MediaStream: React.FC<{ kind: "text" | "photo" | "film"; from: number; until: number; start: V3; to: V3; every?: number }> = ({ kind, from, until, start, to, every = 5 }) => {
  const f = useCurrentFrame(), out: React.ReactNode[] = [];
  for (let i = 0, b = from; b < until; i++, b += every) {
    const t = (f - b) / 24;
    if (t < 0 || t >= 1) continue;
    const e = t * t * (3 - 2 * t), k = t > 0.72 ? 1 - ((t - 0.72) / 0.28) * 0.93 : Math.min(1, t * 6);
    const pos: V3 = [mix(start[0], to[0], e) + (rnd(i) - 0.5) * 0.7 * (1 - e), mix(start[1], to[1], e) + Math.sin(t * Math.PI) * 0.5 + (rnd(i + 3) - 0.5) * 0.8 * (1 - e), mix(start[2], to[2], e)];
    out.push(<group key={i} position={pos} rotation={[0, (start[0] > 0 ? -1 : 1) * 0.35 * (1 - e), (rnd(i + 6) - 0.5) * 0.6]} scale={k}>
      {kind === "text" ? <Block text={["A", "ă", "đ", "Q", "ơ", "K", "ế"][i % 7]} bg={i % 2 ? "#F4F4F2" : P.gear} size={[0.56, 0.56, 0.2]} />
        : <mesh castShadow><planeGeometry args={[1.25, 0.94]} /><meshBasicMaterial map={mediaTex(kind, i)} side={THREE.DoubleSide} toneMapped={false} /></mesh>}
    </group>);
  }
  return <>{out}</>;
};
