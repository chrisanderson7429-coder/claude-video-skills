// Video "4 repo giúp video AI không còn bị cứng" — vàng gold, chế độ "êm" (chống nhấp nháy).
// Nguồn đã kiểm (README từng repo, 12/2026):
//  CK42BB/vox-explainer-skill (MIT) — 1 chủ đề → video giải thích kiểu Vox: kịch bản, lời đọc, keyframe, hoạt ảnh, nhạc, ghép ffmpeg.
//     Lưu ý: mô hình chạy qua Atlas Cloud (cần API key, ~3–8 USD / phim 60s) — repo miễn phí, phần tạo hình/tiếng thì tốn phí.
//  bangtutorial/bang-motion (MIT) — skill motion graphics: opener, promo, chữ động, 6 kiểu explainer "chạy như video, không như slide".
//  cloveric/claude-drawing-skill (MIT) — Claude vẽ bằng code (numpy + Pillow), 83 phong cách, vẽ từng giai đoạn/nét thành GIF.
//  alchaincyf/huashu-art-motion (MIT) — 35 phong cách nghệ thuật, 9 kiểu hoạt ảnh giải thích.
// Hình/clip demo lấy từ chính các repo (đã hạ sáng để không chói/nhấp nháy). Phần chat, pipeline, slide cứng là minh hoạ.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, DarkShot, Glass, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, enter, spr } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `aivid4/media/${f}`;
const lin = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / (b - a)));

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);
const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 50px rgba(217,119,87,0.5), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
  </div>
);
const GhTile: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#F5F1EA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Logo n="github" size={size * 0.64} color="#111" /></div>
);
const Pic: React.FC<{ src: string; w: number; h: number; z?: number; fx?: number; fy?: number; glow?: boolean; r?: number }> = ({ src, w, h, z = 1, fx = 0.5, fy = 0.5, glow, r = 22 }) => (
  <div style={{ width: w, height: h, borderRadius: r, overflow: "hidden", border: `2px solid ${glow ? K.accent : "rgba(255,255,255,0.18)"}`, boxShadow: glow ? `0 0 40px ${K.accentGlow}` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Img src={staticFile(M(src))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(z), transformOrigin: `${fx * 100}% ${fy * 100}%` }} />
  </div>
);
const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.7, damping: 13 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};
const Head: React.FC<{ at: number; y?: number; icon?: React.ReactNode; children: React.ReactNode; size?: number }> = ({ at, y = 150, icon, children, size = 52 }) => (
  <In at={at} x={0} y={y} w={1080} s={0.7}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, whiteSpace: "nowrap" }}>{icon}{children}</div></In>
);

type Repo = { name: string; repo: string; el: (s: number) => React.ReactNode };
const REPOS: Repo[] = [
  { name: "vox-explainer", repo: "CK42BB/vox-explainer-skill", el: (s) => <IcoTile name="image" size={s} on /> },
  { name: "bang-motion", repo: "bangtutorial/bang-motion", el: (s) => <IcoTile name="play" size={s} on /> },
  { name: "Claude Drawing", repo: "cloveric/claude-drawing-skill", el: (s) => <IcoTile name="edit" size={s} on /> },
  { name: "huashu-art-motion", repo: "alchaincyf/huashu-art-motion", el: (s) => <IcoTile name="palette" size={s} on /> },
];

/** Thẻ "video AI" rập khuôn (minh hoạ). */
const SameCard: React.FC<{ w: number; gray?: number }> = ({ w, gray = 0 }) => (
  <div style={{ width: w, height: w * 1.5, borderRadius: 18, background: "#1A1712", border: `2px solid ${K.line}`, padding: 14, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10, filter: `grayscale(${gray})` }}>
    <div style={{ height: w * 0.55, borderRadius: 10, background: "linear-gradient(135deg, #3B5BD9, #7A3BD9)" }} />
    <div style={{ height: 12, width: "80%", borderRadius: 6, background: "rgba(255,255,255,0.4)" }} />
    <div style={{ height: 10, width: "60%", borderRadius: 5, background: "rgba(255,255,255,0.2)" }} />
    <div style={{ marginTop: "auto", alignSelf: "flex-start", padding: "4px 10px", borderRadius: 8, background: "rgba(255,255,255,0.12)", fontFamily: MONO, fontSize: w * 0.09, color: "#BBB" }}>AI</div>
  </div>
);

/* ═════════════ 0 · Mở đầu ═════════════ */
export const A0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const nn = q("na ná");
  const sc = q("Slide cứng", 0, -3), cd = q("cứng đơ,"), dd = q("đơn điệu,");
  const nq = q("nhìn qua", 0, -3), ai = q("do AI"), lq = q("lướt qua");
  // slide cứng: đổi trang cắt cụp mỗi 12 frame, khối chạy tuyến tính
  const slideIdx = Math.floor(Math.max(0, f - sc) / 12) % 3;
  const box = ((f - sc) % 40) / 40;
  const swipe = Math.max(0, f - (nq + 6)) * 26;
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 60, top: 150, width: 960, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{ scale: String(1 + (f >= nn ? Math.max(0, Math.sin((f - nn) / 3)) * 0.04 : 0)), ...enter(f, i * 1.2, { s: 0.6, y: 30 }) }}><SameCard w={226} gray={lin(f, nn, nn + 14) * 0.9} /></div>
              ))}
            </div>
            <div style={{ position: "absolute", left: 60, top: 150 + ((f * 9) % 1050), width: 960, height: 4, background: `linear-gradient(90deg, transparent, ${K.warn}, transparent)`, opacity: f >= nn - 10 ? 0.8 : 0 }} />
            <Stamp at={nn} x={540} y={1150} text="NA NÁ NHAU" size={104} rot={-5} />
          </>
        ),
      },
      {
        a: sc, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 140, top: 230, width: 800, height: 450, borderRadius: 16, background: "#E8E6E1", overflow: "hidden", border: "3px solid #999", filter: "brightness(0.7)" }}>
              <div style={{ padding: 40, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 56, color: "#222" }}>{["Tiêu đề 1", "Tiêu đề 2", "Tiêu đề 3"][slideIdx]}</div>
              {[0, 1, 2].map((k) => <div key={k} style={{ marginLeft: 40, marginTop: 16, height: 20, width: `${70 - k * 15}%`, borderRadius: 4, background: "#AAA" }} />)}
              <div style={{ position: "absolute", left: 40 + box * 640, bottom: 40, width: 80, height: 80, background: "#4A6CD4" }} />
            </div>
            <div style={{ position: "absolute", left: 140, top: 700, width: 800, ...row, justifyContent: "space-between", fontFamily: MONO, fontSize: 24, color: K.muted }}><span>slide {slideIdx + 1}/3</span><span>transition: fade</span></div>
            <In at={cd - 2} x={150} y={820} s={0.5}><Pill tone="warn" size={40}>🧊 Cứng đơ</Pill></In>
            <In at={dd - 2} x={600} y={820} s={0.5}><Pill tone="warn" size={40}>😴 Đơn điệu</Pill></In>
          </>
        ),
      },
      {
        a: nq, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 300, top: 160, width: 480, height: 860, borderRadius: 56, padding: 16, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${K.accent}`, ...enter(f, nq, { s: 0.85, y: 40 }) }}>
              <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 42, overflow: "hidden", background: "#111" }}>
                {[0, 1, 2, 3, 4].map((k) => (
                  <div key={k} style={{ position: "absolute", left: 0, top: k * 828 - swipe, width: "100%", height: 828, display: "flex", alignItems: "center", justifyContent: "center", background: k % 2 ? "#1A1712" : "#141210" }}>
                    <SameCard w={300} gray={0.6} />
                  </div>
                ))}
              </div>
            </div>
            {f >= nq + 4 && <div style={{ position: "absolute", left: 760, top: 700 - ((f - nq) % 14) * 22, fontSize: 90, opacity: 0.9 }}>👆</div>}
            <In at={ai - 2} x={0} y={1060} w={1080} s={0.5}><div style={{ textAlign: "center" }}><Pill tone="warn" size={40}>Nhìn là biết AI làm</Pill></div></In>
            <Stamp at={lq} x={540} y={1180} text="LƯỚT QUA" size={90} rot={-5} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · 4 repo cứu video ═════════════ */
export const A1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const r4 = q("4 repo");
  const gv = q("giúp video", 0, -3), lau = q("làm ẩu.");
  const dh = q("Điểm hay", 0, -3), cc = q("Claude Code,"), bd = q("bắt đầu");
  const wipe = lin(f, lau - 6, lau + 12);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={2} x={0} y={170} w={1080} s={0.6}><div style={{ ...row, justifyContent: "center", gap: 22 }}><GhTile size={130} /><GradNum size={140} style={{ whiteSpace: "nowrap" }}>4 repo</GradNum></div></In>
            {REPOS.map((r, i) => {
              const at = r4 + 2 + i * 3;
              const p = spr(f, at, 13, 110);
              return f >= at ? (
                <div key={r.name} style={{ position: "absolute", left: 90 + (i % 2) * 460, top: 420 + Math.floor(i / 2) * 260 + (1 - p) * 80, opacity: Math.min(1, p * 2), width: 440, ...row, gap: 18, padding: 18, boxSizing: "border-box", borderRadius: 24, background: "rgba(255,255,255,0.06)", border: `2px solid ${K.line}` }}>
                  {r.el(96)}<span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.text }}>{r.name}</span>
                </div>
              ) : null;
            })}
          </>
        ),
      },
      {
        a: gv, t: "zoom", el: (
          <>
            <Head at={gv}>Từ “đồ AI làm ẩu”…</Head>
            <div style={{ position: "absolute", left: 90, top: 300, width: 900, height: 600, borderRadius: 30, overflow: "hidden", border: `3px solid ${K.accent}`, ...enter(f, gv + 1, { s: 0.9, y: 30 }) }}>
              <Img src={staticFile(M("bm_journal.jpg"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(1.05 + lin(f, gv, end) * 0.1) }} />
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(1 - wipe) * 100}%`, overflow: "hidden" }}>
                <div style={{ width: 900, height: 600, background: "#2A2A2A", display: "flex", alignItems: "center", justifyContent: "center" }}><SameCard w={260} gray={1} /></div>
              </div>
              <div style={{ position: "absolute", left: `${(1 - wipe) * 100}%`, top: 0, bottom: 0, width: 6, background: K.accentHi, translate: "-3px 0", opacity: wipe > 0 && wipe < 1 ? 1 : 0 }} />
            </div>
            <CPill at={lau + 6} y={960} tone="accent" size={42}>…thành video như dân chuyên dựng</CPill>
          </>
        ),
      },
      {
        a: dh, t: "zoom", el: (
          <>
            <Head at={dh} icon={<ClaudeTile size={80} glow={f >= cc} />}>Dùng ngay với Claude Code</Head>
            <div style={{ position: "absolute", left: 70, top: 310, width: 940, height: 560, borderRadius: 26, overflow: "hidden", background: "#121010", border: "2px solid rgba(255,255,255,0.14)", ...enter(f, dh + 2, { s: 0.92, y: 30 }) }}>
              <div style={{ ...row, gap: 10, padding: "14px 20px", background: "#1A1715" }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 12, fontFamily: MONO, fontSize: 22, color: "#B5ADA3" }}>~/.claude/skills</span></div>
              <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 20 }}>
                {REPOS.map((r, i) => {
                  const at = cc - 8 + i * 5;
                  return (
                    <div key={r.name} style={{ ...row, gap: 16, fontFamily: MONO, fontSize: 30, color: K.text, opacity: f >= at - 6 ? 1 : 0.2 }}>
                      {f >= at ? <Tick at={at} size={40} color={K.ok} /> : <span style={{ display: "inline-block", width: 40, height: 40, borderRadius: 99, border: "5px solid rgba(255,255,255,0.15)", borderTopColor: K.accentHi, rotate: `${f * 14}deg`, boxSizing: "border-box" }} />}
                      <span>{r.repo}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <CPill at={bd - 2} y={930} tone="ok" size={42}>▶ Bắt đầu ngay</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · vox-explainer ═════════════ */
const Collage: React.FC<{ at: number; w: number; h: number }> = ({ at, w, h }) => {
  const f = useCurrentFrame();
  const pieces: [number, number, number, number, string, number][] = [
    [0.05, 0.1, 0.5, 0.55, "#C9B48A", -4], [0.42, 0.05, 0.5, 0.45, "#D9643A", 3], [0.1, 0.5, 0.35, 0.42, "#3A6E8F", 5], [0.5, 0.48, 0.42, 0.45, "#E8D9B8", -3], [0.3, 0.3, 0.38, 0.38, "#2E2A26", 2],
  ];
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 20, overflow: "hidden", background: "#3A332A", border: `3px solid ${K.accent}` }}>
      {pieces.map(([x, y, pw, ph, c, rot], i) => {
        const p = spr(f, at + i * 5, 12, 100);
        return <div key={i} style={{ position: "absolute", left: x * w, top: y * h + (1 - p) * 120, width: pw * w, height: ph * h, background: c, rotate: `${rot + (1 - p) * 10}deg`, opacity: Math.min(1, p * 2), clipPath: "polygon(2% 4%, 96% 0%, 100% 92%, 60% 100%, 4% 96%)", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }} />;
      })}
      <div style={{ position: "absolute", left: 30, bottom: 30, padding: "10px 18px", background: "#F2E8D5", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 40, color: "#1A1306", rotate: "-2deg", opacity: f >= at + 22 ? 1 : 0 }}>Vì sao trà sữa “gây nghiện”?</div>
    </div>
  );
};
export const A2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const bc = q("Bạn chỉ", 0, -3), cd = q("chủ đề,"), vx = q("Vox,");
  const dd = q("đầy đủ", 0, -3), kb = q("kịch bản,"), ld = q("lời đọc,"), ha = q("hoạt ảnh"), nn = q("nhạc nền."), rt = q("Rất tiện.");
  const PIPE: [string, string, number][] = [["file", "Kịch bản", kb], ["mic", "Lời đọc", ld], ["play", "Hoạt ảnh", ha], ["wave", "Nhạc nền", nn]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="vox-explainer" repo={REPOS[0].repo} logo={REPOS[0].el(110)} /> },
      {
        a: bc, t: "zoom", el: (
          <>
            <Glass at={bc + 1} x={70} y={150} w={940} h={150} on={cd} style={{ ...row, gap: 18 }}>
              <ClaudeTile size={80} /><div style={{ fontSize: 34, fontWeight: 700 }}><Typed at={bc + 3} text="Chủ đề: Vì sao trà sữa “gây nghiện”?" cps={2.2} /></div>
            </Glass>
            <div style={{ position: "absolute", left: 90, top: 360, ...enter(f, cd + 2, { s: 0.9, y: 30 }) }}><Collage at={cd + 4} w={900} h={560} /></div>
            <CPill at={vx - 4} y={980} tone="accent" size={40}>Phong cách cắt dán giấy kiểu Vox</CPill>
            <div style={{ position: "absolute", left: 0, top: 1070, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 20, color: K.muted }}>Khung hình minh hoạ</div>
          </>
        ),
      },
      {
        a: dd, t: "zoom", el: (
          <>
            <Head at={dd} icon={REPOS[0].el(76)}>Trọn gói một video</Head>
            {PIPE.map(([ic, t, at], i) => (
              <React.Fragment key={t}>
                <Glass at={at - 6} x={190} y={300 + i * 180} w={700} h={140} on={at} style={{ ...row, gap: 22 }}>
                  <IcoTile name={ic} size={90} on={f >= at} /><span style={{ flex: 1, fontWeight: 800, fontSize: 40 }}>{t}</span>{f >= at + 4 && <Tick at={at + 4} size={44} color={K.ok} />}
                </Glass>
                {i < 3 && <Wire at={at} d={`M540 ${440 + i * 180} V ${480 + i * 180}`} dur={5} dots={1} />}
              </React.Fragment>
            ))}
            <CPill at={rt - 2} y={1040} tone="ok" size={44}>👍 Rất tiện</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · bang-motion ═════════════ */
export const A3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const rn = q("Repo này", 0, -3), dh = q("đồ họa");
  const mq = q("máy quay", 0, -3), cd = q("chữ động.");
  const tv = q("Thay vì", 0, -3), ed = q("editor");
  const dolly = lin(f, rn, mq + 6);
  const WORDS = ["THAY", "ĐỔI", "CÁCH", "KỂ", "CHUYỆN"];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="bang-motion" repo={REPOS[1].repo} logo={REPOS[1].el(110)} /> },
      {
        a: rn, t: "zoom", el: (
          <>
            <Head at={rn} icon={REPOS[1].el(76)}>Đồ hoạ chuyển động chuyên nghiệp</Head>
            <div style={{ position: "absolute", left: 40, top: 300, width: 1000, height: 640, borderRadius: 28, overflow: "hidden", border: `3px solid ${K.accent}`, boxShadow: `0 0 50px ${K.accentGlow}`, ...enter(f, rn + 1, { s: 0.9, y: 30 }) }}>
              <Img src={staticFile(M("bm_hero.jpg"))} style={{ position: "absolute", left: 0, top: 0, height: "100%", width: "auto", translate: `${-dolly * 900}px 0px`, scale: String(1.05 + dolly * 0.12), transformOrigin: "0% 50%" }} />
            </div>
            <CPill at={dh} y={1000} tone="accent" size={38}>Opener · promo · demo sản phẩm · explainer</CPill>
            <div style={{ position: "absolute", left: 0, top: 1090, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 20, color: K.muted }}>Ảnh gallery của repo bang-motion</div>
          </>
        ),
      },
      {
        a: mq, t: "zoom", el: (
          <>
            {/* "camera" bay qua dãy chữ động */}
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1300, overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 540 - lin(f, mq, end) * 1400, top: 420, ...row, gap: 70, scale: String(1 + lin(f, mq, end) * 0.25) }}>
                {WORDS.map((w, i) => <div key={w} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 180, lineHeight: 1, color: i % 2 ? K.text : K.accentHi, translate: `0px ${(1 - spr(f, mq + i * 4, 12, 110)) * 160}px`, opacity: Math.min(1, spr(f, mq + i * 4, 12, 110) * 2), whiteSpace: "nowrap" }}>{w}</div>)}
              </div>
            </div>
            <CPill at={mq + 2} y={170} tone="glass" size={36}>🎥 Chuyển động máy quay điện ảnh</CPill>
            <CPill at={cd - 2} y={800} tone="accent" size={40}>✍ Chữ động</CPill>
          </>
        ),
      },
      {
        a: tv, t: "zoom", el: (
          <>
            <Head at={tv}>Slide nhàm chán → editor dựng</Head>
            <div style={{ position: "absolute", left: 60, top: 300, ...enter(f, tv + 1, { x: -40, y: 0 }) }}>
              <div style={{ width: 440, height: 560, borderRadius: 20, background: "#E8E6E1", filter: "brightness(0.6) grayscale(1)", padding: 26, boxSizing: "border-box" }}>
                <div style={{ fontFamily: "Arial", fontWeight: 700, fontSize: 40, color: "#222" }}>Tiêu đề</div>
                {[0, 1, 2, 3].map((k) => <div key={k} style={{ marginTop: 18, height: 16, width: `${80 - k * 12}%`, background: "#999", borderRadius: 4 }} />)}
              </div>
              <div style={{ textAlign: "center", marginTop: 12, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: "#FF9A9A" }}>Slide</div>
            </div>
            <div style={{ position: "absolute", left: 580, top: 300, ...enter(f, tv + 6, { x: 40, y: 0 }) }}>
              <Pic src="bm_kinetic.jpg" w={440} h={560} z={1.15 + Math.sin((f - tv) / 20) * 0.05} fx={0.3} glow={f >= ed} />
              <div style={{ textAlign: "center", marginTop: 12, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.accentHi }}>bang-motion</div>
            </div>
            <CPill at={ed - 4} y={980} tone="accent" size={40}>Như một editor chuyên nghiệp dựng</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Claude Drawing Skill ═════════════ */
export const A4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const nc = q("Nó cho", 0, -3), tn = q("từng nét"), hs = q("họa sĩ");
  const bx = 540 + Math.sin((f - nc) / 9) * 300, by = 560 + Math.cos((f - nc) / 13) * 160;
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Claude Drawing" repo={REPOS[2].repo} logo={REPOS[2].el(110)} /> },
      {
        a: nc, t: "zoom", el: (
          <>
            <Head at={nc} icon={<ClaudeTile size={76} glow />}>Claude cầm cọ</Head>
            <DarkShot src={M("cd_ink.mp4")} url="claude-drawing · ink wash (水墨)" ar={0.5625} at={nc + 1} x={40} y={300} w={1000} h={621} video={{ from: 3.5, rate: 1.1 }} />
            {f >= nc + 8 && <div style={{ position: "absolute", left: bx, top: by, rotate: "-30deg", fontSize: 80, opacity: 0.95 }}>🖌</div>}
            <CPill at={tn - 2} y={980} tone="accent" size={40}>Vẽ từng nét một</CPill>
            <CPill at={hs - 2} y={1080} tone="glass" size={36}>Như xem hoạ sĩ vẽ tranh · 83 phong cách</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · huashu-art-motion ═════════════ */
export const A5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const dl = q("Đây là", 0, -3), tn = q("thích nhất.");
  const nt = q("Nó tạo", 0, -3), h30 = q("hơn 30");
  const tr = q("từ tranh", 0, -3), nb = q("Nhật Bản.");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="huashu-art-motion" repo={REPOS[3].repo} logo={REPOS[3].el(110)} /> },
      {
        a: dl, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 60, top: 260, ...enter(f, dl, { s: 0.85, y: 30 }) }}><Pic src="hs_hero.jpg" w={960} h={640} z={1 + lin(f, dl, end) * 0.06} glow /></div>
            <In at={tn - 4} x={0} y={980} w={1080} s={0.5}><div style={{ textAlign: "center" }}><Pill tone="accent" size={46}>❤ Mình thích nhất</Pill></div></In>
          </>
        ),
      },
      {
        a: nt, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 40, top: 200, width: 1000, height: 660, borderRadius: 28, overflow: "hidden", border: `3px solid ${K.accent}`, ...enter(f, nt + 1, { s: 0.9, y: 30 }) }}>
              <Img src={staticFile(M("hs_all.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.25 - lin(f, nt, end) * 0.25) }} />
            </div>
            <In at={h30 - 4} x={0} y={890} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={110} style={{ whiteSpace: "nowrap" }}><Counter at={h30 - 4} dur={14} from={0} to={35} /> phong cách</GradNum></div></In>
          </>
        ),
      },
      {
        a: tr, t: "zoom", el: (
          <>
            <DarkShot src={M("hs_vangogh.mp4")} url="huashu-art-motion · Van Gogh" ar={0.5625} at={tr} x={60} y={170} w={960} h={598} video={{ from: 0.3 }} />
            {f >= nb - 14 && <div style={{ position: "absolute", left: 60, top: 170, opacity: lin(f, nb - 14, nb - 2) }}><DarkShot src={M("hs_monet.mp4")} url="huashu-art-motion · cầu Nhật Bản (Monet)" ar={0.5625} at={nb - 14} x={0} y={0} w={960} h={598} video={{ from: 0 }} /></div>}
            <CPill at={tr + 4} y={830} tone="glass" size={36}>🎨 Hội hoạ cổ điển · màu nước</CPill>
            <CPill at={nb - 4} y={930} tone="accent" size={40}>🌸 Cảm hứng Nhật Bản</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Miễn phí ═════════════ */
export const A6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const c4 = q("cả 4"), mp = q("miễn phí.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={150} text="Điều tuyệt nhất" size={90} gold />
            {REPOS.map((r, i) => (
              <div key={r.name} style={{ position: "absolute", left: 90 + (i % 2) * 460, top: 330 + Math.floor(i / 2) * 230, width: 440, ...row, gap: 16, padding: 16, boxSizing: "border-box", borderRadius: 22, background: "rgba(255,255,255,0.06)", border: `2px solid ${f >= mp ? K.accent : K.line}`, ...enter(f, c4 - 6 + i * 2, { s: 0.6, y: 20 }) }}>
                {r.el(84)}<span style={{ flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: K.text }}>{r.name}</span>{f >= mp && <Tick at={mp + i * 2} size={40} color={K.ok} />}
              </div>
            ))}
            <Stamp at={mp} x={540} y={900} text="MIỄN PHÍ · MIT" size={92} rot={-5} tone="accent" />
            <Burst at={mp} x={540} y={900} r={360} n={18} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const A7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const bl = q("Bình luận"), nh = q("nhé.");
  const fo = q("Follow", 0, -3), cc = q("công cụ");
  const cs = q("và chia", 0, -3), ai = q("bằng AI.");
  const pick = f >= nh ? 3 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={150} text="Repo nào hợp kênh bạn?" size={70} gold />
            {REPOS.map((r, i) => (
              <div key={r.name} style={{ position: "absolute", left: 140, top: 320 + i * 145, width: 800, opacity: pick >= 0 && pick !== i ? 0.5 : 1 }}>
                <div style={{ ...row, gap: 20, padding: "14px 22px", borderRadius: 22, background: pick === i ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}`, ...enter(f, 4 + i * 3, { x: -50, y: 0 }) }}>
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 42, color: K.accentHi, width: 36 }}>{i + 1}</span>{r.el(72)}<span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>{r.name}</span>
                </div>
              </div>
            ))}
            <Glass at={bl - 4} x={190} y={940} w={700} h={140} on={nh} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận: <span style={{ color: K.accentHi }}>{f >= nh ? "“Số 4!”" : "…"}</span></span></Glass>
          </>
        ),
      },
      {
        a: fo, t: "zoom", el: (
          <>
            <PunchText at={fo + 2} y={200} text="Follow kênh" size={110} gold />
            <Glass at={fo + 2} x={240} y={480} w={600} h={160} on={fo + 14} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fo + 14 ? "Đã follow ✓" : "Follow"}</span>
            </Glass>
            <Cursor at={fo + 2} click={fo + 14} from={[900, 1200]} to={[640, 580]} />
            <CPill at={cc - 2} y={760} tone="glass" size={36}>🎬 Công cụ AI hay cho người làm video</CPill>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={120} gold />
            <In at={cs + 4} x={190} y={440} s={0.5}><IcoTile name="share" size={200} on /></In>
            <Wire at={cs + 10} d="M400 540 C 520 540, 600 560, 680 560" dur={10} dots={3} />
            <In at={cs + 14} x={690} y={440} s={0.5}><div style={{ width: 200, height: 200, borderRadius: 999, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="rec" size={110} color={K.accentHi} /></div></In>
            <CPill at={cs + 20} y={760} tone="ok" size={36}>Cho người bạn đang làm video bằng AI</CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 18 }}>
              {REPOS.map((r, i) => <div key={r.name} style={{ opacity: f < ai - 14 + i * 2 ? 0 : 1, ...(f >= ai - 14 + i * 2 ? enter(f, ai - 14 + i * 2, { s: 0.5, y: 20 }) : {}) }}>{r.el(110)}</div>)}
            </div>
          </>
        ),
      },
    ]} />
  );
};

export const AIVID4_SCENES = [A0, A1, A2, A3, A4, A5, A6, A7];
