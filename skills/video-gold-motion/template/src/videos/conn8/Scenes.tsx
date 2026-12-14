// Video "8 connector (plugin) cho Claude & ChatGPT dành cho creator" — vàng gold, chế độ "êm" (chống nhấp nháy).
// Nguồn đã kiểm (12/2026):
//  Claude: mục "Customize" ở thanh bên trái nay là "Plugins" (gộp Skills + Connectors) — support.claude.com/articles/17740565.
//  vidIQ (MCP + app ChatGPT), TokScript (connector chép lời TikTok/Instagram/YouTube — kịch bản đọc "TalkScript"),
//  Descript, ElevenLabs (bản custom có nhạc/hình/video), Canva (áp Brand Kit), Buffer (MCP có cả gói Free),
//  Kit (MCP app.kit.com/mcp), Chatfuel (tự động trả lời bình luận/DM — qua MCP bên thứ ba như Composio).
// Logo: avatar GitHub chính thức (Buffer, Canva, Chatfuel, ElevenLabs, OpenAI) + simple-icons (Claude, Kit, YouTube, TikTok, Instagram).
// Giao diện Claude ở cảnh "menu bên trái" là MÔ PHỎNG (không quay được màn hình thật trong môi trường này).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, Glass, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `conn8/media/${f}`;

/* ───────── logo / tile ───────── */
const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);
const LTile: React.FC<{ n: string; size: number; bg: string; color?: string }> = ({ n, size, bg, color = "#FFF" }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", flexShrink: 0 }}><Logo n={n} size={size * 0.58} color={color} /></div>
);
const ImgTile: React.FC<{ src: string; size: number; round?: boolean }> = ({ src, size, round }) => (
  <div style={{ width: size, height: size, borderRadius: round ? 999 : size * 0.26, overflow: "hidden", background: "#FFF", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Img src={staticFile(M(src))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);
const WordTile: React.FC<{ t: string; size: number; bg: string; color?: string; fs?: number }> = ({ t, size, bg, color = "#FFF", fs }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", flexShrink: 0, fontFamily: FONT, fontWeight: 800, fontSize: fs ?? size * 0.26, color, letterSpacing: -1 }}>{t}</div>
);
const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 50px rgba(217,119,87,0.5), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
  </div>
);
const GptTile: React.FC<{ size: number }> = ({ size }) => <ImgTile src="lg_openai.png" size={size} />;

type Conn = { name: string; el: (s: number) => React.ReactNode; job: string };
const CONN: Conn[] = [
  { name: "vidIQ", el: (s) => <WordTile t="vidIQ" size={s} bg="#E8463A" />, job: "Soi đối thủ & xu hướng" },
  { name: "TokScript", el: (s) => <WordTile t="Tok" size={s} bg="#111" color="#25F4EE" />, job: "Chép lời video" },
  { name: "Descript", el: (s) => <WordTile t="D" size={s} bg="#3C2FD6" fs={s * 0.5} />, job: "Dựng video bằng AI" },
  { name: "ElevenLabs", el: (s) => <ImgTile src="lg_elevenlabs.png" size={s} />, job: "Giọng, nhạc, âm thanh" },
  { name: "Canva", el: (s) => <ImgTile src="lg_canva.png" size={s} />, job: "Carousel & thiết kế" },
  { name: "Buffer", el: (s) => <ImgTile src="lg_buffer.png" size={s} />, job: "Lên lịch đăng bài" },
  { name: "Kit", el: (s) => <LTile n="kit" size={s} bg="#F5F1EA" color="#111" />, job: "Email & bản tin" },
  { name: "Chatfuel", el: (s) => <ImgTile src="lg_chatfuel.png" size={s} />, job: "Trả lời bình luận/DM" },
];

/* ───────── bộ phận dùng chung ───────── */
const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.7, damping: 13 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};
const Head: React.FC<{ at: number; y?: number; icon?: React.ReactNode; children: React.ReactNode; size?: number }> = ({ at, y = 140, icon, children, size = 52 }) => (
  <In at={at} x={0} y={y} w={1080} s={0.7}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, whiteSpace: "nowrap" }}>{icon}{children}</div></In>
);
/** Ô video dọc (thumbnail giả lập). */
const VCard: React.FC<{ w: number; hue: string; label?: string; views?: string; hot?: boolean }> = ({ w, hue, label, views, hot }) => (
  <div style={{ width: w, height: w * 1.6, borderRadius: w * 0.1, overflow: "hidden", position: "relative", background: `linear-gradient(160deg, ${hue}, #121212)`, border: `2px solid ${hot ? K.accent : "rgba(255,255,255,0.15)"}`, boxShadow: hot ? `0 0 30px ${K.accentGlow}` : "0 12px 30px rgba(0,0,0,0.45)", flexShrink: 0 }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="play" size={w * 0.3} color="rgba(255,255,255,0.85)" /></div>
    {label && <div style={{ position: "absolute", left: 8, top: 8, fontFamily: FONT, fontWeight: 800, fontSize: w * 0.12, color: "#FFF" }}>{label}</div>}
    {views && <div style={{ position: "absolute", left: 8, bottom: 8, padding: "2px 8px", borderRadius: 6, background: hot ? K.accent : "rgba(0,0,0,0.6)", fontFamily: MONO, fontWeight: 800, fontSize: w * 0.1, color: hot ? "#1A1306" : "#FFF" }}>▶ {views}</div>}
  </div>
);
const HUES = ["#E8963A", "#4D7CF0", "#3FB27F", "#D9577A", "#8E6CF0", "#D4A843", "#2AB7CA", "#E35D5D"];
const PLATS = (s: number) => [<LTile key="yt" n="youtube" size={s} bg="#FF0033" />, <LTile key="ig" n="instagram" size={s} bg="#E1306C" />, <LTile key="tt" n="tiktok" size={s} bg="#111" />];

/** Khung chat AI (Claude) với câu lệnh gõ dần và dòng "đang dùng connector". */
const ChatSim: React.FC<{ at: number; y: number; prompt: string; tool: React.ReactNode; toolName: string; toolAt: number; h?: number }> = ({ at, y, prompt, tool, toolName, toolAt, h = 300 }) => {
  const f = useCurrentFrame();
  return (
    <Glass at={at} x={70} y={y} w={940} h={h} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ ...row, gap: 14, alignSelf: "flex-end", maxWidth: 760, padding: "16px 22px", borderRadius: 22, borderTopRightRadius: 6, background: "rgba(212,168,67,0.16)", border: `2px solid ${K.accent}`, fontSize: 30, fontWeight: 700 }}><Typed at={at + 2} text={prompt} cps={2.2} /></div>
      {f >= toolAt && (
        <div style={{ ...row, gap: 14, ...enter(f, toolAt, { x: -30, y: 0 }) }}>
          <ClaudeTile size={56} />
          <div style={{ ...row, gap: 12, padding: "12px 18px", borderRadius: 16, background: "rgba(255,255,255,0.07)", border: `2px solid ${K.line}`, fontSize: 26, fontWeight: 700, color: K.muted }}>
            {tool}<span>Đang dùng <span style={{ color: K.accentHi }}>{toolName}</span></span>
            <span style={{ display: "inline-block", width: 26, height: 26, borderRadius: 99, border: "4px solid rgba(255,255,255,0.15)", borderTopColor: K.accentHi, rotate: `${(f - toolAt) * 14}deg` }} />
          </div>
        </div>
      )}
    </Glass>
  );
};

/* ═════════════ 0 · Mở đầu ═════════════ */
export const C0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const cg = q("ChatGPT,"), db = q("đừng chỉ"), vb = q("viết bài.");
  const c8 = q("Có 8", 0, -3), cn = q("connector,"), pl = q("plugin,"), tv = q("thêm vào");
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={0} x={0} y={150} w={1080} s={0.6}><div style={{ ...row, justifyContent: "center", gap: 30 }}><ClaudeTile size={150} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: K.muted }}>&amp;</span>{f >= cg - 4 ? <div style={{ ...enter(f, cg - 4, { s: 0.4, y: 0 }) }}><GptTile size={150} /></div> : <div style={{ width: 150 }} />}</div></In>
            <Glass at={8} x={90} y={420} w={900} h={300} style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.5 }}>
              <div style={{ color: K.muted, fontSize: 26, fontFamily: MONO }}>Bạn dùng AI để…</div>
              <Typed at={10} text="Viết giúp mình một bài đăng Facebook về sản phẩm mới…" cps={2.6} />
            </Glass>
            <XMark at={db} x={760} y={420} size={190} />
            <PunchText at={vb - 6} y={820} text="Chỉ để viết bài?" size={96} gold />
          </>
        ),
      },
      {
        a: c8, t: "zoom", el: (
          <>
            <In at={c8} x={0} y={150} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={150} style={{ whiteSpace: "nowrap" }}><Counter at={c8} dur={12} from={0} to={8} /> connector</GradNum></div></In>
            {CONN.map((c, i) => {
              const at = c8 + 2 + i * 2;
              const col = i % 4, r = Math.floor(i / 4);
              const p = spr(f, at, 13, 110);
              const x1 = 115 + col * 225, y1 = 420 + r * 240;
              return f >= at ? <div key={c.name} style={{ position: "absolute", left: 540 - 75 + (x1 - 465) * p, top: 640 + (y1 - 640) * p, opacity: Math.min(1, p * 2), scale: String(0.4 + 0.6 * p) }}>{c.el(150)}</div> : null;
            })}
            <div style={{ position: "absolute", left: 0, top: 940, width: 1080, ...row, justifyContent: "center", gap: 20, opacity: f >= cn ? 1 : 0 }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 56, color: f >= pl ? K.muted : K.text, textDecoration: f >= pl ? "line-through" : "none" }}>Connector</span>
              {f >= pl && <><span style={{ fontSize: 56, color: K.accentHi }}>→</span><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: K.accentHi, ...enter(f, pl, { s: 0.5, y: 0 }) }}>Plugin</span></>}
            </div>
            <CPill at={tv - 2} y={1070} tone="accent" size={40}>Thêm vào ngay</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Menu bên trái (mô phỏng giao diện) ═════════════ */
const SIDE = [["edit", "Chat mới"], ["search", "Tìm kiếm"], ["chat", "Đoạn chat"], ["folder", "Dự án"], ["puzzle", "Plugins"], ["file", "Artifacts"]];
const ClaudeApp: React.FC<{ at: number; click: number; zoom: number }> = ({ at, click, zoom }) => {
  const f = useCurrentFrame();
  const z = 1 + lerp(f, zoom, zoom + 22, 0, 0.75);
  const on = f >= click;
  return (
    <div style={{ position: "absolute", left: 40, top: 150, width: 1000, height: 900, borderRadius: 26, overflow: "hidden", background: "#1F1E1B", border: "2px solid rgba(255,255,255,0.12)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", ...enter(f, at, { s: 0.9, y: 40 }) }}>
      <div style={{ position: "absolute", inset: 0, scale: String(z), transformOrigin: "12% 48%" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 300, background: "#191816", borderRight: "1px solid rgba(255,255,255,0.08)", padding: "26px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ ...row, gap: 10, marginBottom: 18 }}><ClaudeTile size={40} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#EDE7DC" }}>Claude</span></div>
          {SIDE.map(([ic, t]) => {
            const hl = t === "Plugins";
            return (
              <div key={t} style={{ ...row, gap: 12, padding: "12px 14px", borderRadius: 12, background: hl && on ? "rgba(212,168,67,0.22)" : "transparent", border: `2px solid ${hl && f >= click - 12 ? K.accent : "transparent"}`, fontFamily: FONT, fontWeight: hl ? 800 : 600, fontSize: 24, color: hl ? K.accentHi : "#CFC8BC" }}>
                <Ico name={ic} size={26} color={hl ? K.accentHi : "#9C958A"} />{t}
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 300, top: 0, right: 0, bottom: 0, padding: 36, boxSizing: "border-box" }}>
          {!on ? (
            <div style={{ marginTop: 280, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 40, color: "#EDE7DC" }}>Chào buổi sáng ✻</div>
          ) : (
            <div style={{ ...enter(f, click, { x: 40, y: 0 }) }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: "#EDE7DC" }}>Plugins</div>
              <div style={{ marginTop: 16, ...row, gap: 10, padding: "12px 16px", borderRadius: 12, background: "#2A2824", fontFamily: FONT, fontSize: 22, color: "#9C958A" }}><Ico name="search" size={24} color="#9C958A" />Tìm plugin…</div>
              <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {CONN.slice(0, 6).map((c, i) => (
                  <div key={c.name} style={{ ...row, gap: 12, padding: 12, borderRadius: 14, background: "#262420", border: "1px solid rgba(255,255,255,0.08)", ...enter(f, click + 3 + i * 2, { y: 20 }) }}>
                    {c.el(54)}<span style={{ flex: 1, fontFamily: FONT, fontWeight: 700, fontSize: 22, color: "#EDE7DC" }}>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const C1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const mn = q("menu bên");
  const ai = q("AI của", 0, -3), pv = q("phân tích video,"), dn = q("dựng nội"), db = q("đăng bài"), cs = q("chăm sóc");
  const md = q("Mình đi", 0, -3);
  const CAPS: [string, string, number, number][] = [["play", "Phân tích video", pv, 0], ["edit", "Dựng nội dung", dn, 2], ["calendar", "Đăng bài", db, 5], ["chat", "Chăm sóc người xem", cs, 7]];
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <ClaudeApp at={0} click={mn + 14} zoom={mn - 4} />
            <Cursor at={4} click={mn + 14} from={[900, 1100]} to={[190, 690]} />
            <CPill at={mn} y={1090} tone="accent" size={40}>Menu bên trái → Plugins</CPill>
            <div style={{ position: "absolute", left: 0, top: 1060, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 20, color: K.muted }}>Giao diện mô phỏng</div>
          </>
        ),
      },
      {
        a: ai, t: "zoom", el: (
          <>
            <Head at={ai} icon={<ClaudeTile size={76} glow />}>Kết nối 1 lần, AI biết thêm</Head>
            {CAPS.map(([ic, t, at, ci], i) => (
              <Glass key={t} at={at - 4} x={90} y={290 + i * 190} w={900} h={160} on={at} style={{ ...row, gap: 24 }}>
                {CONN[ci].el(96)}
                <IcoTile name={ic} size={84} on={f >= at} />
                <div style={{ flex: 1, fontWeight: 800, fontSize: 40 }}>{t}</div>
                <div style={{ padding: "10px 20px", borderRadius: 14, background: f >= at + 6 ? K.accent : "rgba(255,255,255,0.1)", color: f >= at + 6 ? "#1A1306" : K.text, fontWeight: 800, fontSize: 26 }}>{f >= at + 6 ? "Đã kết nối" : "Kết nối"}</div>
              </Glass>
            ))}
          </>
        ),
      },
      {
        a: md, t: "rise", el: (
          <>
            <PunchText at={md + 2} y={160} text="Đi qua từng cái" size={90} gold />
            <div style={{ position: "absolute", left: 90, top: 340, width: 900, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {CONN.map((c, i) => (
                <div key={c.name} style={{ ...row, gap: 14, padding: "12px 16px", borderRadius: 18, background: "rgba(255,255,255,0.06)", border: `2px solid ${K.line}`, ...enter(f, md + 3 + i, { y: 20 }) }}>
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: K.accentHi, width: 26 }}>{i + 1}</span>{c.el(64)}<span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: K.text }}>{c.name}</span>
                </div>
              ))}
            </div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · vidIQ ═════════════ */
export const C2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const nc = q("Nó cho", 0, -3), dt = q("đối thủ,"), xh = q("xu hướng,");
  const pt = q("phân tích", 0, -3), kn = q("kênh,"), vd = q("video hay"), bl = q("bình luận");
  const tr = q("trên YouTube,", 0, -3), ig = q("Instagram"), tt = q("TikTok.");
  const gn = q("Giống như", 0, -3), cm = q("con mắt");
  const RIV: [string, number, number][] = [["Kênh đối thủ A", 120, 480], ["Kênh đối thủ B", 80, 210], ["Kênh đối thủ C", 60, 95]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="vidIQ" repo="Claude · ChatGPT" plain logo={CONN[0].el(110)} /> },
      {
        a: nc, t: "zoom", el: (
          <>
            <Head at={nc} icon={CONN[0].el(76)}>Theo dõi đối thủ</Head>
            {RIV.map(([n, a0, a1], i) => {
              const v = Math.round(lerp(f, nc + 4 + i * 3, nc + 60, a0, a1));
              return (
                <Glass key={n} at={nc + 2 + i * 3} x={90} y={300 + i * 170} w={900} h={140} on={i === 0 ? xh : undefined} style={{ ...row, gap: 20 }}>
                  <div style={{ width: 80, height: 80, borderRadius: 99, background: HUES[i] }} />
                  <div style={{ flex: 1, fontWeight: 800, fontSize: 34 }}>{n}</div>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 36, color: i === 0 && f >= xh ? K.accentHi : K.text }}>{v}K ▲</div>
                </Glass>
              );
            })}
            <CPill at={dt} y={830} tone="glass" size={36}>👀 Đối thủ đăng gì, tăng ra sao</CPill>
            <CPill at={xh} y={930} tone="accent" size={40}>🔥 Nội dung đang lên xu hướng</CPill>
          </>
        ),
      },
      {
        a: pt, t: "whipL", el: (
          <>
            <Head at={pt} icon={<IcoTile name="search" size={76} on />}>Phân tích nhanh bất kỳ…</Head>
            {([["user", "Kênh", kn], ["play", "Video", vd], ["chat", "Bình luận", bl]] as [string, string, number][]).map(([ic, t, at], i) => (
              <Glass key={t} at={at - 4} x={90 + i * 310} y={320} w={280} h={360} on={at} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <IcoTile name={ic} size={100} on={f >= at} />
                <div style={{ fontWeight: 800, fontSize: 38 }}>{t}</div>
                {[0.9, 0.6, 0.75].map((w, k) => <div key={k} style={{ height: 14, width: `${lerp(f, at + k * 3, at + 12 + k * 3, 0, w) * 100}%`, borderRadius: 7, background: "rgba(212,168,67,0.5)" }} />)}
              </Glass>
            ))}
            <div style={{ position: "absolute", left: 90, top: 740, width: 900, height: 8, borderRadius: 4, background: `linear-gradient(90deg, transparent, ${K.accentHi}, transparent)`, translate: `${Math.sin((f - pt) / 8) * 300}px 0px`, opacity: 0.7 }} />
          </>
        ),
      },
      {
        a: tr, t: "zoom", el: (
          <>
            <In at={tr} x={440} y={200} s={0.5}>{CONN[0].el(200)}</In>
            {PLATS(150).map((el, i) => {
              const at = [tr + 2, ig - 2, tt - 2][i];
              const x = 110 + i * 330;
              return f >= at ? (
                <React.Fragment key={i}>
                  <Wire at={at + 2} d={`M540 400 L${x + 75} 640`} dur={8} dots={2} />
                  <div style={{ position: "absolute", left: x, top: 640, ...enter(f, at, { s: 0.4, y: 30 }) }}>{el}</div>
                </React.Fragment>
              ) : null;
            })}
            <CPill at={tt} y={880} tone="accent" size={40}>YouTube · Instagram · TikTok</CPill>
          </>
        ),
      },
      {
        a: gn, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 60, top: 160, width: 960, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, opacity: 0.85 }}>
              {Array.from({ length: 18 }).map((_, i) => {
                const hot = f >= cm + 6 && [3, 8, 14].includes(i);
                return <div key={i} style={{ ...enter(f, gn + (i % 6), { s: 0.6, y: 20 }) }}><VCard w={146} hue={HUES[i % 8]} hot={hot} views={hot ? "2.1M" : undefined} /></div>;
              })}
            </div>
            <div style={{ position: "absolute", left: 540 - 130 + Math.sin((f - gn) / 10) * 260, top: 500 + Math.cos((f - gn) / 13) * 160, width: 260, height: 260, borderRadius: 999, border: `8px solid ${K.accentHi}`, background: "rgba(212,168,67,0.12)", boxShadow: `0 0 40px ${K.accentGlow}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: f >= cm - 4 ? 1 : 0 }}><Ico name="eye" size={120} color={K.accentHi} /></div>
            <CPill at={cm} y={1110} tone="accent" size={40}>Con mắt nhìn thấu thế giới video ngắn</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · TokScript ═════════════ */
export const C3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const nl = q("Nó lấy", 0, -3), bc = q("bản chép");
  const na = q("nên AI", 0, -3), mc = q("mọi cách.");
  const kh = q("Kết hợp", 0, -3), cn = q("chính nội"), hq = q("hiệu quả,");
  const pt = q("phát triển", 0, -3), sr = q("series,"), dy = q("dạy AI"), pc = q("phong cách");
  const LINES = ["“3 lỗi khiến video của bạn", "không ai xem hết…", "Lỗi đầu tiên là mở đầu quá chậm.", "Hãy vào thẳng vấn đề trong 2 giây…”"];
  const MINE: [string, number][] = [["Video 12", 0.35], ["Video 15", 0.92], ["Video 18", 0.5], ["Video 21", 0.7]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="TokScript" repo="Chép lời TikTok · Instagram · YouTube" plain logo={CONN[1].el(110)} /> },
      {
        a: nl, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 80, top: 180, ...enter(f, nl, { s: 0.7, x: -40, y: 0 }) }}><VCard w={300} hue="#2AB7CA" label="@creator" /></div>
            <div style={{ position: "absolute", left: 80, top: 680, ...row, gap: 12 }}>{PLATS(80)}</div>
            <Wire at={nl + 6} d="M400 420 H 470" dur={6} dots={2} />
            <Glass at={nl + 4} x={480} y={180} w={520} h={560} on={bc} style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.5 }}>
              <div style={{ ...row, gap: 10, fontFamily: MONO, fontSize: 22, color: K.accentHi, marginBottom: 10 }}><Ico name="file" size={26} color={K.accentHi} />transcript.txt</div>
              {LINES.map((t, i) => f >= bc + i * 6 ? <div key={i}><Typed at={bc + i * 6} text={t} cps={2.4} caret={false} /></div> : null)}
            </Glass>
            <CPill at={bc} y={860} tone="accent" size={40}>Lấy bản chép lời của video</CPill>
          </>
        ),
      },
      {
        a: na, t: "zoom", el: (
          <>
            <Head at={na} icon={<ClaudeTile size={76} glow />}>AI phân tích nội dung</Head>
            {([["target", "Câu hook", "Nêu đúng nỗi đau trong 2 giây"], ["layers", "Cấu trúc", "Vấn đề → 3 lỗi → cách sửa"], ["star", "Lời kêu gọi", "Lưu lại để xem sau"]] as [string, string, string][]).map(([ic, t, d], i) => (
              <Glass key={t} at={na + 3 + i * 4} x={90} y={300 + i * 200} w={900} h={170} on={i === 2 ? mc : na + 6 + i * 4} style={{ ...row, gap: 22 }}>
                <IcoTile name={ic} size={96} on />
                <div><div style={{ fontWeight: 800, fontSize: 38 }}>{t}</div><div style={{ fontSize: 28, color: K.muted, fontWeight: 600 }}>{d}</div></div>
              </Glass>
            ))}
          </>
        ),
      },
      {
        a: kh, t: "whipL", el: (
          <>
            <In at={kh} x={0} y={150} w={1080} s={0.6}><div style={{ ...row, justifyContent: "center", gap: 24 }}>{CONN[0].el(110)}<span style={{ fontSize: 60, color: K.accentHi, fontWeight: 800 }}>+</span>{CONN[1].el(110)}</div></In>
            <Glass at={cn - 6} x={90} y={330} w={900} h={520} on={hq} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ fontWeight: 800, fontSize: 34 }}>Kênh của bạn</div>
              {MINE.map(([t, v], i) => {
                const best = i === 1 && f >= hq;
                return (
                  <div key={t} style={{ ...row, gap: 16 }}>
                    <span style={{ width: 160, fontWeight: 700, fontSize: 28, color: best ? K.accentHi : K.text }}>{t}</span>
                    <div style={{ flex: 1, height: 30, borderRadius: 15, background: "rgba(255,255,255,0.06)" }}><div style={{ width: `${lerp(f, cn + i * 2, cn + 14 + i * 2, 0, v) * 100}%`, height: "100%", borderRadius: 15, background: best ? `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` : "rgba(255,255,255,0.28)" }} /></div>
                    <span style={{ width: 40 }}>{best ? "🏆" : ""}</span>
                  </div>
                );
              })}
            </Glass>
            <CPill at={hq} y={900} tone="accent" size={38}>Cái gì từng hiệu quả?</CPill>
          </>
        ),
      },
      {
        a: pt, t: "zoom", el: (
          <>
            <Head at={pt} icon={<IcoTile name="layers" size={76} on />}>Phát triển series</Head>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...row, justifyContent: "center", gap: 24 }}>
              {["Tập 1", "Tập 2", "Tập 3"].map((t, i) => <div key={t} style={{ ...enter(f, sr - 6 + i * 3, { s: 0.5, y: 30 }) }}><VCard w={220} hue={HUES[i + 3]} label={t} /></div>)}
            </div>
            <Glass at={dy - 4} x={140} y={680} w={800} h={260} on={pc} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 32 }}><ClaudeTile size={50} />Phong cách của bạn</div>
              {["Câu ngắn, xưng “mình”", "Mở đầu bằng con số", "Kết bằng câu hỏi"].map((t, i) => <div key={t} style={{ ...row, gap: 10, fontSize: 28, fontWeight: 600, opacity: f >= dy + i * 4 ? 1 : 0 }}><Tick at={dy + i * 4} size={30} color={K.ok} />{t}</div>)}
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Descript ═════════════ */
export const C4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const dv = q("Dựng video", 0, -3), ht = q("hot,"), cs = q("chưa sẵn"), dd = q("rất dễ");
  const as = q("AI sẽ", 0, -3), cs2 = q("chỉnh sửa"), tc = q("tinh chỉnh");
  const WORDS = ["Xin", "chào,", "ừm,", "hôm", "nay", "à", "mình", "chia", "sẻ", "ờ", "3", "mẹo"];
  const FILL = new Set([2, 5, 9]);
  const cut = f >= cs2;
  const clipW = (i: number) => (FILL.has(i) && cut ? lerp(f, cs2 + i, cs2 + i + 8, 60, 0) : 60);
  const handle = lerp(f, tc, tc + 20, 0, -90);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Descript" repo="Dựng video bằng AI" plain logo={CONN[2].el(110)} /> },
      {
        a: dv, t: "zoom", el: (
          <>
            <Head at={dv} icon={<IcoTile name="play" size={76} on />}>Dựng video bằng AI</Head>
            <In at={ht - 2} x={0} y={290} w={1080} s={0.6}><div style={{ textAlign: "center" }}><Pill tone="warn" size={40}>🔥 Đang rất hot</Pill></div></In>
            <Glass at={cs - 4} x={90} y={420} w={900} h={360} on={dd} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 32 }}>{CONN[2].el(56)}Sửa video như sửa văn bản</div>
              <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.6 }}>
                {WORDS.map((w, i) => <span key={i} style={{ marginRight: 12, color: FILL.has(i) && f >= dd ? "#FF9A9A" : K.text, textDecoration: FILL.has(i) && f >= dd + 6 ? "line-through" : "none" }}>{w}</span>)}
              </div>
            </Glass>
            <CPill at={dd} y={830} tone="accent" size={42}>Rất dễ dùng</CPill>
          </>
        ),
      },
      {
        a: as, t: "zoom", el: (
          <>
            <Head at={as} icon={<ClaudeTile size={76} glow />}>AI chỉnh, bạn tinh chỉnh</Head>
            <div style={{ position: "absolute", left: 90, top: 320, width: 900, height: 400, borderRadius: 26, background: "rgba(255,255,255,0.04)", border: `2px solid ${K.line}`, padding: 26, boxSizing: "border-box", ...enter(f, as + 1, { s: 0.9, y: 30 }) }}>
              <div style={{ fontFamily: MONO, fontSize: 22, color: K.muted, marginBottom: 14 }}>Timeline</div>
              <div style={{ ...row, gap: 4, height: 90 }}>
                {WORDS.map((w, i) => <div key={i} style={{ width: clipW(i), height: 90, borderRadius: 10, background: FILL.has(i) ? "rgba(255,77,77,0.45)" : `linear-gradient(180deg, ${K.accentHi}, ${K.accent})`, overflow: "hidden" }} />)}
                <div style={{ width: 16, height: 110, borderRadius: 6, background: "#FFF", translate: `${handle}px 0px`, opacity: f >= tc - 4 ? 1 : 0 }} />
              </div>
              <div style={{ ...row, gap: 4, height: 60, marginTop: 18 }}>
                {Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ width: 14, height: 20 + Math.abs(Math.sin(i * 1.7 + f / 6)) * 40, borderRadius: 4, background: "rgba(255,255,255,0.25)" }} />)}
              </div>
              {cut && <div style={{ position: "absolute", left: 30, bottom: 26, ...row, gap: 10, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#7FE0A8" }}>✂ Đã cắt 3 từ thừa</div>}
            </div>
            {f >= tc - 4 && <Cursor at={tc - 4} click={tc + 2} from={[900, 1000]} to={[880, 470]} />}
            <CPill at={tc} y={800} tone="accent" size={40}>Bạn vào tinh chỉnh lúc nào cũng được</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · ElevenLabs ═════════════ */
export const C5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const nt = q("Nổi tiếng", 0, -3), gd = q("giọng đọc");
  const nc = q("nó còn", 0, -3), nh = q("nhạc,"), hu = q("hiệu ứng"), br = q("B-roll"), ha = q("hình ảnh,");
  const gc = q("giúp Claude", 0, -3), dp = q("đa phương");
  const KINDS: [string, string, number][] = [["wave", "Nhạc", nh], ["bell", "Hiệu ứng âm thanh", hu], ["play", "Video B-roll", br], ["image", "Hình ảnh", ha]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="ElevenLabs" repo="Giọng · nhạc · âm thanh · hình ảnh" plain logo={CONN[3].el(110)} /> },
      {
        a: nt, t: "zoom", el: (
          <>
            <In at={nt} x={440} y={180} s={0.5}>{CONN[3].el(200)}</In>
            <div style={{ position: "absolute", left: 90, top: 470, width: 900, height: 300, ...row, gap: 6, justifyContent: "center" }}>
              {Array.from({ length: 48 }).map((_, i) => {
                const v = 0.15 + 0.85 * Math.abs(Math.sin(i * 0.5 + (f - nt) / 3) * Math.cos(i * 0.21 + (f - nt) / 7));
                return <div key={i} style={{ width: 12, height: 300 * v * (f >= gd - 6 ? 1 : 0.2), borderRadius: 6, background: `linear-gradient(180deg, ${K.accentHi}, ${K.accent})` }} />;
              })}
            </div>
            <CPill at={gd} y={850} tone="accent" size={44}>🎙 Giọng đọc AI</CPill>
          </>
        ),
      },
      {
        a: nc, t: "zoom", el: (
          <>
            <Head at={nc}>Khi kết nối, còn tạo được…</Head>
            {KINDS.map(([ic, t, at], i) => (
              <Glass key={t} at={at - 4} x={90 + (i % 2) * 460} y={300 + Math.floor(i / 2) * 300} w={440} h={270} on={at} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
                <IcoTile name={ic} size={100} on={f >= at} />
                <div style={{ fontWeight: 800, fontSize: 34 }}>{t}</div>
                <div style={{ ...row, gap: 4, height: 40 }}>{Array.from({ length: 14 }).map((_, k) => <div key={k} style={{ width: 8, height: f >= at ? 8 + Math.abs(Math.sin(k + (f - at) / 4)) * 30 : 6, borderRadius: 4, background: f >= at ? K.accentHi : "rgba(255,255,255,0.2)" }} />)}</div>
              </Glass>
            ))}
          </>
        ),
      },
      {
        a: gc, t: "zoom", el: (
          <>
            <In at={gc} x={240} y={420} s={0.5}><ClaudeTile size={220} glow /></In>
            <In at={gc + 3} x={620} y={420} s={0.5}><GptTile size={220} /></In>
            {KINDS.map(([ic], i) => {
              const ang = (i / 4) * Math.PI * 2 + (f - gc) / 25;
              return <div key={ic} style={{ position: "absolute", left: 540 + Math.cos(ang) * 420 - 50, top: 530 + Math.sin(ang) * 330 - 50, ...enter(f, gc + 4 + i * 2, { s: 0.4, y: 0 }) }}><IcoTile name={ic} size={100} on /></div>;
            })}
            <CPill at={dp - 4} y={1000} tone="accent" size={42}>Đủ khả năng tạo nội dung đa phương tiện</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Canva ═════════════ */
const Slide: React.FC<{ i: number; w: number; brand: number; title: string }> = ({ i, w, brand, title }) => {
  // Chuyển màu bằng hai lớp hòa trộn (không đổi nền đột ngột → không chớp sáng).
  return (
    <div style={{ position: "relative", width: w, height: w * 1.25, borderRadius: 18, overflow: "hidden", background: `linear-gradient(160deg, rgba(42,33,22,${brand}), rgba(18,14,8,${brand})), linear-gradient(160deg, #8F8A82, #6F6A62)`, border: `3px solid ${brand > 0.5 ? K.accent : "#BBB"}`, padding: 18, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10, flexShrink: 0, boxShadow: "0 16px 40px rgba(0,0,0,0.45)" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: w * 0.16, color: brand > 0.5 ? K.accentHi : "#444" }}>{String(i).padStart(2, "0")}</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: w * 0.1, color: brand > 0.5 ? "#F5F1EA" : "#222", lineHeight: 1.2 }}>{title}</div>
      <div style={{ marginTop: "auto", height: 8, width: "60%", borderRadius: 4, background: brand > 0.5 ? K.accent : "#999" }} />
    </div>
  );
};
export const C6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const mv = q("Một video", 0, -3), ci = q("carousel Instagram.");
  const bc = q("Bạn chỉ", 0, -3), dk = q("dán kịch"), tc = q("tạo carousel");
  const rv = q("rồi vào", 0, -3), ms = q("màu sắc"), xf = q("xuất file"), dg = q("đăng.");
  const brand = lerp(f, ms, ms + 12, 0, 1);
  const swipe = Math.min(620 * 7, Math.max(0, f - (ci - 4)) * 9);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={5} name="Canva" repo="Carousel từ kịch bản" plain logo={CONN[4].el(110)} /> },
      {
        a: mv, t: "zoom", el: (
          <>
            <Head at={mv}>Video danh sách → carousel</Head>
            <div style={{ position: "absolute", left: 190, top: 280, width: 700, height: 830, borderRadius: 36, background: "#111", border: `3px solid ${K.line}`, overflow: "hidden", ...enter(f, mv + 2, { s: 0.85, y: 40 }) }}>
              <div style={{ ...row, gap: 12, padding: "18px 22px" }}><LTile n="instagram" size={50} bg="#E1306C" /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#FFF" }}>@kenh.cua.ban</span></div>
              <div style={{ position: "absolute", left: 50 - swipe, top: 110, ...row, gap: 20 }}>
                {CONN.map((c, i) => <Slide key={c.name} i={i + 1} w={600} brand={1} title={`${c.name}: ${c.job}`} />)}
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, ...row, justifyContent: "center", gap: 8 }}>{CONN.map((_, i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: Math.round(swipe / 620) === i ? K.accentHi : "rgba(255,255,255,0.3)" }} />)}</div>
            </div>
          </>
        ),
      },
      {
        a: bc, t: "zoom", el: (
          <>
            <ChatSim at={bc} y={150} prompt="Tạo carousel Instagram từ kịch bản này" tool={CONN[4].el(40)} toolName="Canva" toolAt={tc - 4} h={280} />
            <Glass at={dk - 4} x={90} y={470} w={420} h={260} style={{ fontSize: 22, fontFamily: MONO, color: K.muted, lineHeight: 1.5 }}>
              <div style={{ color: K.accentHi, fontWeight: 800 }}>kich-ban.txt</div>
              <div>1. vidIQ…</div><div>2. TokScript…</div><div>3. Descript…</div><div>…</div>
            </Glass>
            <div style={{ position: "absolute", left: 560, top: 470, ...row, gap: 14, flexWrap: "wrap", width: 460 }}>
              {[0, 1, 2, 3].map((i) => f >= tc + i * 4 ? <div key={i} style={{ ...enter(f, tc + i * 4, { s: 0.5, y: 20 }) }}><Slide i={i + 1} w={200} brand={0} title={CONN[i].name} /></div> : null)}
            </div>
          </>
        ),
      },
      {
        a: rv, t: "zoom", el: (
          <>
            <Head at={rv} icon={CONN[4].el(76)}>Chỉnh màu thương hiệu</Head>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...row, justifyContent: "center", gap: 16 }}>
              {[0, 1, 2, 3].map((i) => <Slide key={i} i={i + 1} w={230} brand={brand} title={CONN[i].name} />)}
            </div>
            <div style={{ position: "absolute", left: 0, top: 640, width: 1080, ...row, justifyContent: "center", gap: 18, opacity: f >= ms - 6 ? 1 : 0 }}>
              {["#D4A843", "#F6E2AA", "#1A1306", "#F5F1EA"].map((c) => <div key={c} style={{ width: 80, height: 80, borderRadius: 99, background: c, border: "3px solid rgba(255,255,255,0.3)" }} />)}
            </div>
            <Glass at={xf - 4} x={240} y={790} w={600} h={130} tone={f >= dg ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 16 }}>
              <Ico name={f >= dg ? "share" : "download"} size={50} color={f >= dg ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 40 }}>{f >= dg ? "Đã đăng!" : "Xuất file"}</span>
            </Glass>
            <Cursor at={xf - 4} click={dg} from={[900, 1150]} to={[600, 860]} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Buffer ═════════════ */
export const C7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const nc = q("Nó cho", 0, -3), ll = q("lên lịch"), db = q("đăng bài");
  const ql = q("quản lý", 0, -3), mt = q("một tài");
  const cl = q("Cách lên", 0, -3), kg = q("khung giờ"), dn = q("đổ nội");
  const lc = q("Lại còn", 0, -3), mp = q("miễn phí");
  const DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const SLOTS = ["09:00", "12:30", "19:00"];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={6} name="Buffer" repo="Lên lịch & đăng bài" plain logo={CONN[5].el(110)} /> },
      {
        a: nc, t: "zoom", el: (
          <>
            <Head at={nc} icon={CONN[5].el(76)}>AI lên lịch đăng bài</Head>
            <div style={{ position: "absolute", left: 70, top: 300, width: 940, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
              {DAYS.map((d, i) => {
                const at = ll + i * 3;
                return (
                  <div key={d} style={{ height: 420, borderRadius: 18, background: "rgba(255,255,255,0.04)", border: `2px solid ${K.line}`, padding: 8, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 26, color: K.muted }}>{d}</div>
                    {f >= at && <div style={{ height: 120, borderRadius: 12, background: `linear-gradient(160deg, ${HUES[i]}, #1A1A1A)`, border: `2px solid ${f >= db ? K.accent : "transparent"}`, ...enter(f, at, { y: -80, s: 0.8 }) }} />}
                  </div>
                );
              })}
            </div>
            <CPill at={db} y={780} tone="accent" size={40}>Tự đăng lên mạng xã hội</CPill>
          </>
        ),
      },
      {
        a: ql, t: "zoom", el: (
          <>
            <In at={ql} x={440} y={230} s={0.5}>{CONN[5].el(200)}</In>
            {[...PLATS(120), <LTile key="fb" n="facebook" size={120} bg="#0866FF" />].map((el, i) => {
              const x = 90 + i * 240;
              return (
                <React.Fragment key={i}>
                  <Wire at={ql + 4 + i * 2} d={`M540 440 L${x + 60} 640`} dur={8} dots={1} />
                  <div style={{ position: "absolute", left: x, top: 640, ...enter(f, ql + 4 + i * 2, { s: 0.4, y: 20 }) }}>{el}</div>
                </React.Fragment>
              );
            })}
            <CPill at={mt - 2} y={860} tone="accent" size={40}>Nhiều kênh, một tài khoản</CPill>
          </>
        ),
      },
      {
        a: cl, t: "zoom", el: (
          <>
            <Head at={cl} icon={<IcoTile name="calendar" size={76} on />}>Khung giờ định sẵn</Head>
            {SLOTS.map((s, i) => {
              const fill = f >= dn + i * 5;
              return (
                <Glass key={s} at={kg - 4 + i * 2} x={90} y={300 + i * 190} w={900} h={160} on={fill ? dn + i * 5 : undefined} style={{ ...row, gap: 24 }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 46, color: K.accentHi, width: 170 }}>{s}</div>
                  {fill ? <div style={{ flex: 1, ...row, gap: 16, ...enter(f, dn + i * 5, { x: 200, y: 0 }) }}><div style={{ width: 90, height: 90, borderRadius: 14, background: HUES[i + 2] }} /><span style={{ fontWeight: 800, fontSize: 32 }}>Bài {i + 1} · sẵn sàng</span></div> : <div style={{ flex: 1, height: 90, borderRadius: 14, border: "3px dashed rgba(255,255,255,0.2)" }} />}
                </Glass>
              );
            })}
            <CPill at={dn} y={900} tone="glass" size={36}>Bạn chỉ việc đổ nội dung vào</CPill>
          </>
        ),
      },
      {
        a: lc, t: "zoom", el: (
          <>
            <In at={lc} x={440} y={250} s={0.5}>{CONN[5].el(200)}</In>
            <Stamp at={mp} x={540} y={620} text="GÓI MIỄN PHÍ" size={96} rot={-5} tone="accent" />
            <CPill at={mp + 8} y={780} tone="ok" size={40}>Dùng khá ổn</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 8 · Kit ═════════════ */
export const C8: React.FC<SceneProps> = ({ end }) => {
  const q = cues(8);
  const f = useCurrentFrame();
  const cp = q("cho phép", 0, -3), n10 = q("10.000"), mp = q("miễn phí.");
  const nk = q("Nó kết", 0, -3), bt = q("bản tin,");
  const td = q("tự động", 0, -3), ce = q("chuỗi email");
  const ls = q("Làm sáng", 0, -3), tt = q("thu thập");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={7} name="Kit" repo="Email & bản tin cho creator" plain logo={CONN[6].el(110)} /> },
      {
        a: cp, t: "zoom", el: (
          <>
            <Head at={cp} icon={CONN[6].el(76)}>Danh sách email</Head>
            {Array.from({ length: 14 }).map((_, i) => {
              const at = cp + i * 2;
              const t = Math.max(0, f - at);
              return f >= at ? <div key={i} style={{ position: "absolute", left: 140 + ((i * 197) % 760), top: 260 + Math.min(1, t / 20) * 380, opacity: Math.max(0, 1 - t / 26) }}><Ico name="mail" size={60} color={K.accentHi} /></div> : null;
            })}
            <In at={n10 - 8} x={0} y={660} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={170} style={{ whiteSpace: "nowrap" }}><Counter at={n10 - 8} dur={14} from={0} to={10000} fmt={(n) => Math.round(n).toLocaleString("vi-VN")} /></GradNum></div></In>
            <CPill at={mp - 2} y={900} tone="ok" size={42}>email ở gói miễn phí</CPill>
          </>
        ),
      },
      {
        a: nk, t: "zoom", el: (
          <>
            <ChatSim at={nk} y={150} prompt="Viết bản tin tuần này từ 3 video mới nhất" tool={CONN[6].el(40)} toolName="Kit" toolAt={nk + 22} h={280} />
            <Glass at={bt - 6} x={190} y={480} w={700} h={420} on={bt} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 30 }}><Ico name="mail" size={36} color={K.accentHi} />Bản tin #24</div>
              {[0.95, 0.8, 0.88, 0.6, 0.72].map((w, i) => <div key={i} style={{ height: 18, width: `${lerp(f, bt + i * 3, bt + 10 + i * 3, 0, w) * 100}%`, borderRadius: 9, background: "rgba(255,255,255,0.2)" }} />)}
              <div style={{ marginTop: "auto", alignSelf: "flex-start", padding: "10px 22px", borderRadius: 12, background: K.accent, color: "#1A1306", fontWeight: 800, fontSize: 26, opacity: f >= bt + 18 ? 1 : 0 }}>Gửi cho 10.000 người</div>
            </Glass>
          </>
        ),
      },
      {
        a: td, t: "zoom", el: (
          <>
            <Head at={td} icon={<IcoTile name="loop" size={76} on />}>Chuỗi email tự động</Head>
            {["Đăng ký", "Email 1: Chào mừng", "Email 2: Video hay nhất", "Email 3: Ưu đãi"].map((t, i) => (
              <React.Fragment key={t}>
                <Glass at={td + 2 + i * 4} x={190} y={290 + i * 190} w={700} h={130} on={ce + i * 3} style={{ ...row, gap: 18 }}>
                  <IcoTile name={i === 0 ? "user" : "mail"} size={76} on={f >= ce + i * 3} /><span style={{ fontWeight: 800, fontSize: 34 }}>{t}</span>
                </Glass>
                {i < 3 && <Wire at={td + 6 + i * 4} d={`M540 ${420 + i * 190} V ${480 + i * 190}`} dur={6} dots={1} />}
              </React.Fragment>
            ))}
          </>
        ),
      },
      {
        a: ls, t: "zoom", el: (
          <>
            <Head at={ls}>Thu email của người xem</Head>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...row, justifyContent: "center", gap: 14 }}>
              {Array.from({ length: 7 }).map((_, i) => <div key={i} style={{ width: 90, height: 90, borderRadius: 99, background: HUES[i], display: "flex", alignItems: "center", justifyContent: "center", ...enter(f, ls + i, { s: 0.4, y: 0 }) }}><Ico name="user" size={50} color="#FFF" /></div>)}
            </div>
            <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: 410 }}>
              <path d="M140 20 L940 20 L640 300 L440 300 Z" fill="rgba(212,168,67,0.14)" stroke={K.accent} strokeWidth={3} />
            </svg>
            {Array.from({ length: 6 }).map((_, i) => {
              const t = ((f - tt + i * 7) % 36 + 36) % 36;
              return f >= tt ? <div key={i} style={{ position: "absolute", left: 540 - 30 + Math.sin(i * 2) * (1 - t / 36) * 300, top: 440 + (t / 36) * 330, opacity: 1 - t / 40 }}><Ico name="mail" size={60} color={K.accentHi} /></div> : null;
            })}
            <In at={tt + 6} x={390} y={760} s={0.5}>{CONN[6].el(300 / 1.5)}</In>
            <CPill at={tt} y={1000} tone="accent" size={40}>Danh sách email = tài sản của bạn</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 9 · Chatfuel ═════════════ */
export const C9: React.FC<SceneProps> = ({ end }) => {
  const q = cues(9);
  const f = useCurrentFrame();
  const nt = q("Nó tự", 0, -3), bl = q("bình luận"), hp = q("hộp thư");
  const hn = q("Hay nhất", 0, -3), kc = q("không cần"), td = q("tạo tự");
  const va = q("Vì AI", 0, -3), nd = q("nội dung");
  const nl = q("nó làm", 0, -3), vg = q("vài giây");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={8} name="Chatfuel" repo="Tự trả lời bình luận & tin nhắn" plain logo={CONN[7].el(110)} /> },
      {
        a: nt, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 70, top: 160, ...enter(f, nt, { s: 0.8, x: -40, y: 0 }) }}><VCard w={330} hue="#D9577A" label="Bài mới" /></div>
            <Glass at={bl - 6} x={440} y={180} w={570} h={160} style={{ ...row, gap: 14 }}>
              <div style={{ width: 60, height: 60, borderRadius: 99, background: HUES[1] }} /><div style={{ fontSize: 28, fontWeight: 700 }}>“Cho mình xin link với!”</div>
            </Glass>
            <Wire at={bl + 2} d="M720 350 V 420" dur={6} dots={2} />
            <Glass at={bl + 6} x={440} y={430} w={570} h={200} on={bl + 10} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ ...row, gap: 10, fontSize: 24, color: K.muted, fontWeight: 700 }}>{CONN[7].el(40)}Tin nhắn tự động</div>
              <div style={{ fontSize: 28, fontWeight: 700 }}><Typed at={bl + 10} text="Chào bạn! Link đây nhé 👉" cps={2} /></div>
            </Glass>
            <Glass at={hp - 6} x={70} y={720} w={940} h={300} on={hp} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 30 }}><Ico name="inbox" size={36} color={K.accentHi} />Hộp thư</div>
              {["Minh: Cảm ơn bạn!", "Lan: Có bản đầy đủ không?", "Huy: Đã nhận link ✓"].map((t, i) => <div key={t} style={{ ...row, gap: 12, fontSize: 26, fontWeight: 600, opacity: f >= hp + i * 4 ? 1 : 0 }}><div style={{ width: 36, height: 36, borderRadius: 99, background: HUES[i + 3] }} />{t}</div>)}
            </Glass>
          </>
        ),
      },
      {
        a: hn, t: "zoom", el: (
          <>
            <Glass at={hn + 1} x={240} y={160} w={600} h={150} tone={f >= kc + 4 ? "warn" : "glass"} style={{ ...row, justifyContent: "center", gap: 16 }}>
              {CONN[7].el(70)}<span style={{ fontWeight: 800, fontSize: 32 }}>chatfuel.com/dashboard</span>
            </Glass>
            <XMark at={kc + 4} x={460} y={160} size={150} />
            <ChatSim at={td - 6} y={400} prompt="Ai bình luận “link” thì gửi tin nhắn kèm link video" tool={CONN[7].el(40)} toolName="Chatfuel" toolAt={td + 10} h={330} />
            <CPill at={td + 2} y={800} tone="accent" size={40}>Tạo tự động hóa ngay trong Claude / ChatGPT</CPill>
          </>
        ),
      },
      {
        a: va, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 120, top: 220, ...enter(f, va, { s: 0.7, x: -40, y: 0 }) }}><VCard w={300} hue="#4D7CF0" label="Video của bạn" /></div>
            <Wire at={va + 6} d="M450 460 C 560 460, 620 460, 700 460" dur={8} dots={3} />
            <In at={va + 8} x={700} y={350} s={0.5}><ClaudeTile size={220} glow={f >= nd} /></In>
            <CPill at={nd} y={840} tone="accent" size={40}>AI đã biết nội dung video</CPill>
          </>
        ),
      },
      {
        a: nl, t: "zoom", el: (
          <>
            <Head at={nl} icon={<IcoTile name="rec" size={76} on />}>Đăng xong là chạy</Head>
            <In at={nl + 1} x={0} y={320} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={230} style={{ whiteSpace: "nowrap" }}><Counter at={nl + 2} dur={vg - nl + 4} from={0} to={3} fmt={(n) => n.toFixed(1)} />s</GradNum></div></In>
            <Glass at={vg - 4} x={240} y={680} w={600} h={140} tone={f >= vg + 6 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 16 }}>
              <Tick at={vg + 6} size={50} color={f >= vg + 6 ? "#1A1306" : K.ok} /><span style={{ fontWeight: 800, fontSize: 40 }}>Tự động hóa sẵn sàng</span>
            </Glass>
            <Burst at={vg + 6} x={540} y={750} r={360} n={18} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 10 · Kêu gọi ═════════════ */
export const C10: React.FC<SceneProps> = ({ end }) => {
  const q = cues(10);
  const f = useCurrentFrame();
  const bl = q("Bình luận"), nh = q("nhé.");
  const fo = q("Follow", 0, -3), cd = q("cách dùng");
  const cs = q("và chia", 0, -3), cr = q("creator.");
  const pick = f >= nh ? 4 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={140} text="Connector nào hữu ích nhất?" size={60} gold />
            <div style={{ position: "absolute", left: 90, top: 290, width: 900, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {CONN.map((c, i) => (
                <div key={c.name} style={{ ...row, gap: 14, padding: "12px 16px", borderRadius: 18, background: pick === i ? "rgba(212,168,67,0.2)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}`, opacity: pick >= 0 && pick !== i ? 0.5 : 1, ...enter(f, 4 + i, { y: 20 }) }}>
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: K.accentHi, width: 26 }}>{i + 1}</span>{c.el(64)}<span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: K.text }}>{c.name}</span>
                </div>
              ))}
            </div>
            <Glass at={bl - 4} x={190} y={860} w={700} h={140} on={nh} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận: <span style={{ color: K.accentHi }}>{f >= nh ? "“Canva!”" : "…"}</span></span></Glass>
          </>
        ),
      },
      {
        a: fo, t: "zoom", el: (
          <>
            <PunchText at={fo + 2} y={200} text="Follow kênh" size={110} gold />
            <Glass at={fo + 2} x={240} y={480} w={600} h={160} tone={f >= fo + 14 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= fo + 14 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fo + 14 ? "Đã follow" : "Follow"}</span>
            </Glass>
            <Cursor at={fo + 2} click={fo + 14} from={[900, 1200]} to={[640, 580]} />
            <Burst at={fo + 16} x={540} y={560} r={380} n={20} />
            <CPill at={cd - 2} y={760} tone="glass" size={36}>💡 Cách dùng AI cho người làm nội dung</CPill>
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
            <CPill at={cs + 20} y={760} tone="ok" size={36}>Cho người bạn đang làm creator</CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 14 }}>
              {CONN.map((c, i) => <div key={c.name} style={{ opacity: f < cr - 16 + i ? 0 : 1, ...(f >= cr - 16 + i ? enter(f, cr - 16 + i, { s: 0.5, y: 20 }) : {}) }}>{c.el(100)}</div>)}
            </div>
          </>
        ),
      },
    ]} />
  );
};

export const CONN8_SCENES = [C0, C1, C2, C3, C4, C5, C6, C7, C8, C9, C10];
