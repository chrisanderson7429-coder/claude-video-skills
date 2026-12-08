// Video "6 AI agent mã nguồn mở chạy trên máy" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (README + docs từng repo, 12/2026):
//  openclaw/openclaw (MIT, ~396K sao, kênh Telegram/Discord/WhatsApp…, skills + plugins)
//  NousResearch/hermes-agent (MIT, "closed learning loop": tự tạo skill sau việc khó, skill tự cải thiện khi dùng)
//  milind-soni/OpenMausBot (Apache-2.0, "Also known as MausBot", app desktop, đội bot, có "room's lead", chạy local-first)
//  zeroclaw-labs/zeroclaw (Apache-2.0, một file Rust, mục tiêu "<5 MB RAM") · nanocoai/nanoclaw (MIT, mỗi agent trong container riêng)
//  aaif-goose/goose (Apache-2.0, do Block khởi xướng, app desktop + MCP) · deepseek-ai/deepseek-harness (MIT, "Everything is a Plugin", hẹn giờ)
//  ollama/ollama (MIT, chạy Qwen, DeepSeek, Llama… trên máy).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `aiagents/media/${f}`;

type Tool = { name: string; img?: string; path?: string; bg?: string };
const T: Record<string, Tool> = {
  oc: { name: "OpenClaw", img: "oc_icon.png" },
  he: { name: "Hermes Agent", img: "he_logo.png", bg: "#0C0A07" },
  mb: { name: "MausBot", img: "mb_icon.png" },
  zc: { name: "ZeroClaw", img: "zc_icon.png" },
  nc: { name: "NanoClaw", img: "nc_icon.png" },
  gs: { name: "Goose", img: "gs_icon.png" },
  dsh: { name: "DeepSeek Harness", img: "dsh_icon.png" },
  ol: { name: "Ollama", path: LOGO_PATHS.ollama },
};
const ALL = ["oc", "he", "mb", "zc", "nc", "gs", "dsh", "ol"];

const AppIcon: React.FC<{ k: string; size: number; glow?: boolean }> = ({ k, size, glow }) => {
  const t = T[k];
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.24, overflow: "hidden", background: t.bg ?? "#FFFFFF", boxShadow: `0 20px 50px rgba(0,0,0,0.55), 0 0 0 3px ${K.accent}${glow ? `, 0 0 50px ${K.accentGlow}` : ""}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {t.img ? <Img src={staticFile(M(t.img))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24"><path d={t.path} fill="#111" /></svg>}
    </div>
  );
};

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

const Chip: React.FC<{ ic?: string; logo?: string; logoColor?: string; t: string; on?: boolean; warn?: boolean; size?: number; w?: number }> = ({ ic, logo, logoColor, t, on, warn, size = 38, w }) => (
  <div style={{ ...row, gap: 16, width: w, boxSizing: "border-box", justifyContent: w ? "center" : undefined, padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.7, whiteSpace: "nowrap", background: warn ? "rgba(255,77,77,0.14)" : on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${warn ? K.warn : on ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, boxShadow: on ? `0 0 34px ${K.accentGlow}` : "0 16px 40px rgba(0,0,0,0.45)" }}>
    {logo ? <Logo n={logo} size={size * 1.15} color={logoColor ?? (on ? K.accentHi : K.text)} /> : ic ? <Ico name={ic} size={size * 1.2} color={warn ? "#FFB3B3" : on ? K.accentHi : K.muted} /> : null}
    {t}
  </div>
);

/** Bong bóng chat (vẽ minh hoạ). */
const Bubble: React.FC<{ at: number; me?: boolean; children: React.ReactNode; w?: number }> = ({ at, me, children, w = 560 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", ...enter(f, at, { y: 30, s: 0.7, damping: 12 }) }}>
      <div style={{ maxWidth: w, padding: "20px 26px", borderRadius: 28, borderBottomRightRadius: me ? 8 : 28, borderBottomLeftRadius: me ? 28 : 8, background: me ? K.accent : "rgba(255,255,255,0.09)", color: me ? "#1A1306" : K.text, border: me ? "none" : `2px solid ${K.line}`, fontFamily: FONT, fontWeight: 700, fontSize: 36, lineHeight: 1.3 }}>{children}</div>
    </div>
  );
};

/** Laptop đơn giản (vẽ bằng CSS). */
const Laptop: React.FC<{ w: number; children?: React.ReactNode; glow?: boolean }> = ({ w, children, glow }) => (
  <div style={{ width: w }}>
    <div style={{ position: "relative", width: w, height: w * 0.62, borderRadius: 22, padding: 14, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${glow ? K.accent : K.line}`, boxShadow: glow ? `0 0 50px ${K.accentGlow}` : "0 30px 70px rgba(0,0,0,0.55)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 10, overflow: "hidden", background: "#1A1715", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
    </div>
    <div style={{ width: w * 1.12, marginLeft: -w * 0.06, height: 22, borderRadius: "0 0 18px 18px", background: "linear-gradient(180deg, #3A342D, #1E1A16)" }} />
  </div>
);

/** Cửa sổ terminal tối. */
const Term: React.FC<{ at: number; x: number; y: number; w: number; h: number; title?: string; children: React.ReactNode }> = ({ at, x, y, w, h, title = "Terminal", children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, overflow: "hidden", background: "#0B0A09", border: `2px solid ${K.line}`, boxShadow: "0 30px 80px rgba(0,0,0,0.6)", ...enter(f, at, { y: 40, s: 0.8 }) }}>
      <div style={{ ...row, gap: 10, height: 54, padding: "0 22px", background: "#17140F", borderBottom: `1px solid ${K.line}` }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 9, background: c }} />)}
        <span style={{ marginLeft: 14, fontFamily: MONO, fontSize: 24, color: K.muted }}>{title}</span>
      </div>
      <div style={{ padding: "26px 30px", fontFamily: MONO, fontSize: 36, lineHeight: 1.5, color: K.text }}>{children}</div>
    </div>
  );
};

const IconRow: React.FC<{ at: number; keys: string[]; y: number; size: number; gap?: number; step?: number; labels?: boolean; dim?: (k: string) => boolean }> = ({ at, keys, y, size, gap = 24, step = 3, labels, dim }) => {
  const f = useCurrentFrame();
  const w = keys.length * size + (keys.length - 1) * gap;
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, ...row, gap, alignItems: "flex-start" }}>
      {keys.map((k, i) => (
        <div key={k} style={{ width: size, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: f < at + i * step ? 0 : dim?.(k) ? 0.35 : 1, ...(f >= at + i * step ? enter(f, at + i * step, { s: 0.3, y: 30 }) : {}) }}>
          <AppIcon k={k} size={size} />
          {labels && <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: Math.max(18, size * 0.17), color: K.text, whiteSpace: "nowrap" }}>{T[k].name.replace(" Agent", "").replace("DeepSeek Harness", "DSH")}</span>}
        </div>
      ))}
    </div>
  );
};

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const G0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const mp = q("miễn phí"), tw = q("trên web", 0, -3), vl = q("vài lượt"), het = q("hết?");
  const vt = q("Vậy thì", 0, -3), sc = q("sáu công cụ"), mn = q("mã nguồn"), tv = q("tải về"), ct = q("chạy thẳng");
  // đếm lượt thử 3 → 0, mỗi lần giảm thì rung + chớp đỏ
  const drops = [0, 1, 2].map((k) => Math.round(vl - 2 + (k * (het - vl + 2)) / 2));
  const left = 3 - drops.filter((d) => f >= d).length;
  const flash = f >= het ? Math.max(0, 1 - (f - het) / 10) : 0;
  const zoomIn = 1 + 0.35 * (1 - spr(f, 0, 14, 70));
  // 8 logo nổ ra từ tâm rồi hút vào laptop
  const out = spr(f, sc - 2, 12, 90), into = spr(f, tv, 14, 80);
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={mp} amp={26} dur={14}>
            <div style={{ position: "absolute", inset: 0, scale: String(zoomIn) }}>
              <Burst at={1} x={540} y={420} r={420} n={22} />
              <In at={0} x={0} y={330} w={1080} s={1.8} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 120, color: K.text, letterSpacing: -2 }}>AI Agent</div></In>
              {f < mp - 3 && <div style={{ position: "absolute", left: 0, top: 500, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 170, whiteSpace: "nowrap", color: "transparent", WebkitTextStroke: `3px ${K.accent}`, opacity: 0.35 + 0.25 * Math.sin(f / 3) }}>“MIỄN PHÍ”</div>}
              {[0, 1, 2, 3, 4, 5].map((k) => {
                const t = (f * 9 + k * 180) % 1080;
                return f < mp ? <div key={k} style={{ position: "absolute", left: t - 60, top: 760 + (k % 3) * 70, opacity: 0.5, fontFamily: MONO, fontSize: 30, color: K.muted, whiteSpace: "nowrap" }}>{["Free trial", "3 lượt", "Đăng nhập", "Nâng cấp", "Free", "Pro $20"][k]}</div> : null;
              })}
              <Glitch from={mp} to={mp + 30}>
                <In at={mp - 3} x={0} y={500} w={1080} s={3} dy={0}><div style={{ textAlign: "center", whiteSpace: "nowrap" }}><GradNum size={170}>“MIỄN PHÍ”</GradNum></div></In>
              </Glitch>
              <Burst at={mp} x={540} y={620} r={520} n={26} />
              <In at={mp + 6} x={0} y={790} w={1080}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: MONO, fontSize: 40, color: K.muted }}><Ico name="link" size={44} color={K.muted} />trên web…</div></In>
            </div>
          </Shake>
        ),
      },
      {
        a: tw, t: "whipL", el: (
          <>
            <Shake at={het} amp={30} dur={18}>
              {[-1, 0, 1].map((k) => (
                <div key={k} style={{ position: "absolute", left: 270, top: 130 + (k + 1) * 75, scale: String(0.9 + (k + 1) * 0.05), opacity: k === 1 ? 1 : 0.55 + (k + 1) * 0.15, zIndex: k + 2, ...enter(f, tw + (k + 1) * 3, { s: 0.6, y: -120 }) }}>
                  <Glass at={tw} x={0} y={0} w={540} h={200} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ ...row, gap: 12, fontFamily: MONO, fontSize: 22, color: K.muted }}><Ico name="link" size={28} color={K.muted} />{["chat-agent.ai", "free-agent.web", "agent-x.app"][k + 1]}</div>
                    <div style={{ ...row, gap: 14 }}><IcoTile name="brain" size={70} on /><span style={{ fontWeight: 800, fontSize: 38 }}>AI Agent <span style={{ color: K.accentHi }}>Free</span></span></div>
                  </Glass>
                </div>
              ))}
              <In at={tw + 4} x={0} y={560} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 48, color: K.muted }}>Lượt thử còn lại</div></In>
              <div style={{ position: "absolute", left: 0, top: 640, width: 1080, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 360, lineHeight: 1, color: left === 0 ? "#FF5A5A" : K.accentHi, textShadow: `0 0 60px ${left === 0 ? "rgba(255,77,77,0.6)" : K.accentGlow}`, scale: String(1 + 0.25 * drops.reduce((m, d) => (f >= d && f < d + 6 ? 1 - (f - d) / 6 : m), 0)), opacity: f < tw + 4 ? 0 : 1 }}>{left}</div>
              <Stamp at={het} x={540} y={1110} text="HẾT LƯỢT" size={120} rot={-7} />
              <Burst at={het} x={540} y={820} r={480} color={K.warn} n={26} />
            </Shake>
            <div style={{ position: "absolute", inset: 0, background: "#FF3030", opacity: flash * 0.35, pointerEvents: "none" }} />
          </>
        ),
      },
      {
        a: vt, t: "zoom", el: (
          <Shake at={sc} amp={22} dur={12}>
            <In at={vt} x={0} y={110} w={1080} s={2.4} dy={0}><div style={{ textAlign: "center" }}><GradNum size={140}>{f >= sc ? "6 công cụ" : "Vậy thì…"}</GradNum></div></In>
            <div style={{ position: "absolute", left: 0, top: 360, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 520, lineHeight: 1, color: "transparent", WebkitTextStroke: `4px ${K.accent}`, opacity: f >= sc ? 0.5 * (1 - into) : 0, scale: String(0.6 + 0.6 * spr(f, sc, 12, 90)) }}>6</div>
            <Burst at={sc} x={540} y={640} r={520} n={28} />
            {ALL.map((k, i) => {
              const ang = (i / ALL.length) * Math.PI * 2 - Math.PI / 2 + f / 60;
              const R = 300 * out * (1 - into);
              const x = 540 + Math.cos(ang) * R, y = 640 + Math.sin(ang) * R * 0.95 + into * 60;
              const sz = 130 * (1 - 0.6 * into);
              if (f < sc - 2) return null;
              return <div key={k} style={{ position: "absolute", left: x - sz / 2, top: y - sz / 2, opacity: into > 0.92 ? 0 : 1 }}><AppIcon k={k} size={sz} /></div>;
            })}
            <CPill at={mn} y={275} tone="accent" size={34}><span style={{ ...row, gap: 12 }}><GithubMark size={36} color="#1A1306" />Mã nguồn mở</span></CPill>
            <In at={tv - 2} x={260} y={520} s={0.3}><Laptop w={560} glow={f >= ct}><Ico name={f >= ct ? "play" : "download"} size={150} color={K.accentHi} /></Laptop></In>
            <Burst at={ct} x={540} y={700} r={460} />
            <CPill at={ct} y={1000} tone="ok" size={44}>✓ Chạy thẳng trên máy bạn</CPill>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · OpenClaw ═════════════ */
export const G1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const tl = q("Một trợ", 0, -3), tg = q("Telegram,"), dc = q("Discord"), wa = q("WhatsApp.");
  const cd = q("Cộng đồng", 0, -3), dn = q("đông nhất,"), kp = q("kho plugin"), nn = q("nhiều nhất.");
  const cx = q("Cài xong", 0, -3), nv = q("nhắn việc"), nh = q("nhân viên.");
  const CH: [string, string, string, number][] = [["telegram", "Telegram", "#26A5E4", tg], ["discord", "Discord", "#5865F2", dc], ["whatsapp", "WhatsApp", "#25D366", wa]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="OpenClaw" repo="github.com/openclaw/openclaw" logo={<AppIcon k="oc" size={110} />} /> },
      {
        a: tl, t: "whipL", el: (
          <>
            <In at={tl} x={0} y={170} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="user" size={54} color={K.accentHi} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}>Trợ lý cá nhân</span></div></In>
            <In at={tl + 4} x={390} y={330} s={0.4}><AppIcon k="oc" size={300} glow /></In>
            {CH.map(([lg, t, c, at], k) => (
              <React.Fragment key={t}>
                <Wire at={at - 2} d={`M540 640 C 540 720, ${180 + k * 360} 700, ${180 + k * 360} 790`} dur={8} dots={2} />
                <In at={at - 4} x={50 + k * 340} y={800} s={0.4}>
                  <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                    <BrandTile path={LOGO_PATHS[lg]} size={150} bg={c} color="#FFFFFF" />
                    <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: f >= at ? K.accentHi : K.text }}>{t}</span>
                  </div>
                </In>
              </React.Fragment>
            ))}
          </>
        ),
      },
      {
        a: cd, t: "zoom", el: (
          <Shake at={dn} amp={14}>
            <In at={cd} x={0} y={170} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 20 }}><GithubMark size={70} color={K.text} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}>Cộng đồng</span></div></In>
            <In at={cd + 4} x={0} y={300} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={170}><Counter at={cd + 4} dur={22} from={0} to={396} />K ★</GradNum></div></In>
            <Stamp at={dn} x={540} y={560} text="ĐÔNG NHẤT" size={86} rot={-6} tone="accent" />
            <Burst at={dn} x={540} y={420} r={420} />
            {["Email", "Lịch", "Trình duyệt", "Nhà thông minh", "Ghi chú", "Tìm kiếm"].map((t, k) => (
              <In key={t} at={kp + k * 3} x={90 + (k % 3) * 310} y={720 + Math.floor(k / 3) * 120} s={0.4}><Chip ic={["mail", "calendar", "link", "gear", "edit", "search"][k]} t={t} on={f >= nn} size={30} w={290} /></In>
            ))}
            <CPill at={nn} y={1000} tone="accent" size={36}>Kho skill & plugin nhiều nhất</CPill>
          </Shake>
        ),
      },
      {
        a: cx, t: "whipR", el: (
          <>
            <In at={cx} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><BrandTile path={LOGO_PATHS.telegram} size={70} bg="#26A5E4" color="#FFF" /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}>OpenClaw · trợ lý</span></div></In>
            <div style={{ position: "absolute", left: 120, top: 300, width: 840, display: "flex", flexDirection: "column", gap: 26 }}>
              <Bubble at={nv - 4} me>Tóm tắt email hôm nay và đặt lịch họp 3h chiều giúp mình nhé</Bubble>
              <Bubble at={nv + 14}>⏳ Đang làm…</Bubble>
              <Bubble at={nh - 4}><span style={{ ...row, gap: 12 }}><Tick at={nh - 4} size={40} color={K.ok} />Xong! 12 email · đã đặt lịch 15:00</span></Bubble>
            </div>
            <CPill at={nh + 2} y={1010} tone="glass" size={36}>Nhắn việc như nhắn cho nhân viên</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Hermes Agent ═════════════ */
export const G2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const di = q("Điểm", 0, -3), vt = q("vòng tự học:"), lx = q("làm xong"), rk = q("rút kinh"), vt2 = q("viết thêm");
  const dc = q("Dùng càng", 0, -3), qt = q("quen tay.");
  const C = { x: 540, y: 700, r: 300 };
  const NODES: [string, string, number, number][] = [["play", "Làm việc", lx, -90], ["brain", "Rút kinh nghiệm", rk, 30], ["edit", "Viết kỹ năng mới", vt2, 150]];
  const pos = (deg: number) => [C.x + Math.cos((deg * Math.PI) / 180) * C.r, C.y + Math.sin((deg * Math.PI) / 180) * C.r];
  const spin = f >= lx ? (f - lx) * 4 : 0;
  const [dx, dy] = pos(-90 + spin);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="Hermes Agent" repo="github.com/NousResearch/hermes-agent" logo={<AppIcon k="he" size={110} />} /> },
      {
        a: di, t: "whipL", el: (
          <>
            <In at={di} x={0} y={160} w={1080} s={0.5}><div style={{ textAlign: "center" }}><GradNum size={96}>Vòng tự học</GradNum></div></In>
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
              <circle cx={C.x} cy={C.y} r={C.r} fill="none" stroke={K.line} strokeWidth={4} strokeDasharray="10 14" opacity={f >= vt ? 1 : 0} />
              <circle cx={C.x} cy={C.y} r={C.r} fill="none" stroke={K.accent} strokeWidth={6} strokeDasharray={`${2 * Math.PI * C.r * Math.min(1, Math.max(0, (f - lx) / 60))} 9999`} transform={`rotate(-90 ${C.x} ${C.y})`} />
              {f >= lx && <circle cx={dx} cy={dy} r={16} fill={K.accentHi} style={{ filter: `drop-shadow(0 0 12px ${K.accentHi})` }} />}
            </svg>
            <In at={vt} x={C.x - 90} y={C.y - 90} s={0.3}><AppIcon k="he" size={180} glow /></In>
            {NODES.map(([ic, t, at, deg]) => {
              const [x, y] = pos(deg);
              return (
                <div key={t} style={{ position: "absolute", left: x - 170, top: y - 60, width: 340, display: "flex", justifyContent: "center", opacity: f < at - 6 ? 0 : 1, ...(f >= at - 6 ? enter(f, at - 6, { s: 0.4, y: 0 }) : {}) }}>
                  <Chip ic={ic} t={t} on={f >= at} size={32} />
                </div>
              );
            })}
            <Burst at={vt2 + 6} x={pos(150)[0]} y={pos(150)[1]} r={240} />
          </>
        ),
      },
      {
        a: dc, t: "zoom", el: (
          <>
            <In at={dc} x={0} y={170} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><AppIcon k="he" size={90} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 50, color: K.text }}>Dùng càng lâu…</span></div></In>
            {[0, 1, 2, 3, 4].map((k) => {
              const h = lerp(f, dc + 4 + k * 5, dc + 16 + k * 5, 0, 120 + k * 90);
              return <div key={k} style={{ position: "absolute", left: 170 + k * 160, top: 900 - h, width: 110, height: h, borderRadius: 16, background: `linear-gradient(180deg, ${K.accentHi}, ${K.accent} 60%, #7E5C17)`, boxShadow: `0 0 30px ${K.accentGlow}` }} />;
            })}
            <div style={{ position: "absolute", left: 140, top: 910, width: 800, height: 4, background: K.line }} />
            <In at={dc + 6} x={0} y={950} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}>Kỹ năng <span style={{ color: K.accentHi }}>tự tích lũy</span></div></In>
            <CPill at={qt - 2} y={1080} tone="accent" size={40}>…càng quen tay</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · MausBot ═════════════ */
export const G3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const hv = q("Hợp với", 0, -3), dl = q("dòng lệnh.");
  const cc = q("Chỉ cần", 0, -3), ud = q("ứng dụng"), mn = q("một nhóm");
  const tn = q("có trưởng", 0, -3), pv = q("phân việc,"), tl = q("tự làm"), mt = q("máy tính.");
  const BOTS: [string, string][] = [["#3FB27F", "Scout"], ["#E8963A", "Pixel"], ["#4D7CF0", "Milind"]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="MausBot" repo="github.com/milind-soni/OpenMausBot" logo={<AppIcon k="mb" size={110} />} /> },
      {
        a: hv, t: "whipL", el: (
          <Shake at={dl} amp={12}>
            <Term at={hv} x={110} y={240} w={860} h={420} title="bash">
              <div style={{ color: K.muted }}>$ npm i -g agent-cli</div>
              <div style={{ color: K.muted }}>$ agent init --config ./cfg.yaml</div>
              <div style={{ color: "#FF9A9A" }}>Error: missing env OPENAI_KEY</div>
              <div>$ <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>▍</span></div>
            </Term>
            <XMark at={dl} x={420} y={330} size={240} />
            <CPill at={dl + 4} y={760} tone="warn" size={40}>Ngại gõ dòng lệnh?</CPill>
          </Shake>
        ),
      },
      {
        a: cc, t: "zoom", el: (
          <>
            <DarkShot src={M("mb_computer-panel.jpg")} url="OpenMausBot · desktop" ar={1800 / 2880} at={cc} x={40} y={160} w={1000} h={700} looks={[{ at: cc, fx: 0.5, fy: 0.5, z: 1 }, { at: mn - 4, fx: 0.12, fy: 0.3, z: 2.2 }]} />
            <In at={ud - 2} x={0} y={900} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><AppIcon k="mb" size={90} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}>Mở app desktop</span></div></In>
            <CPill at={mn} y={1030} tone="accent" size={38}>Cả một nhóm AI agent</CPill>
          </>
        ),
      },
      {
        a: tn, t: "zoom", el: (
          <>
            <In at={tn} x={390} y={180} s={0.4}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><div style={{ fontSize: 70, lineHeight: 1 }}>👑</div><AppIcon k="mb" size={260} glow /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.accentHi }}>Trưởng nhóm</span></div></In>
            {BOTS.map(([c, n], k) => {
              const x = 110 + k * 310;
              return (
                <React.Fragment key={n}>
                  <Wire at={pv - 4 + k * 3} d={`M540 650 C 540 720, ${x + 120} 700, ${x + 120} 790`} dur={8} dots={2} />
                  <In at={tn + 8 + k * 3} x={x} y={800} s={0.4}>
                    <div style={{ width: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 130, height: 130, borderRadius: 34, background: c, boxShadow: `0 16px 40px rgba(0,0,0,0.5)`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="user" size={70} color="#FFF" /></div>
                      <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.text }}>{n}</span>
                      {f >= pv + k * 3 && <div style={{ ...enter(f, pv + k * 3, { s: 0.4, y: 10 }) }}><Pill tone={f >= tl + k * 4 ? "ok" : "glass"} size={24}>{f >= tl + k * 4 ? "✓ xong" : ["Tìm tài liệu", "Viết code", "Kiểm tra"][k]}</Pill></div>}
                    </div>
                  </In>
                </React.Fragment>
              );
            })}
            <CPill at={mt - 6} y={1110} tone="ok" size={38}>✓ Tự làm ngay trên máy tính</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · ZeroClaw & NanoClaw ═════════════ */
export const G4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const nt = q("OpenClaw"), qn = q("quá nặng,");
  const ht = q("hãy thử", 0, -3), sn = q("siêu nhẹ.");
  const zc = q("ZeroClaw", 0, -3), ru = q("Rust,"), ctt = q("chưa tới"), ram = q("RAM.");
  const nc = q("Còn NanoClaw", 0, -3), hc = q("hộp cách");
  const db = q("xóa nhầm", 0, -12), xn = q("xóa nhầm"), fh = q("file hệ");
  const tilt = 14 * spr(f, qn, 10, 80);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={qn} amp={18}>
            <In at={2} x={0} y={150} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={150}>04</GradNum></div></In>
            <div style={{ position: "absolute", left: 340, top: 420, rotate: `${tilt}deg`, ...enter(f, nt - 4, { s: 0.5, y: 0 }), opacity: f < nt - 4 ? 0 : 1 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}><AppIcon k="oc" size={400} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}>OpenClaw</span></div>
            </div>
            <Stamp at={qn} x={540} y={640} text="QUÁ NẶNG" size={100} rot={-8} />
            <CPill at={qn + 6} y={1010} tone="warn" size={34}>~500.000 dòng code · 70+ thư viện</CPill>
          </Shake>
        ),
      },
      {
        a: ht, t: "rise", el: (
          <>
            <PunchText at={ht + 2} y={190} text="Siêu nhẹ" size={140} gold />
            {(["zc", "nc"] as const).map((k, i) => {
              const fl = Math.sin((f + i * 20) / 10) * 16;
              return <div key={k} style={{ position: "absolute", left: 170 + i * 420, top: 520 + fl, ...enter(f, ht + 4 + i * 4, { s: 0.3, y: -60 }), opacity: f < ht + 4 + i * 4 ? 0 : 1 }}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}><AppIcon k={k} size={320} glow={f >= sn} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}>{T[k].name}</span></div></div>;
            })}
            <Burst at={sn} x={540} y={680} r={460} />
          </>
        ),
      },
      {
        a: zc, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 90, top: 160, width: 900, height: 506, borderRadius: 28, overflow: "hidden", border: `3px solid ${K.accent}`, boxShadow: `0 0 50px ${K.accentGlow}`, ...enter(f, zc, { s: 0.85, y: 40 }) }}>
              <Img src={staticFile(M("zc_banner.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <In at={ru - 4} x={100} y={720} s={0.5}><Chip logo="rust" t="Viết bằng Rust" on={f >= ru} size={38} /></In>
            <Glass at={ctt - 6} x={90} y={860} w={900} h={250} on={ram}>
              <div style={{ ...row, justifyContent: "space-between", fontWeight: 800, fontSize: 40 }}><span style={{ ...row, gap: 14 }}><Ico name="server" size={50} color={K.accentHi} />RAM</span><span style={{ fontFamily: MONO, color: K.accentHi, fontSize: 60 }}>&lt;{Math.round(lerp(f, ctt, ram, 500, 5))} MB</span></div>
              <div style={{ marginTop: 30, height: 36, borderRadius: 18, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ width: `${lerp(f, ctt, ram, 100, 1.5)}%`, height: "100%", background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
            </Glass>
            <Burst at={ram + 2} x={800} y={930} r={260} />
          </>
        ),
      },
      {
        a: nc, t: "whipL", el: (
          <>
            <In at={nc} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><AppIcon k="nc" size={100} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}>NanoClaw</span></div></In>
            {[0, 1, 2].map((k) => {
              const at = hc - 12 + k * 3;
              const lid = spr(f, hc + k * 3, 12, 120);
              return (
                <div key={k} style={{ position: "absolute", left: 100 + k * 310, top: 420, width: 260, height: 300, opacity: f < nc + 4 + k * 3 ? 0 : 1, ...(f >= nc + 4 + k * 3 ? enter(f, nc + 4 + k * 3, { s: 0.4, y: 40 }) : {}) }}>
                  <div style={{ position: "absolute", left: 60, top: 70, width: 140, height: 140, borderRadius: 34, background: ["#3FB27F", "#E8963A", "#4D7CF0"][k], display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="user" size={80} color="#FFF" /></div>
                  {f >= at && <div style={{ position: "absolute", inset: 0, borderRadius: 26, border: `5px solid ${K.accent}`, background: "rgba(212,168,67,0.08)", boxShadow: `0 0 40px ${K.accentGlow}`, opacity: lid, scale: String(1.3 - 0.3 * lid) }} />}
                  {f >= at && <div style={{ position: "absolute", right: -16, top: -16, opacity: lid }}><IcoTile name="lock" size={70} on /></div>}
                </div>
              );
            })}
            <CPill at={hc} y={790} tone="accent" size={40}>Mỗi bot một hộp cách ly riêng</CPill>
            <In at={hc + 8} x={0} y={900} w={1080}><div style={{ ...row, justifyContent: "center", gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: K.muted }}><Logo n="docker" size={44} color="#2496ED" />container Linux</div></In>
          </>
        ),
      },
      {
        a: db, t: "zoom", el: (
          <Shake at={xn + 8} amp={16}>
            <Term at={db} x={90} y={200} w={900} h={300} title="bot-1 · container">
              <div><span style={{ color: K.accentHi }}>agent$</span> <Typed at={db + 2} text="rm -rf /system" cps={1.2} /></div>
              {f >= xn + 8 && <div style={{ color: "#7FE0A8", ...enter(f, xn + 8, { y: 10 }) }}>✋ Bị chặn: ngoài vùng cách ly</div>}
            </Term>
            <In at={xn + 4} x={390} y={580} s={0.3}><div style={{ width: 300, height: 300, borderRadius: 80, background: "rgba(91,214,140,0.12)", border: `4px solid ${K.ok}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 60px rgba(91,214,140,0.35)" }}><Ico name="shield" size={170} color={K.ok} /></div></In>
            <Burst at={xn + 8} x={540} y={730} r={360} color={K.ok} />
            <CPill at={fh} y={940} tone="ok" size={40}>File hệ thống an toàn</CPill>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Goose & DeepSeek Harness ═════════════ */
export const G5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const tu = q("Goose", 0, -3), go = q("Goose"), bl = q("Block,"), mcp = q("MCP.");
  const ho = q("Hoặc", 0, -3), tk = q("thiết kế"), pl = q("plugin,"), hg = q("hẹn giờ");
  const TOOLS: [string, string, string][] = [["github", "GitHub", "#FFFFFF"], ["docker", "Docker", "#2496ED"], ["telegram", "Telegram", "#26A5E4"], ["discord", "Discord", "#5865F2"]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={5} name="Goose" repo="github.com/aaif-goose/goose" logo={<AppIcon k="gs" size={110} />} /> },
      {
        a: tu, t: "whipL", el: (
          <>
            <In at={tu} x={0} y={170} w={1080} s={0.5}><div style={{ display: "flex", justifyContent: "center" }}><Img src={staticFile(M("gs_logo_white.png"))} style={{ width: 460 }} /></div></In>
            <CPill at={bl - 2} y={330} tone="glass" size={32}>Do Block khởi xướng · app desktop gọn gàng</CPill>
            <In at={go} x={410} y={570} s={0.4}><AppIcon k="gs" size={260} glow={f >= mcp} /></In>
            {TOOLS.map(([lg, t, c], k) => {
              const ang = (k / 4) * Math.PI * 2 + Math.PI / 4;
              const x = 540 + Math.cos(ang) * 380, y = 700 + Math.sin(ang) * 260;
              return (
                <React.Fragment key={t}>
                  <Wire at={mcp - 6 + k * 2} d={`M540 700 L${x} ${y}`} dur={8} dots={2} />
                  <In at={mcp - 8 + k * 2} x={x - 70} y={y - 70} s={0.3}><BrandTile path={LOGO_PATHS[lg]} size={140} bg="#1C1813" color={c} /></In>
                </React.Fragment>
              );
            })}
            <In at={mcp - 4} x={0} y={1040} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.text }}><Logo n="modelcontextprotocol" size={60} color={K.accentHi} />Kết nối công cụ qua MCP</div></In>
          </>
        ),
      },
      {
        a: ho, t: "zoom", el: (
          <>
            <In at={ho} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><AppIcon k="dsh" size={110} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}>DeepSeek Harness</span></div></In>
            <In at={tk} x={0} y={330} w={1080}><div style={{ textAlign: "center", fontFamily: MONO, fontSize: 36, color: K.accentHi }}>“Everything is a Plugin”</div></In>
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const at = pl - 8 + k * 2;
              const p = spr(f, at, 12, 120);
              const x = 230 + (k % 3) * 220, y = 440 + Math.floor(k / 3) * 220;
              return <div key={k} style={{ position: "absolute", left: x + (1 - p) * (k % 2 ? 260 : -260), top: y + (1 - p) * 120, opacity: f < at ? 0 : 1, rotate: `${(1 - p) * 40}deg` }}><IcoTile name={["puzzle", "chat", "search", "git", "monitor", "mic"][k]} size={190} on={f >= pl} /></div>;
            })}
            <Burst at={pl + 4} x={540} y={650} r={380} />
            <Glass at={hg - 6} x={190} y={940} w={700} h={150} on={hg + 4} style={{ ...row, justifyContent: "center", gap: 20 }}>
              <div style={{ rotate: `${f * 6}deg` }}><Ico name="calendar" size={60} color={K.accentHi} /></div>
              <span style={{ fontWeight: 800, fontSize: 44 }}>Hẹn giờ tự chạy</span>
              <span style={{ fontFamily: MONO, fontSize: 32, color: K.accentHi }}>09:00</span>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Ollama ═════════════ */
export const G6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const vn = q("Vì năm", 0, -3), ka = q("khung agent,"), ca = q("cắm API"), tt = q("tốn tiền");
  const mm = q("Muốn miễn", 0, -3), co = q("cắm Ollama"), ds = q("đầu đến");
  const mh = q("mô hình", 0, -3), qw = q("Qwen,"), dk = q("DeepSeek"), ll = q("Llama"), tm = q("trên máy.");
  const FW = ["oc", "he", "mb", "gs", "dsh"];
  const MODELS: [string, string, string, number][] = [["qwen", "Qwen", "#615CED", qw], ["deepseek", "DeepSeek", "#4D6BFE", dk], ["meta", "Llama", "#0467DF", ll]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={6} name="Ollama" repo="github.com/ollama/ollama" logo={<AppIcon k="ol" size={110} />} /> },
      {
        a: vn, t: "whipL", el: (
          <Shake at={tt} amp={14}>
            <IconRow at={vn} keys={FW} y={180} size={130} gap={36} />
            <CPill at={ka} y={360} tone="glass" size={36}>Chỉ là “khung” agent</CPill>
            <Wire at={ca - 2} d="M540 450 V 560" dur={8} dots={3} color={K.warn} />
            <Glass at={ca - 4} x={240} y={570} w={600} h={190} tone="warn" style={{ ...row, justifyContent: "center", gap: 20 }}><Ico name="cloud" size={80} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 48 }}>API bên ngoài</span></Glass>
            {[0, 1, 2, 3, 4, 5].map((k) => <In key={k} at={tt - 6 + k * 3} x={170 + k * 130} y={810 + (k % 2) * 30} s={0.3}><div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 110, color: "#FF9A9A", textShadow: "0 0 30px rgba(255,77,77,0.5)" }}>$</div></In>)}
            <CPill at={tt + 4} y={1010} tone="warn" size={36}>Vẫn tốn tiền như thường</CPill>
          </Shake>
        ),
      },
      {
        a: mm, t: "zoom", el: (
          <>
            <PunchText at={mm + 2} y={170} text="Miễn phí thật sự" size={100} gold />
            <In at={co - 6} x={390} y={420} s={0.4}><AppIcon k="ol" size={300} glow /></In>
            <In at={co} x={0} y={750} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>Cắm Ollama</div></In>
            <Burst at={co + 4} x={540} y={570} r={420} />
            <CPill at={Math.max(co + 8, ds)} y={880} tone="ok" size={40}>0đ API · từ đầu đến cuối</CPill>
          </>
        ),
      },
      {
        a: mh, t: "zoom", el: (
          <>
            <Term at={mh} x={90} y={170} w={900} h={260} title="ollama">
              <div><span style={{ color: K.accentHi }}>$</span> <Typed at={mh + 4} text={f >= ll ? "ollama run llama3.3" : f >= dk ? "ollama run deepseek-r1" : "ollama run qwen3"} cps={1.6} /></div>
              {f >= qw + 10 && <div style={{ color: K.muted, fontSize: 30 }}>&gt;&gt;&gt; Chạy offline trên máy bạn</div>}
            </Term>
            {MODELS.map(([lg, t, c, at], k) => (
              <In key={t} at={at - 4} x={80 + k * 320} y={520} s={0.3}>
                <div style={{ width: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <BrandTile path={LOGO_PATHS[lg]} size={200} bg="#F5F1EA" color={c} />
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 42, color: f >= at ? K.accentHi : K.text }}>{t}</span>
                </div>
              </In>
            ))}
            <In at={tm - 6} x={330} y={850} s={0.5}><Laptop w={420} glow><AppIcon k="ol" size={120} /></Laptop></In>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Nói trước ═════════════ */
export const G7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const at0 = q("ảo tưởng"), mp = q("máy phải"), kh = q("khỏe,");
  const mn = q("mô hình nhẹ", 0, -3), kb = q("kém bản"), tm = q("tự mày");
  const nh = q("Nhưng", 0, -3), vo = q("vọc"), cr = q("chạy ra sao,");
  const tc = q("thì cách", 0, -3), ad = q("ăn đứt"), wm = q("web miễn"), nm = q("nhử mồi.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={2} x={0} y={170} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="warn" size={70} color={K.accentHi} /><GradNum size={96}>Nói trước</GradNum></div></In>
            <CPill at={at0} y={340} tone="glass" size={34}>cho đỡ ảo tưởng</CPill>
            <In at={mp - 2} x={330} y={480} s={0.5}><Laptop w={420} glow={f >= kh}><div style={{ textAlign: "center" }}><Ico name="server" size={100} color={K.accentHi} /><div style={{ fontFamily: MONO, fontSize: 28, color: K.text, marginTop: 8 }}>RAM · GPU</div></div></Laptop></In>
            <In at={kh} x={0} y={860} w={1080} s={1.6} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 64, color: K.text }}>💪 Máy phải khỏe</div></In>
          </>
        ),
      },
      {
        a: mn, t: "whipL", el: (
          <>
            <Glass at={mn} x={110} y={200} w={400} h={360} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="brain" size={130} /><span style={{ fontWeight: 800, fontSize: 40 }}>Mô hình nhẹ</span><span style={{ fontSize: 28, color: K.muted, fontWeight: 700 }}>chạy trên máy</span>
            </Glass>
            <In at={kb} x={505} y={330} s={0.5}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: "#FF9A9A" }}>&lt;</div></In>
            <Glass at={mn + 4} x={570} y={200} w={400} h={360} on={kb} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="star" size={130} on /><span style={{ fontWeight: 800, fontSize: 40 }}>Bản trả phí</span><span style={{ fontSize: 28, color: K.accentHi, fontWeight: 700 }}>mạnh hơn</span>
            </Glass>
            <Glass at={tm - 4} x={140} y={680} w={800} h={170} style={{ ...row, justifyContent: "center", gap: 20 }}>
              <div style={{ rotate: `${Math.sin(f / 4) * 20}deg` }}><Ico name="gear" size={70} color={K.accentHi} /></div><span style={{ fontWeight: 800, fontSize: 48 }}>Tốn công tự mày mò</span>
            </Glass>
          </>
        ),
      },
      {
        a: nh, t: "zoom", el: (
          <>
            <PunchText at={nh + 2} y={170} text="Nhưng…" size={120} gold />
            {([["brain", "Mô hình"], ["layers", "Agent"], ["puzzle", "Công cụ"]] as [string, string][]).map(([ic, t], k) => (
              <React.Fragment key={t}>
                <In at={vo + k * 6} x={90 + k * 330} y={480} s={0.4}><div style={{ width: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}><IcoTile name={ic} size={170} on={f >= cr} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: K.text }}>{t}</span></div></In>
                {k < 2 && <Wire at={vo + k * 6 + 4} d={`M${300 + k * 330} 565 H ${420 + k * 330}`} dur={6} dots={2} />}
              </React.Fragment>
            ))}
            <CPill at={cr - 4} y={790} tone="accent" size={38}>Hiểu AI agent chạy ra sao</CPill>
          </>
        ),
      },
      {
        a: tc, t: "whipR", el: (
          <Shake at={nm} amp={14}>
            <Glass at={tc} x={90} y={200} w={430} h={420} on={ad} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <AppIcon k="ol" size={130} /><span style={{ fontWeight: 800, fontSize: 40 }}>Chạy trên máy</span><Pill tone="ok" size={28}>Vọc thoải mái</Pill>
            </Glass>
            <Glitch from={wm} to={wm + 20}>
              <Glass at={tc + 4} x={560} y={200} w={430} h={420} tone="warn" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
                <Ico name="link" size={110} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 40 }}>Web “miễn phí”</span><Pill tone="warn" size={28}>Vài lượt là hết</Pill>
              </Glass>
            </Glitch>
            <Stamp at={ad} x={305} y={700} text="ĂN ĐỨT" size={90} rot={-6} tone="accent" />
            <Stamp at={nm} x={775} y={700} text="NHỬ MỒI" size={80} rot={6} />
            <Burst at={ad} x={305} y={410} r={340} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 8 · Kêu gọi ═════════════ */
export const G8: React.FC<SceneProps> = ({ end }) => {
  const q = cues(8);
  const f = useCurrentFrame();
  const cn = q("công cụ nào"), bl = q("Bình luận");
  const fl = q("Follow kênh", 0, -3), xt = q("xem thêm");
  const cs = q("và chia sẻ", 0, -3), ti = q("tìm AI");
  const pick = f >= bl ? Math.floor(f / 10) % 8 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={170} text="Thử cái nào trước?" size={86} gold />
            {ALL.map((k, i) => (
              <div key={k} style={{ position: "absolute", left: 95 + (i % 4) * 230, top: 380 + Math.floor(i / 4) * 280, width: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: f < cn - 8 + i * 2 ? 0 : 1, ...(f >= cn - 8 + i * 2 ? enter(f, cn - 8 + i * 2, { s: 0.3, y: 30 }) : {}), scale: String(pick === i ? 1.12 : 1) }}>
                <AppIcon k={k} size={170} glow={pick === i} />
                <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: pick === i ? K.accentHi : K.text, whiteSpace: "nowrap" }}>{T[k].name.replace(" Agent", "").replace("DeepSeek Harness", "DS Harness")}</span>
              </div>
            ))}
            <Glass at={bl - 4} x={140} y={980} w={800} h={150} on={bl} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận cho mình biết!</span></Glass>
          </>
        ),
      },
      {
        a: fl, t: "whipL", el: (
          <>
            <PunchText at={fl + 2} y={200} text="Follow kênh" size={110} gold />
            <Glass at={fl + 2} x={240} y={480} w={600} h={160} tone={f >= fl + 18 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= fl + 18 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fl + 18 ? "Đã follow" : "Follow"}</span>
            </Glass>
            <Cursor at={fl + 2} click={fl + 18} from={[900, 1200]} to={[640, 580]} />
            <Burst at={fl + 20} x={540} y={560} r={400} n={24} />
            <CPill at={xt} y={760} tone="glass" size={34}><span style={{ ...row, gap: 12 }}><GithubMark size={36} color={K.text} />Thêm công cụ AI mã nguồn mở</span></CPill>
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
            <CPill at={ti - 4} y={760} tone="ok" size={36}>Cho người đang tìm AI agent miễn phí</CPill>
            <IconRow at={ti + 4} keys={ALL} y={900} size={96} gap={20} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const AIAGENTS_SCENES = [G0, G1, G2, G3, G4, G5, G6, G7, G8];
