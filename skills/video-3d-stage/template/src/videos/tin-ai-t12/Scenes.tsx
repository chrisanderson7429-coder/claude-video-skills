import React from "react";
import { useCurrentFrame } from "remotion";
import { blend, C, L, MONO, P, SANS, T } from "../../theme";
import { at, EASE_IO, go, mix, pop, rnd, track } from "../../lib";
import { CheckDot, Cursor, Toast, Window } from "../../components/Window";
import { CamKeys, Dust, Podium, project, RBox, Mat, Sparks, Stage3D } from "../../three/Stage3D";
import { ease, Robot, RobotIcon } from "../../three/Robot";
import { Beam, Block, Clock, fall, Funnel, Gate, Key3D, Laptop, MediaStream, Mic, PagePile, PcSet, PriceTag, TokenSea, Treadmill, Txt, V3, WireBox } from "../../three/Kit";

// ───────── 6 món: tên, màu, icon ─────────
const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ico = (d: string, c: string) => <svg viewBox="0 0 24 24" {...S} stroke={c}><path d={d} /></svg>;
export const ITEMS = [
  { name: "MAI-Transcribe 2.5", color: "#FFC542", d: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M8.500 21h7" },
  { name: "Molmo 3", color: "#4C9BFF", d: "M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9" },
  { name: "CrowdGPT", color: "#B48CFF", d: "M12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM5 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 16.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 16.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6.500 7l3.600 3.300M17.500 7l-3.600 3.300M6.500 17l3.600-3.300M17.500 17l-3.600-3.300" },
  { name: "Pillowfort", color: "#FF7AA8", d: "M7 7h10a5 5 0 0 1 5 5.500c-.3 3-1.500 5-3.200 5-1.600 0-2.300-2.500-3.800-2.500H9c-1.500 0-2.200 2.500-3.800 2.500-1.700 0-2.900-2-3.200-5A5 5 0 0 1 7 7zM7.500 9.500v3.500M5.800 11.200h3.500M15.500 10.200h.01M17.800 12.300h.01" },
  { name: "Sculta", color: "#20C9B8", d: "M4 20l4.500-1L20 7.500 16.500 4 5 15.500zM14 6.500l3.500 3.500" },
  { name: "Qwen4-35B-A3B", color: "#FF8A4C", d: "M12 6c-2-1.800-5-2-8.500-1.500v13.500C7 17.500 10 17.700 12 19.500c2-1.800 5-2 8.500-1.500V4.500C17 4 14 4.200 12 6zM12 6v13.500" },
].map((x) => ({ ...x, icon: ico(x.d, x.color) }));
const COLORS = ITEMS.map((x) => x.color);
const Dot: React.FC<{ i?: number }> = ({ i }) => i === undefined ? <RobotIcon size={30} /> : <div style={{ width: 26, height: 26 }}>{ITEMS[i].icon}</div>;
const Win: React.FC<{ i?: number; title: string; mode?: "dark" | "light"; bounceAt?: number; children: React.ReactNode }> = ({ i, mode = "dark", ...p }) => <Window mode={mode} icon={<Dot i={i} />} {...p} />;

// ───────── 1. AI đổi nhanh: công cụ mới liên tục hất công cụ cũ ─────────
export const DROPS = () => { const b = at(0, "vừa làm quen"), n = at(0, "cái khác"); return [6, 15, 23, 31, b, n]; };
export const Hook: React.FC = () => {
  const f = useCurrentFrame(), D = DROPS(), big = D[5], love = D[4] + 8;
  const cols = [P.gear, "#F4F4F2", P.accent, "#B48CFF", P.gear, "#FF7AA8"];
  return (
    <Win title="Tin AI tháng 12">
      <Stage3D shakes={[D[0], D[1], D[2], D[3], D[4], big]} cam={[
        [0, [1.6, 2.2, 5.6, 0, 1.9, 0]], [34, [0.5, 2.4, 7.4, 0, 1.75, 0]], [D[4] + 6, [-0.6, 2.3, 7.2, 0, 1.75, 0]], [big - 8, [-0.3, 2.2, 6.6, 0, 1.7, 0]], [big + 10, [0.4, 2.7, 9.0, 0, 2.0, 0]], [big + 50, [0.2, 2.7, 8.6, 0, 1.95, 0]]]}>
        <Podium pulseAt={big} /><Dust at={big} n={20} /><Sparks at={big} from={[0, 1.9, 0.5]} n={34} />{D.slice(0, 5).map((d) => <Sparks key={d} at={d} from={[0, 1.8, 0.5]} n={10} speed={0.8} />)}
        <Robot hits={D} blinks={[D[4] + 14, big + 8, big + 20]} happy={f > love && f < big - 5} thumb={ease(f, love) - ease(f, big - 6, 0, 1, 6)} armLift={0.1 + ease(f, big, 0, 0.75, 5) - ease(f, big + 16, 0, 0.6, 12)} turn={0.12 * Math.sin(f / 14)}>
          {D.map((d, i) => {
            const next = D[i + 1] ?? 1e6, g = Math.max(0, f - next + 1), s = i % 2 ? -1 : 1, last = i === 5;
            if (f < d - 8 || g > 26) return null;
            const h = last ? 1.15 : 0.62, w = last ? 2.5 : 1.6;
            return <group key={i} position={[s * g * 0.17, h / 2 + fall(f, d, i ? 3.4 : 1.5) + g * 0.16 - g * g * 0.013, g * 0.05]} rotation={[g * 0.05, 0, -s * g * 0.13]}><Block text={last ? "MỚI" : `AI ${i + 1}.0`} bg={cols[i]} size={[w, h, last ? 1.1 : 0.8]} /></group>;
          })}
        </Robot>
      </Stage3D>
    </Win>
  );
};

// ───────── 2. Bận cả ngày, tin đổ xuống ngập người ─────────
export const Busy: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Bận đi") - 4, flood = at(0, "chẳng ai") - 6;
  return (
    <Win title="Tin AI tháng 12">
      <Stage3D cam={[[a, [-1.3, 2.7, 8.4, 0, 2.2, 0]], [flood + 8, [0.3, 2.5, 8.6, 0, 1.85, 0]], [flood + 62, [0.9, 2.2, 7.4, 0, 1.5, 0]]]}>
        <Clock position={[0, 3.35, -1.1]} speed={0.34} />
        <Robot blinks={[a + 10, flood + 20, flood + 40, flood + 52]} armLift={ease(f, flood) * (0.75 + 0.3 * Math.sin(f * 0.7))} turn={f > flood ? 0.16 * Math.sin(f * 0.45) : 0.25 * Math.sin(f / 7)} run={f < flood ? 0.8 : 0} />
        <PagePile from={flood - 8} />
      </Stage3D>
    </Win>
  );
};

// ───────── 3. Sợ tụt lại: chạy trên máy, công cụ khác vượt lên ─────────
export const Behind: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "rồi cứ sợ") - 5, slip = at(0, "tụt lại");
  const z = track(f, [[a, [0.9]], [slip - 4, [0.5]], [slip + 34, [-4.4]]])[0];
  return (
    <Win title="Tin AI tháng 12">
      <Stage3D cam={[[a, [2.5, 2.7, 7.2, 0, 1.0, 0]], [slip, [1.7, 2.6, 7.4, 0, 1.0, -0.4]], [slip + 40, [0.8, 2.3, 7.6, 0, 0.9, -1.2]]]}>
        <Treadmill speed={0.2} />
        <group position={[0, 0.04 + Math.abs(Math.sin(f * 0.75)) * 0.09, z]}><Robot run={1.2} blinks={[slip + 6, slip + 18]} /></group>
        {Array.from({ length: 12 }, (_, i) => {
          const t = (f - a + 14 - i * 6.5) / 34; if (t < 0 || t > 1) return null;
          const s = i % 2 ? 1 : -1;
          return <group key={i} position={[s * (1.95 + rnd(i) * 0.4), 0.42 + Math.abs(Math.sin(f / 4 + i)) * 0.16, mix(-7, 6.4, t)]}><Block text={["AI mới", "v2", "v3", "Pro", "Beta", "v9"][i % 6]} bg={COLORS[i % 6]} size={[1.25, 0.72, 0.6]} h={0.36} /></group>;
        })}
      </Stage3D>
    </Win>
  );
};

// ───────── 4. Lọc: phễu ─────────
export const Filter: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "Nên mình") - 5, six = at(0, "6 thứ");
  return (
    <Win title="Bộ lọc tin">
      <Stage3D cam={[[a, [1.0, 4.4, 8.4, 0, 3.1, 0]], [six + 4, [0.2, 3.0, 9.2, 0, 2.0, 0]], [six + 80, [-0.3, 2.6, 9.6, 0, 1.25, 0.4]]]}>
        <Funnel from={a} outAt={six - 14} colors={COLORS} />
        <group position={[-2.15, -0.3, -0.7]} scale={0.8} rotation={[0, 0.4, 0]}><Robot armLift={0.15} thumb={ease(f, six + 46)} happy={f > six + 60} blinks={[six]} /></group>
      </Stage3D>
      <div style={{ position: "absolute", inset: 0, background: P.dark, opacity: 0.62 * go(f, six, 6) * (1 - go(f, six + 44, 8)) }} />
    </Win>
  );
};

export const Free: React.FC = () => {
  const f = useCurrentFrame(), a = at(0, "phần lớn") - 4, open = at(0, "mã nguồn");
  return (
    <Win title="Bộ lọc tin">
      <Stage3D cam={[[a, [-1.2, 2.1, 7.6, 0, 1.9, 0]], [open + 34, [0.9, 2.2, 7.0, 0, 1.95, 0]]]}>
        <Podium />
        <group scale={0.92}><Robot armLift={0.1} thumb={ease(f, a + 10)} happy={f > open + 4} blinks={[a + 24]} /></group>
        <group position={[0, fall(f, a + 8, 2.6, 8), 0.2]}><PriceTag front="0đ" back="</>" flip={go(f, open - 4, 16, EASE_IO)} position={[0, 2.72, 0]} /></group>
        <Sparks at={open + 6} from={[0, 2.7, 0.6]} n={20} color="#fff" />
      </Stage3D>
    </Win>
  );
};

/** Máy tính ở nhà: dùng lại cho ba nhịp "chạy trên máy mình". */
export const Home: React.FC<{ from: number; plug: number; i?: number; title: string; rows: string[]; toast?: React.ReactNode }> = ({ from, plug, i, title, rows, toast }) => {
  const f = useCurrentFrame(), on = go(f, plug, 8), y = fall(f, plug, 2.8, 10);
  return (
    <Win i={i} title={title} bounceAt={from}>
      <Stage3D shakes={[plug]} env={0.5} cam={[[from, [-1.6, 2.7, 8.6, 0.15, 1.3, 0]], [plug, [-0.5, 2.4, 8.8, 0.15, 1.3, 0]], [plug + 60, [0.9, 2.2, 8.0, 0.1, 1.3, 0]]]}>
        <PcSet on={on} rows={rows}>
          <group position={[1.75, 2.1 + y, -0.1]} rotation={[0, (1 - go(f, plug - 10, 14)) * 4 - 0.22, 0]}><RBox size={[0.62, 0.62, 0.62]} r={0.14}><Mat color={i === undefined ? P.accent : ITEMS[i].color} rough={0.3} glow={0.35} /></RBox></group>
          <group position={[-1.8, 0, 0.85]} scale={0.54} rotation={[0, 0.35, 0]}><Robot happy={f > plug + 14} thumb={ease(f, plug + 3)} blinks={[plug - 12]} /></group>
        </PcSet>
        <Sparks at={plug} from={[1.75, 1.9, 0.6]} n={24} />
      </Stage3D>
      {toast && <Toast at={plug + 9} tone="plain" y={712}>{toast}</Toast>}
    </Win>
  );
};

// ───────── 5. MAI-Transcribe ─────────
export const micLand = () => at(1, "Microsoft") + 5;
export const MicDrop: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Đầu tiên,") - 6, m = micLand(), n = at(1, "MAI-Transcribe");
  return (
    <Win i={0} title="Microsoft">
      <Stage3D shakes={[m]} cam={[[a, [0, 2.3, 8.2, 0, 1.5, 0]], [m, [0.3, 2.3, 7.8, 0, 1.45, 0]], [n + 4, [1.5, 1.9, 5.6, 0.35, 1.45, 0]], [n + 60, [0.7, 1.9, 5.2, 0.3, 1.4, 0]]]}>
        <Podium pulseAt={m} /><Dust at={m} /><Sparks at={m} from={[0.9, 0.4, 0.8]} n={22} />
        <group position={[-0.65, 0, -0.1]} rotation={[0, 0.3, 0]} scale={0.92}><Robot hits={[m]} blinks={[a + 8, m + 14]} armLift={0.1 + ease(f, m, 0, 0.2)} happy={f > n + 26} /></group>
        <group position={[1.0, 0.03 + fall(f, m, 4.5), 0.75]}><Mic glow={f > n ? 0.5 + 0.5 * Math.sin(f / 2.5) : 0} /></group>
        {f > n - 2 && [0, 1, 2].map((k) => { const t = ((f - n) / 24 + k / 3) % 1; return <mesh key={k} position={[0.55 - t * 0.5, 1.6, -0.75]} rotation={[0, 0.9, 0]}><ringGeometry args={[0.45 + t * 0.32, 0.48 + t * 0.32, 48, 1, 2.1, 2.1]} /><meshBasicMaterial color={P.gear} transparent opacity={(1 - t) * 0.8} toneMapped={false} /></mesh>; })}
      </Stage3D>
    </Win>
  );
};

const SAY = "XIN CHÀO  HELLO  HOLA  BONJOUR  CIAO  OLÁ  HALLO  XIN CHÀO";
export const SoundToText: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "chuyển giọng") - 5, l65 = at(1, "65 ngôn"), pv = at(1, "đang ở");
  const x0 = 0.1 - (f - a) * 0.098, n = Math.round(mix(1, 65, go(f, l65 - 8, 22, (t) => t)));
  return (
    <Win i={0} title="Giọng nói → chữ">
      <Stage3D cam={[[a, [1.6, 1.9, 6.6, 0.3, 1.2, 0]], [l65, [0, 1.8, 6.9, 0, 1.2, 0]], [pv + 34, [-1.0, 1.9, 6.6, -0.2, 1.2, 0]]]}>
        <RBox size={[12, 0.18, 1.3]} r={0.05} position={[0, 0.2, 0]}><Mat color="#23262C" rough={0.5} metal={0.4} /></RBox>
        <mesh position={[0, 1.15, 0]} rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[1.02, 0.11, 20, 72]} /><Mat color={P.gear} rough={0.3} glow={0.25} /></mesh>
        <mesh position={[0, 1.15, 0]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.95, 48]} /><meshBasicMaterial color={P.hero} transparent opacity={0.22 + 0.08 * Math.sin(f / 3)} side={2} toneMapped={false} depthWrite={false} /></mesh>
        {SAY.split("").map((ch, i) => {
          const x = x0 + i * 0.46; if (x < -4.6 || x > 5.4) return null;
          if (x > 0) return <group key={i}>{[0, 0.23].map((d) => { const h = 0.2 + 1.15 * Math.abs(Math.sin(i * 1.7 + d * 9 + f / 6) * Math.cos(i * 0.6 + f / 11)); return <mesh key={d} position={[x + d, 1.15, 0]} scale={[0.13, h, 0.13]} castShadow><boxGeometry /><Mat color={P.hero} glow={0.35} rough={0.4} /></mesh>; })}</group>;
          if (ch === " ") return null;
          const k = Math.min(1, -x / 0.35);
          return <group key={i} position={[x, 0.56 + (1 - k) * 0.5, 0.15]} rotation={[0, (1 - k) * 2, 0]} scale={0.5 + 0.5 * k}><Block text={ch} bg={["#F4F4F2", P.gear, "#F4F4F2", P.accent][Math.floor(i / 5) % 4]} size={[0.43, 0.52, 0.3]} h={0.4} /></group>;
        })}
      </Stage3D>
      <Toast at={l65 - 6} y={46}><span style={{ fontFamily: MONO, color: P.gear, fontSize: 40, fontWeight: 700 }}>{n}</span> ngôn ngữ</Toast>
      <Toast at={pv + 4} y={712}>Bản xem trước (preview)</Toast>
    </Win>
  );
};

const LINE = "Chị ơi, đơn của em ship về Đà Nẵng hết bao nhiêu ạ?";
const card: React.CSSProperties = { background: "#fff", border: "2px solid #E4E8E7", borderRadius: 20, boxSizing: "border-box" };
export const TryIt: React.FC = () => {
  const f = useCurrentFrame(), a = at(1, "Cần tiếng") - 6, t = at(1, "thử trước");
  const n = Math.floor(Math.max(0, f - a - 5) * 1.5), rows = ["Giọng Bắc", "Giọng Trung", "Giọng Nam", "Tên riêng, số tiền"];
  const c = track(f, [[a, [760, 300]], [t - 6, [130, 470]], [t + 6, [130, 470]], [t + 14, [560, 470]], [t + 24, [130, 598]]]);
  return (
    <Win i={0} title="Nên thử với giọng của bạn" mode="light">
      <div style={{ position: "absolute", inset: 0, padding: 44, boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" }}>
        <div style={{ ...card, height: 330, padding: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, height: 96 }}>
            <div style={{ width: 76, height: 76, borderRadius: 38, background: T.light.selLine, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 20 }}><div style={{ width: 26, height: 26, borderRadius: 6, background: "#fff" }} /></div>
            {Array.from({ length: 38 }, (_, i) => <div key={i} style={{ width: 9, borderRadius: 5, height: 12 + 74 * Math.abs(Math.sin(i * 1.3 + f / 5) * Math.cos(i * 0.4 + f / 9)), background: P.hero }} />)}
          </div>
          <div style={{ marginTop: 26, fontSize: 42, lineHeight: 1.32, fontWeight: 600, letterSpacing: "-1px" }}>{LINE.slice(0, n)}{n < LINE.length ? <span style={{ color: T.light.selLine }}>|</span> : null}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 26 }}>{rows.map((r, i) => {
          const on = [t + 2, t + 14, t + 24, t + 32][i], k = pop(f, on);
          return <div key={r} style={{ ...card, height: 152, padding: "0 28px", display: "flex", alignItems: "center", gap: 22, fontSize: 32, fontWeight: 600, letterSpacing: "-0.6px", scale: String(0.94 + 0.06 * pop(f, a + 6 + i * 3)) }}>
            <div style={{ width: 46, height: 46, borderRadius: 23, border: `3px solid ${f >= on ? C.ok : "#C5CCCB"}`, boxSizing: "border-box", flexShrink: 0 }}>{f >= on && <div style={{ scale: String(k), margin: -3 }}><CheckDot size={46} /></div>}</div>{r}</div>;
        })}</div>
      </div>
      <Cursor x={c[0]} y={c[1]} hand press={(f > t && f < t + 4) || (f > t + 12 && f < t + 16)} />
    </Win>
  );
};

// ───────── 6. Molmo 3 ─────────
export const visorLand = () => at(2, "Molmo") + 2;
export const Visor: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Thứ 2,") - 6, v = visorLand(), z = fall(f, v, 4.4, 9), beam = go(f, v + 6, 12);
  return (
    <Win i={1} title="Ai2">
      <Stage3D shakes={[v]} cam={[[a, [-1.7, 2.0, 7.6, 0, 1.4, 0]], [v, [-0.9, 1.8, 6.0, 0, 1.25, 0]], [v + 30, [1.1, 1.7, 5.0, 0, 1.15, 0]]]}>
        <Podium pulseAt={v} />
        <Robot hits={[v]} blinks={[a + 12]} armLift={0.2} turn={track(f, [[a, [0.5]], [v - 4, [0]], [v + 30, [0.25]]])[0]}>
          <group position={[0, -0.54, 0.86 + z]} rotation={[0, z * 0.5, 0]} scale={0.8}>
            <RBox size={[1.5, 0.66, 0.36]} r={0.14}><Mat color="#F1F3F5" rough={0.35} /></RBox>
            <RBox size={[1.26, 0.46, 0.1]} r={0.045} position={[0, 0, 0.17]}><Mat color="#11151B" rough={0.15} metal={0.4} /></RBox>
            {[-0.33, 0.33].map((x) => <group key={x} position={[x, 0, 0.23]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.18, 0.18, 0.09, 40]} /><Mat color="#2B3038" metal={0.8} rough={0.25} /></mesh><mesh position={[0, 0, 0.05]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color={ITEMS[1].color} toneMapped={false} /></mesh>
              {beam > 0 && <mesh position={[0, 0, 0.05 + beam * 1.6]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.55 * beam, 3.2 * beam, 32, 1, true]} /><meshBasicMaterial color={ITEMS[1].color} transparent opacity={0.13} side={2} depthWrite={false} toneMapped={false} /></mesh>}</group>)}
          </group>
        </Robot>
        <Sparks at={v} from={[0, 1.05, 0.9]} n={22} color="#BFE0FF" />
      </Stage3D>
    </Win>
  );
};

const EYE: V3 = [-1.75, 0.05, 2.0];
const THINGS: { name: string; c: V3; s: V3 }[] = [{ name: "quả bóng", c: [0.25, 0.12, 2.25], s: [0.92, 0.92, 0.92] }, { name: "cái ghế", c: [1.75, 0.62, 0.05], s: [1.12, 1.9, 1.12] }, { name: "chậu cây", c: [-0.9, 0.72, -1.5], s: [1.1, 2.1, 1.1] }];
export const Room: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "AI nhìn") - 5, sp = at(2, "hiểu được"), wh = at(2, "như vật"), far = at(2, "cách bao");
  const cam: CamKeys = [[a, [1.4, 3.4, 8.2, 0, 0.6, 0]], [wh, [-0.8, 3.5, 7.8, 0, 0.6, 0]], [far + 36, [-1.7, 4.4, 7.2, 0, 0.4, 0]]];
  const wood = <Mat color="#D9A066" rough={0.6} />;
  return (
    <Win i={1} title="Molmo 3 nhìn căn phòng">
      <Stage3D cam={cam} env={0.55}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.31, 0]} receiveShadow><circleGeometry args={[3.1, 72]} /><meshStandardMaterial color={blend(P.dark, P.hero, 0.42)} roughness={0.95} /></mesh>
        {f >= sp - 2 && Array.from({ length: 13 }, (_, i) => { const k = go(f, sp - 2 + i * 0.8, 9), p = (i - 6) * 0.6; return <React.Fragment key={i}><Beam a={[p, -0.29, -3.6]} b={[p, -0.29, -3.6 + 7.2 * k]} color={ITEMS[1].color} r={0.008} opacity={0.6} /><Beam a={[-3.6, -0.29, p]} b={[-3.6 + 7.2 * k, -0.29, p]} color={ITEMS[1].color} r={0.008} opacity={0.6} /></React.Fragment>; })}
        <mesh castShadow position={THINGS[0].c}><sphereGeometry args={[0.42, 40, 30]} /><Mat color={P.accent} rough={0.35} /></mesh>
        <group position={[1.75, -0.32, 0.05]} rotation={[0, -0.35, 0]}>
          <RBox size={[0.95, 0.12, 0.95]} r={0.04} position={[0, 0.85, 0]}>{wood}</RBox><RBox size={[0.95, 0.95, 0.12]} r={0.05} position={[0, 1.35, -0.42]}>{wood}</RBox>
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => <RBox key={`${x}${z}`} size={[0.12, 0.85, 0.12]} r={0.03} position={[x * 0.4, 0.42, z * 0.4]}>{wood}</RBox>)}
        </group>
        <group position={[-0.9, -0.32, -1.5]}>
          <mesh castShadow position={[0, 0.32, 0]}><cylinderGeometry args={[0.38, 0.28, 0.64, 32]} /><Mat color="#F4F1EA" rough={0.6} /></mesh>
          {Array.from({ length: 9 }, (_, i) => <mesh key={i} castShadow position={[Math.cos(i * 2.4) * 0.3, 1.0 + (i % 5) * 0.2, Math.sin(i * 2.4) * 0.3]} rotation={[Math.sin(i) * 0.6, i, Math.cos(i * 2.4) * -0.7]} scale={[0.16, 0.46, 0.07]}><sphereGeometry args={[1, 20, 14]} /><Mat color={i % 2 ? "#3FA873" : "#2F8F60"} rough={0.6} /></mesh>)}
        </group>
        <group position={[EYE[0], -0.32, EYE[2]]} scale={0.55} rotation={[0, 2.5, 0]}><Robot blinks={[a + 20]} /></group>
        {THINGS.map((t, i) => <WireBox key={t.name} center={t.c} size={t.s} color={ITEMS[1].color} grow={go(f, sp + 4 + i * 6, 10)} />)}
        {THINGS.map((t, i) => { const k = go(f, far - 6 + i * 6, 9), b: V3 = [t.c[0], -0.24, t.c[2]], o: V3 = [EYE[0], -0.24, EYE[2]]; return k > 0 && <Beam key={t.name} a={o} b={o.map((v, q) => mix(v, b[q], k)) as V3} color={P.gear} r={0.026} />; })}
      </Stage3D>
      {THINGS.map((t, i) => {
        const on = wh - 3 + i * 7, top = project(cam, f, [t.c[0], t.c[1] + t.s[1] / 2 + 0.14, t.c[2]]), md = project(cam, f, [mix(EYE[0], t.c[0], 0.45), -0.2, mix(EYE[2], t.c[2], 0.45)]);
        const d = Math.hypot(t.c[0] - EYE[0], t.c[2] - EYE[2]), k = go(f, far - 2 + i * 6, 10);
        const tag = (x: number, y: number, bg: string, ink: string, s: number, text: string) => <div style={{ position: "absolute", left: x, top: y, translate: "-50% -100%", scale: String(s), transformOrigin: "50% 100%", background: bg, color: ink, padding: "7px 18px", borderRadius: 12, fontFamily: SANS, fontWeight: 700, fontSize: 30, whiteSpace: "nowrap", letterSpacing: "-0.5px" }}>{text}</div>;
        return <React.Fragment key={t.name}>{f >= on && tag(top.x, top.y, ITEMS[1].color, "#fff", pop(f, on), t.name)}{k > 0 && tag(md.x, md.y + 22, P.gear, "#17181B", Math.min(1, k * 1.2), `${(d * k).toFixed(1).replace(".", ",")} m`)}</React.Fragment>;
      })}
    </Win>
  );
};

// ───────── 7. CrowdGPT ─────────
const SEATS = Array.from({ length: 22 }, (_, i) => { const outer = i >= 8, n = outer ? 14 : 8, k = outer ? i - 8 : i, a = (k / n) * Math.PI * 2 + (outer ? 0.22 : 0), r = outer ? 4.05 : 2.45; return { p: [Math.cos(a) * r, -0.3, Math.sin(a) * r * 0.92] as V3, a, i }; });
export const Crowd: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Thứ 3,") - 6, many = at(3, "cả cộng"), give = at(3, "góp máy"), train = at(3, "huấn luyện");
  const order = (i: number) => (i < 3 ? a + 2 + i * 5 : many + (i - 3) * 2.4), grow = go(f, train - 6, 60, (t) => t);
  const col = ITEMS[2].color;
  return (
    <Win i={2} title="CrowdGPT">
      <Stage3D env={0.5} cam={[[a, [0.6, 2.0, 5.4, 0, 0.4, 0]], [many, [0.4, 3.2, 6.8, 0, 0.3, 0]], [give + 26, [-0.8, 6.8, 9.2, 0, 0, 0.1]], [train + 70, [0.6, 5.9, 8.6, 0, 0.1, 0.1]]]} shakes={[train]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}><circleGeometry args={[1.05, 64]} /><meshBasicMaterial color={col} transparent opacity={0.16 + 0.1 * grow} toneMapped={false} /></mesh>
        <group position={[0, 0.42 + Math.sin(f / 9) * 0.06, 0]} rotation={[0, f * (0.02 + grow * 0.03), 0]} scale={0.7 + grow * 0.75}><RBox size={[0.9, 0.9, 0.9]} r={0.17}><Mat color={col} rough={0.28} glow={0.18 + grow * 0.35} /></RBox></group>
        {SEATS.map(({ p, a: an, i }) => {
          const t = order(i), s = pop(f, t); if (f < t) return null;
          const link = go(f, Math.max(give, t + 6) + (i % 5) * 2, 10), q = ((f * 0.045 + rnd(i)) % 1), end: V3 = [0, 0.1, 0];
          return <React.Fragment key={i}>
            <group position={p} rotation={[0, Math.PI / 2 - an, 0]} scale={s * 1.05}><Laptop color={COLORS[i % 6]} on={go(f, t + 5, 6)} /></group>
            {link > 0 && <Beam a={[p[0], -0.22, p[2]]} b={[mix(p[0], end[0], link), mix(-0.22, 0.1, link), mix(p[2], end[2], link)]} color={col} r={0.012} opacity={0.55} />}
            {link >= 1 && f > train - 14 && <mesh position={[mix(p[0], end[0], q), mix(-0.2, 0.12, q), mix(p[2], end[2], q)]} scale={0.075}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#fff" toneMapped={false} /></mesh>}
          </React.Fragment>;
        })}
      </Stage3D>
    </Win>
  );
};
export const Small: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Ý tưởng") - 5, small = at(3, "nhưng mô"), low = at(3, "chưa thể"), col = ITEMS[2].color;
  const rise = go(f, small - 2, 16, EASE_IO);
  return (
    <Win i={2} title="CrowdGPT">
      <Stage3D shakes={[small + 14]} cam={[[a, [-0.8, 1.4, 6.3, -0.15, 0.8, 0]], [small - 4, [-0.4, 1.4, 5.8, -0.1, 0.8, 0]], [small + 18, [-0.6, 2.0, 9.8, 0.3, 2.0, 0]], [low + 44, [0.2, 1.8, 9.4, 0.3, 2.1, 0]]]}>
        <group position={[-1.0, -0.3, 0]} rotation={[0, 0.55, 0]} scale={0.9}><Robot happy={f > a + 12 && f < small} blinks={[small + 6, low + 8]} thumb={ease(f, a + 4) - ease(f, small)} /></group>
        <group position={[0.75, -0.02 + (f < small ? Math.abs(Math.sin(f / 6)) * 0.14 : 0), 0.5]} rotation={[0, f * 0.03, 0]}><RBox size={[0.56, 0.56, 0.56]} r={0.12}><Mat color={col} glow={0.4} rough={0.3} /></RBox></group>
        <Txt text="CrowdGPT" h={0.3} color={col} position={[0.75, 0.52, 0.55]} />
        {rise > 0 && <group position={[2.35, -0.32 - (1 - rise) * 5.4, -1.1]}><RBox size={[1.9, 5.2, 1.9]} r={0.16} position={[0, 2.6, 0]}><Mat color="#8A929E" rough={0.4} metal={0.3} /></RBox><Txt text="Mô hình lớn" h={0.36} position={[-0.02, 3.5, 0.97]} />
          {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[0, 0.5 + i * 0.5, 0.96]}><planeGeometry args={[1.3, 0.1]} /><meshBasicMaterial color={i % 2 ? "#AAB3C0" : P.hero} toneMapped={false} /></mesh>)}</group>}
      </Stage3D>
    </Win>
  );
};

// ───────── 8. Pillowfort ─────────
const PILLOWS: { p: V3; s: V3; r: number; c: string }[] = [
  { p: [-1.5, 0.25, 0], s: [1.5, 0.62, 1.2], r: 0.04, c: "#FF7AA8" }, { p: [1.5, 0.25, 0], s: [1.5, 0.62, 1.2], r: -0.05, c: "#4C9BFF" }, { p: [-1.55, 0.86, 0], s: [1.4, 0.6, 1.15], r: -0.05, c: "#FFC542" }, { p: [1.55, 0.86, 0], s: [1.4, 0.6, 1.15], r: 0.05, c: "#F4F4F2" },
  { p: [-1.45, 1.46, 0], s: [1.4, 0.6, 1.15], r: 0.05, c: "#20C9B8" }, { p: [1.45, 1.46, 0], s: [1.4, 0.6, 1.15], r: -0.04, c: "#FF7AA8" }, { p: [0, 2.12, 0], s: [4.1, 0.55, 1.3], r: 0.0, c: "#B48CFF" }, { p: [0, 2.72, 0], s: [1.6, 0.62, 1.1], r: 0.06, c: "#FFC542" }];
export const Fort: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Thứ 4,") - 6;
  return (
    <Win i={3} title="Google Labs · Pillowfort">
      <Stage3D env={0.55} cam={[[a, [-1.6, 1.6, 7.4, 0, 1.1, 0]], [a + 40, [0.4, 1.9, 7.8, 0, 1.4, 0]], [a + 72, [0.7, 1.7, 7.0, 0, 1.3, 0]]]}>
        <group position={[0, -0.32, -0.2]} scale={0.82}><Robot happy={f > a + 44} armLift={0.1} blinks={[a + 20, a + 34]} /></group>
        {PILLOWS.map((q, i) => { const t = a + 4 + i * 5, sq = f < t ? 0 : 0.3 * Math.exp(-(f - t) / 4) * Math.cos((f - t) * 0.8); return f > t - 8 && <group key={i} position={[q.p[0], q.p[1] - 0.26 + fall(f, t, 4), q.p[2]]} rotation={[0, 0, q.r]} scale={[1 + sq * 0.4, 1 - sq, 1 + sq * 0.4]}><RBox size={q.s} r={0.27}><Mat color={q.c} rough={0.85} /></RBox></group>; })}
        <Beam a={[0, 2.7, 0]} b={[0, 2.7 + 0.95 * go(f, a + 46, 8), 0]} color="#fff" r={0.025} />
        {f > a + 46 && <mesh position={[0.32, 3.42, 0]} rotation={[0, 0, Math.sin(f / 5) * 0.06]} scale={pop(f, a + 48)}><planeGeometry args={[0.6, 0.38]} /><meshBasicMaterial color={P.accent} side={2} toneMapped={false} /></mesh>}
      </Stage3D>
    </Win>
  );
};

/** Bản đồ màn chơi: nét vẽ phác và game 3D dùng chung toạ độ. [x, y, rộng] */
const LV: [number, number, number][] = [[-2.15, 0.1, 1.5], [-0.35, 0.85, 1.2], [1.35, 1.6, 1.3]];
const COINS: [number, number][] = [[-1.25, 1.75], [-0.35, 1.75], [0.55, 2.5]];
export const Sketch: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "bạn tả") - 7, d = at(4, "hoặc") - 6, tx = "Game nhảy nhặt xu, có chú robot";
  const X = (x: number) => 452 + x * 150, Y = (y: number) => 700 - y * 150, n = Math.floor(Math.max(0, f - a - 2) * 2.2);
  const line = (k: string, p: string, t: number, c = "#1B1D21", w = 7) => <path key={k} d={p} pathLength={1} stroke={c} strokeWidth={w} strokeDasharray={1} strokeDashoffset={1 - go(f, d + t, 8, (u) => u)} opacity={f > d + t ? 1 : 0} />;
  const wob = (x: number, y: number, w: number) => `M${X(x - w / 2)} ${Y(y)} q${w * 38} -9 ${w * 75} 2 t${w * 75} -3 l3 44 q${-w * 60} 9 ${-w * 150} -2 z`;
  return (
    <Win i={3} title="Pillowfort" mode="light">
      <div style={{ position: "absolute", left: 40, right: 40, top: 34, height: 92, borderRadius: 22, border: `3px solid ${T.light.selLine}`, display: "flex", alignItems: "center", padding: "0 30px", fontFamily: SANS, fontWeight: 600, fontSize: 36, letterSpacing: "-0.8px", color: "#0B0B0C" }}>{tx.slice(0, n)}{f % 10 < 6 ? "|" : ""}</div>
      <svg width={904} height={822} style={{ position: "absolute", inset: 0 }} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {Array.from({ length: 12 }, (_, i) => Array.from({ length: 9 }, (_, j) => <circle key={`${i}-${j}`} cx={60 + i * 71} cy={175 + j * 74} r={2.5} fill="#D3DBDA" />))}
        {LV.map(([x, y, w], i) => line(`l${i}`, wob(x, y, w), i * 4))}
        {line("body", `M${X(-2.5) + 22} ${Y(1.02)} h62 q24 0 24 24 v36 q0 24 -24 24 h-62 q-24 0 -24 -24 v-36 q0 -24 24 -24 z M${X(-2.5) - 2} ${Y(1.02) + 26} q-16 0 -16 16 t16 16 M${X(-2.5) + 108} ${Y(1.02) + 26} q16 0 16 16 t-16 16 M${X(-2.5) + 36} ${Y(1.02) + 34} v16 M${X(-2.5) + 70} ${Y(1.02) + 34} v16`, 5, T.light.selLine, 8)}
        {COINS.map(([x, y], i) => line(`c${i}`, `M${X(x) + 24} ${Y(y)} a24 24 0 1 1 -48 0 a24 24 0 1 1 48 0`, 12 + i * 3, "#D9960A"))}
        {line("flag", `M${X(1.7)} ${Y(1.65)} v-150 l74 32 l-74 32`, 20, T.light.selLine, 8)}
      </svg>
    </Win>
  );
};

const HOPS = (a: number): [number, V3][] => [[a, [-2.15, 0.42, 0]], [a + 18, [-2.15, 0.42, 0]], [a + 34, [-0.35, 1.17, 0]], [a + 42, [-0.35, 1.17, 0]], [a + 58, [1.2, 1.92, 0]]];
export const Game: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "AI dựng") - 5, d3 = at(4, "3D chơi"), H = HOPS(a + 6), end = H[4][0];
  let i = 0; while (i < H.length - 2 && f >= H[i + 1][0]) i++;
  const t = Math.max(0, Math.min(1, (f - H[i][0]) / (H[i + 1][0] - H[i][0]))), move = H[i][1][0] !== H[i + 1][1][0];
  const pos: V3 = [mix(H[i][1][0], H[i + 1][1][0], t), mix(H[i][1][1], H[i + 1][1][1], t) + (move ? Math.sin(Math.PI * t) * 0.75 : 0), 0];
  const deep = go(f, d3 - 8, 16, EASE_IO), got = COINS.filter((c) => f > H[2][0] && c[0] < pos[0] + 0.1).length;
  return (
    <Win i={3} title="Game của bạn" bounceAt={a}>
      <Stage3D env={0.6} floor={false} bg={blend(P.dark, "#4C9BFF", 0.3)} fov={32} cam={[[a, [0, 1.5, 9.6, 0, 1.45, 0]], [d3 - 8, [0, 1.5, 9.4, 0, 1.45, 0]], [d3 + 12, [3.6, 3.4, 7.8, 0, 1.55, -0.2]], [d3 + 60, [2.2, 3.2, 8.0, 0.1, 1.55, -0.2]]]}>
        {LV.map(([x, y, w], k) => <group key={k} scale={[1, 1, mix(0.05, 1, deep)]}><RBox size={[w, 0.42, 1.5]} r={0.08} position={[x, y - 0.02 + (1 - pop(f, a + k * 3)) * -1.2, 0]}><Mat color="#8A5A3C" rough={0.8} /></RBox><RBox size={[w + 0.06, 0.16, 1.56]} r={0.07} position={[x, y + 0.2 + (1 - pop(f, a + k * 3)) * -1.2, 0]}><Mat color="#58C27D" rough={0.7} glow={0.1} /></RBox></group>)}
        {COINS.map(([x, y], k) => k >= got && <mesh key={k} position={[x, y + Math.sin(f / 7 + k) * 0.06, 0]} rotation={[Math.PI / 2, 0, f * 0.1 * deep + 0.0]} scale={pop(f, a + 8 + k * 2)}><cylinderGeometry args={[0.2, 0.2, 0.07, 32]} /><Mat color="#FFC93C" metal={0.5} rough={0.25} glow={0.4} /></mesh>)}
        <group position={[1.72, 1.8, -0.3 * deep]}><Beam a={[0, 0, 0]} b={[0, 1.3, 0]} color="#fff" r={0.035} /><mesh position={[0.3, 1.1, 0]}><planeGeometry args={[0.6, 0.38]} /><meshBasicMaterial color={P.accent} side={2} toneMapped={false} /></mesh></group>
        {Array.from({ length: 6 }, (_, k) => <group key={k} position={[-4.5 + k * 1.8 - ((f * 0.008) % 1.8), 3.3 + rnd(k) * 0.9, -4]} scale={0.5 + rnd(k + 2) * 0.3}>{[-0.6, 0, 0.6].map((x) => <mesh key={x} position={[x, x === 0 ? 0.22 : 0, 0]} scale={x === 0 ? 0.62 : 0.45}><sphereGeometry args={[1, 24, 18]} /><Mat color="#DCEBFA" rough={1} glow={0.25} /></mesh>)}</group>)}
        <group position={[pos[0], pos[1] - 0.12, 0]} scale={0.56}><Robot turn={move ? 0.7 : 0.35} armLift={move ? 0.9 : 0.2} happy={f > end} run={0} hits={[H[2][0], end]} /></group>
        <Sparks at={end} from={[1.2, 2, 0.3]} n={26} color="#FFE08A" />
      </Stage3D>
      <div style={{ position: "absolute", left: 32, top: 28, padding: "10px 24px", borderRadius: 40, background: "rgba(5,11,14,.72)", color: "#FFD35C", fontFamily: MONO, fontWeight: 700, fontSize: 32 }}>● {got}/3</div>
    </Win>
  );
};
export const gateHit = () => at(4, "chưa nằm") - 2;
export const Limits: React.FC = () => {
  const f = useCurrentFrame(), a = at(4, "Đang miễn") - 5, lim = at(4, "nhưng có giới"), vn = at(4, "và Việt"), g = gateHit();
  const used = Math.min(5, Math.max(0, Math.floor((f - lim) / 6))), x = track(f, [[a, [-0.9]], [vn - 4, [-0.9]], [g + 6, [0.0]]])[0], walk = f > vn - 4 && f < g + 4;
  const down = go(f, g - 6, 6, (t) => t * t);
  return (
    <Win i={3} title="Pillowfort">
      <Stage3D shakes={[g]} env={0.5} cam={[[a, [-0.5, 1.9, 7.0, -0.3, 1.35, 0]], [vn - 4, [-0.2, 1.9, 6.7, -0.2, 1.3, 0]], [g + 4, [0.6, 2.0, 8.7, -0.1, 1.25, 0]], [g + 60, [0.2, 1.9, 8.2, -0.1, 1.25, 0]]]}>
        <Podium />
        <group position={[x, 0.02, walk ? 0.4 : 0.1]}><Robot happy={f < lim} run={walk ? 1 : 0} blinks={[lim + 12, g + 3, g + 14]} hits={[g + 1]} thumb={1 - ease(f, lim)} /></group>
        {f > vn - 8 && <group position={[0.1, -0.3 + fall(f, vn, 5, 8), 1.5]} scale={0.92}><Gate down={down} /></group>}
      </Stage3D>
      {f < vn + 4 && <div style={{ position: "absolute", left: 60, right: 60, bottom: 40, padding: "24px 32px", borderRadius: 22, background: "rgba(8,14,17,.92)", border: "2px solid #24343A", fontFamily: SANS, color: "#fff", scale: String(0.9 + 0.1 * pop(f, a + 6)), opacity: go(f, a + 6, 5) * (1 - go(f, vn - 3, 6)) }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, fontWeight: 600, letterSpacing: "-0.5px" }}><span>Lượt miễn phí tuần này</span><span style={{ color: used >= 4 ? "#FF8A8F" : P.gear }}>{used >= 5 ? "hết lượt" : "còn lượt"}</span></div>
        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ flex: 1, height: 30, borderRadius: 10, background: i < 5 - used ? P.hero : "#27343A" }} />)}</div>
      </div>}
      <Toast at={g + 5} tone="bad" y={56}>Việt Nam: chưa dùng được</Toast>
      <Toast at={g + 16} y={708}>Hiện chỉ mở ở Mỹ, từ 18 tuổi</Toast>
    </Win>
  );
};

// ───────── 9. Sculta ─────────
export const Rename: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Thứ 5,") - 6, turn = at(5, "đổi tên"), A = "FORMA ", B = "SCULTA", col = ITEMS[4].color;
  return (
    <Win i={4} title="Forma → Sculta">
      <Stage3D shakes={[a + 14]} cam={[[a, [-1.3, 2.1, 9.7, 0, 1.1, 0]], [turn, [-0.3, 1.9, 9.5, 0, 1.1, 0]], [turn + 48, [0.8, 2.0, 9.1, 0, 1.1, 0]]]}>
        <group position={[0, 0.12, -1.15]}><Robot blinks={[a + 20, turn + 6]} happy={f > turn + 26} armLift={0.25 + ease(f, turn + 22, 0, 0.6)} /></group>
        <RBox size={[5.3, 0.14, 1.1]} r={0.05} position={[0, -0.24, 0.4]}><Mat color="#30353D" metal={0.4} rough={0.4} /></RBox>
        {A.split("").map((ch, i) => {
          const k = go(f, turn + 2 + i * 3, 11, EASE_IO), y = fall(f, a + 6 + i * 2, 4);
          return <group key={i} position={[(i - 2.5) * 0.86, 0.23 + y + Math.sin(Math.PI * k) * 0.35, 0.4]} rotation={[k * Math.PI / 2, 0, 0]}>
            <RBox size={[0.8, 0.8, 0.8]} r={0.1}><Mat color={blend("#E9EDF0", col, k)} rough={0.4} glow={0.1} /></RBox>
            <Txt text={ch} h={0.74} color="#14171B" position={[0, 0, 0.406]} />
            <group position={[0, 0.406, 0]} rotation={[-Math.PI / 2, 0, 0]}><Txt text={B[i]} h={0.74} color="#0B2422" /></group>
          </group>;
        })}
      </Stage3D>
    </Win>
  );
};
export const Light: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "công cụ") - 5, light = at(5, "rất nhẹ"), help = at(5, "giúp Claude"), col = ITEMS[4].color;
  const tilt = track(f, [[a, [0]], [light - 3, [0]], [light + 8, [0.3]]])[0], arm = 2.05, dl = Math.sin(tilt) * arm;
  const pan = (s: number, y: number) => <group position={[s * Math.cos(tilt) * arm, 2.5 - s * dl, 0]}>{[-0.5, 0.5].map((d) => <Beam key={d} a={[0, 0, 0]} b={[d, -1.05, 0]} color="#C9CDD4" r={0.014} />)}<mesh position={[0, -1.08, 0]} castShadow><cylinderGeometry args={[0.72, 0.6, 0.1, 40]} /><Mat color="#C9CDD4" metal={0.9} rough={0.25} /></mesh><group position={[0, -1.03, 0]}>{y ? <Block text="Blender" bg="#79828F" size={[1.2, 1.0, 0.9]} h={0.3} position={[0, 0.5 + fall(f, light, 3), 0]} /> : <RBox size={[0.42, 0.42, 0.42]} r={0.1} position={[0, 0.21, 0]}><Mat color={col} glow={0.45} rough={0.3} /></RBox>}</group></group>;
  return (
    <Win i={4} title="Sculta">
      <Stage3D shakes={[light]} cam={[[a, [-0.9, 2.1, 9.9, 0, 1.5, 0]], [help + 38, [0.7, 2.0, 9.4, 0, 1.5, 0]]]}>
        <mesh position={[0, 1.1, -0.1]} castShadow><cylinderGeometry args={[0.07, 0.1, 2.8, 20]} /><Mat color="#C9CDD4" metal={0.9} rough={0.25} /></mesh>
        <mesh position={[0, -0.24, -0.1]} castShadow><cylinderGeometry args={[0.75, 0.85, 0.16, 48]} /><Mat color="#33373F" metal={0.6} rough={0.35} /></mesh>
        <mesh position={[0, 2.5, 0]}><sphereGeometry args={[0.13, 24, 18]} /><Mat color={P.gear} rough={0.3} /></mesh>
        <Beam a={[-Math.cos(tilt) * arm, 2.5 + dl, 0]} b={[Math.cos(tilt) * arm, 2.5 - dl, 0]} color="#E6E9EE" r={0.045} />
        {pan(-1, 0)}{pan(1, 1)}
      </Stage3D>
      <Toast at={light + 6} x={446} y={52}>Sculta chỉ khoảng 1,7 MB</Toast>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 38, display: "flex", gap: 20, justifyContent: "center" }}>{[["Claude", help + 6], ["Codex", at(5, "Codex")]].map(([n, t]) => <div key={n} style={{ scale: String(pop(f, t as number)), padding: "14px 34px", borderRadius: 40, background: "#F2F5F6", color: "#0B0B0C", fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: "-0.6px" }}>{n}</div>)}</div>
    </Win>
  );
};
export const Build: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "tự tạo") - 5, step = [a + 9, a + 19, a + 28, a + 37, a + 46], col = ITEMS[4].color;
  const code = ["> tạo tên lửa 3D", "+ thân", "+ chóp nón", "+ 3 cánh", "+ cửa sổ, ống xả"];
  // mỗi khối hiện khung dây trước rồi thành khối đặc
  const Part: React.FC<{ t: number; color: string; geo: React.ReactNode; position?: V3; rotation?: V3; scale?: V3 }> = ({ t, color, geo, ...p }) => f < t ? null : <mesh castShadow {...p} scale={(p.scale ?? [1, 1, 1]).map((v) => v * Math.min(1.06, pop(f, t))) as V3}>{geo}{f < t + 7 ? <meshBasicMaterial key="w" color={P.accent} wireframe toneMapped={false} /> : <meshStandardMaterial key="s" color={color} roughness={0.35} metalness={0.1} />}</mesh>;
  return (
    <Win i={4} title="Claude / Codex + Sculta">
      <Stage3D cam={[[a, [-0.85, 2.0, 8.4, -0.85, 1.35, 0]], [a + 72, [-0.8, 2.2, 7.9, -0.8, 1.4, 0]]]} shakes={[step[4] + 8]}>
        <Podium pulseAt={step[4] + 7} />
        <group position={[0, 0.15 + go(f, step[4] + 12, 14, (t) => t * t) * 0.5, 0]} rotation={[0, f * 0.055, 0]}>
          <Part t={step[1]} color="#F1F4F5" position={[0, 1.15, 0]} geo={<cylinderGeometry args={[0.52, 0.46, 1.5, 28, 4]} />} />
          <Part t={step[2]} color={P.accent} position={[0, 2.35, 0]} geo={<coneGeometry args={[0.52, 0.9, 28, 4]} />} />
          {[0, 1, 2].map((i) => <group key={i} rotation={[0, i * 2.094, 0]}><Part t={step[3] + i * 2} color={P.accent} position={[0.72, 0.62, 0]} rotation={[0, 0, 0.25]} geo={<boxGeometry args={[0.5, 0.8, 0.1, 2, 3, 1]} />} /></group>)}
          <Part t={step[4]} color={col} position={[0, 1.4, 0.5]} geo={<torusGeometry args={[0.2, 0.06, 10, 28]} />} /><Part t={step[4]} color="#23303A" position={[0, 1.4, 0.49]} geo={<circleGeometry args={[0.19, 24]} />} />
          <Part t={step[4] + 2} color="#59626E" position={[0, 0.27, 0]} geo={<cylinderGeometry args={[0.28, 0.4, 0.28, 24, 2]} />} />
        </group>
        <Sparks at={step[4] + 7} from={[0, 1.4, 0.6]} n={28} />
      </Stage3D>
      <div style={{ position: "absolute", left: 34, top: 34, width: 356, padding: "22px 26px", borderRadius: 18, background: "rgba(6,12,15,.9)", border: "2px solid #24343A", fontFamily: MONO, fontWeight: 500, fontSize: 28, lineHeight: 1.62, color: "#D5E2E4", boxSizing: "border-box" }}>{code.map((l, i) => <div key={l} style={{ color: i ? undefined : P.gear, whiteSpace: "pre", height: 45 }}>{l.slice(0, Math.max(0, Math.floor((f - (i ? step[i] - 5 : a - 6)) * 2.2)))}</div>)}</div>
    </Win>
  );
};
export const NotBlender: React.FC = () => {
  const f = useCurrentFrame(), a = at(5, "Nó chỉ") - 7, one = at(5, "phần dựng"), rest = at(5, "không thay");
  return (
    <Win i={4} title="Sculta làm được gì?" mode="light">
      <div style={{ position: "absolute", inset: 0, padding: "40px 46px", boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C", display: "flex", flexDirection: "column", gap: 18 }}>{["Dựng hình", "Vật liệu, màu sắc", "Ánh sáng", "Chuyển động", "Xuất phim"].map((r, i) => {
        const t = i ? rest + 1 + i * 5 : one + 4, on = f >= t;
        return <div key={r} style={{ flex: 1, borderRadius: 20, border: `3px solid ${on && !i ? ITEMS[4].color : "#E1E7E6"}`, background: on && !i ? blend("#FFFFFF", ITEMS[4].color, 0.14) : "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", fontSize: 40, fontWeight: 600, letterSpacing: "-1px", translate: `0 ${(1 - go(f, a + i * 3, 9)) * 40}px`, opacity: go(f, a + i * 3, 7) }}><span style={{ color: on && i ? "#8A9392" : undefined }}>{r}</span>
          {on && (i ? <span style={{ scale: String(pop(f, t)), fontSize: 29, fontWeight: 600, color: T.light.selLine, letterSpacing: "-0.5px" }}>vẫn cần Blender</span> : <span style={{ scale: String(pop(f, t)), display: "flex", gap: 16, alignItems: "center", fontSize: 32, color: "#0E8B7E" }}>Sculta <CheckDot size={46} /></span>)}</div>;
      })}</div>
    </Win>
  );
};

// ───────── 10. Qwen4 ─────────
const Core: React.FC<{ s?: number }> = ({ s = 1 }) => { const f = useCurrentFrame(); return <group rotation={[0.2 * Math.sin(f / 17), f * 0.035, 0]} scale={s}><RBox size={[1, 1, 1]} r={0.2}><Mat color={ITEMS[5].color} rough={0.25} glow={0.45} /></RBox>{[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, i * Math.PI / 2, 0]}><Txt text="Q4" h={0.52} color="#1B1210" position={[0, 0, 0.508]} /></group>)}</group>; };
export const openAt = () => at(6, "tung") + 1;
export const Unbox: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "Cuối cùng,") - 6, land = a + 14, o = openAt(), g = Math.max(0, f - o), up = go(f, o, 16);
  return (
    <Win i={5} title="Alibaba · Qwen4">
      <Stage3D shakes={[land, o]} cam={[[a, [-1.3, 2.5, 9.0, -0.2, 1.5, 0]], [o - 4, [-0.7, 2.1, 7.9, -0.3, 1.15, 0]], [o + 12, [0.3, 2.5, 9.4, -0.2, 1.85, 0]], [o + 74, [0.8, 2.4, 8.6, -0.2, 1.85, 0]]]}>
        <Podium pulseAt={o} /><Dust at={land} /><Sparks at={o} from={[0, 1.6, 0]} n={44} speed={1.3} />
        <group position={[0, 0.03 + fall(f, land, 5), 0]}>
          <RBox size={[1.9, 1.25, 1.9]} r={0.09} position={[0, 0.63, 0]}><Mat color={P.hero} rough={0.45} /></RBox>
          <RBox size={[0.34, 1.27, 1.93]} r={0.03} position={[0, 0.63, 0]}><Mat color={P.gear} rough={0.4} /></RBox>
          <group position={[g * 0.13, 1.4 + g * 0.24 - g * g * 0.014, -g * 0.06]} rotation={[-g * 0.06, 0, -g * 0.13]}>{g < 40 && <><RBox size={[2.05, 0.32, 2.05]} r={0.08}><Mat color={P.hero} rough={0.45} /></RBox><RBox size={[0.36, 0.34, 2.08]} r={0.03}><Mat color={P.gear} rough={0.4} /></RBox></>}</group>
        </group>
        {g > 0 && <group position={[0, mix(0.8, 2.45, up) + Math.sin(f / 10) * 0.06, 0]}><Core s={0.55 + up * 0.6} /></group>}
        {g > 0 && <mesh position={[0, 1.9, -0.6]}><circleGeometry args={[2.1 * up, 48]} /><meshBasicMaterial color={ITEMS[5].color} transparent opacity={0.13} depthWrite={false} toneMapped={false} /></mesh>}
        <group position={[-2.35, -0.3, 0.7]} scale={0.6} rotation={[0, 0.5, 0]}><Robot happy={g > 4} armLift={0.1 + ease(f, o + 2, 0, 0.75)} blinks={[a + 20]} hits={[land]} /></group>
      </Stage3D>
    </Win>
  );
};
export const Reads: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "mô hình mã") - 5, t1 = at(6, "chữ,") - 12, t2 = at(6, "ảnh và") - 9, t3 = at(6, "video,") - 9, end = at(6, "ngữ cảnh") - 4, to: V3 = [0, 2.0, 0.2];
  const labels: [string, number][] = [["Chữ", t1 + 8], ["Ảnh", t2 + 8], ["Video", t3 + 8]];
  return (
    <Win i={5} title="Qwen4-35B-A3B">
      <Stage3D cam={[[a, [0.8, 2.3, 6.4, 0, 1.7, 0]], [t1, [0.2, 2.3, 7.8, 0, 1.8, 0]], [end + 6, [-0.6, 2.4, 8.3, 0, 1.85, 0]]]}>
        <Podium />
        <group position={[0, 0, -0.05]} scale={0.72}><Robot armLift={0.8} happy={f > t2} blinks={[a + 12]} /></group>
        <group position={[0, 2.0 + Math.sin(f / 9) * 0.05, 0.1]}><Core s={0.95 + 0.05 * Math.sin(f * 0.9) * (f > t1 + 18 ? 1 : 0)} /></group>
        <MediaStream kind="text" from={t1} until={end} start={[-4, 2.6, 2]} to={to} every={5} /><MediaStream kind="photo" from={t2} until={end} start={[4, 3.0, 2]} to={to} every={7} /><MediaStream kind="film" from={t3} until={end} start={[0.3, 5.0, 2.4]} to={to} every={7} />
      </Stage3D>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 36, display: "flex", gap: 18, justifyContent: "center" }}>{labels.map(([n, t]) => f >= t && <div key={n} style={{ scale: String(pop(f, t)), display: "flex", gap: 12, alignItems: "center", padding: "13px 28px", borderRadius: 40, background: "rgba(8,14,17,.92)", border: "2px solid #24343A", color: "#fff", fontFamily: SANS, fontWeight: 600, fontSize: 32 }}><CheckDot size={32} />{n}</div>)}</div>
      <Toast at={a + 6} until={t1 + 2} y={56}>Mã nguồn mở</Toast>
    </Win>
  );
};
export const Million: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "ngữ cảnh") - 5, k = go(f, a, at(6, "triệu") + 6 - a, (t) => t * t), n = Math.round(1e6 * Math.pow(k, 1.6));
  return (
    <Win i={5} title="Ngữ cảnh">
      <Stage3D floor={false} cam={[[a, [0, 1.7, 3.6, 0, 0, -0.5]], [a + 34, [0.6, 5.0, 10.5, 0, -0.6, -2.0]], [a + 56, [1.0, 5.6, 11.4, 0, -0.4, -2.2]]]}>
        <TokenSea k={k} />
        <group position={[0, -0.02, 0]} scale={0.34}><Robot armLift={0.2 + k * 0.6} happy={k > 0.6} /></group>
      </Stage3D>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, paddingTop: 58, height: 330, boxSizing: "border-box", background: `linear-gradient(${P.dark} 45%, ${P.dark}00)`, textAlign: "center", fontFamily: SANS, color: "#fff" }}><div style={{ fontSize: 118, fontWeight: 700, letterSpacing: "-6px", fontVariantNumeric: "tabular-nums", lineHeight: 1, textShadow: "0 6px 40px rgba(0,0,0,.7)", scale: String(1 + (k >= 1 ? 0.08 * Math.exp(-(f - at(6, "triệu") - 6) / 5) : 0)) }}>{n.toLocaleString("vi-VN")}</div><div style={{ fontSize: 38, fontWeight: 600, color: P.gear, marginTop: 12 }}>token</div></div>
    </Win>
  );
};
export const meterHit = () => at(6, "trả phí") - 2;
export const NoMeter: React.FC = () => {
  const f = useCurrentFrame(), a = at(6, "khỏi trả") - 5, h = meterHit(), val = f < h ? `${(Math.floor((f - a + 1) / 2) + 3) * 5}.000đ` : "0đ";
  return (
    <Win i={5} title="Chi phí mỗi lượt">
      <Stage3D shakes={[h]} cam={[[a, [-1.2, 1.9, 6.2, 0, 1.2, 0]], [h, [-0.5, 1.9, 6.2, 0, 1.35, 0]], [h + 40, [0.7, 1.9, 6.8, 0, 1.5, 0]]]}>
        <Podium pulseAt={h} /><Sparks at={h} from={[0, 1.9, 0.6]} n={30} />
        <group position={[0, 0.03, 0]} scale={[1 + (f >= h ? 0.12 * Math.exp(-(f - h) / 4) : 0), 1 - (f >= h ? 0.2 * Math.exp(-(f - h) / 4) : 0), 1]}>
          <RBox size={[2.9, 1.75, 1.1]} r={0.16} position={[0, 0.9, 0]}><Mat color={P.gear} rough={0.4} /></RBox>
          <RBox size={[2.5, 0.92, 0.08]} r={0.035} position={[0, 1.05, 0.54]}><Mat color="#0C1215" rough={0.2} /></RBox>
          <Txt text={val} h={f < h ? 0.62 : 0.86} color={f < h ? "#FF7C85" : "#5CF08C"} mono position={[0, 1.04, 0.592]} />
          <Txt text="PHÍ THEO LƯỢT" h={0.23} color="#3A2C05" position={[0, 0.32, 0.56]} />
        </group>
        <group position={[0, 1.8 + fall(f, h, 3.2, 7) + (f > h ? Math.sin(Math.PI * go(f, h, 14, (t) => t)) * 0.5 : 0), 0]} scale={0.62}><Robot hits={[h, h + 14]} happy={f > h} armLift={0.9 - ease(f, h + 10, 0, 0.8)} thumb={ease(f, h + 14)} /></group>
      </Stage3D>
    </Win>
  );
};

// ───────── 11. Kêu gọi: nhảy trên bốn phím ─────────
const KEYS = [
  { label: "Lưu", d: "M6.500 3.500h11v17L12 16.200 6.500 20.500z", c: "#FFC542" }, { label: "Follow", d: "M10 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20.500c0-3.600 3-6 7-6 1.500 0 2.900.300 4 .900M18.500 14.500v6M15.500 17.500h6", c: "#0FB9D1" },
  { label: "Bình luận", d: "M4 5h16v11.500h-8.500L7 20.500v-4H4z", c: "#FF8A4C" }, { label: "Chia sẻ", d: "M13 5l7 6.500-7 6.500v-4c-5 0-8 1.500-9.500 4.500C4 13 7 9 13 9z", c: "#B48CFF" }];
export const keyHits = () => [at(7, "Lưu video") + 3, at(7, "follow") + 3, at(7, "bình luận") + 3, at(7, "và chia") + 5];
export const CTA: React.FC = () => {
  const f = useCurrentFrame(), H = keyHits(), a = H[0] - 14, X = [-2.13, -0.71, 0.71, 2.13];
  const top = 0.24; let x = X[0], y = top + fall(f, H[0], 3.4, 8);
  for (let i = 0; i < 4; i++) if (f >= H[i]) {
    const press = 0.24 * Math.exp(-(f - H[i]) / 9);
    x = X[i]; y = top - press;
    const n = H[i + 1]; if (n && f > n - 13) { const t = (f - n + 13) / 13; x = mix(X[i], X[i + 1], t); y = top + Math.sin(Math.PI * t) * 1.25; }
  }
  // kết: nhảy về giữa, phóng to phía sau dãy phím
  const J = H[3] + 20, j = go(f, J, 15, EASE_IO);
  x = mix(x, 0, j); y = mix(y, -0.3, j) + Math.sin(Math.PI * j) * 1.1; const big = mix(0.72, 1.42, j), z = mix(-0.05, -1.5, j);
  return (
    <Win title="Tin AI mỗi tuần" mode="light">
      <Stage3D env={0.75} tint={0.35} bg="#DDEBEA" ground="#CFE0DF" shakes={H} cam={[[a, [-1.2, 4.0, 9.7, -0.2, 0.75, 0]], [H[1], [-0.5, 4.0, 9.9, 0, 0.75, 0]], [H[3], [0.6, 4.0, 9.9, 0.05, 0.75, 0]], [H[3] + 30, [0, 3.9, 9.8, 0, 0.75, 0]]]}>
        {KEYS.map((k, i) => <Key3D key={k.label} path={k.d} label={k.label} color={k.c} position={[X[i], -0.32, 0.4]} press={f < H[i] ? 0 : Math.exp(-(f - H[i]) / 9)} lit={f >= H[i] ? 1 : 0} />)}
        {H.map((h, i) => <Sparks key={h} at={h} from={[X[i], 0.4, 0.9]} n={18} color={KEYS[i].c} />)}
        <group position={[x, y, z]} scale={big}><Robot hits={[...H, J + 14]} happy={f > J && f < J + 34} armLift={0.75 - ease(f, J + 8, 0, 0.6)} thumb={ease(f, J + 14)} blinks={[J + 52, H[0] + 16, H[1] + 40, H[2] + 24]} /></group>
      </Stage3D>
      {H.map((h, i) => <Toast key={h} at={h + 3} until={(H[i + 1] ?? 1e6) - 6} tone={i === 2 ? "plain" : "ok"} y={40}>{["Đã lưu video", "Đang theo dõi", "Bạn muốn thử cái nào?", "Đã gửi cho bạn bè"][i]}</Toast>)}
    </Win>
  );
};
/** Danh sách 6 món dưới cửa sổ ở cuối video, để người xem chụp / lưu lại. */
export const Recap: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return <div style={{ position: "absolute", left: L.win.x, width: L.win.w, top: 1372, display: "grid", gridTemplateColumns: "1.12fr 1fr", gap: 14 }}>{ITEMS.map((it, i) => { const k = go(f, from + i * 4, 9); return <div key={it.name} style={{ height: 72, borderRadius: 36, background: "#fff", border: "2px solid #DCE6E5", display: "flex", alignItems: "center", gap: 16, padding: "0 12px", fontFamily: SANS, fontWeight: 600, fontSize: 31, letterSpacing: "-0.7px", color: "#0B0B0C", opacity: k, translate: `0 ${(1 - k) * 30}px`, whiteSpace: "nowrap" }}><div style={{ width: 50, height: 50, borderRadius: 25, background: "#10181B", padding: 10, boxSizing: "border-box", flexShrink: 0 }}>{it.icon}</div>{it.name}</div>; })}</div>;
};
