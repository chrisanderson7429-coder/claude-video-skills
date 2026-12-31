import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { blend, H, L, Mode, MONO, P, SK, T, W } from "../theme";

const CX = W / 2;

/** Nền ngoài cửa sổ. Rất nhạt và gần như đứng yên, để mắt vẫn dồn vào cửa sổ. Chọn kiểu bằng SK.bg. */
export const Backdrop: React.FC<{ mode: Mode }> = ({ mode }) => {
  const c = T[mode], dark = mode === "dark", Art = ARTS[SK.bg];
  return (
    <AbsoluteFill style={{ backgroundColor: c.bg }}>
      <Art mode={mode} />
      {SK.bg === "grid" && <AbsoluteFill style={{ background: dark ? "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(0,0,0,.45) 100%)" : "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,.25), transparent 70%)" }} />}
    </AbsoluteFill>
  );
};

type Art = React.FC<{ mode: Mode }>;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>{children}</svg>;

const Grid: Art = ({ mode }) => {
  const g = T[mode].grid;
  return <AbsoluteFill style={{ backgroundImage: `linear-gradient(${g} 2px, transparent 2px), linear-gradient(90deg, ${g} 2px, transparent 2px)`, backgroundSize: `${L.cell}px ${L.cell}px` }} />;
};

/** Quầng màu thương hiệu loang sau cửa sổ, trôi rất chậm. */
const Glow: Art = ({ mode }) => {
  const f = useCurrentFrame(), dark = mode === "dark", a = (h: string, o: number) => h + Math.round(o * 255).toString(16).padStart(2, "0");
  const x = Math.sin(f / 90) * 40, y = Math.cos(f / 110) * 40, second = dark ? P.accent : P.accentLight;
  return (
    <AbsoluteFill style={{ background: [
      `radial-gradient(760px 700px at ${120 + x}px ${470 + y}px, ${a(P.hero, dark ? 0.5 : 0.36)}, transparent 72%)`,
      `radial-gradient(720px 660px at ${1000 - x}px ${1330 - y}px, ${a(P.hero, dark ? 0.42 : 0.3)}, transparent 72%)`,
      `radial-gradient(560px 420px at ${960 + y}px ${380 + x}px, ${a(second, dark ? 0.13 : 0.12)}, transparent 72%)`,
    ].join(",") }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: dark ? 0.1 : 0.14, mixBlendMode: "overlay" }}><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" /><feColorMatrix type="saturate" values="0" /></filter><rect width={W} height={H} filter="url(#grain)" /></svg>
    </AbsoluteFill>
  );
};

/** Chấm tròn kiểu in lưới: nhỏ quanh cửa sổ, to dần về hai đầu màn hình. */
const Dots: Art = ({ mode }) => {
  const f = useCurrentFrame(), step = 40, col = blend(T[mode].bg, P.hero, mode === "dark" ? 0.42 : 0.3), out: React.ReactNode[] = [];
  for (let r = 0; r * step < H + step; r++) for (let q = 0; q * step < W + step; q++) {
    const x = q * step + (r % 2) * (step / 2), y = r * step;
    const far = Math.max(0, Math.abs(y - 910) - 500) / 460 + Math.max(0, Math.abs(x - CX) - 400) / 900;
    const R = 1.7 + 11 * Math.pow(Math.min(1, far), 1.5) * (1 + 0.12 * Math.sin(f / 22 + x / 170 + y / 130));
    out.push(<circle key={`${r}-${q}`} cx={x} cy={y} r={R} fill={col} opacity={0.4 + 0.6 * Math.min(1, far)} />);
  }
  return <Svg>{out}</Svg>;
};

/** Sóng khung: đường viền cửa sổ vọng ra ngoài thành nhiều lớp, lan rất chậm. */
const Echo: Art = ({ mode }) => {
  const f = useCurrentFrame(), gap = 74, sh = (f * 0.55) % gap, w = L.win;
  return (
    <Svg>{Array.from({ length: 15 }, (_, i) => {
      const d = 12 + i * gap + sh, k = Math.max(0, 1 - d / 1050), fade = Math.min(1, (d - 6) / 60);
      return <rect key={i} x={w.x - d} y={w.y - d} width={w.w + 2 * d} height={w.h + 2 * d} rx={w.r + d * 0.75} fill={P.hero} fillOpacity={(mode === "dark" ? 0.018 : 0.016) * fade} stroke={mode === "dark" ? P.hero : P.accentLight} strokeOpacity={(mode === "dark" ? 0.42 : 0.26) * k * fade} strokeWidth={2.5} />;
    })}</Svg>
  );
};

/** Đường đồng mức kiểu bản đồ địa hình. */
const Contour: Art = ({ mode }) => {
  const f = useCurrentFrame(), dark = mode === "dark";
  const ring = (cx: number, cy: number, R: number, s: number) => Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2, r = R * (1 + 0.16 * Math.sin(2 * a + s) + 0.1 * Math.sin(3 * a - s * 1.7 + R / 260 + f / 260) + 0.05 * Math.sin(5 * a + s * 2.3));
    return `${i ? "L" : "M"}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join("") + "Z";
  return (
    <Svg>
      {([[70, 130, 1.1], [1040, 1760, 3.4]] as const).map(([x, y, s]) => Array.from({ length: 17 }, (_, i) => (
        <path key={`${s}${i}`} d={ring(x, y, 60 + i * 56, s)} fill="none" stroke={dark ? P.hero : P.accentLight} strokeWidth={i % 4 === 0 ? 3.5 : 1.8} opacity={(dark ? 0.55 : 0.36) * (1 - i / 19)} />
      )))}
    </Svg>
  );
};

/** Bản vẽ kỹ thuật: dấu cộng, thước ở mép, đường kích thước ôm cửa sổ. Hợp với ý "lắp ráp". */
const Blueprint: Art = ({ mode }) => {
  const dark = mode === "dark", col = dark ? blend(P.hero, "#FFFFFF", 0.25) : P.accentLight, w = L.win, plus: React.ReactNode[] = [];
  for (let y = 90; y < H; y += 120) for (let x = 60; x < W; x += 120) plus.push(<path key={`${x}-${y}`} d={`M${x - 8} ${y}h16M${x} ${y - 8}v16`} />);
  const tick = (n: number, long: number) => (n % 5 === 0 ? long : long * 0.5);
  const b = 26, x0 = w.x - b, y0 = w.y - b, x1 = w.x + w.w + b, y1 = w.y + w.h + b, k = 44;
  return (
    <>
      <AbsoluteFill style={{ background: `linear-gradient(${blend(T[mode].bg, P.hero, dark ? 0.2 : 0.13)}, ${blend(T[mode].bg, P.hero, dark ? 0.1 : 0.05)})` }} />
      <Svg><g stroke={col} fill="none" strokeWidth={2.5}>
        <g opacity={dark ? 0.24 : 0.26}>{plus}</g>
        <g opacity={dark ? 0.55 : 0.5}>
          {Array.from({ length: 81 }, (_, i) => <path key={i} d={`M0 ${i * 24}h${tick(i, 26)}M${W} ${i * 24}h${-tick(i, 26)}`} />)}
          {Array.from({ length: 46 }, (_, i) => <path key={i} d={`M${i * 24} 0v${tick(i, 26)}M${i * 24} ${H}v${-tick(i, 26)}`} />)}
        </g>
        <g opacity={0.95} strokeWidth={4}><path d={`M${x0} ${y0 + k}V${y0}h${k}M${x1 - k} ${y0}h${k}v${k}M${x1} ${y1 - k}V${y1}h${-k}M${x0 + k} ${y1}h${-k}v${-k}`} /></g>
      </g>
        <g fill={col} opacity={0.55} fontFamily={MONO} fontSize={20} fontWeight={500}>{[1, 2, 3].map((i) => <text key={i} x={38} y={i * 480 + 7}>{`${i * 20}`}</text>)}</g>
      </Svg>
    </>
  );
};
const ARTS: Record<typeof SK.bg, Art> = { grid: Grid, glow: Glow, dots: Dots, echo: Echo, contour: Contour, blueprint: Blueprint };
