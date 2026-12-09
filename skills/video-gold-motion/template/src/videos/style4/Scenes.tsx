// Video "4 cách để video làm bằng Claude có chất riêng" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (12/2026):
//  rough-stuff/rough (Rough.js, MIT, "Create graphics with a hand-drawn, sketchy, appearance")
//  acamposuribe/p5.brush (MIT, cọ vẽ / màu nước cho p5.js) — đoạn demo thật images/p5brush.gif của repo
//  liabru/matter-js (MIT, "a 2D rigid body physics engine for the web").
// Nét vẽ tay ở cảnh Rough.js do chính thư viện roughjs vẽ; khối rơi ở cảnh Matter.js do chính matter-js mô phỏng.
// Ảnh "sản phẩm cũ" / tường video là khung hình các video vàng gold đã dựng trước đó bằng Claude (minh hoạ).
import React, { useMemo } from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import rough from "roughjs";
import Matter from "matter-js";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `style4/media/${f}`;
const WORKS = Array.from({ length: 16 }).map((_, i) => `w_${i}.jpg`);

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);

const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 60px rgba(217,119,87,0.6), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
  </div>
);

const Av: React.FC<{ src: string; size: number }> = ({ src, size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.24, overflow: "hidden", background: "#FFF", boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 3px ${K.accent}`, flexShrink: 0 }}>
    <Img src={staticFile(M(src))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);

const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.6, damping: 11 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};

const Chip: React.FC<{ ic?: string; logo?: string; t: string; on?: boolean; size?: number; mono?: boolean }> = ({ ic, logo, t, on, size = 34, mono }) => (
  <div style={{ ...row, gap: 12, padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.7, whiteSpace: "nowrap", background: on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${on ? K.accent : K.line}`, fontFamily: mono ? MONO : FONT, fontWeight: 800, fontSize: size, color: K.text, boxShadow: on ? `0 0 34px ${K.accentGlow}` : "0 16px 40px rgba(0,0,0,0.45)" }}>
    {ic && <Ico name={ic} size={size * 1.2} color={on ? K.accentHi : K.muted} />}
    {logo && <Logo n={logo} size={size * 1.1} color={on ? K.accentHi : K.text} />}
    {t}
  </div>
);

const Bubble: React.FC<{ at: number; me?: boolean; y: number; children: React.ReactNode }> = ({ at, me, y, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", top: y, left: me ? 230 : 90, width: 760, display: "flex", justifyContent: me ? "flex-end" : "flex-start", ...enter(f, at, { y: 30, s: 0.7, damping: 12 }) }}>
      {!me && <div style={{ marginRight: 16 }}><ClaudeTile size={70} /></div>}
      <div style={{ maxWidth: 680, padding: "22px 28px", borderRadius: 30, borderTopRightRadius: me ? 8 : 30, borderTopLeftRadius: me ? 30 : 8, background: me ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.08)", border: `2px solid ${me ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 700, fontSize: 36, lineHeight: 1.35, color: K.text }}>{children}</div>
    </div>
  );
};

const Thumb: React.FC<{ i: number; w: number; glow?: boolean }> = ({ i, w, glow }) => (
  <div style={{ width: w, height: w * 1.7778, borderRadius: w * 0.08, overflow: "hidden", border: `2px solid ${glow ? K.accent : "rgba(255,255,255,0.2)"}`, boxShadow: glow ? `0 0 40px ${K.accentGlow}` : "0 14px 36px rgba(0,0,0,0.55)", flexShrink: 0 }}>
    <Img src={staticFile(M(WORKS[i % WORKS.length]))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);

/* ───── Rough.js thật: vẽ từng nét, sau đó "rung" nhẹ (đổi seed) như hoạt hình vẽ tay ───── */
type RShape = { kind: "rect" | "circle" | "line" | "path"; a: number[]; d?: string; fill?: string; color?: string; at: number; dur: number };
const Sketch: React.FC<{ shapes: RShape[]; w: number; h: number; boil?: number }> = ({ shapes, w, h, boil = 5 }) => {
  const f = useCurrentFrame();
  const gen = useMemo(() => rough.generator(), []);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {shapes.map((s, k) => {
        if (f < s.at) return null;
        const p = lerp(f, s.at, s.at + s.dur, 0, 1);
        const seed = 7 + k * 13 + (p >= 1 ? Math.floor((f - s.at - s.dur) / boil) % 3 : 0);
        const o = { seed, roughness: 1.6, bowing: 1.4, stroke: s.color ?? K.accentHi, strokeWidth: 5, fill: s.fill, fillStyle: "hachure" as const, hachureGap: 14, fillWeight: 3 };
        const dr = s.kind === "rect" ? gen.rectangle(s.a[0], s.a[1], s.a[2], s.a[3], o) : s.kind === "circle" ? gen.circle(s.a[0], s.a[1], s.a[2], o) : s.kind === "line" ? gen.line(s.a[0], s.a[1], s.a[2], s.a[3], o) : gen.path(s.d!, o);
        return gen.toPaths(dr).map((pi, j) => (
          <path key={`${k}-${j}`} d={pi.d} stroke={pi.stroke} strokeWidth={pi.strokeWidth} fill={pi.fill ?? "none"} strokeLinecap="round" pathLength={1} strokeDasharray={p < 1 ? "1 1" : undefined} strokeDashoffset={p < 1 ? 1 - p : undefined} />
        ));
      })}
    </svg>
  );
};

/* ───── Matter.js thật: mô phỏng trước, mỗi frame lấy vị trí/góc ───── */
type PBody = { label: string; w: number; h: number; circle: boolean; at: number };
type PFrame = { x: number; y: number; a: number }[];
const simulate = (bodies: PBody[], W: number, H: number, frames: number): PFrame[] => {
  const { Engine, Bodies, Composite, Body } = Matter;
  const engine = Engine.create({ gravity: { x: 0, y: 1.4 } });
  Composite.add(engine.world, [
    Bodies.rectangle(W / 2, H + 50, W * 2, 100, { isStatic: true }),
    Bodies.rectangle(-50, H / 2, 100, H * 3, { isStatic: true }),
    Bodies.rectangle(W + 50, H / 2, 100, H * 3, { isStatic: true }),
  ]);
  const made: (Matter.Body | null)[] = bodies.map(() => null);
  const out: PFrame[] = [];
  for (let fr = 0; fr < frames; fr++) {
    bodies.forEach((b, i) => {
      if (fr === b.at) {
        const x = 140 + ((i * 197) % (W - 280));
        const body = b.circle ? Bodies.circle(x, -b.h, b.w / 2, { restitution: 0.55, friction: 0.3 }) : Bodies.rectangle(x, -b.h, b.w, b.h, { restitution: 0.35, friction: 0.4, chamfer: { radius: 18 } });
        Body.setAngle(body, ((i % 5) - 2) * 0.25);
        Body.setAngularVelocity(body, ((i % 3) - 1) * 0.05);
        Composite.add(engine.world, body);
        made[i] = body;
      }
    });
    Engine.update(engine, 1000 / 30);
    out.push(made.map((m) => (m ? { x: m.position.x, y: m.position.y, a: m.angle } : { x: 0, y: -999, a: 0 })));
  }
  return out;
};
const PHYS: PBody[] = [
  ..."CLAUDE".split("").map((c, i) => ({ label: c, w: 130, h: 130, circle: false, at: i * 4 })),
  { label: "", w: 110, h: 110, circle: true, at: 6 }, { label: "", w: 90, h: 90, circle: true, at: 14 }, { label: "", w: 120, h: 120, circle: true, at: 22 },
  { label: "JS", w: 200, h: 90, circle: false, at: 28 }, { label: "", w: 80, h: 80, circle: true, at: 34 },
];
let PHYS_CACHE: PFrame[] | null = null;
const Physics: React.FC<{ at: number; x: number; y: number; w: number; h: number }> = ({ at, x, y, w, h }) => {
  const f = useCurrentFrame();
  if (!PHYS_CACHE) PHYS_CACHE = simulate(PHYS, w, h, 240);
  const fr = PHYS_CACHE[Math.max(0, Math.min(PHYS_CACHE.length - 1, f - at))];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 30, overflow: "hidden", background: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))", border: `2px solid ${K.line}` }}>
      {f >= at && PHYS.map((b, i) => (
        <div key={i} style={{ position: "absolute", left: fr[i].x - b.w / 2, top: fr[i].y - b.h / 2, width: b.w, height: b.h, rotate: `${fr[i].a}rad`, borderRadius: b.circle ? 999 : 18, background: b.circle ? "radial-gradient(circle at 35% 30%, #FFF1CC, #D4A843 55%, #7E5C17)" : "linear-gradient(160deg, #F6E2AA, #D4A843 60%, #9A7220)", boxShadow: "0 10px 26px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: b.h * 0.62, color: "#1A1306" }}>{b.label}</div>
      ))}
    </div>
  );
};

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
const Same: React.FC<{ w: number }> = ({ w }) => (
  <div style={{ width: w, height: w * 1.25, borderRadius: 22, background: "#15120E", border: `2px solid ${K.line}`, padding: 18, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
    <div style={{ width: "70%", height: 14, borderRadius: 7, background: K.accent, opacity: 0.8 }} />
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: w * 0.34, lineHeight: 1, color: K.accentHi }}>01</div>
    <div style={{ width: "80%", height: 10, borderRadius: 5, background: "rgba(255,255,255,0.25)" }} />
    <div style={{ width: "55%", height: 10, borderRadius: 5, background: "rgba(255,255,255,0.15)" }} />
    <div style={{ marginTop: "auto", width: "60%", height: 30, borderRadius: 15, border: `2px solid ${K.accent}` }} />
  </div>
);

export const S0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const nn = q("na ná"), dl = q("Đây là", 0, -3), bc = q("4 cách"), cr = q("chất riêng.");
  const T4: [string, string][] = [["puzzle", "Hiệu ứng mã nguồn mở"], ["wave", "Nhạc riêng"], ["palette", "Bộ nhận diện"], ["play", "Thư viện mẫu"]];
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={nn} amp={14}>
            {Array.from({ length: 9 }).map((_, i) => {
              const c = i % 3, r = Math.floor(i / 3);
              const at = i * 1.5;
              const pulse = 1 + Math.max(0, Math.sin((f - nn) / 2.2)) * 0.04 * (f >= nn ? 1 : 0);
              return f >= at ? <div key={i} style={{ position: "absolute", left: 105 + c * 300, top: 120 + r * 345, scale: String(pulse) }}><div style={{ ...enter(f, at, { s: 0.5, y: 40 }) }}><Same w={270} /></div></div> : null;
            })}
            <Stamp at={nn} x={540} y={1230} text="NA NÁ NHAU?" size={96} rot={-5} />
          </Shake>
        ),
      },
      {
        a: dl, t: "zoom", el: (
          <>
            <In at={bc - 4} x={0} y={120} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={150} style={{ whiteSpace: "nowrap" }}>4 cách</GradNum></div></In>
            {T4.map(([ic, t], i) => {
              const at = bc + i * 3;
              const c = i % 2, r = Math.floor(i / 2);
              return (
                <Glass key={t} at={at} x={90 + c * 460} y={360 + r * 330} w={440} h={300} on={cr + i * 2} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: K.accentHi }}>{i + 1}</div>
                  <IcoTile name={ic} size={96} on={f >= cr} />
                  <div style={{ fontWeight: 800, fontSize: 34 }}>{t}</div>
                </Glass>
              );
            })}
            <Stamp at={cr} x={540} y={1110} text="CHẤT RIÊNG" size={100} rot={-5} tone="accent" />
            <Burst at={cr} x={540} y={1110} r={420} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Mượn hiệu ứng mã nguồn mở ═════════════ */
export const S1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const vt = q("Video thực", 0, -3), cl = q("chỉ là");
  const nc = q("nên Claude", 0, -3), mt = q("mọi thư");
  const rj = q("Rough.js", 0, -3), vt2 = q("vẽ tay,");
  const pb = q("P5.Brush", 0, -3), mn = q("màu nước,");
  const mj = q("còn Matter.js", 0, -3), vl = q("vật lý");
  const bc = q("Bạn chỉ", 0, -3), lg = q("link GitHub"), bn = q("bảo nó"), dg = q("đổi gì.");
  const LIBS: [string | null, string, string | null][] = [["npm", "roughjs", null], [null, "p5.brush", "brush"], [null, "matter-js", "box"], ["threedotjs", "three.js", null], ["greensock", "gsap", null], ["d3", "d3", null]];
  const SK: RShape[] = [
    { kind: "rect", a: [90, 40, 380, 260], fill: "rgba(212,168,67,0.55)", at: rj + 2, dur: 14 },
    { kind: "circle", a: [700, 170, 240], color: "#F5F1EA", fill: "rgba(245,241,234,0.35)", at: rj + 10, dur: 14 },
    { kind: "line", a: [490, 170, 560, 170], color: "#F5F1EA", at: rj + 20, dur: 6 },
    { kind: "path", a: [], d: "M540 150 L 575 170 L 540 190", color: "#F5F1EA", at: rj + 24, dur: 5 },
    { kind: "path", a: [], d: "M120 420 C 260 340, 420 500, 560 400 S 820 360, 880 430", color: K.accentHi, at: vt2 - 6, dur: 14 },
  ];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="Mượn hiệu ứng" repo="Rough.js · p5.brush · Matter.js" logo={<div style={{ width: 110, height: 110, borderRadius: 28, background: "#F5F1EA", display: "flex", alignItems: "center", justifyContent: "center" }}><GithubMark size={70} color="#111" /></div>} /> },
      {
        a: vt, t: "whipL", el: (
          <>
            <div style={{ position: "absolute", left: 90, top: 200, ...enter(f, vt, { s: 0.7, x: -60, y: 0 }) }}><Thumb i={13} w={360} glow /></div>
            <Wire at={vt + 6} d="M470 520 H 600" dur={8} dots={2} />
            <Glass at={vt + 4} x={610} y={260} w={380} h={520} on={cl} style={{ fontFamily: MONO, fontSize: 24, lineHeight: 1.6 }}>
              <div style={{ color: K.muted }}>{"// Video.tsx"}</div>
              <Typed at={vt + 6} text={"<Sequence from={30}>\n  <Title />\n</Sequence>\n<Audio src=\"nhac.mp3\"/>"} cps={2.4} />
            </Glass>
            <In at={cl - 2} x={0} y={860} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={120} style={{ whiteSpace: "nowrap" }}>Video = Code</GradNum></div></In>
          </>
        ),
      },
      {
        a: nc, t: "zoom", el: (
          <>
            <In at={nc} x={400} y={440} s={0.3}><ClaudeTile size={280} glow={f >= mt} /></In>
            {LIBS.map(([lg2, t, ic], i) => {
              const ang = (i / LIBS.length) * Math.PI * 2 - Math.PI / 2;
              const cx = 540 + Math.cos(ang) * 330, cy = 580 + Math.sin(ang) * 390;
              const at = nc + 4 + i * 3;
              return (
                <React.Fragment key={t}>
                  <Wire at={at + 2} d={`M${cx} ${cy} L540 580`} dur={8} dots={1} />
                  {f >= at && <div style={{ position: "absolute", left: cx, top: cy, translate: "-50% -50%", ...enter(f, at, { s: 0.3, y: 0 }) }}><Chip logo={lg2 ?? undefined} ic={ic ?? undefined} t={t} on={f >= mt} size={30} mono /></div>}
                </React.Fragment>
              );
            })}
            <CPill at={mt} y={1110} tone="accent" size={38}>Dùng được mọi thư viện có sẵn</CPill>
          </>
        ),
      },
      {
        a: rj, t: "whipL", el: (
          <>
            <In at={rj} x={0} y={150} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><Av src="av_rough-stuff.png" size={96} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: K.text }}>Rough.js</span></div></In>
            <div style={{ position: "absolute", left: 90, top: 330, width: 900, height: 560, borderRadius: 30, background: "rgba(255,255,255,0.04)", border: `2px solid ${K.line}`, ...enter(f, rj + 1, { s: 0.85, y: 40 }) }}>
              <div style={{ position: "absolute", left: 0, top: 30 }}><Sketch shapes={SK} w={900} h={520} /></div>
            </div>
            <CPill at={vt2 - 2} y={950} tone="accent" size={40}>✍ Nét như vẽ tay</CPill>
          </>
        ),
      },
      {
        a: pb, t: "whipL", el: (
          <>
            <In at={pb} x={0} y={140} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><div style={{ width: 96, height: 96, borderRadius: 24, background: "#ED225D", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo n="p5dotjs" size={60} color="#FFF" /></div><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: K.text }}>p5.brush</span></div></In>
            <DarkShot src={M("p5brush.mp4")} url="github.com/acamposuribe/p5.brush" ar={1} at={pb + 1} x={190} y={290} w={700} h={754} video={{ from: 18.3 }} />
            <CPill at={mn - 4} y={1090} tone="accent" size={40}>🎨 Hiệu ứng màu nước</CPill>
          </>
        ),
      },
      {
        a: mj, t: "whipL", el: (
          <>
            <In at={mj} x={0} y={140} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><Av src="av_liabru.png" size={96} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: K.text }}>Matter.js</span></div></In>
            <Physics at={mj + 2} x={90} y={290} w={900} h={760} />
            <CPill at={vl - 2} y={1090} tone="accent" size={40}>⚙ Chuyển động có vật lý thật</CPill>
          </>
        ),
      },
      {
        a: bc, t: "zoom", el: (
          <>
            <In at={bc} x={0} y={140} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 34 }}><div style={{ width: 130, height: 130, borderRadius: 34, background: "#F5F1EA", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}><GithubMark size={84} color="#111" /></div><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: K.accentHi }}>→</span><ClaudeTile size={130} glow={f >= dg} /></div></In>
            <Bubble at={bc + 3} me y={330}><div style={{ ...row, gap: 14 }}><GithubMark size={40} color={K.accentHi} /><span style={{ fontFamily: MONO, fontSize: 30 }}><Typed at={bc + 4} text="github.com/rough-stuff/rough" cps={1.6} /></span></div></Bubble>
            <Glass at={lg - 6} x={230} y={470} w={760} h={190} on={lg} style={{ ...row, gap: 22 }}>
              <Av src="av_rough-stuff.png" size={110} />
              <div><div style={{ ...row, gap: 12, fontFamily: MONO, fontWeight: 800, fontSize: 32 }}><GithubMark size={34} color={K.text} />rough-stuff/rough</div><div style={{ fontSize: 26, color: K.muted, fontWeight: 600, marginTop: 6 }}>Create graphics with a hand-drawn, sketchy, appearance</div><div style={{ fontFamily: MONO, fontSize: 24, color: K.accentHi, marginTop: 6 }}>★ 21.6K · MIT</div></div>
            </Glass>
            <Bubble at={bn - 2} me y={690}>Dùng nét vẽ tay này cho video, đổi màu sang vàng gold</Bubble>
            <Bubble at={dg - 2} y={880}><span style={{ ...row, gap: 12 }}>Đã áp dụng cho mọi khung hình <Tick at={dg + 4} size={44} color={K.ok} /></span></Bubble>
            <div style={{ position: "absolute", left: 90, top: 1060, width: 900, height: 200 }}>
              {f >= dg && <Sketch shapes={[{ kind: "rect", a: [190, 10, 520, 170], fill: "rgba(212,168,67,0.5)", at: dg + 2, dur: 12 }]} w={900} h={200} />}
              {f >= dg + 10 && <div style={{ position: "absolute", left: 0, top: 60, width: 900, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text, ...enter(f, dg + 10, { s: 0.5, y: 0 }) }}>Video của bạn</div>}
            </div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Nhạc riêng ═════════════ */
const Wave: React.FC<{ x: number; y: number; w: number; h: number; n: number; at: number; beatEvery?: number }> = ({ x, y, w, h, n, at, beatEvery = 8 }) => {
  const f = useCurrentFrame();
  const bw = w / n;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      {Array.from({ length: n }).map((_, i) => {
        const base = 0.25 + 0.55 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.37));
        const beat = Math.max(0, 1 - (((f - at) % beatEvery) + beatEvery) % beatEvery / 4);
        const v = Math.min(1, base * (0.75 + 0.25 * Math.sin((f + i * 3) / 3)) + (i % beatEvery === 0 ? 0.3 * beat : 0));
        const on = f >= at + i * 0.5;
        return <div key={i} style={{ position: "absolute", left: i * bw + bw * 0.2, width: bw * 0.6, top: h / 2 - (h / 2) * v * (on ? 1 : 0), height: h * v * (on ? 1 : 0), borderRadius: 99, background: i % beatEvery === 0 ? K.accentHi : "rgba(212,168,67,0.55)" }} />;
      })}
    </div>
  );
};

export const S2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const bn = q("Bản nhạc", 0, -3), nh = q("nhịp và"), cx = q("cảm xúc"), nhh = q("nhiều hơn"), cl = q("câu lệnh.");
  const hn = q("Hãy nói", 0, -3), cd = q("chuyển động"), rd = q("rơi đúng"), nn = q("nhịp nào.");
  const BEAT = 10;
  const marks = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 110 + k * 110);
  const blocks: [string, number, number][] = [["Tiêu đề bay vào", 1, 210], ["Logo bật lên", 4, 520], ["Chuyển cảnh", 6, 800]];
  const snap = spr(f, rd, 11, 160);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="Nhạc riêng" repo="Nhạc của riêng bạn" plain logo={<IcoTile name="wave" size={110} on />} /> },
      {
        a: bn, t: "whipL", el: (
          <>
            <In at={bn} x={0} y={150} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}><IcoTile name="mic" size={80} on />Bản nhạc của bạn</div></In>
            <Wave x={90} y={300} w={900} h={260} n={40} at={bn + 2} beatEvery={BEAT} />
            <In at={nh} x={150} y={600} s={0.4}><Chip ic="loop" t="Nhịp" on size={40} /></In>
            <In at={cx} x={620} y={600} s={0.4}><Chip ic="star" t="Cảm xúc" on size={40} /></In>
            <Glass at={nhh - 4} x={90} y={760} w={900} h={330} style={{ display: "flex", flexDirection: "column", gap: 26, justifyContent: "center" }}>
              {([["Nhạc", 1, nhh, "wave"], ["Câu lệnh", 0.42, cl - 2, "chat"]] as [string, number, number, string][]).map(([t, v, at, ic]) => (
                <div key={t} style={{ ...row, gap: 18 }}>
                  <Ico name={ic} size={48} color={K.accentHi} />
                  <div style={{ width: 190, fontWeight: 800, fontSize: 40 }}>{t}</div>
                  <div style={{ flex: 1, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                    <div style={{ width: `${lerp(f, at, at + 14, 0, v) * 100}%`, height: "100%", borderRadius: 22, background: t === "Nhạc" ? `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` : "rgba(255,255,255,0.3)" }} />
                  </div>
                </div>
              ))}
            </Glass>
          </>
        ),
      },
      {
        a: hn, t: "zoom", el: (
          <>
            <Glass at={hn + 1} x={90} y={150} w={900} h={170} on={hn + 8} style={{ ...row, gap: 18 }}>
              <ClaudeTile size={80} />
              <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.35 }}><Typed at={hn + 4} text="Logo bật lên đúng nhịp trống thứ 4, chuyển cảnh ở nhịp 6" cps={2.2} /></div>
            </Glass>
            <div style={{ position: "absolute", left: 90, top: 420, width: 900, height: 560, borderRadius: 30, background: "rgba(255,255,255,0.04)", border: `2px solid ${K.line}`, ...enter(f, hn + 2, { s: 0.9, y: 30 }) }}>
              {blocks.map(([t, k, x0], i) => {
                const tx = marks[k] - 80;
                const x = x0 - 80 + (tx - (x0 - 80)) * (f >= rd ? snap : 0) + (f < rd ? Math.sin((f + i * 20) / 6) * 26 : 0);
                const hit = f >= rd + 4;
                return (
                  <div key={t} style={{ position: "absolute", left: x, top: 40 + i * 92, width: 170, height: 72, borderRadius: 16, background: hit ? "rgba(212,168,67,0.3)" : "rgba(255,255,255,0.08)", border: `2px solid ${hit ? K.accent : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, fontSize: 22, color: K.text, textAlign: "center", opacity: f < cd - 4 + i * 2 ? 0 : 1 }}>{t}</div>
                );
              })}
              {marks.map((mx, k) => {
                const hit = f >= rd + 4 && blocks.some((b) => b[1] === k);
                return <div key={k} style={{ position: "absolute", left: mx - 2, top: 20, width: 4, height: 330, borderRadius: 2, background: hit ? K.accentHi : "rgba(212,168,67,0.35)", boxShadow: hit ? `0 0 20px ${K.accentGlow}` : undefined }} />;
              })}
              <Wave x={20} y={380} w={860} h={150} n={44} at={hn + 2} beatEvery={5} />
              <div style={{ position: "absolute", left: 20 + ((f - hn) * 7) % 860, top: 10, width: 4, height: 530, background: "#FFF", opacity: 0.7 }} />
            </div>
            <CPill at={nn - 4} y={1040} tone="accent" size={38}>Mỗi chuyển động lớn = 1 nhịp</CPill>
            <Burst at={rd + 4} x={540} y={600} r={360} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Bộ nhận diện thương hiệu ═════════════ */
export const S3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const gm = q("Gồm", 0, -3), ms = q("màu sắc,"), pc = q("phông chữ"), cd = q("chuyển động.");
  const dk = q("Đính kèm", 0, -3), sp = q("sản phẩm"), tc = q("tham chiếu"), bd = q("bắt đầu.");
  const SW = ["#D4A843", "#F6E2AA", "#1A1306", "#F5F1EA", "#E8963A"];
  const ball = Math.min(1, spr(f, cd, 8, 120));
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Nhận diện" repo="Bộ nhận diện thương hiệu" plain logo={<IcoTile name="palette" size={110} on />} /> },
      {
        a: gm, t: "whipL", el: (
          <>
            <In at={gm} x={0} y={150} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 58, color: K.text }}>Brand kit của bạn</div></In>
            <Glass at={ms - 4} x={90} y={290} w={900} h={250} on={ms} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ ...row, gap: 14, fontWeight: 800, fontSize: 38 }}><Ico name="palette" size={46} color={K.accentHi} />Màu sắc</div>
              <div style={{ ...row, gap: 20 }}>{SW.map((c, i) => <div key={c} style={{ width: 130, height: 110, borderRadius: 20, background: c, border: "2px solid rgba(255,255,255,0.2)", ...(f >= ms + i * 2 ? enter(f, ms + i * 2, { s: 0.3, y: 20 }) : { opacity: 0 }) }} />)}</div>
            </Glass>
            <Glass at={pc - 4} x={90} y={570} w={900} h={230} on={pc} style={{ ...row, gap: 30 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 140, lineHeight: 1, color: K.accentHi }}>Aa</div>
              <div><div style={{ fontWeight: 800, fontSize: 38 }}>Phông chữ</div><div style={{ fontFamily: MONO, fontSize: 28, color: K.muted }}>Tiêu đề · Nội dung · Số</div></div>
            </Glass>
            <Glass at={cd - 6} x={90} y={830} w={900} h={250} on={cd} style={{ position: "absolute" }}>
              <div style={{ ...row, gap: 14, fontWeight: 800, fontSize: 38 }}><Ico name="loop" size={46} color={K.accentHi} />Cách chuyển động</div>
              <svg width={840} height={120} style={{ position: "absolute", left: 30, top: 100 }}>
                <path d="M20 100 C 260 100, 300 10, 820 10" fill="none" stroke="rgba(212,168,67,0.4)" strokeWidth={4} strokeDasharray="10 10" />
              </svg>
              <div style={{ position: "absolute", left: 50 + ball * 740 - 26, top: 200 - 26 - ball * 90, width: 52, height: 52, borderRadius: 99, background: K.accentHi, boxShadow: `0 0 30px ${K.accentGlow}` }} />
            </Glass>
          </>
        ),
      },
      {
        a: dk, t: "zoom", el: (
          <>
            <In at={dk} x={0} y={150} w={1080}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}><IcoTile name="link" size={80} on />Đính kèm sản phẩm cũ</div></In>
            {[0, 4, 6, 10].map((wi, i) => {
              const at = sp - 6 + i * 3;
              const fly = spr(f, tc - 2, 12, 100);
              const x0 = 90 + i * 232, y0 = 300;
              const x1 = 130 + i * 125, y1 = 800;
              return f >= at ? (
                <div key={wi} style={{ position: "absolute", left: x0 + (x1 - x0) * fly, top: y0 + (y1 - y0) * fly, scale: String(1 - 0.55 * fly), transformOrigin: "0 0", rotate: `${(i - 1.5) * 4 * (1 - fly)}deg` }}>
                  <div style={{ ...enter(f, at, { s: 0.5, y: 40 }) }}><Thumb i={wi} w={210} glow={f >= tc} /></div>
                </div>
              ) : null;
            })}
            <Glass at={dk + 4} x={90} y={1000} w={900} h={130} on={bd} style={{ ...row, gap: 18 }}>
              <Ico name="link" size={50} color={K.accentHi} />
              <div style={{ flex: 1, fontSize: 32, fontWeight: 700, color: K.muted }}>{f >= tc ? "4 tệp tham chiếu đã đính kèm" : "Nhắn cho Claude…"}</div>
              <ClaudeTile size={70} glow={f >= bd} />
            </Glass>
            <CPill at={tc} y={1160} tone="accent" size={36}>Tham chiếu trước khi bắt đầu</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Thư viện mẫu ═════════════ */
export const S4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const vh = q("với hơn", 0, -3), n4 = q("400"), cl = q("câu lệnh"), cs = q("chia sẻ.");
  const hh = q("Hãy học", 0, -3), dc = q("dựng cấu"), ds = q("đừng sao");
  const flip = spr(f, cl - 4, 14, 120);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="Thư viện mẫu" repo="Hơn 400 video kèm câu lệnh" plain logo={<IcoTile name="play" size={110} on />} /> },
      {
        a: vh, t: "zoom", el: (
          <>
            {[0, 1, 2, 3, 4, 5].map((c) => (
              <div key={c} style={{ position: "absolute", left: 20 + c * 180, top: -200 + ((c % 2 ? -1 : 1) * (f - vh) * 2.5) % 300 - (c % 2 ? 0 : 300), display: "flex", flexDirection: "column", gap: 14, opacity: 0.35 + 0.25 * (1 - flip) }}>
                {Array.from({ length: 8 }).map((_, i) => <Thumb key={i} i={c * 3 + i} w={165} />)}
              </div>
            ))}
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 40%, rgba(10,8,5,0.9) 0%, rgba(10,8,5,0.5) 55%, transparent 100%)" }} />
            <In at={vh + 1} x={0} y={260} w={1080} s={2.4} dy={0}><div style={{ textAlign: "center" }}><GradNum size={240} style={{ whiteSpace: "nowrap" }}><Counter at={vh + 1} dur={n4 - vh + 4} from={0} to={400} />+</GradNum></div></In>
            <In at={n4 + 2} x={0} y={540} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>video làm bằng Claude</div></In>
            <Glass at={cl - 6} x={190} y={660} w={700} h={330} on={cl} style={{ fontFamily: MONO, fontSize: 28, lineHeight: 1.5, rotate: `${(1 - flip) * 8}deg` }}>
              <div style={{ ...row, gap: 12, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.accentHi }}><Ico name="file" size={38} color={K.accentHi} />Câu lệnh gốc</div>
              <Typed at={cl} text="Make a 30s explainer, hand-drawn style, cuts on every beat…" cps={2.6} />
            </Glass>
            <CPill at={cs - 4} y={1040} tone="glass" size={34}><span style={{ ...row, gap: 10 }}><Ico name="user" size={36} color={K.accentHi} />Tác giả tự chia sẻ</span></CPill>
          </>
        ),
      },
      {
        a: hh, t: "whipL", el: (
          <>
            <Glass at={hh + 1} x={70} y={180} w={460} h={760} on={dc} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
              <div style={{ fontWeight: 800, fontSize: 40, color: K.accentHi }}>Cấu trúc</div>
              {["Hook 3 giây", "Nội dung", "Ví dụ", "Kêu gọi"].map((t, i) => (
                <React.Fragment key={t}>
                  <div style={{ width: 360, padding: "20px 0", borderRadius: 18, textAlign: "center", fontWeight: 800, fontSize: 32, background: f >= dc + i * 3 ? "rgba(212,168,67,0.22)" : "rgba(255,255,255,0.06)", border: `2px solid ${f >= dc + i * 3 ? K.accent : K.line}` }}>{t}</div>
                  {i < 3 && <Ico name="split" size={30} color={K.muted} />}
                </React.Fragment>
              ))}
            </Glass>
            <Glass at={hh + 4} x={560} y={180} w={460} h={760} tone={f >= ds ? "warn" : "glass"} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
              <div style={{ fontWeight: 800, fontSize: 40, color: f >= ds ? "#FFB3B3" : K.text }}>Phong cách</div>
              <div style={{ position: "relative", width: 340, height: 520 }}>
                <div style={{ position: "absolute", left: 0, top: 0, rotate: "-6deg" }}><Thumb i={7} w={230} /></div>
                <div style={{ position: "absolute", left: 100, top: 60, rotate: "5deg", opacity: 0.8 }}><Thumb i={7} w={230} /></div>
              </div>
            </Glass>
            <XMark at={ds} x={650} y={420} size={280} />
            <In at={dc} x={70} y={980} w={460}><div style={{ textAlign: "center" }}><Pill tone="ok" size={34}>✓ Học cấu trúc</Pill></div></In>
            <In at={ds + 2} x={560} y={980} w={460}><div style={{ textAlign: "center" }}><Pill tone="warn" size={34}>✗ Đừng sao chép</Pill></div></In>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Kêu gọi ═════════════ */
export const S5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const bl = q("Bình luận"), nh = q("nhé.");
  const fo = q("Follow", 0, -3), me = q("mẹo");
  const cs = q("và chia", 0, -3), cl = q("Claude.");
  const T4: [string, string][] = [["puzzle", "Mượn hiệu ứng"], ["wave", "Nhạc riêng"], ["palette", "Bộ nhận diện"], ["play", "Thư viện mẫu"]];
  const pick = f >= nh ? 1 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={150} text="Bạn thử cách nào?" size={90} gold />
            {T4.map(([ic, t], i) => (
              <div key={t} style={{ position: "absolute", left: 140, top: 330 + i * 150, width: 800, opacity: f < 6 + i * 3 ? 0 : pick >= 0 && pick !== i ? 0.45 : 1, scale: String(pick === i ? 1.05 : 1) }}><div style={{ ...(f >= 6 + i * 3 ? enter(f, 6 + i * 3, { x: -80, y: 0 }) : {}) }}>
                <div style={{ ...row, gap: 22, padding: "16px 26px", borderRadius: 26, background: pick === i ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}` }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 50, color: K.accentHi, width: 46 }}>{i + 1}</div>
                  <IcoTile name={ic} size={80} on={pick === i} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 42, color: K.text }}>{t}</span>
                </div>
              </div></div>
            ))}
            <Glass at={bl - 4} x={190} y={950} w={700} h={150} on={nh} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Bình luận: <span style={{ color: K.accentHi }}>{f >= nh ? "“Cách 2” 🎵" : "…"}</span></span></Glass>
          </>
        ),
      },
      {
        a: fo, t: "whipL", el: (
          <>
            <PunchText at={fo + 2} y={200} text="Follow kênh" size={110} gold />
            <Glass at={fo + 2} x={240} y={480} w={600} h={160} tone={f >= fo + 14 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= fo + 14 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fo + 14 ? "Đã follow" : "Follow"}</span>
            </Glass>
            <Cursor at={fo + 2} click={fo + 14} from={[900, 1200]} to={[640, 580]} />
            <Burst at={fo + 16} x={540} y={560} r={400} n={24} />
            <CPill at={me - 2} y={760} tone="glass" size={36}>🎬 Mẹo làm video bằng AI</CPill>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={120} gold />
            <In at={cs + 4} x={190} y={440} s={0.4}><IcoTile name="share" size={200} on /></In>
            <Wire at={cs + 10} d="M400 540 C 520 540, 600 560, 680 560" dur={10} dots={3} />
            <In at={cs + 14} x={690} y={440} s={0.4}><div style={{ width: 200, height: 200, borderRadius: 999, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="user" size={110} color={K.accentHi} /></div></In>
            <CPill at={cs + 20} y={760} tone="ok" size={36}><span style={{ ...row, gap: 12 }}><Logo n="claude" size={36} color="#7FE0A8" />Cho người bạn đang làm video với Claude</span></CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 18 }}>
              {[0, 4, 7, 10, 13].map((wi, i) => <div key={wi} style={{ opacity: f < cl - 10 + i * 2 ? 0 : 1, ...(f >= cl - 10 + i * 2 ? enter(f, cl - 10 + i * 2, { s: 0.3, y: 20 }) : {}) }}><Thumb i={wi} w={150} /></div>)}
            </div>
          </>
        ),
      },
    ]} />
  );
};

export const STYLE4_SCENES = [S0, S1, S2, S3, S4, S5];
