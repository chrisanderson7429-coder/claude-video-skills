// Video "5 skill Claude miễn phí đáng cài nhất" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (README / SKILL.md từng repo, 12/2026):
//  mattpocock/skills (MIT, "Skills for Real Engineers… not vibe coding": grill-me, to-spec, tdd, code-review…)
//  emilkowalski/skills → skills/apple-design (MIT, rút từ các bài nói WWDC, chủ yếu "Designing Fluid Interfaces" 2018)
//  blader/humanizer (MIT, dựa trên trang Wikipedia "Signs of AI writing")
//  lemomo-ai/lemo-opuscar (code MIT · tài liệu CC BY-NC 4.0 · poster/phim mẫu CC BY 4.0, 99 phong cách phim làm bằng code)
//  coreyhaines31/marketingskills (MIT, 53 skill marketing: copywriting, ads, emails…).
// Ảnh thật: poster phim mẫu của Lemo-Opuscar (CC BY 4.0, ghi công Lemo-Opuscar by Lemomo), avatar GitHub tác giả, logo từ simple-icons.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, Glass, GithubMark, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `skills5/media/${f}`;

type Sk = { n: number; name: string; who: string; img?: string; path?: string; bg: string; color?: string };
const SK: Sk[] = [
  { n: 1, name: "Matt Pocock", who: "mattpocock/skills", img: "av_mattpocock.png", bg: "#FFF" },
  { n: 2, name: "Apple Design", who: "emilkowalski/skills", path: LOGO_PATHS.apple, bg: "#F5F1EA", color: "#111" },
  { n: 3, name: "Humanizer", who: "blader/humanizer", path: LOGO_PATHS.wikipedia, bg: "#F5F1EA", color: "#111" },
  { n: 4, name: "Lemo-Opuscar", who: "lemomo-ai/lemo-opuscar", img: "av_lemomo-ai.png", bg: "#FFF" },
  { n: 5, name: "Marketing Skills", who: "coreyhaines31/marketingskills", img: "av_coreyhaines31.png", bg: "#FFF" },
];
const POSTERS = ["cel-anime-80s", "brick-toy", "bauhaus-shapes", "comic-history", "crayon-book", "flat-space-explainer", "game-show", "hologram-hud", "impasto", "ink-wash", "engraving", "blueprint", "chalkboard", "countdown", "gilded-illumination", "glass-product", "halftone-dossier", "art-deco", "ascii-crt", "colored-pencil"];

const SkIcon: React.FC<{ k: number; size: number; glow?: boolean }> = ({ k, size, glow }) => {
  const s = SK[k];
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.24, overflow: "hidden", background: s.bg, boxShadow: `0 20px 50px rgba(0,0,0,0.55), 0 0 0 3px ${K.accent}${glow ? `, 0 0 50px ${K.accentGlow}` : ""}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {s.img ? <Img src={staticFile(M(s.img))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24"><path d={s.path} fill={s.color} /></svg>}
    </div>
  );
};

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);

const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 60px rgba(217,119,87,0.6), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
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

const Chip: React.FC<{ ic?: string; t: string; on?: boolean; warn?: boolean; size?: number; w?: number; mono?: boolean }> = ({ ic, t, on, warn, size = 36, w, mono }) => (
  <div style={{ ...row, gap: 14, width: w, boxSizing: "border-box", justifyContent: w ? "center" : undefined, padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.7, whiteSpace: "nowrap", background: warn ? "rgba(255,77,77,0.14)" : on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${warn ? K.warn : on ? K.accent : K.line}`, fontFamily: mono ? MONO : FONT, fontWeight: 800, fontSize: size, color: K.text, boxShadow: on ? `0 0 34px ${K.accentGlow}` : "0 16px 40px rgba(0,0,0,0.45)" }}>
    {ic && <Ico name={ic} size={size * 1.2} color={warn ? "#FFB3B3" : on ? K.accentHi : K.muted} />}
    {t}
  </div>
);

/** Thẻ "skill" nhỏ (minh hoạ). */
const SkillCard: React.FC<{ w: number; label?: string; gold?: boolean }> = ({ w, label, gold }) => (
  <div style={{ width: w, height: w * 0.62, borderRadius: w * 0.12, background: gold ? "rgba(212,168,67,0.2)" : "rgba(255,255,255,0.07)", border: `2px solid ${gold ? K.accent : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", gap: w * 0.06, fontFamily: MONO, fontSize: w * 0.13, color: gold ? K.accentHi : K.muted }}>
    <Ico name="file" size={w * 0.22} color={gold ? K.accentHi : K.muted} />{label ?? "SKILL.md"}
  </div>
);

const Phone: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <div style={{ width: w, height: w * 1.95, borderRadius: w * 0.14, padding: w * 0.035, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${K.accent}`, boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 50px ${K.accentGlow}` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.11, overflow: "hidden", background: "linear-gradient(180deg, #1F2A3A, #121417)" }}>{children}</div>
  </div>
);

const Poster: React.FC<{ n: string; w: number; glow?: boolean }> = ({ n, w, glow }) => (
  <div style={{ width: w, height: w * 0.5625, borderRadius: w * 0.05, overflow: "hidden", border: `2px solid ${glow ? K.accent : "rgba(255,255,255,0.25)"}`, boxShadow: glow ? `0 0 40px ${K.accentGlow}` : "0 14px 36px rgba(0,0,0,0.55)", flexShrink: 0 }}>
    <Img src={staticFile(M(`lo_${n}.jpg`))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const S0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const hn = q("hàng nghìn"), nh = q("nhưng", 0, -3), cn = q("cần cái");
  const mc = q("Mình chọn", 0, -3), ns = q("5 skill"), dc = q("đáng cài"), mp = q("miễn phí.");
  const rain = Array.from({ length: 28 }).map((_, i) => ({ x: (i * 137) % 1000, d: (i * 53) % 90, s: 0.7 + ((i * 31) % 10) / 20 }));
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            {rain.map((r, i) => {
              const y = ((f * 14 * r.s + r.d * 12) % 1500) - 200;
              return f >= i * 0.6 ? <div key={i} style={{ position: "absolute", left: r.x, top: y, opacity: 0.55, rotate: `${(i % 5) * 6 - 12}deg` }}><SkillCard w={150 * r.s} /></div> : null;
            })}
            <In at={0} x={390} y={420} s={0.3}><ClaudeTile size={300} glow /></In>
            <Burst at={2} x={540} y={570} r={460} />
            <In at={hn - 4} x={0} y={800} w={1080} s={2.2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={170}><Counter at={hn - 4} dur={14} from={0} to={1000} fmt={(n) => Math.round(n).toLocaleString("en-US")} />+</GradNum></div></In>
            <In at={hn + 4} x={0} y={1010} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}>skill cho Claude</div></In>
          </>
        ),
      },
      {
        a: nh, t: "whipL", el: (
          <Shake at={cn} amp={18}>
            {rain.slice(0, 18).map((r, i) => {
              const ang = (i / 18) * Math.PI * 2 + f / 25;
              const R = 300 + (i % 3) * 90;
              return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * R - 75, top: 620 + Math.sin(ang) * R * 0.8 - 46, rotate: `${f * (i % 2 ? 2 : -2)}deg`, opacity: 0.7 }}><SkillCard w={150} /></div>;
            })}
            <In at={nh} x={0} y={520} w={1080} s={2.4} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 240, lineHeight: 1, color: K.accentHi, textShadow: `0 0 60px ${K.accentGlow}` }}>?</div></In>
            <PunchText at={cn - 2} y={1080} text="Cần cái nào?" size={110} gold />
          </Shake>
        ),
      },
      {
        a: mc, t: "zoom", el: (
          <>
            <PunchText at={mc + 2} y={150} text={f >= ns ? "Top 5 skill" : "Mình chọn…"} size={110} gold />
            {SK.map((s, i) => {
              const at = ns - 2 + i * 3;
              return (
                <div key={s.n} style={{ position: "absolute", left: 90, top: 340 + i * 150, width: 900, opacity: f < at ? 0 : 1, ...(f >= at ? enter(f, at, { x: i % 2 ? 120 : -120, y: 0, s: 0.7 }) : {}) }}>
                  <div style={{ ...row, gap: 22, padding: "16px 26px", borderRadius: 26, background: "rgba(212,168,67,0.1)", border: `2px solid ${f >= dc ? K.accent : K.line}` }}>
                    <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 56, color: K.accentHi, width: 50 }}>{s.n}</div>
                    <SkIcon k={i} size={96} />
                    <div style={{ flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}>{s.name}</div>
                    {f >= mp && <div style={{ ...enter(f, mp + i * 2, { s: 0.3, y: 0 }) }}><Pill tone="ok" size={28}>0đ</Pill></div>}
                  </div>
                </div>
              );
            })}
            <Stamp at={mp} x={540} y={1150} text="MIỄN PHÍ" size={110} rot={-6} tone="accent" />
            <Burst at={mp} x={540} y={1150} r={420} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Matt Pocock ═════════════ */
export const S1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const ng = q("Nó giúp", 0, -3), qt = q("quy trình"), ks = q("kỹ sư");
  const tv = q("thay vì", 0, -3), ch = q("cảm hứng"), sl = q("sửa lỗi"), lt = q("liên tục.");
  const STEPS: [string, string][] = [["chat", "/grill-me"], ["file", "/to-spec"], ["test", "/tdd"], ["search", "/code-review"]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="Matt Pocock" repo="github.com/mattpocock/skills" logo={<SkIcon k={0} size={110} />} /> },
      {
        a: ng, t: "whipL", el: (
          <>
            <In at={ng} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><ClaudeTile size={84} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 50, color: K.text }}>làm theo quy trình</span></div></In>
            {STEPS.map(([ic, t], i) => {
              const at = qt - 6 + i * 6;
              return (
                <React.Fragment key={t}>
                  <In at={at} x={190} y={320 + i * 170} s={0.5} dx={-80}><Chip ic={ic} t={t} on={f >= at + 6} size={42} w={700} mono /></In>
                  {i < 3 && <Wire at={at + 4} d={`M540 ${420 + i * 170} V ${490 + i * 170}`} dur={6} dots={1} />}
                </React.Fragment>
              );
            })}
            <In at={ks - 2} x={0} y={1020} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={100} style={{ whiteSpace: "nowrap" }}>Kỹ sư thực thụ</GradNum></div></In>
            <Burst at={ks + 4} x={540} y={1080} r={380} />
          </>
        ),
      },
      {
        a: tv, t: "zoom", el: (
          <Shake at={sl} amp={18}>
            <Glass at={tv} x={90} y={170} w={900} h={400} tone={f >= sl ? "warn" : "glass"} style={{ fontFamily: MONO, fontSize: 36, lineHeight: 1.55 }}>
              <div style={{ color: K.muted }}>// code “theo cảm hứng”</div>
              <div><Typed at={tv + 4} text="data = fetch(api) // chắc chạy?" cps={1.8} /></div>
              {f >= ch && <div style={{ color: K.accentHi }}>✨ vibe coding…</div>}
              {f >= sl && <div style={{ color: "#FF9A9A" }}>TypeError: undefined is not a function</div>}
            </Glass>
            {Array.from({ length: 8 }).map((_, i) => {
              const at = sl + i * 2;
              if (f < at) return null;
              const x = 140 + ((i * 271) % 760), y = 660 + ((i * 157) % 360);
              return <div key={i} style={{ position: "absolute", left: x, top: y, rotate: `${Math.sin((f + i * 9) / 4) * 20}deg`, ...enter(f, at, { s: 0.2, y: 0 }) }}><Ico name="bug" size={90} color="#FF8080" /></div>;
            })}
            <Stamp at={lt} x={540} y={1150} text="SỬA LỖI MÃI" size={90} rot={-6} />
            <XMark at={lt + 6} x={800} y={600} size={160} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Apple Design ═════════════ */
export const S2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const bs = q("Bộ skill", 0, -3), bn = q("bài nói"), tk = q("thiết kế");
  const gd = q("giao diện", 0, -3), mm = q("mượt mà"), tn = q("tự nhiên"), sp = q("sản phẩm");
  const nl = q("Nhớ lưu", 0, -3), lv = q("lưu video"), oc = q("ở cuối.");
  const sheet = spr(f, mm - 4, 9, 110);
  const drag = Math.max(0, Math.sin(Math.max(0, f - tn) / 6)) * 140 * Math.max(0, 1 - (f - tn) / 40);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="Apple Design" repo="github.com/emilkowalski/skills" logo={<SkIcon k={1} size={110} />} /> },
      {
        a: bs, t: "whipL", el: (
          <>
            <In at={bs} x={390} y={170} s={0.3}><BrandTile path={LOGO_PATHS.apple} size={300} bg="#F5F1EA" color="#111" /></In>
            <Glass at={bn - 4} x={110} y={540} w={860} h={230} on={tk} style={{ ...row, gap: 24 }}>
              <IcoTile name="play" size={120} on={f >= tk} />
              <div><div style={{ fontFamily: MONO, fontSize: 28, color: K.accentHi }}>WWDC 2018</div><div style={{ fontWeight: 800, fontSize: 46 }}>Designing Fluid Interfaces</div><div style={{ fontSize: 28, color: K.muted, fontWeight: 600 }}>và các bài nói thiết kế khác</div></div>
            </Glass>
            <CPill at={tk} y={830} tone="accent" size={36}>Đúc kết thành 1 skill cho web</CPill>
          </>
        ),
      },
      {
        a: gd, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 360, top: 160, ...enter(f, gd, { s: 0.7, y: 60 }) }}>
              <Phone w={360}>
                {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 24, right: 24, top: 60 + i * 110, height: 86, borderRadius: 22, background: "rgba(255,255,255,0.08)" }} />)}
                <div style={{ position: "absolute", left: 0, right: 0, bottom: -10, height: 380, borderRadius: "36px 36px 0 0", background: "rgba(245,241,234,0.92)", transform: `translateY(${(1 - sheet) * 400 + drag}px)`, boxShadow: "0 -10px 40px rgba(0,0,0,0.4)" }}>
                  <div style={{ width: 70, height: 8, borderRadius: 4, background: "#999", margin: "16px auto" }} />
                  <div style={{ padding: "0 30px", fontFamily: FONT, fontWeight: 800, fontSize: 32, color: "#111" }}>Chia sẻ</div>
                  <div style={{ ...row, gap: 16, padding: "20px 30px" }}>{["#D4A843", "#4D7CF0", "#3FB27F", "#E8963A"].map((c) => <div key={c} style={{ width: 60, height: 60, borderRadius: 16, background: c }} />)}</div>
                </div>
              </Phone>
            </div>
            {f >= tn && <Cursor at={tn} click={tn + 10} from={[820, 1000]} to={[560, 640]} />}
            <In at={mm} x={60} y={900} s={0.5}><Chip ic="wave" t="Mượt mà" on={f >= mm} size={40} /></In>
            <In at={tn} x={600} y={900} s={0.5}><Chip ic="star" t="Tự nhiên" on={f >= tn + 4} size={40} /></In>
            <In at={sp - 2} x={0} y={1040} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: 42, color: K.text }}>như sản phẩm của <Logo n="apple" size={48} color={K.text} /></div></In>
          </>
        ),
      },
      {
        a: nl, t: "rise", el: (
          <>
            <In at={nl} x={390} y={260} s={0.3}><IcoTile name="book" size={300} on={f >= lv} /></In>
            <Cursor at={nl + 2} click={lv + 4} from={[900, 1100]} to={[560, 420]} />
            <Burst at={lv + 6} x={540} y={410} r={400} />
            <PunchText at={lv + 2} y={640} text="Lưu video lại!" size={110} gold />
            <In at={oc - 8} x={0} y={860} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: K.text }}>Đủ cả 5 cái ở cuối</div></In>
            <div style={{ position: "absolute", left: 500, top: 950 + Math.abs(Math.sin(f / 5)) * 30, opacity: f >= oc - 4 ? 1 : 0, fontSize: 80 }}>👇</div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Humanizer ═════════════ */
export const S3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const nd = q("Nó dựa", 0, -3), nd2 = q("nhận diện"), wk = q("Wikipedia,");
  const rc = q("rồi chỉnh", 0, -3), cg = q("ChatGPT,"), dl = q("đọc lên"), nv = q("người thật");
  const SIGNS = ["“Không chỉ là X, mà là Y”", "Câu chốt kiểu “Hãy suy ngẫm”", "Từ sáo: “khám phá”, “hành trình”", "Liệt kê đúng 3 ý cho đẹp"];
  const fixed = f >= dl;
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Humanizer" repo="github.com/blader/humanizer" logo={<SkIcon k={2} size={110} />} /> },
      {
        a: nd, t: "whipL", el: (
          <>
            <In at={nd} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><BrandTile path={LOGO_PATHS.wikipedia} size={110} bg="#F5F1EA" color="#111" /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: K.text }}>Wikipedia</span></div></In>
            <Glass at={nd2 - 4} x={90} y={340} w={900} h={600} on={wk} style={{ display: "flex", flexDirection: "column", gap: 30 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44 }}>Dấu hiệu văn bản do AI viết</div>
              <div style={{ fontFamily: MONO, fontSize: 24, color: K.muted }}>Wikipedia: Signs of AI writing</div>
              {SIGNS.map((t, i) => (
                <div key={t} style={{ ...row, gap: 16, opacity: f < nd2 + i * 4 ? 0 : 1, ...(f >= nd2 + i * 4 ? enter(f, nd2 + i * 4, { x: -40, y: 0 }) : {}) }}>
                  <Ico name="search" size={40} color={K.accentHi} /><span style={{ fontWeight: 700, fontSize: 38 }}>{t}</span>
                </div>
              ))}
            </Glass>
          </>
        ),
      },
      {
        a: rc, t: "zoom", el: (
          <Shake at={dl} amp={10}>
            <In at={rc} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 46, color: fixed ? K.accentHi : "#FF9A9A" }}>{fixed ? <><Ico name="user" size={54} color={K.accentHi} />Như người thật viết</> : <><IcoTile name="brain" size={64} />Nghe rất “ChatGPT”</>}</div></In>
            <Glass at={rc + 2} x={90} y={300} w={900} h={380} tone={fixed ? "accent" : "warn"} style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.45 }}>
              <Glitch from={dl - 4} to={dl + 4}>
                {fixed ? (
                  <div style={{ color: "#1A1306" }}>App này giúp bạn ghi chú nhanh hơn: gõ một dòng, nó tự xếp vào đúng mục.</div>
                ) : (
                  <div>
                    <span style={{ background: f >= cg - 8 ? "rgba(255,77,77,0.35)" : "transparent", borderRadius: 8 }}>Đây không chỉ là một ứng dụng, mà là cả một cuộc cách mạng.</span>{" "}
                    Hãy cùng <span style={{ background: f >= cg - 2 ? "rgba(255,77,77,0.35)" : "transparent", borderRadius: 8 }}>khám phá hành trình</span> năng suất —{" "}
                    <span style={{ background: f >= cg + 4 ? "rgba(255,77,77,0.35)" : "transparent", borderRadius: 8 }}>đơn giản, mạnh mẽ và hiệu quả.</span>
                  </div>
                )}
              </Glitch>
            </Glass>
            <In at={cg - 2} x={0} y={740} w={1080} s={0.5}><div style={{ textAlign: "center" }}><Pill tone={fixed ? "ok" : "warn"} size={36}>{fixed ? "✓ Đã chỉnh cho tự nhiên" : "Bớt giống ChatGPT…"}</Pill></div></In>
            <Burst at={dl + 2} x={540} y={540} r={440} />
            <div style={{ position: "absolute", left: 0, top: 850, width: 1080, textAlign: "center", fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 3, color: K.muted, opacity: f >= nv - 10 ? 1 : 0 }}>VÍ DỤ MINH HOẠ</div>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Lemo-Opuscar ═════════════ */
/** Tường poster chạy liên tục suốt đoạn 4 (nằm ngoài Beats) để các cảnh con nối mạch, không bị "nhảy" nền. */
const PosterWall: React.FC<{ at: number; dim: number; end: number }> = ({ at, dim, end }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return null;
  const bright = lerp(f, dim - 4, dim + 8, 0.95, 0.2);
  const out = 1 - lerp(f, end - 3, end + 6, 0, 1);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: out, filter: `blur(${lerp(f, dim - 4, dim + 8, 0, 3).toFixed(1)}px)` }}>
      {[0, 1, 2, 3, 4].map((r) => {
        const dir = r % 2 ? -1 : 1;
        const inP = spr(f, at - 2 + r * 2, 14, 90);
        const x0 = r % 2 ? -200 : -600;
        const left = x0 + dir * (f - at) * 1.5 - dir * (1 - inP) * 1100;
        return (
          <div key={r} style={{ position: "absolute", left, top: 110 + r * 230, ...row, gap: 18, opacity: Math.min(1, inP * 1.4) * bright }}>
            {Array.from({ length: 8 }).map((_, i) => <Poster key={i} n={POSTERS[(r * 5 + i * 3) % POSTERS.length]} w={360} />)}
          </div>
        );
      })}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 45%, rgba(10,8,5,${lerp(f, dim - 4, dim + 8, 0.82, 0.55)}) 0%, rgba(10,8,5,0.3) 60%, transparent 100%)` }} />
    </div>
  );
};

export const S4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const v99 = q("với 99", 0, -3), n99 = q("99"), pc = q("phong cách");
  const bc = q("Bạn có", 0, -3), cl = q("Claude");
  const tv = q("tạo video", 0, -3), cd = q("chủ đề"), bcd = q("bằng code.");
  const SHOW = ["cover", "crayon-book", "flat-space-explainer", "cel-anime-80s"];
  const swap = [tv - 6, cd - 4, cd + 10, cd + 24];
  return (
    <>
      <PosterWall at={v99} dim={bc} end={end} />
      <Beats end={end} list={[
        { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="Lemo-Opuscar" repo="github.com/lemomo-ai/lemo-opuscar" logo={<SkIcon k={3} size={110} />} /> },
        {
          a: v99, t: "zoom", el: (
            <>
              <In at={v99 + 1} x={0} y={470} w={1080} s={2.6} dy={0}><div style={{ textAlign: "center" }}><GradNum size={300}><Counter at={v99 + 1} dur={n99 - v99 + 6} from={1} to={99} /></GradNum></div></In>
              <In at={pc - 2} x={0} y={820} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: K.text, textShadow: "0 6px 30px rgba(0,0,0,0.8)" }}>phong cách phim</div></In>
              <Burst at={n99 + 6} x={540} y={640} r={520} n={26} />
            </>
          ),
        },
        {
          a: bc, t: "rise", el: (
            <>
              <In at={bc + 1} x={0} y={180} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><ClaudeTile size={100} glow={f >= cl} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 58, color: K.text }}>Claude ơi…</span></div></In>
              <Glass at={bc + 3} x={90} y={380} w={900} h={260} on={cl} style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.4 }}>
                <Typed at={bc + 5} text="Làm phim hoạt hình 30 giây về hệ Mặt Trời, phong cách tranh sáp màu" cps={2.2} />
              </Glass>
              <CPill at={cl + 6} y={700} tone="glass" size={34}>Chủ đề gì cũng được</CPill>
              <div style={{ position: "absolute", left: 0, top: 820, width: 1080, ...row, justifyContent: "center", gap: 16 }}>
                {["ink-wash", "game-show", "chalkboard"].map((n, i) => <div key={n} style={{ opacity: f < cl + 10 + i * 3 ? 0 : 1, rotate: `${(i - 1) * 5}deg`, ...(f >= cl + 10 + i * 3 ? enter(f, cl + 10 + i * 3, { s: 0.4, y: 30 }) : {}) }}><Poster n={n} w={300} /></div>)}
              </div>
            </>
          ),
        },
        {
          a: tv, t: "zoom", el: (
            <>
              <div style={{ position: "absolute", left: 90, top: 160, width: 900, height: 450, borderRadius: 28, overflow: "hidden", border: `3px solid ${K.accent}`, boxShadow: `0 0 60px ${K.accentGlow}`, background: "#0A0805" }}>
                {SHOW.map((n, i) => {
                  const o = i === 0 ? 1 : lerp(f, swap[i], swap[i] + 8, 0, 1);
                  if (o <= 0) return null;
                  return <Img key={n} src={staticFile(M(`lo_${n}.jpg`))} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: o, scale: String(1.04 + Math.max(0, f - swap[i]) / 500) }} />;
                })}
              </div>
              <div style={{ position: "absolute", left: 0, top: 630, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 22, color: K.muted }}>Ảnh: Lemo-Opuscar by Lemomo · CC BY 4.0</div>
              <div style={{ position: "absolute", left: 0, top: 700, width: 1080, ...row, justifyContent: "center", gap: 16 }}>
                {["crayon-book", "flat-space-explainer", "cel-anime-80s"].map((n, i) => (
                  <div key={n} style={{ opacity: f < swap[i + 1] - 4 ? 0 : 1, ...(f >= swap[i + 1] - 4 ? enter(f, swap[i + 1] - 4, { s: 0.4, y: 30 }) : {}) }}>
                    <Poster n={n} w={300} glow={f >= swap[i + 1] && (i === 2 || f < swap[i + 2])} />
                  </div>
                ))}
              </div>
              <Glass at={bcd - 8} x={190} y={940} w={700} h={150} on={bcd} style={{ ...row, justifyContent: "center", gap: 18 }}>
                <Ico name="split" size={58} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>100% bằng code</span>
              </Glass>
            </>
          ),
        },
      ]} />
    </>
  );
};

/* ═════════════ 5 · Marketing Skills ═════════════ */
export const S5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const co = q("Corey", 0, -3), mk = q("marketing.");
  const tv = q("Từ viết", 0, -3), qc = q("quảng cáo,"), ad = q("ads"), em = q("email"), cs = q("có sẵn.");
  const filled = Math.round(lerp(f, co + 2, mk, 0, 53));
  const CARDS: [string, string, string, number, string | null][] = [["edit", "Viết quảng cáo", "copywriting", qc, null], ["target", "Chạy ads", "paid-ads", ad, "googleads"], ["mail", "Email bán hàng", "email-sequence", em, "gmail"]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={5} name="Corey Haines" repo="github.com/coreyhaines31/marketingskills" logo={<SkIcon k={4} size={110} />} /> },
      {
        a: co, t: "whipL", el: (
          <>
            <In at={co} x={0} y={150} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><SkIcon k={4} size={90} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 50, color: K.text }}>Skill tăng trưởng</span></div></In>
            <div style={{ position: "absolute", left: 105, top: 300, width: 870, display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 10 }}>
              {Array.from({ length: 54 }).map((_, i) => (
                <div key={i} style={{ height: 82, borderRadius: 14, background: i < filled ? "rgba(212,168,67,0.25)" : "rgba(255,255,255,0.04)", border: `2px solid ${i < filled ? K.accent : K.line}`, opacity: i === 53 ? 0 : 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {i < filled && <Ico name={["chart", "edit", "target", "mail", "search", "star"][i % 6]} size={36} color={K.accentHi} />}
                </div>
              ))}
            </div>
            <In at={co + 4} x={0} y={980} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={130}>{filled} skill</GradNum></div></In>
            <CPill at={mk} y={1150} tone="accent" size={38}>dành cho marketing</CPill>
          </>
        ),
      },
      {
        a: tv, t: "zoom", el: (
          <>
            {CARDS.map(([ic, t, slug, at, lg], i) => (
              <Glass key={t} at={Math.min(at - 6, tv + 2 + i * 4)} x={90} y={180 + i * 250} w={900} h={210} on={at} style={{ ...row, gap: 24 }}>
                <IcoTile name={ic} size={120} on={f >= at} />
                <div style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 50 }}>{t}</div><div style={{ fontFamily: MONO, fontSize: 28, color: K.accentHi }}>/{slug}</div></div>
                {lg && <Logo n={lg} size={70} color={K.text} />}
                {f >= cs && <Tick at={cs + i * 3} size={60} color={K.ok} />}
              </Glass>
            ))}
            <CPill at={cs} y={960} tone="ok" size={42}>✓ Cái nào cũng có sẵn</CPill>
            <Burst at={cs} x={540} y={990} r={380} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Khác hẳn ═════════════ */
export const S6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const cx = q("Cài xong"), ns = q("5 skill"), cl = q("Claude"), kh = q("khác hẳn"), md = q("mặc định.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={kh} amp={18}>
            <In at={2} x={390} y={420} s={0.3}><ClaudeTile size={300} glow={f >= cl} /></In>
            {SK.map((s, i) => {
              const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
              const p = spr(f, ns - 4 + i * 3, 12, 90);
              const R = 400 - 150 * spr(f, cl, 14, 80);
              const x = 540 + Math.cos(ang) * R, y = 570 + Math.sin(ang) * R;
              return (
                <React.Fragment key={s.n}>
                  <Wire at={cl - 4 + i} d={`M540 570 L${x} ${y}`} dur={6} dots={1} />
                  <div style={{ position: "absolute", left: x - 70, top: y - 70, opacity: f < ns - 4 + i * 3 ? 0 : 1, scale: String(p) }}><SkIcon k={i} size={140} /></div>
                </React.Fragment>
              );
            })}
            <PunchText at={cx} y={130} text="Cài xong 5 skill" size={90} gold />
            <Stamp at={kh} x={540} y={1110} text="KHÁC HẲN" size={110} rot={-6} tone="accent" />
            <Burst at={kh} x={540} y={570} r={520} n={26} />
            <In at={md - 4} x={0} y={1250} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.muted }}>so với bản mặc định</div></In>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const S7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const hp = q("hợp với"), bl = q("Bình luận"), st = q("số thứ");
  const dq = q("Đừng quên", 0, -3), fo = q("follow"), mo = q("mẹo AI");
  const cs = q("và chia", 0, -3), dc = q("dùng Claude.");
  const pick = f >= st ? 2 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={150} text="Skill nào hợp bạn?" size={90} gold />
            {SK.map((s, i) => (
              <div key={s.n} style={{ position: "absolute", left: 90, top: 330 + i * 130, width: 900, opacity: f < hp - 6 + i * 2 ? 0 : pick >= 0 && pick !== i ? 0.45 : 1, ...(f >= hp - 6 + i * 2 ? enter(f, hp - 6 + i * 2, { x: -80, y: 0 }) : {}), scale: String(pick === i ? 1.05 : 1) }}>
                <div style={{ ...row, gap: 20, padding: "12px 24px", borderRadius: 24, background: pick === i ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}` }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 50, color: K.accentHi, width: 46 }}>{s.n}</div>
                  <SkIcon k={i} size={80} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>{s.name}</span>
                </div>
              </div>
            ))}
            <Glass at={bl - 4} x={190} y={1010} w={700} h={150} on={st} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Bình luận: <span style={{ color: K.accentHi }}>{f >= st ? "“3” 🙌" : "…"}</span></span></Glass>
          </>
        ),
      },
      {
        a: dq, t: "whipL", el: (
          <>
            <PunchText at={dq + 2} y={200} text="Follow kênh" size={110} gold />
            <Glass at={dq + 2} x={240} y={480} w={600} h={160} tone={f >= fo + 10 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= fo + 10 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fo + 10 ? "Đã follow" : "Follow"}</span>
            </Glass>
            <Cursor at={dq + 2} click={fo + 10} from={[900, 1200]} to={[640, 580]} />
            <Burst at={fo + 12} x={540} y={560} r={400} n={24} />
            <CPill at={mo - 2} y={760} tone="glass" size={36}>💡 Mẹo AI mỗi ngày</CPill>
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
            <CPill at={dc - 10} y={760} tone="ok" size={36}><span style={{ ...row, gap: 12 }}><Logo n="claude" size={36} color="#7FE0A8" />Cho người bạn đang dùng Claude</span></CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 22 }}>
              {SK.map((s, i) => <div key={s.n} style={{ opacity: f < dc - 6 + i * 2 ? 0 : 1, ...(f >= dc - 6 + i * 2 ? enter(f, dc - 6 + i * 2, { s: 0.3, y: 20 }) : {}) }}><SkIcon k={i} size={120} /></div>)}
            </div>
            <In at={dc + 10} x={0} y={1040} w={1080}><div style={{ ...row, justifyContent: "center", gap: 12, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: K.muted }}><GithubMark size={36} color={K.muted} />Cả 5 đều miễn phí trên GitHub</div></In>
          </>
        ),
      },
    ]} />
  );
};

export const SKILLS5_SCENES = [S0, S1, S2, S3, S4, S5, S6, S7];
