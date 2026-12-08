// Video "3 repo làm kênh clip video ngắn" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (README từng repo, 12/2026):
//  yt-dlp/yt-dlp (Unlicense, "feature-rich command-line audio/video downloader", hỗ trợ "thousands of sites", có YouTube/Twitch)
//  ClipsAI/clipsai (MIT, thư viện Python: tìm clip qua bản chép lời, cắt, đổi khung 16:9 → 9:16 bám theo người nói)
//  gitroomhq/postiz-app (AGPL-3.0, lên lịch đăng bài: TikTok, YouTube, Instagram, X… từ một nơi).
// Logo thật: avatar GitHub của yt-dlp và ClipsAI, logo Postiz + logo Claude Code lấy từ repo postiz-app, logo nền tảng từ simple-icons.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Cursor, Glass, GithubMark, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `clipkit/media/${f}`;

const REPO: Record<string, { name: string; img: string; bg: string }> = {
  yt: { name: "yt-dlp", img: "yt_avatar.png", bg: "#262626" },
  ca: { name: "ClipsAI", img: "ca_avatar.png", bg: "#000000" },
  pz: { name: "Postiz", img: "pz_logo.png", bg: "#F5F1EA" },
};
const KEYS = ["yt", "ca", "pz"];

const RIcon: React.FC<{ k: string; size: number; glow?: boolean }> = ({ k, size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.24, overflow: "hidden", background: REPO[k].bg, boxShadow: `0 20px 50px rgba(0,0,0,0.55), 0 0 0 3px ${K.accent}${glow ? `, 0 0 50px ${K.accentGlow}` : ""}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile(M(REPO[k].img))} style={{ width: k === "pz" ? "84%" : "100%", height: k === "pz" ? "84%" : "100%", objectFit: "contain" }} />
  </div>
);

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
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

const Term: React.FC<{ at: number; x: number; y: number; w: number; h: number; title?: string; glow?: boolean; children: React.ReactNode }> = ({ at, x, y, w, h, title = "Terminal", glow, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, overflow: "hidden", background: "#0B0A09", border: `2px solid ${glow ? K.accent : K.line}`, boxShadow: glow ? `0 0 50px ${K.accentGlow}` : "0 30px 80px rgba(0,0,0,0.6)", ...enter(f, at, { y: 40, s: 0.8 }) }}>
      <div style={{ ...row, gap: 10, height: 54, padding: "0 22px", background: "#17140F", borderBottom: `1px solid ${K.line}` }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 9, background: c }} />)}
        <span style={{ marginLeft: 14, fontFamily: MONO, fontSize: 24, color: K.muted }}>{title}</span>
      </div>
      <div style={{ padding: "24px 30px", fontFamily: MONO, fontSize: 34, lineHeight: 1.5, color: K.text }}>{children}</div>
    </div>
  );
};

/** Khung "video" minh hoạ: cảnh podcast 2 người nói (vẽ bằng CSS, không phải video thật). */
const Podcast: React.FC<{ w: number; h: number; hl?: number; talk?: number }> = ({ w, h, hl = -1, talk = 0 }) => (
  <div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "linear-gradient(160deg, #2A2116, #12100D 60%, #1C2430)" }}>
    {[0, 1].map((k) => {
      const cx = w * (k ? 0.72 : 0.28);
      const bob = k === hl ? Math.sin(talk / 3) * 4 : 0;
      return (
        <React.Fragment key={k}>
          <div style={{ position: "absolute", left: cx - h * 0.13, top: h * 0.22 + bob, width: h * 0.26, height: h * 0.26, borderRadius: 999, background: k ? "#C9A27A" : "#8C6B4F" }} />
          <div style={{ position: "absolute", left: cx - h * 0.25, top: h * 0.5, width: h * 0.5, height: h * 0.6, borderRadius: `${h * 0.2}px ${h * 0.2}px 0 0`, background: k ? "#3A5A7A" : "#7A4A3A" }} />
          {k === hl && <div style={{ position: "absolute", left: cx - h * 0.05, top: h * 0.08, ...row, gap: 4 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 8, height: 10 + Math.abs(Math.sin((talk + i * 4) / 3)) * 26, borderRadius: 4, background: K.accentHi }} />)}</div>}
        </React.Fragment>
      );
    })}
    <div style={{ position: "absolute", left: w * 0.35, top: h * 0.62, width: w * 0.3, height: h * 0.08, borderRadius: 8, background: "#2B2620" }} />
  </div>
);

/** Thẻ clip dọc nhỏ. */
const Clip: React.FC<{ w: number; n?: number; glow?: boolean }> = ({ w, n, glow }) => (
  <div style={{ position: "relative", width: w, height: w * 16 / 9, borderRadius: w * 0.1, overflow: "hidden", border: `3px solid ${glow ? K.accent : "rgba(255,255,255,0.4)"}`, boxShadow: glow ? `0 0 30px ${K.accentGlow}` : "0 16px 40px rgba(0,0,0,0.5)", background: "linear-gradient(170deg, #3B2A10, #0E1C2C)" }}>
    <div style={{ position: "absolute", left: "50%", top: "30%", width: w * 0.36, height: w * 0.36, marginLeft: -w * 0.18, borderRadius: 999, background: "#C9A27A" }} />
    <div style={{ position: "absolute", left: "50%", top: "52%", width: w * 0.7, height: w * 0.9, marginLeft: -w * 0.35, borderRadius: `${w * 0.3}px ${w * 0.3}px 0 0`, background: "#3A5A7A" }} />
    {n !== undefined && <div style={{ position: "absolute", left: 8, top: 8, padding: "2px 10px", borderRadius: 8, background: K.accent, color: "#1A1306", fontFamily: MONO, fontWeight: 800, fontSize: w * 0.12 }}>#{n}</div>}
    <div style={{ position: "absolute", left: "50%", bottom: w * 0.18, marginLeft: -w * 0.13 }}><Ico name="play" size={w * 0.26} color="#FFF" /></div>
  </div>
);

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const C0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const vn = q("ngắn?"), kh = q("Khoan", 0, -3), bk = q("ba kho"), gh = q("GitHub.");
  const scroll = (f * 26) % 640;
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={vn} amp={14} dur={10}>
            {/* điện thoại lướt clip liên tục */}
            <div style={{ position: "absolute", left: 300, top: 120, width: 480, height: 900, borderRadius: 60, padding: 16, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${K.accent}`, boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 50px ${K.accentGlow}`, ...enter(f, 0, { s: 0.7, y: 80 }) }}>
              <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 46, overflow: "hidden" }}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{ position: "absolute", left: 0, top: k * 640 - scroll, width: 448 }}><Clip w={448} n={Math.floor(f / 24.6) + k + 1} /></div>
                ))}
                <div style={{ position: "absolute", right: 16, bottom: 120, display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
                  {["star", "chat", "share"].map((ic) => <Ico key={ic} name={ic} size={52} color="#FFF" />)}
                </div>
              </div>
            </div>
            <PunchText at={vn - 8} y={1060} text="Kênh clip ngắn?" size={100} gold />
          </Shake>
        ),
      },
      {
        a: kh, t: "zoom", el: (
          <Shake at={kh + 3} amp={30} dur={16}>
            <In at={kh} x={0} y={150} w={1080} s={3} dy={0}><div style={{ textAlign: "center", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 800, fontSize: 170, lineHeight: 1, color: "#FF6A6A", textShadow: "0 0 60px rgba(255,77,77,0.55)" }}>✋ KHOAN!</div></In>
            <Burst at={kh + 3} x={540} y={260} r={500} n={26} color={K.warn} />
            <In at={bk - 4} x={0} y={440} w={1080} s={2} dy={0}><div style={{ textAlign: "center", whiteSpace: "nowrap" }}><GradNum size={96}>3 kho mã nguồn mở</GradNum></div></In>
            {KEYS.map((k, i) => (
              <In key={k} at={bk + i * 4} x={110 + i * 300} y={680} s={0.3}>
                <div style={{ width: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <RIcon k={k} size={200} glow={f >= gh} />
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>{REPO[k].name}</span>
                </div>
              </In>
            ))}
            <In at={gh - 4} x={0} y={1010} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 48, color: K.text }}><GithubMark size={64} color={K.text} />trên GitHub</div></In>
            <Burst at={gh} x={540} y={790} r={460} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · yt-dlp ═════════════ */
export const C1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const tai = q("Nó tải", 0, -3), yt = q("YouTube,"), tw = q("Twitch"), hn = q("hàng nghìn"), vg = q("vài giây.");
  const dl = q("Đây là", 0, -3), nl = q("nguyên liệu"), mc = q("mọi clip");
  const prog = lerp(f, tai + 10, vg + 6, 0, 100);
  const SITES: [string, string][] = [["vimeo", "#1AB7EA"], ["soundcloud", "#FF5500"], ["reddit", "#FF4500"], ["facebook", "#0866FF"], ["x", "#FFFFFF"], ["instagram", "#FF0069"]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="yt-dlp" repo="github.com/yt-dlp/yt-dlp" logo={<RIcon k="yt" size={110} />} /> },
      {
        a: tai, t: "whipL", el: (
          <>
            <Term at={tai} x={70} y={160} w={940} h={300} title="yt-dlp" glow={prog >= 100}>
              <div><span style={{ color: K.accentHi }}>$</span> <Typed at={tai + 2} text={f >= tw ? "yt-dlp twitch.tv/videos/…" : "yt-dlp youtube.com/watch?v=…"} cps={2.2} /></div>
              <div style={{ color: K.muted, fontSize: 28 }}>[download] {prog.toFixed(1)}% of 248MiB</div>
              <div style={{ marginTop: 10, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ width: `${prog}%`, height: "100%", background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
            </Term>
            {([["youtube", "YouTube", "#FF0000", yt], ["twitch", "Twitch", "#9146FF", tw]] as [string, string, string, number][]).map(([lg, t, c, at], k) => (
              <In key={t} at={at - 4} x={150 + k * 450} y={520} s={0.3}>
                <div style={{ width: 330, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <BrandTile path={LOGO_PATHS[lg]} size={170} bg={c} color="#FFFFFF" />
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: f >= at ? K.accentHi : K.text }}>{t}</span>
                </div>
              </In>
            ))}
            {SITES.map(([lg, c], k) => (
              <In key={lg} at={hn + k * 2} x={95 + k * 150} y={820} s={0.3}><BrandTile path={LOGO_PATHS[lg]} size={120} bg="#1C1813" color={c} /></In>
            ))}
            <In at={hn + 6} x={0} y={970} w={1080} s={1.6} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}><span style={{ color: K.accentHi }}>Hàng nghìn</span> trang web</div></In>
            <CPill at={vg} y={1090} tone="ok" size={40}>⚡ Xong trong vài giây</CPill>
          </>
        ),
      },
      {
        a: dl, t: "zoom", el: (
          <>
            <In at={dl} x={290} y={200} s={0.4}>
              <div style={{ width: 500, height: 290, borderRadius: 24, overflow: "hidden", border: `3px solid ${K.accent}`, boxShadow: `0 0 50px ${K.accentGlow}` }}><Podcast w={500} h={290} /></div>
            </In>
            <In at={dl + 6} x={0} y={520} w={1080}><div style={{ ...row, justifyContent: "center", gap: 14, fontFamily: MONO, fontSize: 36, color: K.text }}><Ico name="file" size={44} color={K.accentHi} />video_goc.mp4</div></In>
            <In at={nl - 2} x={0} y={640} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={120}>Nguyên liệu thô</GradNum></div></In>
            <Burst at={nl + 2} x={540} y={710} r={420} />
            {[0, 1, 2, 3].map((k) => (
              <In key={k} at={mc + k * 3} x={170 + k * 190} y={880} s={0.3}><Clip w={150} n={k + 1} /></In>
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · ClipsAI ═════════════ */
export const C2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const nt = q("Nó tìm", 0, -3), dc = q("đáng chú"), tdc = q("tự động"), cr = q("cắt ra,");
  const dk = q("đổi khung", 0, -3), cd = q("chiều dọc");
  const scan = lerp(f, dc - 4, tdc, 0, 1);
  const HL: [number, number][] = [[0.12, 0.22], [0.44, 0.56], [0.74, 0.85]];
  const morph = spr(f, dk + 8, 16, 70);
  const W = lerp(morph, 0, 1, 900, 380), H = lerp(morph, 0, 1, 506, 676);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="ClipsAI" repo="github.com/ClipsAI/clipsai" logo={<RIcon k="ca" size={110} />} /> },
      {
        a: nt, t: "whipL", el: (
          <>
            <In at={nt} x={90} y={170} s={0.8}><div style={{ width: 900, height: 420, borderRadius: 24, overflow: "hidden", border: `2px solid ${K.line}` }}><Podcast w={900} h={420} hl={0} talk={f} /></div></In>
            <In at={nt + 4} x={90} y={810} w={900}><div style={{ ...row, justifyContent: "space-between", fontFamily: MONO, fontSize: 28, color: K.muted }}><span>00:00</span><span>Video dài · 1:42:10</span></div></In>
            <div style={{ position: "absolute", left: 90, top: 680, width: 900, height: 120, borderRadius: 16, background: "rgba(255,255,255,0.05)", border: `2px solid ${K.line}`, overflow: "hidden", opacity: f < nt + 4 ? 0 : 1 }}>
              {Array.from({ length: 90 }).map((_, i) => <div key={i} style={{ position: "absolute", left: i * 10 + 2, top: 60 - (12 + Math.abs(Math.sin(i * 1.7) * 40)) / 2, width: 6, height: 12 + Math.abs(Math.sin(i * 1.7) * 40), borderRadius: 3, background: K.muted, opacity: 0.6 }} />)}
              {HL.map(([a, b], k) => scan >= b ? <div key={k} style={{ position: "absolute", left: a * 900, top: 0, width: (b - a) * 900, height: 120, background: "rgba(212,168,67,0.28)", border: `3px solid ${K.accent}`, boxSizing: "border-box", borderRadius: 10 }} /> : null)}
              {scan > 0 && scan < 1 && <div style={{ position: "absolute", left: scan * 900, top: 0, width: 4, height: 120, background: K.accentHi, boxShadow: `0 0 20px ${K.accentHi}` }} />}
            </div>
            <CPill at={dc} y={610} tone="accent" size={34}>✦ Tìm đoạn đáng chú ý</CPill>
            {HL.map(([a, b], k) => {
              const p = spr(f, cr + k * 4, 12, 100);
              if (f < cr + k * 4) return null;
              const sx = 90 + ((a + b) / 2) * 900 - 70, tx = 260 + k * 220;
              return <div key={k} style={{ position: "absolute", left: sx + (tx - sx) * p, top: 700 + 230 * p, rotate: `${(k - 1) * 6 * p}deg` }}><Clip w={140} n={k + 1} glow /></div>;
            })}
            {f >= cr && <div style={{ position: "absolute", left: 470, top: 640, rotate: `${-20 + 40 * Math.abs(Math.sin((f - cr) / 3))}deg` }}><span style={{ fontSize: 80 }}>✂️</span></div>}
          </>
        ),
      },
      {
        a: dk, t: "zoom", el: (
          <>
            <In at={dk} x={0} y={150} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}>{morph > 0.5 ? "9 : 16 · chiều dọc" : "16 : 9 · chiều ngang"}</div></In>
            <div style={{ position: "absolute", left: 540 - W / 2, top: 280 + (676 - H) / 2, width: W, height: H, borderRadius: 26, overflow: "hidden", border: `4px solid ${morph > 0.5 ? K.accent : K.line}`, boxShadow: morph > 0.5 ? `0 0 60px ${K.accentGlow}` : "0 30px 70px rgba(0,0,0,0.6)", ...enter(f, dk, { s: 0.85 }) }}>
              <div style={{ position: "absolute", left: morph * (W / 2 - H * (900 / 506) * 0.28), top: 0 }}>
                <Podcast w={H * (900 / 506)} h={H} hl={0} talk={f} />
              </div>
            </div>
            <Burst at={cd} x={540} y={620} r={420} />
            <CPill at={cd} y={1010} tone="ok" size={38}>Tự bám theo người đang nói</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Postiz ═════════════ */
export const C3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const ll = q("lên lịch", 0, -3), tk = q("TikTok,"), ys = q("YouTube Shorts,"), re = q("Reels"), xx = q("X,");
  const tc = q("tất cả", 0, -3), bd = q("bảng điều"), dn = q("duy nhất.");
  const PL: [string, string, string, number][] = [["tiktok", "TikTok", "#000000", tk], ["youtubeshorts", "Shorts", "#FF0000", ys], ["instagram", "Reels", "#FF0069", re], ["x", "X", "#000000", xx]];
  const DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Postiz" repo="github.com/gitroomhq/postiz-app" logo={<RIcon k="pz" size={110} />} /> },
      {
        a: ll, t: "whipL", el: (
          <>
            <Glass at={ll} x={70} y={160} w={940} h={560} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ ...row, gap: 14, fontWeight: 800, fontSize: 40 }}><Ico name="calendar" size={50} color={K.accentHi} />Lịch đăng tuần này</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
                {DAYS.map((d) => <div key={d} style={{ textAlign: "center", fontFamily: MONO, fontSize: 26, color: K.muted }}>{d}</div>)}
                {DAYS.map((d, i) => {
                  const pi = [0, 1, -1, 2, -1, 3, -1][i];
                  const on = pi >= 0 && f >= PL[pi][3];
                  return (
                    <div key={d + "c"} style={{ height: 300, borderRadius: 16, background: on ? "rgba(212,168,67,0.14)" : "rgba(255,255,255,0.04)", border: `2px solid ${on ? K.accent : K.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                      {on && <div style={{ ...enter(f, PL[pi][3], { s: 0.3, y: -40 }), display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}><BrandTile path={LOGO_PATHS[PL[pi][0]]} size={84} bg={PL[pi][2]} color="#FFF" /><span style={{ fontFamily: MONO, fontSize: 22, color: K.accentHi }}>19:00</span></div>}
                    </div>
                  );
                })}
              </div>
            </Glass>
            {PL.map(([lg, t, c, at], k) => (
              <In key={t} at={at - 4} x={70 + k * 240} y={780} s={0.3}>
                <div style={{ ...row, gap: 12, width: 220, justifyContent: "center", padding: "14px 0", borderRadius: 20, background: f >= at ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.06)", border: `2px solid ${f >= at ? K.accent : K.line}` }}>
                  <Logo n={lg} size={40} color={c === "#000000" ? "#FFF" : c} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.text }}>{t}</span>
                </div>
              </In>
            ))}
          </>
        ),
      },
      {
        a: tc, t: "zoom", el: (
          <>
            <In at={tc} x={390} y={170} s={0.4}><RIcon k="pz" size={300} glow /></In>
            {PL.map(([lg, t, c], k) => {
              const ang = (k / 4) * Math.PI * 2 + Math.PI / 4;
              const x = 540 + Math.cos(ang) * 380, y = 320 + Math.sin(ang) * 260;
              return (
                <React.Fragment key={t}>
                  <Wire at={bd - 4 + k * 2} d={`M540 320 L${x} ${y}`} dur={8} dots={2} />
                  <In at={tc + 4 + k * 2} x={x - 65} y={y - 65} s={0.3}><BrandTile path={LOGO_PATHS[lg]} size={130} bg={c === "#000000" ? "#1C1813" : c} color="#FFF" /></In>
                </React.Fragment>
              );
            })}
            <In at={bd - 2} x={0} y={680} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={96}>1 bảng điều khiển</GradNum></div></In>
            <Burst at={dn} x={540} y={740} r={420} />
            <CPill at={dn} y={860} tone="ok" size={38}>Đăng tất cả từ một nơi</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Ghép thành dây chuyền ═════════════ */
const Pipe: React.FC<{ a1: number; a2: number; a3: number; flow1: number; flow2: number; y: number }> = ({ a1, a2, a3, flow1, flow2, y }) => {
  const f = useCurrentFrame();
  const X = [190, 540, 890];
  return (
    <>
      {KEYS.map((k, i) => (
        <In key={k} at={[a1, a2, a3][i]} x={X[i] - 110} y={y} s={0.3}>
          <div style={{ width: 220, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <RIcon k={k} size={180} glow={(i === 0 && f >= flow1) || (i === 1 && f >= flow1 + 10) || (i === 2 && f >= flow2 + 10)} />
            <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>{REPO[k].name}</span>
          </div>
        </In>
      ))}
      <Wire at={flow1} d={`M${X[0] + 95} ${y + 90} H ${X[1] - 95}`} dur={10} dots={3} />
      <Wire at={flow2} d={`M${X[1] + 95} ${y + 90} H ${X[2] - 95}`} dur={10} dots={3} />
      {f >= flow1 && <div style={{ position: "absolute", left: X[0] + 30 + lerp(f, flow1, flow1 + 14, 0, 300), top: y - 70, ...row, gap: 8, fontFamily: MONO, fontSize: 26, color: K.accentHi, opacity: f > flow1 + 20 ? 0.6 : 1 }}><Ico name="file" size={34} color={K.accentHi} />video</div>}
      {f >= flow2 && <div style={{ position: "absolute", left: X[1] + 30 + lerp(f, flow2, flow2 + 14, 0, 300), top: y - 80, ...row, gap: 6 }}>{[1, 2, 3].map((n) => <Clip key={n} w={34} />)}</div>}
    </>
  );
};

export const C4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const bc = q("Bỏ cả", 0, -3), tm = q("thư mục,");
  const nc = q("nhắn cho", 0, -3), cc = q("Claude Code"), dm = q("đúng một");
  const hn = q("hãy nối", 0, -3), yd = q("để yt-dlp"), vc = q("cho ClipsAI,");
  const vca = q("và ClipsAI", 0, -3), dcl = q("đưa clip"), cpz = q("cho Postiz.");
  const xo = q("Xong,", 0, -3), dc = q("dây chuyền"), tdg = q("tự động.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={300} text="Ghép lại" size={150} gold />
            <In at={8} x={0} y={520} w={1080} s={2} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>rất gọn 👇</div></In>
            <Burst at={4} x={540} y={380} r={420} />
          </>
        ),
      },
      {
        a: bc, t: "whipL", el: (
          <>
            {KEYS.map((k, i) => {
              const p = spr(f, bc + 4 + i * 5, 12, 90);
              return <div key={k} style={{ position: "absolute", left: 200 + i * 260 + (430 - (200 + i * 260)) * p, top: 180 + 420 * p, scale: String(1 - 0.5 * p), opacity: p > 0.97 ? 0 : 1 }}><RIcon k={k} size={220} /></div>;
            })}
            <In at={bc} x={340} y={560} s={0.5}>
              <div style={{ width: 400, height: 300, position: "relative" }}>
                <div style={{ position: "absolute", left: 0, top: 0, width: 170, height: 60, borderRadius: "20px 20px 0 0", background: "#B8892E" }} />
                <div style={{ position: "absolute", left: 0, top: 40, width: 400, height: 260, borderRadius: 24, background: `linear-gradient(180deg, ${K.accentHi}, ${K.accent})`, boxShadow: `0 0 60px ${K.accentGlow}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 40, color: "#1A1306" }}>clip-kenh/</div>
              </div>
            </In>
            <CPill at={tm} y={940} tone="accent" size={38}>Cả 3 vào cùng một thư mục</CPill>
          </>
        ),
      },
      {
        a: nc, t: "zoom", el: (
          <>
            <In at={nc} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><Img src={staticFile(M("cc_logo.png"))} style={{ width: 100, height: 100 }} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: K.text }}>Claude Code</span></div></In>
            <Term at={cc} x={70} y={330} w={940} h={420} title="claude · clip-kenh" glow={f >= dm + 20}>
              <div style={{ color: K.accentHi }}>&gt; <span style={{ color: K.text }}><Typed at={cc + 4} text="Nối 3 repo này lại: yt-dlp → ClipsAI → Postiz" cps={1.6} /></span></div>
            </Term>
            <CPill at={dm} y={820} tone="glass" size={38}>☝️ Đúng một câu</CPill>
          </>
        ),
      },
      {
        a: hn, t: "zoom", el: (
          <>
            <In at={hn} x={0} y={180} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>Nối chúng lại</div></In>
            <Pipe a1={yd - 6} a2={vc - 10} a3={9999} flow1={yd + 4} flow2={9999} y={420} />
          </>
        ),
      },
      {
        a: vca, t: "rise", el: (
          <>
            <In at={vca} x={0} y={180} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>Nối chúng lại</div></In>
            <Pipe a1={vca} a2={vca} a3={cpz - 8} flow1={vca} flow2={dcl} y={420} />
            <CPill at={cpz} y={760} tone="accent" size={36}>Video → Clip → Đăng bài</CPill>
          </>
        ),
      },
      {
        a: xo, t: "zoom", el: (
          <>
            <PunchText at={xo + 2} y={170} text="Xong!" size={130} gold />
            <div style={{ position: "absolute", left: 60, top: 640, width: 960, height: 26, borderRadius: 13, background: "repeating-linear-gradient(90deg, #3A342D 0 40px, #26211B 40px 80px)", backgroundPosition: `${f * 6}px 0`, opacity: f < dc - 6 ? 0 : 1 }} />
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const x = ((f - dc) * 8 + k * 190) % 1140 - 120;
              return f >= dc - 4 ? <div key={k} style={{ position: "absolute", left: x, top: 420 }}><Clip w={120} n={k + 1} glow={x > 450 && x < 650} /></div> : null;
            })}
            <In at={dc - 4} x={0} y={720} w={1080} s={2} dy={0}><div style={{ textAlign: "center", whiteSpace: "nowrap" }}><GradNum size={84}>Dây chuyền video ngắn</GradNum></div></In>
            <CPill at={tdg - 4} y={900} tone="ok" size={40}>⚙️ Gần như tự động</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Bản quyền ═════════════ */
export const C5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const cb = q("chính bạn,"), cp = q("cho phép.");
  const dv = q("Dùng video", 0, -3), xp = q("xin phép"), vp = q("vi phạm"), bg = q("bị gỡ.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={2} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="warn" size={70} color={K.accentHi} /><GradNum size={90}>Nhớ một điều</GradNum></div></In>
            <Glass at={cb - 8} x={90} y={360} w={430} h={420} on={cb} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="user" size={130} on /><span style={{ fontWeight: 800, fontSize: 38, textAlign: "center" }}>Nội dung<br />của bạn</span>
            </Glass>
            <Glass at={cp - 10} x={560} y={360} w={430} h={420} on={cp} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <div style={{ fontSize: 110, lineHeight: 1 }}>🤝</div><span style={{ fontWeight: 800, fontSize: 38, textAlign: "center" }}>Người khác<br />đã cho phép</span>
            </Glass>
            {f >= cb && <div style={{ position: "absolute", left: 440, top: 330 }}><Tick at={cb} size={80} color={K.ok} /></div>}
            {f >= cp && <div style={{ position: "absolute", left: 910, top: 330 }}><Tick at={cp} size={80} color={K.ok} /></div>}
            <CPill at={cp + 4} y={860} tone="ok" size={40}>✓ Chỉ cắt clip từ 2 nguồn này</CPill>
          </>
        ),
      },
      {
        a: dv, t: "whipL", el: (
          <Shake at={bg} amp={24} dur={16}>
            <In at={dv} x={290} y={180} s={0.5}><div style={{ position: "relative", width: 500, height: 290, borderRadius: 24, overflow: "hidden", border: `3px solid ${K.warn}` }}><Podcast w={500} h={290} /><div style={{ position: "absolute", right: 14, top: 10, fontSize: 70, fontWeight: 800, color: "#FFF", fontFamily: FONT }}>©</div></div></In>
            <In at={dv + 6} x={0} y={500} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.muted }}>Video của người khác · không xin phép</div></In>
            <XMark at={xp} x={420} y={240} size={240} />
            <Stamp at={vp} x={540} y={680} text="VI PHẠM BẢN QUYỀN" size={70} rot={-6} />
            <Glitch from={bg} to={bg + 30}>
              <Glass at={vp + 6} x={240} y={850} w={600} h={160} tone="warn" style={{ ...row, justifyContent: "center", gap: 18 }}>
                <Ico name="warn" size={60} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 50 }}>{f >= bg ? "Kênh bị gỡ" : "Kênh của bạn"}</span>
              </Glass>
            </Glitch>
            <Burst at={bg} x={540} y={930} r={400} color={K.warn} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Kêu gọi ═════════════ */
export const C6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const cd = q("chủ đề"), bl = q("Bình luận");
  const fl = q("Follow kênh", 0, -3), ai = q("AI mới,");
  const cs = q("và chia", 0, -3), vn = q("video ngắn!");
  const TOP = ["🎮 Game", "🎙️ Podcast", "📚 Giáo dục", "😂 Hài", "💰 Tài chính", "⚽ Thể thao"];
  const pick = f >= bl ? Math.floor(f / 8) % TOP.length : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={170} text="Chủ đề gì?" size={120} gold />
            {TOP.map((t, i) => (
              <In key={t} at={cd - 6 + i * 2} x={110 + (i % 2) * 440} y={400 + Math.floor(i / 2) * 150} s={0.4}>
                <div style={{ width: 420, boxSizing: "border-box", padding: "24px 0", textAlign: "center", borderRadius: 26, background: pick === i ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 800, fontSize: 42, color: K.text, scale: String(pick === i ? 1.06 : 1) }}>{t}</div>
              </In>
            ))}
            <Glass at={bl - 4} x={140} y={900} w={800} h={150} on={bl} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận cho mình biết!</span></Glass>
          </>
        ),
      },
      {
        a: fl, t: "whipL", el: (
          <>
            <PunchText at={fl + 2} y={200} text="Follow kênh" size={110} gold />
            <Glass at={fl + 2} x={240} y={480} w={600} h={160} tone={f >= fl + 16 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= fl + 16 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fl + 16 ? "Đã follow" : "Follow"}</span>
            </Glass>
            <Cursor at={fl + 2} click={fl + 16} from={[900, 1200]} to={[640, 580]} />
            <Burst at={fl + 18} x={540} y={560} r={400} n={24} />
            <CPill at={ai - 4} y={760} tone="glass" size={36}>✨ Thêm công cụ AI mới</CPill>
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
            <CPill at={vn - 20} y={760} tone="ok" size={36}>Cho người muốn làm kênh video ngắn</CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 30 }}>
              {KEYS.map((k, i) => <div key={k} style={{ opacity: f < vn - 14 + i * 3 ? 0 : 1, ...(f >= vn - 14 + i * 3 ? enter(f, vn - 14 + i * 3, { s: 0.3, y: 20 }) : {}) }}><RIcon k={k} size={130} /></div>)}
            </div>
          </>
        ),
      },
    ]} />
  );
};

export const CLIPKIT_SCENES = [C0, C1, C2, C3, C4, C5, C6];
