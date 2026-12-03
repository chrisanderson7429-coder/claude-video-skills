// Video "youtuber-skills: 5 kỹ năng AI cho từng khâu làm YouTube" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm: github.com/ravsau/youtuber-skills (MIT, CloudYeti). Mọi con số trong cảnh (5.7x, Click 5, 0:30...)
// lấy từ ví dụ trong SKILL.md / EXAMPLES.md của repo (repo ghi rõ là ví dụ bịa, không phải số liệu kênh thật).
// Logo YouTube vẽ lại dạng nút phát; logo GitHub/Claude từ simple-icons (CC0); ảnh đại diện tác giả từ GitHub.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { evolvePath } from "@remotion/paths";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, Glass, GithubMark, Ico, IcoTile, In, Kicker, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, ScanLine, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `youtuber/media/${f}`;
const REPO = "github.com/ravsau/youtuber-skills";

/** Nút phát YouTube (vẽ lại). */
const YTLogo: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 100 70" style={{ display: "block", filter: "drop-shadow(0 20px 50px rgba(255,0,0,0.35))" }}>
    <rect x="0" y="0" width="100" height="70" rx="18" fill="#FF0000" />
    <path d="M40 20 L68 35 L40 50 Z" fill="#FFFFFF" />
  </svg>
);
const SkillLogo: React.FC<{ size?: number }> = ({ size = 110 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#1C1813", border: `2px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><YTLogo w={size * 0.66} /></div>
);

/** 5 khâu làm YouTube. */
const STAGES: { ic: string; t: string }[] = [
  { ic: "search", t: "Chủ đề" }, { ic: "image", t: "Tiêu đề & ảnh" }, { ic: "file", t: "Kịch bản" }, { ic: "chart", t: "Giữ chân" }, { ic: "chat", t: "Bình luận" },
];

/** Nhãn đặt giữa màn hình theo chiều ngang. */
const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.6, damping: 11 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};

/** Ảnh thu nhỏ giả lập (vẽ bằng CSS): nền gradient, khối hình, chữ ngắn. */
const Thumb: React.FC<{ w: number; hue: number; text: string; k: number }> = ({ w, hue, text, k }) => {
  const h = (w * 9) / 16;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 18, overflow: "hidden", background: `linear-gradient(${120 + k * 40}deg, hsl(${hue} 60% 22%), hsl(${hue + 30} 70% 40%))`, border: "2px solid rgba(255,255,255,0.2)", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
      <div style={{ position: "absolute", right: w * 0.08, bottom: 0, width: w * 0.34, height: h * 0.78, borderRadius: `${w * 0.17}px ${w * 0.17}px 0 0`, background: `hsl(${hue + 10} 30% 70% / 0.85)` }} />
      <div style={{ position: "absolute", right: w * 0.15, bottom: h * 0.5, width: w * 0.2, height: w * 0.2, borderRadius: 999, background: `hsl(${hue + 10} 30% 80%)` }} />
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.12, width: w * 0.5, fontFamily: FONT, fontWeight: 800, fontSize: w * 0.075, lineHeight: 1.15, color: "#FFF", textShadow: "0 4px 12px rgba(0,0,0,0.7)", textTransform: "uppercase" }}>{text}</div>
      <div style={{ position: "absolute", right: 8, bottom: 8, padding: "2px 8px", borderRadius: 6, background: "rgba(0,0,0,0.8)", fontFamily: MONO, fontSize: w * 0.05, color: "#FFF" }}>{8 + k}:{(k * 17) % 60 < 10 ? "0" : ""}{(k * 17) % 60}</div>
    </div>
  );
};

/** Bong bóng bình luận. */
const Bubble: React.FC<{ text: string; tone?: "glass" | "warn" | "ok"; size?: number }> = ({ text, tone = "glass", size = 30 }) => (
  <div style={{ ...row, gap: 14, padding: `${size * 0.55}px ${size * 0.8}px`, borderRadius: size * 0.9, background: tone === "warn" ? "rgba(255,77,77,0.12)" : "rgba(255,255,255,0.08)", border: `2px solid ${tone === "warn" ? "rgba(255,77,77,0.6)" : tone === "ok" ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 600, fontSize: size, color: K.text, whiteSpace: "nowrap", boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
    <div style={{ width: size * 1.3, height: size * 1.3, borderRadius: 999, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ico name="user" size={size * 0.85} color={K.muted} /></div>
    {text}
  </div>
);

/** Đường cong giữ chân người xem (tự vẽ ra), có thể đánh dấu các điểm tụt. */
const CURVE = "M60 60 C 120 70, 150 210, 230 230 S 420 250, 520 262 S 600 270, 640 300 S 700 360, 760 365 S 900 380, 960 400";
const Curve: React.FC<{ at: number; x: number; y: number; dur?: number; marks?: { at: number; cx: number; cy: number; label: string }[] }> = ({ at, x, y, dur = 30, marks = [] }) => {
  const f = useCurrentFrame();
  const ev = evolvePath(lerp(f, at, at + dur, 0, 1), CURVE);
  return (
    <svg width={1000} height={480} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <rect x={40} y={20} width={940} height={420} rx={20} fill="rgba(255,255,255,0.04)" stroke={K.line} strokeWidth={2} />
      {[120, 220, 320].map((yy) => <line key={yy} x1={60} x2={960} y1={yy} y2={yy} stroke={K.line} strokeDasharray="6 10" />)}
      <path d={CURVE + " L960 440 L60 440 Z"} fill="rgba(212,168,67,0.12)" opacity={lerp(f, at + dur * 0.8, at + dur + 10, 0, 1)} />
      <path d={CURVE} fill="none" stroke={K.accentHi} strokeWidth={7} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} style={{ filter: `drop-shadow(0 0 12px ${K.accentGlow})` }} />
      {marks.map((m) => {
        if (f < m.at) return null;
        const s = spr(f, m.at, 9, 180);
        return (
          <g key={m.label} transform={`translate(${m.cx} ${m.cy}) scale(${s})`}>
            <circle r={34} fill="none" stroke={K.warn} strokeWidth={5} opacity={0.4 + 0.4 * Math.sin(f / 4)} />
            <circle r={13} fill={K.warn} />
            <rect x={-62} y={-96} width={124} height={50} rx={14} fill="#2A0E0E" stroke={K.warn} strokeWidth={3} />
            <text x={0} y={-62} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#FFB3B3">{m.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const Y0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const kb = q("viết kịch bản.");
  const td = q("Tìm chủ đề,", 0, -3), gc = q("giữ chân", 0, -3), mk = q("mắc kẹt.");
  const bo = q("Bộ", 0, -3), nk = q("năm kỹ năng");
  const kp = q("không phải", 0, -3), xh = q("xu hướng.");
  const stageAt = [q("chủ đề,"), q("tiêu đề"), -1, q("giữ chân"), q("bình luận")];
  // vị trí 5 khâu khi "rối" và khi xếp thẳng hàng
  const TANGLE: [number, number, number][] = [[80, 330, -9], [620, 300, 7], [360, 560, -4], [70, 790, 6], [640, 760, -8]];
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={3} amp={20} dur={12}>
            <div style={{ position: "absolute", left: 540 - 230, top: 300, scale: String(2.4 - 1.4 * spr(f, 0, 10, 200)), opacity: Math.min(1, f / 3) }}><YTLogo w={460} /></div>
            <Burst at={2} x={540} y={460} r={420} n={22} color="#FF6B6B" />
            <PunchText at={6} y={760} text="Không chỉ" size={96} />
            <Glass at={kb - 10} x={240} y={940} w={600} h={160} on={kb} style={{ ...row, justifyContent: "center", gap: 20 }}>
              <Ico name="file" size={64} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 52 }}>Viết kịch bản</span>
            </Glass>
          </Shake>
        ),
      },
      {
        a: td, t: "whipL", el: (
          <Shake at={mk} amp={24} dur={14}>
            {/* 5 khâu rối tung, nối bằng sợi chỉ đỏ */}
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              {f >= gc && [[0, 3], [1, 2], [2, 4], [0, 4], [1, 3], [3, 2]].map(([a, b], k) => {
                const A = TANGLE[a], B = TANGLE[b];
                const d = `M${A[0] + 160} ${A[1] + 70} C ${540 + Math.sin(f / 9 + k) * 200} ${200 + k * 160}, ${540 - Math.cos(f / 11 + k) * 220} ${900 - k * 90}, ${B[0] + 160} ${B[1] + 70}`;
                const ev = evolvePath(lerp(f, gc + k * 3, gc + k * 3 + 14, 0, 1), d);
                return <path key={k} d={d} fill="none" stroke={K.warn} strokeOpacity={0.7} strokeWidth={4} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />;
              })}
            </svg>
            {STAGES.map((s, k) => {
              const at = k === 2 ? td : stageAt[k] - 4;
              const [x, y, r] = TANGLE[k];
              const lit = f >= at + 4;
              const jit = f >= mk ? Math.sin(f / 2 + k) * 6 : Math.sin(f / 13 + k) * 6;
              return (
                <div key={s.t} style={{ position: "absolute", left: x, top: y + jit, rotate: `${r}deg`, ...enter(f, at, { y: 50, s: 0.5, damping: 11 }), opacity: f < at ? 0 : 1 }}>
                  <div style={{ ...row, gap: 16, width: 370, height: 140, boxSizing: "border-box", padding: "0 22px", whiteSpace: "nowrap", borderRadius: 26, background: f >= mk ? "rgba(255,77,77,0.14)" : "rgba(255,255,255,0.07)", border: `2px solid ${f >= mk ? K.warn : lit ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
                    <IcoTile name={s.ic} size={84} on={lit} />{s.t}
                  </div>
                </div>
              );
            })}
            <Stamp at={mk} x={540} y={1120} text="MẮC KẸT" size={110} rot={-8} />
            <Burst at={mk + 2} x={540} y={1120} r={420} color={K.warn} n={22} />
          </Shake>
        ),
      },
      {
        a: bo, t: "zoom", el: (
          <>
            <In at={bo} x={90} y={200} w={900}>
              <div style={{ ...row, gap: 22, justifyContent: "center" }}>
                <Img src={staticFile(M("avatar_ravsau.png"))} style={{ width: 110, height: 110, borderRadius: 999, border: `3px solid ${K.accent}` }} />
                <div style={{ fontFamily: FONT }}>
                  <div style={{ ...row, gap: 12, fontSize: 30, color: K.muted, fontWeight: 600 }}><GithubMark size={34} color={K.text} />ravsau</div>
                  <div style={{ fontSize: 66, fontWeight: 800, color: K.text, lineHeight: 1.2 }}>youtuber-skills</div>
                </div>
              </div>
            </In>
            <In at={nk - 4} x={0} y={380} w={1080} s={2.2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={150}>5 kỹ năng</GradNum></div></In>
            <Burst at={nk} x={540} y={470} r={360} />
            {/* 5 khâu xếp thẳng hàng, mỗi khâu có một kỹ năng */}
            {STAGES.map((s, k) => {
              const at = nk + 4 + k * 4;
              const y = 640 + k * 132;
              return (
                <React.Fragment key={s.t}>
                  <In at={at} x={90} y={y} dx={-80} dy={0}><div style={{ ...row, gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: K.text, width: 380 }}><IcoTile name={s.ic} size={86} on />{s.t}</div></In>
                  <Wire at={at + 4} d={`M480 ${y + 43} H 600`} dur={8} />
                  <In at={at + 6} x={610} y={y + 8} dx={80} dy={0}><Pill tone="accent" size={26}>AI hỗ trợ</Pill></In>
                </React.Fragment>
              );
            })}
          </>
        ),
      },
      {
        a: kp, t: "zoom", el: (
          <Shake at={xh} amp={20} dur={14}>
            <PunchText at={kp + 2} y={170} text="Không phải" size={110} />
            <div style={{ position: "absolute", left: 190, top: 480, width: 700, height: 300, borderRadius: 150, background: "linear-gradient(180deg, #FF5A5A, #C00000)", boxShadow: `0 ${30 - 20 * spr(f, q("nút bấm"), 8, 220)}px 0 #6B0000, 0 0 80px rgba(255,0,0,0.4)`, translate: `0px ${20 * Math.max(0, 1 - Math.abs(f - q("nút bấm") - 4) / 6)}px`, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, fontFamily: FONT, fontWeight: 800, fontSize: 64, color: "#FFF", ...enter(f, kp + 4, { s: 0.5 }) }}>
              <svg width={80} height={80} viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" fill="none" stroke="#FFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
              LÊN XU HƯỚNG
            </div>
            <Cursor at={kp + 6} click={q("nút bấm")} from={[900, 1200]} to={[700, 640]} />
            <XMark at={xh - 2} x={215} y={555} size={150} />
            <Stamp at={xh} x={540} y={1020} text="KHÔNG CÓ NÚT THẦN" size={72} rot={-6} />
            <Burst at={xh + 2} x={540} y={630} r={420} color={K.warn} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · youtube-outliers ═════════════ */
const BARS = [0.42, 0.5, 0.36, 0.55, 0.47, 0.4, 0.52, 0.38, 0.45, 0.49, 0.44, 0.58];
export const Y1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const t0 = q("Bắt đầu", 0, 0);
  const bd = q("Bạn đưa", 0, -3), ng = q("ngách"), kn = q("các kênh");
  const so = q("so lượt xem", 0, -3), vm = q("vượt mức"), ck = q("chính kênh");
  const sd = q("Sau đó", 0, -3), tc = q("tách cấu trúc"), cs = q("chuyển sang");
  const hc = q("Học", 0, -3), ss = q("không sao chép"), bi = q("bịa số");
  const spike = spr(f, vm, 10, 120);
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={1} name="youtube-outliers" repo={REPO} logo={<SkillLogo />} /> },
      {
        a: bd, t: "whipL", el: (
          <>
            <PunchText at={bd + 2} y={170} text="Bạn đưa vào" size={100} gold />
            <Glass at={ng - 6} x={290} y={400} w={500} h={150} on={ng} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="target" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 50 }}>Ngách</span></Glass>
            {[0, 1, 2].map((k) => (
              <In key={k} at={kn - 4 + k * 4} x={150 + k * 290} y={640} s={0.4}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 150, height: 150, borderRadius: 999, background: `linear-gradient(140deg, hsl(${20 + k * 70} 60% 45%), hsl(${50 + k * 70} 70% 30%))`, border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><YTLogo w={74} /></div>
                  <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.text }}>Kênh {String.fromCharCode(65 + k)}</span>
                </div>
              </In>
            ))}
            <Wire at={kn + 10} d="M540 560 V 620" dur={6} />
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              {f >= kn + 14 && <path d="M260 880 L 540 1080 L 820 880" fill="none" stroke={K.accent} strokeWidth={5} strokeDasharray="10 12" strokeDashoffset={-f * 2} opacity={lerp(f, kn + 14, kn + 24, 0, 1)} />}
            </svg>
            <CPill at={kn + 18} y={1110} tone="accent" size={38}>Nghiên cứu</CPill>
          </>
        ),
      },
      {
        a: so, t: "zoom", el: (
          <>
            <In at={so} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>So lượt xem 20 video gần nhất</Kicker></div></In>
            <div style={{ position: "absolute", left: 90, top: 300, width: 900, height: 760, borderRadius: 28, background: "rgba(255,255,255,0.04)", border: `2px solid ${K.line}`, ...enter(f, so, { s: 0.9 }) }}>
              <div style={{ position: "absolute", left: 50, right: 50, bottom: 60, height: 620, display: "flex", alignItems: "flex-end", gap: 18 }}>
                {BARS.map((v, k) => {
                  const hot = k === 8;
                  const hh = hot ? v + (0.95 - v) * spike : v;
                  return <div key={k} style={{ flex: 1, height: `${hh * 100 * spr(f, so + k * 1.5, 14, 110)}%`, borderRadius: "10px 10px 3px 3px", background: hot && f >= vm ? `linear-gradient(180deg, ${K.accentHi}, ${K.accent})` : "rgba(212,168,67,0.32)", boxShadow: hot && f >= vm ? `0 0 40px ${K.accentGlow}` : "none" }} />;
                })}
              </div>
              {/* đường trung bình của chính kênh */}
              <div style={{ position: "absolute", left: 30, right: 30, bottom: 60 + 620 * 0.46, borderTop: `3px dashed ${K.text}`, opacity: lerp(f, so + 14, so + 22, 0, 0.7) }} />
              <div style={{ position: "absolute", left: 50, bottom: 60 + 620 * 0.46 + 10, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: K.text, opacity: lerp(f, so + 14, so + 22, 0, 1) }}>Trung bình của kênh</div>
            </div>
            {f >= vm && <div style={{ position: "absolute", left: 560, top: 250, ...enter(f, vm + 6, { s: 2, y: 0 }) }}><GradNum size={110}>5.7×</GradNum></div>}
            <Burst at={vm + 6} x={690} y={420} r={300} />
            <CPill at={ck} y={1110} tone="accent" size={36}>Vượt mức của chính kênh đó</CPill>
            <In at={ck + 8} x={0} y={1200} w={1080}><div style={{ textAlign: "center" }}><Kicker size={20} color={K.muted}>Số liệu ví dụ trong repo</Kicker></div></In>
          </>
        ),
      },
      {
        a: sd, t: "zoom", el: (
          <>
            <Glass at={sd} x={90} y={220} w={900} h={300} on={tc}>
              <Kicker size={24} color={K.muted}>Video vượt mức</Kicker>
              <div style={{ fontSize: 44, fontWeight: 800, marginTop: 14, lineHeight: 1.3 }}>
                {f < tc + 6 ? "Llama chạy trên Raspberry Pi. Chậm thế này" : <><span style={{ color: K.accentHi }}>[Mô hình lớn]</span> trên <span style={{ color: K.accentHi }}>[máy nhỏ nhất]</span></>}
              </div>
            </Glass>
            <ScanLine at={tc} x={90} y={220} w={900} h={300} dur={18} />
            <CPill at={tc + 6} y={560} tone="glass" size={32}>Cấu trúc, không phải chủ đề</CPill>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><path d="M540 650 V 780" stroke={K.accent} strokeWidth={6} strokeLinecap="round" strokeDasharray={130} strokeDashoffset={130 * (1 - lerp(f, cs, cs + 10, 0, 1))} /><path d="M510 750 L540 790 L570 750" fill="none" stroke={K.accent} strokeWidth={6} strokeLinecap="round" opacity={f >= cs + 8 ? 1 : 0} /></svg>
            <Glass at={cs + 4} x={90} y={820} w={900} h={260} tone="accent">
              <Kicker size={24} color="#3A2A08">Chủ đề của bạn</Kicker>
              <div style={{ fontSize: 46, fontWeight: 800, marginTop: 14, lineHeight: 1.3 }}><Typed at={cs + 4} text="Claude Code trên Mac 8GB" cps={2.4} caret={false} /></div>
            </Glass>
          </>
        ),
      },
      {
        a: hc, t: "zoom", el: (
          <Shake at={bi} amp={18}>
            <Glass at={hc} x={140} y={260} w={800} h={200} tone="glass" on={hc + 4} style={{ ...row, justifyContent: "center", gap: 24 }}><Tick at={hc + 6} size={80} color={K.ok} /><span style={{ fontWeight: 800, fontSize: 56 }}>Học cách kể</span></Glass>
            <Glass at={ss - 6} x={140} y={540} w={800} h={200} tone="warn" style={{ ...row, justifyContent: "center", gap: 24 }}><Ico name="file" size={70} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 52 }}>Sao chép video</span></Glass>
            <XMark at={ss + 6} x={180} y={565} size={150} />
            <Glitch from={bi} to={bi + 20}>
              <Glass at={bi - 6} x={140} y={820} w={800} h={200} tone="warn" style={{ ...row, justifyContent: "center", gap: 24 }}><span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 56, color: "#FFB3B3" }}>1.2M?</span><span style={{ fontWeight: 800, fontSize: 52 }}>Bịa lượt xem</span></Glass>
            </Glitch>
            <XMark at={bi + 6} x={180} y={845} size={150} />
            <Stamp at={q("lượt xem.", 1, 2)} x={540} y={1160} text="KHÔNG" size={110} rot={-8} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · youtube-packaging ═════════════ */
const TITLES = ["Chạy 12 agent, gãy ở agent 9", "128GB RAM vẫn chưa đủ", "Mac nào chạy agent tốt nhất", "Tôi thử 30 ngày", "Thiết lập cứu cả dự án"];
export const Y2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const t0 = q("youtube-packaging", 0, -3);
  const tao = q("tạo", 0, -3), nc = q("năm cặp"), mt = q("mô tả");
  const nx = q("Các nhận xét", 0, -3), dt = q("đáng thử,"), kd = q("không dự đoán");
  const mb = q("Muốn biết", 0, -3), tn = q("thử nghiệm thật"), ai = q("điểm AI");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={2} n={2} name="youtube-packaging" repo={REPO} logo={<SkillLogo />} /> },
      {
        a: tao, t: "whipL", el: (
          <>
            <In at={nc - 4} x={0} y={150} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={110}>5 cặp</GradNum></div></In>
            {TITLES.map((t, k) => {
              const at = nc + k * 3;
              const p = spr(f, at, 13, 120);
              const fan = (k - 2) * 1;
              const x = 120 + (k % 2) * 460, y = 290 + Math.floor(k / 2) * 270;
              const tx = k === 4 ? 340 : x;
              return (
                <div key={k} style={{ position: "absolute", left: 540 - 200 + (tx - 540 + 200) * p, top: 900 + (y - 900) * p, rotate: `${(1 - p) * fan * 20}deg`, opacity: Math.min(1, p * 1.6) }}>
                  <Thumb w={380} hue={20 + k * 55} text={t} k={k} />
                  <div style={{ width: 380, marginTop: 8, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: K.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t}</div>
                </div>
              );
            })}
            <Glass at={mt - 4} x={90} y={1120} w={900} h={130} on={mt} style={{ padding: "22px 30px" }}>
              <div style={{ ...row, gap: 14, fontFamily: MONO, fontSize: 26, color: K.accentHi }}><Ico name="edit" size={34} color={K.accentHi} /><Typed at={mt} text="Mô tả ảnh: 16:9, bảng RAM đỏ, chữ “agent 9”…" cps={2} /></div>
            </Glass>
          </>
        ),
      },
      {
        a: nx, t: "zoom", el: (
          <Shake at={kd} amp={16}>
            {[0, 1].map((k) => (
              <div key={k} style={{ position: "absolute", left: 90 + k * 470, top: 260, ...enter(f, nx + k * 4, { y: 40, s: 0.7 }) }}>
                <Thumb w={430} hue={20 + k * 55} text={TITLES[k]} k={k} />
                <div style={{ ...row, gap: 10, marginTop: 14 }}>
                  <Pill tone={k === 0 ? "accent" : "glass"} size={24}>Click {5 - k}</Pill><Pill tone="glass" size={24}>Deliver 4</Pill>
                </div>
              </div>
            ))}
            <CPill at={dt - 4} y={640} tone="ok" size={38}>✓ Phương án đáng thử</CPill>
            {/* đồng hồ "tỷ lệ nhấp" bị gạch */}
            <div style={{ position: "absolute", left: 540 - 170, top: 780, ...enter(f, kd - 4, { s: 0.5 }), opacity: f < kd - 4 ? 0 : 1 }}>
              <svg width={340} height={220} viewBox="0 0 200 130">
                <path d="M20 115 A80 80 0 0 1 180 115" fill="none" stroke={K.line} strokeWidth={14} strokeLinecap="round" />
                <g transform={`rotate(${Math.sin(f / 2) * 70} 100 115)`}><line x1={100} y1={115} x2={100} y2={45} stroke={K.text} strokeWidth={7} strokeLinecap="round" /></g>
                <circle cx={100} cy={115} r={10} fill={K.text} />
              </svg>
              <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>Tỷ lệ nhấp: ??%</div>
            </div>
            <XMark at={q("tỷ lệ nhấp.", 0, -2)} x={440} y={760} size={200} />
          </Shake>
        ),
      },
      {
        a: mb, t: "zoom", el: (
          <>
            <In at={mb} x={0} y={170} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><YTLogo w={90} /><Kicker size={32}>Thử nghiệm trên YouTube</Kicker></div></In>
            {[0, 1, 2].map((k) => {
              const share = [0.48, 0.31, 0.21][k];
              const w = 760 * share * spr(f, tn + 4 + k * 3, 16, 80);
              return (
                <div key={k} style={{ position: "absolute", left: 80, top: 320 + k * 220, ...row, gap: 24, ...enter(f, mb + 4 + k * 3, { x: -60, y: 0 }) }}>
                  <Thumb w={240} hue={20 + k * 55} text={["A", "B", "C"][k]} k={k} />
                  <div>
                    <div style={{ height: 50, width: Math.max(4, w), borderRadius: 25, background: k === 0 ? `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` : "rgba(212,168,67,0.35)", boxShadow: k === 0 ? `0 0 30px ${K.accentGlow}` : "none" }} />
                    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: K.muted, marginTop: 8 }}>Thời gian xem {f >= tn + 10 ? Math.round(share * 100 * spr(f, tn + 4 + k * 3, 16, 80)) : 0}%</div>
                  </div>
                </div>
              );
            })}
            {f >= tn + 20 && <div style={{ position: "absolute", left: 760, top: 330, ...enter(f, tn + 20, { s: 2, y: 0 }) }}><Pill tone="ok" size={28}>Thắng</Pill></div>}
            <div style={{ position: "absolute", left: 300, top: 1000, ...enter(f, ai - 6, { y: 40, s: 0.6 }), opacity: f < ai - 6 ? 0 : 1 }}>
              <Glass at={0} x={0} y={0} w={480} h={140} style={{ ...row, justifyContent: "center", gap: 16 }}><Ico name="star" size={50} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>AI tự chấm 5/5</span></Glass>
            </div>
            {f >= ai + 4 && <div style={{ position: "absolute", left: 300, top: 1066, width: 480 * lerp(f, ai + 4, ai + 12, 0, 1), height: 8, borderRadius: 4, background: K.warn, boxShadow: `0 0 16px ${K.warn}` }} />}
            <CPill at={q("tự chấm.", 0, 4)} y={1190} tone="warn" size={32}>Không chỉ tin điểm này</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · youtube-script ═════════════ */
export const Y3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const t0 = q("Tiếp theo,", 0, 0);
  const bi = q("biến", 0, -3);
  const cg = q("tạo căng thẳng", 0, -3), tl = q("trả lời"), dh = q("đã hứa.");
  const vd = q("Ví dụ,", 0, -3), nl = q("nêu lỗi,"), xl = q("xử lý"), kq = q("kết quả"), bc = q("bằng chứng.");
  const dg = q("Đừng để", 0, -3), ct = q("đã thử"), cl = q("chưa làm.");
  const tens = lerp(f, cg, tl, 0, 1);
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={3} name="youtube-script" repo={REPO} logo={<SkillLogo />} /> },
      {
        a: bi, t: "whipL", el: (
          <>
            <Glass at={bi} x={140} y={200} w={800} h={150} on={bi + 4} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="image" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 40 }}>Tiêu đề + các ý</span></Glass>
            <Wire at={bi + 8} d="M540 360 V 450" dur={8} />
            {/* dòng thời gian kịch bản */}
            {[["0:00", "Mở đầu", bi + 14, true], ["0:30", "Phần 1", bi + 22, false], ["2:00", "Phần 2", bi + 30, false], ["3:30", "Phần 3", bi + 38, false]].map(([tm, lab, at, hot], k) => (
              <Glass key={String(lab)} at={(at as number) - 4} x={140} y={470 + k * 175} w={800} h={145} tone={hot ? "accent" : "glass"} on={hot ? undefined : (at as number)} style={{ ...row, gap: 24 }}>
                <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: hot ? "#3A2A08" : K.accentHi }}>{tm as string}</span>
                <span style={{ fontWeight: 800, fontSize: 46 }}>{lab as string}</span>
              </Glass>
            ))}
          </>
        ),
      },
      {
        a: cg, t: "zoom", el: (
          <Shake at={dh} amp={20}>
            <PunchText at={cg + 2} y={170} text="Căng thẳng → trả lời" size={78} gold />
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d={`M120 1000 C 300 980, 420 900, ${120 + 700 * tens} ${1000 - 560 * tens * tens}`} fill="none" stroke={K.accentHi} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 16px ${K.accentGlow})` }} />
              {Array.from({ length: 6 }).map((_, k) => <line key={k} x1={180 + k * 110} x2={180 + k * 110} y1={1060} y2={1060 - 40 * Math.max(0, tens * 6 - k)} stroke={K.accent} strokeOpacity={0.5} strokeWidth={14} strokeLinecap="round" />)}
            </svg>
            {f >= tl && <div style={{ position: "absolute", left: 650, top: 330, ...enter(f, tl, { s: 0.3, y: 0 }) }}><Tick at={tl} size={170} color={K.ok} /></div>}
            <Burst at={dh} x={735} y={415} r={360} color={K.ok} />
            <CPill at={dh} y={1140} tone="ok" size={40}>Trả lời điều đã hứa</CPill>
          </Shake>
        ),
      },
      {
        a: vd, t: "whipR", el: (
          <>
            <In at={vd} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Ví dụ · Bài sửa lỗi</Kicker></div></In>
            {([["bug", "Nêu lỗi", nl, "warn"], ["gear", "Cách xử lý", xl, "glass"], ["shield", "Kết quả + bằng chứng", kq, "glass"]] as [string, string, number, "warn" | "glass"][]).map(([ic, lab, at, tone], k) => (
              <React.Fragment key={lab}>
                <Glass at={at - 6} x={140} y={280 + k * 300} w={800} h={210} tone={tone} on={tone === "glass" ? at : undefined} style={{ ...row, gap: 28 }}>
                  <IcoTile name={ic} size={120} on={tone === "glass"} color={tone === "warn" ? "#FFB3B3" : undefined} />
                  <span style={{ fontWeight: 800, fontSize: 48 }}>{lab}</span>
                </Glass>
                {k < 2 && <Wire at={at + 4} d={`M540 ${490 + k * 300} V ${580 + k * 300}`} dur={8} dots={1} />}
              </React.Fragment>
            ))}
            {f >= bc && <div style={{ position: "absolute", left: 800, top: 870, ...enter(f, bc, { s: 0.3, y: 0 }) }}><Tick at={bc} size={110} color={K.ok} /></div>}
            <Burst at={bc + 2} x={855} y={925} r={260} color={K.ok} />
          </>
        ),
      },
      {
        a: dg, t: "zoom", el: (
          <Shake at={cl} amp={22} dur={14}>
            <Glitch from={cl} to={cl + 24}>
              <Glass at={dg} x={110} y={330} w={860} h={420} on={dg + 4}>
                <div style={{ ...row, gap: 14, marginBottom: 26 }}><IcoTile name="brain" size={70} on /><span style={{ fontWeight: 800, fontSize: 40 }}>AI đang viết…</span></div>
                <div style={{ fontSize: 46, lineHeight: 1.45, color: K.text }}><Typed at={ct - 14} text="“Mình đã thử 12 agent trên máy và…”" cps={1.4} /></div>
              </Glass>
            </Glitch>
            <Stamp at={cl} x={540} y={900} text="CHƯA LÀM" size={120} rot={-8} />
            <Burst at={cl + 2} x={540} y={900} r={420} color={K.warn} n={22} />
            <CPill at={cl + 10} y={1120} tone="warn" size={36}>Đừng để AI viết như đã thử</CPill>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · youtube-retention ═════════════ */
export const Y4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const t0 = q("Sau khi đăng,", 0, 0);
  const du = q("dùng", 0, -3), mc = q("mốc");
  const bp = q("Bạn phải", 0, -3), ys = q("YouTube Studio"), kn = q("kết nối kênh");
  const dt = q("Một điểm tụt", 0, -3), nn = q("nguyên nhân;"), nd = q("nội dung");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={4} name="youtube-retention" repo={REPO} logo={<SkillLogo />} /> },
      {
        a: du, t: "whipL", el: (
          <>
            <In at={du} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Biểu đồ giữ chân người xem</Kicker></div></In>
            <Curve at={du + 2} x={40} y={260} dur={26} marks={[{ at: mc, cx: 200, cy: 200, label: "0:30" }, { at: mc + 6, cx: 660, cy: 318, label: "6:40" }]} />
            {[["0:30", "Mở bằng kết quả trước", mc + 10], ["6:40", "Cắt thành Short", mc + 18]].map(([tm, t, at], k) => (
              <In key={k} at={at as number} x={90} y={830 + k * 170} dx={-60} dy={0}>
                <div style={{ ...row, gap: 20, width: 900, padding: "26px 30px", boxSizing: "border-box", borderRadius: 24, background: "rgba(255,255,255,0.07)", border: `2px solid ${K.accent}`, fontFamily: FONT, color: K.text }}>
                  <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: K.accentHi }}>{tm as string}</span>
                  <Ico name="edit" size={44} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 40 }}>{t as string}</span>
                </div>
              </In>
            ))}
          </>
        ),
      },
      {
        a: bp, t: "zoom", el: (
          <>
            <PunchText at={bp + 2} y={170} text="Cần dữ liệu thật" size={92} gold />
            <Glass at={ys - 6} x={90} y={420} w={400} h={420} on={ys} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <YTLogo w={140} /><span style={{ fontWeight: 800, fontSize: 42 }}>YouTube Studio</span>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 80 }}>{[0.5, 0.8, 0.4, 0.9, 0.6].map((v, k) => <div key={k} style={{ width: 30, height: 80 * v * spr(f, ys + k * 2, 14, 120), borderRadius: 6, background: K.accent }} />)}</div>
            </Glass>
            <Glass at={kn - 6} x={590} y={420} w={400} h={420} on={kn} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="link" size={140} on={f >= kn} /><span style={{ fontWeight: 800, fontSize: 42, textAlign: "center" }}>Kết nối kênh</span>
              <Kicker size={20} color={K.muted}>youtube-connect</Kicker>
            </Glass>
            <In at={kn - 2} x={490} y={590} s={0.4}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: K.muted, width: 100, textAlign: "center" }}>hoặc</div></In>
            <Wire at={ys + 8} d="M290 850 C 290 950, 540 920, 540 1000" dur={10} dots={2} />
            <Wire at={kn + 4} d="M790 850 C 790 950, 540 920, 540 1000" dur={10} dots={2} />
            <In at={kn + 10} x={390} y={1010} s={0.5}><Glass at={0} x={0} y={0} w={300} h={120} tone="accent" style={{ ...row, justifyContent: "center", gap: 12 }}><Ico name="chart" size={46} color="#1A1306" /><span style={{ fontWeight: 800, fontSize: 36 }}>retention</span></Glass></In>
          </>
        ),
      },
      {
        a: dt, t: "zoom", el: (
          <>
            <Curve at={dt - 20} x={40} y={170} dur={2} marks={[{ at: dt + 4, cx: 640, cy: 300, label: "2:15" }]} />
            {/* kính lúp + câu hỏi nguyên nhân */}
            <In at={nn - 8} x={0} y={690} w={1080} s={1.8} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: K.warn }}>Vì sao tụt?</div></In>
            <Glass at={nd - 6} x={190} y={820} w={700} h={460} on={nd} style={{ padding: 20 }}>
              <div style={{ position: "relative", borderRadius: 18, overflow: "hidden" }}>
                <Thumb w={660} hue={200} text="Giải thích dài trước khi vào việc" k={3} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: "rgba(255,255,255,0.3)" }}><div style={{ width: "42%", height: 10, background: "#FF0000" }} /></div>
              </div>
              <div style={{ ...row, gap: 14, marginTop: 18, fontSize: 34, fontWeight: 700 }}><span style={{ fontFamily: MONO, color: K.accentHi }}>2:15</span>Xem nội dung lúc đó</div>
            </Glass>
            <Wire at={nd - 4} d="M680 485 C 960 560, 960 760, 890 840" dur={10} color={K.warn} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · youtube-comments-to-ideas ═════════════ */
const RAW: [string, number][] = [["64GB có chạy được không?", 0], ["Bản Linux thì sao?", 1], ["Máy 64GB chạy nổi không?", 0], ["Tốn bao nhiêu tiền?", 2], ["Linux có giống vậy không?", 1], ["RAM ít hơn thì sao?", 0]];
export const Y5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const t0 = q("Cuối cùng,", 0, 0);
  const nh = q("nhóm câu hỏi", 0, -3), dm = q("đếm");
  const dx = q("đề xuất", 0, -3), tr = q("trích dẫn");
  const ch = q("Chẳng hạn,", 0, -3), it = q("ít RAM"), bt = q("bài tiếp theo.");
  const kc = q("Bình luận khen", 0, -3), sp = q("spam"), kp = q("không phải");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={5} name="youtube-comments-to-ideas" repo={REPO} logo={<SkillLogo size={90} />} /> },
      {
        a: nh, t: "whipL", el: (
          <>
            {RAW.map(([t, g], k) => {
              const p = spr(f, nh + 8 + k * 2, 14, 110);
              const sx = 90 + (k % 2) * 140, sy = 200 + k * 120;
              const n = RAW.slice(0, k).filter((r) => r[1] === g).length;
              const tx = 130, ty = 450 + g * 300 + n * 74;
              return <div key={k} style={{ position: "absolute", left: sx + (tx - sx) * p, top: sy + (ty - sy) * p, scale: String(1 - 0.35 * p), transformOrigin: "0 0", ...enter(f, nh + k * 2, { x: -80, y: 0 }) }}><Bubble text={t} size={30} /></div>;
            })}
            {["RAM", "Linux", "Chi phí"].map((g, k) => {
              const cnt = RAW.filter((r) => r[1] === k).length;
              return (
                <In key={g} at={dm - 4 + k * 3} x={90} y={385 + k * 300} s={0.5}>
                  <div style={{ ...row, gap: 10, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: K.text }}>{g}<div style={{ minWidth: 56, height: 56, borderRadius: 28, background: K.accent, color: "#1A1306", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{f >= dm + k * 3 ? cnt : 0}</div></div>
                </In>
              );
            })}
          </>
        ),
      },
      {
        a: dx, t: "zoom", el: (
          <>
            <In at={dx} x={0} y={150} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={110}>5 ý tưởng</GradNum></div></In>
            {["Máy 64GB, cùng bài test", "Agent có gãy trên Linux?", "Thiết lập giúp vượt agent 9", "1 agent, 12 tab: rẻ hơn?", "Swap hay RAM gây chậm?"].map((t, k) => (
              <Glass key={t} at={dx + 4 + k * 3} x={110} y={330 + k * 165} w={860} h={140} on={k === 0 ? tr : undefined} style={{ ...row, gap: 20, padding: "0 28px" }}>
                <span style={{ fontWeight: 800, fontSize: 40, color: K.accentHi }}>#{k + 1}</span>
                <span style={{ fontWeight: 700, fontSize: 36, flex: 1 }}>{t}</span>
                <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: f >= tr ? K.accent : K.dim }}>❝</span>
              </Glass>
            ))}
            <In at={tr + 4} x={0} y={1180} w={1080}><div style={{ textAlign: "center" }}><Kicker size={22} color={K.muted}>Mỗi ý kèm bình luận làm căn cứ</Kicker></div></In>
          </>
        ),
      },
      {
        a: ch, t: "whipR", el: (
          <>
            {Array.from({ length: 6 }).map((_, k) => {
              const at = ch + 6 + k * 4;
              return <In key={k} at={at} x={90 + (k % 2) * 120} y={200 + k * 95} dx={-80} dy={0}><Bubble text={["Máy 64GB chạy được không?", "Bản ít RAM hơn chạy nổi không?", "64GB có ổn không ạ?", "RAM ít hơn thì sao?", "Mình có 64GB, chạy được chứ?", "Máy yếu hơn thử được không?"][k]} size={30} /></In>;
            })}
            <In at={it} x={720} y={780} s={2} dy={0}><GradNum size={130}><Counter at={it} dur={14} from={0} to={6} /></GradNum></In>
            <In at={it + 6} x={600} y={940} dy={0}><Kicker size={26}>người hỏi giống nhau</Kicker></In>
            <Glass at={bt - 8} x={90} y={1040} w={900} h={160} tone="accent" style={{ ...row, justifyContent: "center", gap: 18 }}><YTLogo w={80} /><span style={{ fontWeight: 800, fontSize: 40 }}>Bài tiếp theo: máy ít RAM hơn</span></Glass>
            <Burst at={bt} x={540} y={1120} r={380} />
          </>
        ),
      },
      {
        a: kc, t: "zoom", el: (
          <Shake at={kp} amp={18}>
            {([["Hay quá anh ơi!", q("khen chung"), 140], ["Video tuyệt vời 🔥", q("khen chung") + 5, 520], ["Kiếm tiền dễ tại bit.ly/…", sp, 260]] as [string, number, number][]).map(([t, at, x], k) => {
              const fall = lerp(f, kp + k * 2, kp + 16 + k * 2, 0, 1);
              return <div key={k} style={{ position: "absolute", left: x + (440 - x) * fall, top: 300 + k * 170 + (920 - 300 - k * 170) * fall * fall, scale: String(1 - 0.6 * fall), opacity: 1 - fall * 0.8, rotate: `${fall * (k % 2 ? 40 : -40)}deg`, ...enter(f, at - 4, { y: 30, s: 0.6 }) }}><Bubble text={t} tone={k === 2 ? "warn" : "glass"} size={34} /></div>;
            })}
            <div style={{ position: "absolute", left: 440, top: 930, width: 200, height: 220, ...enter(f, kp - 6, { s: 0.5 }), opacity: f < kp - 6 ? 0 : 1 }}>
              <svg width={200} height={220} viewBox="0 0 100 110"><rect x="12" y="24" width="76" height="82" rx="10" fill="none" stroke={K.muted} strokeWidth={6} /><path d="M4 22 H96 M38 22 V12 H62 V22 M34 40 V90 M50 40 V90 M66 40 V90" stroke={K.muted} strokeWidth={6} strokeLinecap="round" fill="none" /></svg>
            </div>
            <CPill at={kp + 8} y={1200} tone="warn" size={34}>Không phải nhu cầu nội dung</CPill>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Repo + kêu gọi ═════════════ */
export const Y6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const gh = q("github.com/ravsau/youtuber-skills,", 0, -6);
  const gp = q("dùng giấy phép", 0, -3), mit = q("MIT.");
  const ct = q("Có thể thêm", 0, -3), rd = q("README;");
  const vd = q("việc dùng", 0, -3), cl = q("Claude"), cp = q("chi phí riêng.");
  const bl = q("Bình luận khâu", 0, -3);
  const cs = q("chia sẻ", 0, -3);
  const td = q("theo dõi", 0, -3);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={4} x={0} y={260} w={1080} s={0.4}><div style={{ display: "flex", justifyContent: "center" }}><BrandTile path={LOGO_PATHS.github} size={220} bg="#F5F1EA" color="#0C0A07" /></div></In>
            <Burst at={10} x={540} y={370} r={320} />
            <Glass at={gh - 4} x={60} y={600} w={960} h={180} on={gh + 6} style={{ ...row, gap: 20 }}>
              <Img src={staticFile(M("avatar_ravsau.png"))} style={{ width: 100, height: 100, borderRadius: 999, border: `3px solid ${K.accent}` }} />
              <span style={{ fontFamily: MONO, fontSize: 38, color: K.text }}><Typed at={gh} text={REPO} cps={2.2} /></span>
            </Glass>
            <In at={gh + 20} x={0} y={840} w={1080}><div style={{ textAlign: "center" }}><Kicker size={26} color={K.muted}>Tác giả: Saurav · kênh CloudYeti</Kicker></div></In>
          </>
        ),
      },
      {
        a: gp, t: "zoom", el: (
          <Shake at={mit} amp={14}>
            <Stamp at={mit - 2} x={540} y={620} text="MIT" size={220} tone="accent" rot={-6} />
            <Burst at={mit} x={540} y={620} r={420} n={24} />
            <CPill at={gp + 2} y={260} tone="glass" size={40}>Giấy phép mã nguồn mở</CPill>
          </Shake>
        ),
      },
      {
        a: ct, t: "whipL", el: (
          <>
            <Glass at={ct} x={60} y={420} w={960} h={330} on={ct + 4}>
              <div style={{ ...row, gap: 12, marginBottom: 30 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 20, height: 20, borderRadius: 20, background: c }} />)}<span style={{ marginLeft: 14, fontFamily: MONO, fontSize: 26, color: K.muted }}>Theo README</span></div>
              <div style={{ fontFamily: MONO, fontSize: 36, color: K.text, lineHeight: 1.5 }}><span style={{ color: K.accentHi }}>$ </span><Typed at={ct + 4} text="npx skills add ravsau/youtuber-skills" cps={2.6} /></div>
            </Glass>
            <PunchText at={rd - 4} y={210} text="Thêm kỹ năng" size={100} gold />
          </>
        ),
      },
      {
        a: vd, t: "zoom", el: (
          <>
            <In at={cl - 4} x={0} y={280} w={1080} s={0.4}><div style={{ display: "flex", justifyContent: "center" }}><BrandTile path={LOGO_PATHS.claude} size={240} bg="#F4EFE6" color="#D97757" /></div></In>
            {[0, 1, 2, 3].map((k) => {
              const t = f - (cp - 10) - k * 3;
              if (t < 0) return null;
              const x = 540 + Math.cos(k * 1.6 + 0.3) * t * 10 - 35, y = 380 - t * 12 + t * t * 0.32;
              return <div key={k} style={{ position: "absolute", left: x, top: y, opacity: Math.max(0, 1 - t / 45) }}><Ico name="coin" size={70} color={K.accentHi} /></div>;
            })}
            <CPill at={q("điều kiện")} y={620} tone="glass" size={40}>Có điều kiện</CPill>
            <CPill at={cp - 4} y={740} tone="warn" size={40}>Chi phí riêng</CPill>
            <In at={q("dịch vụ")} x={0} y={880} w={1080}><div style={{ textAlign: "center" }}><Kicker size={26} color={K.muted}>Claude · dịch vụ liên quan</Kicker></div></In>
          </>
        ),
      },
      {
        a: bl, t: "zoom", el: (
          <>
            <Glass at={bl} x={90} y={240} w={900} h={260} on={bl + 4}>
              <div style={{ ...row, gap: 14, marginBottom: 20 }}><Ico name="chat" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Bạn đang kẹt ở khâu nào?</span></div>
            </Glass>
            <div style={{ position: "absolute", left: 60, top: 560, width: 960, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
              {STAGES.map((s, k) => <div key={s.t} style={{ ...enter(f, bl + 4 + k * 2, { y: 30, s: 0.5, damping: 10 }) }}><Pill tone={k === Math.floor(f / 10) % 5 ? "accent" : "glass"} size={30}>{s.t}</Pill></div>)}
            </div>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <In at={cs} x={440} y={560} s={0.4}><IcoTile name="share" size={200} on /></In>
            {[[150, 300], [830, 300], [150, 1000], [830, 1000]].map(([x, y], k) => (
              <React.Fragment key={k}>
                <Wire at={cs + 4 + k * 2} d={`M540 660 L ${x + 50} ${y + 50}`} dur={8} />
                <In at={cs + 8 + k * 2} x={x} y={y} s={0.3}><div style={{ width: 100, height: 100, borderRadius: 999, background: "#1C1813", border: `2px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><YTLogo w={56} /></div></In>
              </React.Fragment>
            ))}
            <PunchText at={cs + 2} y={160} text="Chia sẻ" size={110} gold />
          </>
        ),
      },
      {
        a: td, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 540 - 180, top: 300, ...enter(f, td, { s: 0.4 }) }}><YTLogo w={360} /></div>
            <Glass at={td + 4} x={290} y={720} w={500} h={150} tone={f >= td + 18 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 16 }}>
              <Ico name="bell" size={54} color={f >= td + 18 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 52 }}>{f >= td + 18 ? "Đã theo dõi" : "Theo dõi"}</span>
            </Glass>
            <Cursor at={td + 4} click={td + 18} from={[900, 1250]} to={[620, 810]} />
            <Burst at={td + 20} x={540} y={795} r={380} n={24} />
            <CPill at={td + 26} y={960} tone="glass" size={34}>Thêm quy trình thực tế</CPill>
          </>
        ),
      },
    ]} />
  );
};

export const YOUTUBER_SCENES = [Y0, Y1, Y2, Y3, Y4, Y5, Y6];
