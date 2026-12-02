// Video "Thử nhiều mô hình AI qua một khóa API: APInex" — motion graphics vàng gold, dựng theo kiểu "hành động":
// khóa bay vào nhau, thẻ giá rung, ổ khóa bật mở, lịch điểm danh, máy tính hệ số, gói dữ liệu bị chặn...
// Nguồn đã kiểm: github.com/Apinex-AI (APInex-CLI, hermes-provider-apinex, APInexGate).
// Logo chữ APInex, mascot NEX và logo mô hình lấy từ các repo đó; logo Claude/Anthropic từ simple-icons (CC0).
// Giá trong cảnh "hai nhóm" là bảng giá chụp trong README hermes-provider-apinex (có thể đã đổi).
// Hệ số trong cảnh "hệ số" là ví dụ (Mô hình A/B/C), không gán cho mô hình thật.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, Glass, Ico, IcoTile, In, Kicker, Tick, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, StepRow, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, ScanLine, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `apinex/media/${f}`;
const WORD_AR = 900 / 180; // logo chữ APInex (đã tách nền)

type BrandId = "claude" | "gpt" | "gemini" | "deepseek" | "grok" | "moonshot" | "codex";
const BRANDS: { id: BrandId; name: string }[] = [
  { id: "claude", name: "Claude" }, { id: "gpt", name: "GPT" }, { id: "gemini", name: "Gemini" },
  { id: "deepseek", name: "DeepSeek" }, { id: "grok", name: "Grok" }, { id: "moonshot", name: "Kimi" },
];
const Brand: React.FC<{ id: BrandId; size: number }> = ({ id, size }) => <BrandTile img={M(`brand_${id}.png`)} size={size} bg="#FFFFFF" pad={size * 0.16} />;
const AnthropicTile: React.FC<{ size: number }> = ({ size }) => <BrandTile path={LOGO_PATHS.anthropic} size={size} bg="#F0EEE6" color="#141413" />;

/** Logo chữ APInex thật, hiện dần từ trái sang phải kèm vệt sáng. */
const Wordmark: React.FC<{ at: number; x: number; y: number; w: number; reveal?: number }> = ({ at, x, y, w, reveal = 16 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = lerp(f, at, at + reveal, 0, 100);
  const sh = lerp(f, at + reveal * 0.6, at + reveal * 0.6 + 22, -30, 130);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w / WORD_AR, clipPath: `inset(0 ${100 - p}% 0 0)`, filter: `drop-shadow(0 0 30px ${K.accentGlow})` }}>
      <Img src={staticFile(M("ax_wordmark.png"))} style={{ width: w, height: w / WORD_AR }} />
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${staticFile(M("ax_wordmark.png"))})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile(M("ax_wordmark.png"))})`, maskSize: "100% 100%" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, width: "22%", left: `${sh}%`, background: "linear-gradient(90deg, transparent, rgba(255,250,230,0.95), transparent)" }} />
      </div>
    </div>
  );
};

/** Mascot NEX (ảnh động thật từ repo APInex-CLI) trong khung bo góc. */
const Mascot: React.FC<{ at: number; x: number; y: number; w: number; from?: number }> = ({ at, x, y, w, from = 0 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const h = w * (630 / 780);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 28, overflow: "hidden", border: `2.5px solid ${K.accent}`, boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 40px ${K.accentGlow}`, background: "#17171A", ...enter(f, at, { y: 40, s: 0.6 }) }}>
      <Sequence from={at} layout="none">
        <OffthreadVideo muted src={staticFile(M("ax_mascot.mp4"))} startFrom={from} style={{ width: w, height: h, imageRendering: "pixelated" }} />
      </Sequence>
    </div>
  );
};

/** Chìa khóa vàng (vẽ bằng SVG). */
const GoldKey: React.FC<{ w: number; color?: string }> = ({ w, color }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 200 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 30px ${color ? "rgba(255,77,77,0.5)" : K.accentGlow})` }}>
    <defs>
      <linearGradient id="gkey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1CC" /><stop offset=".45" stopColor="#E6BE63" /><stop offset="1" stopColor="#8A6418" /></linearGradient>
    </defs>
    <circle cx="46" cy="50" r="30" fill="none" stroke={color ?? "url(#gkey)"} strokeWidth="16" />
    <path d="M78 50H188M156 50V80M180 50V72" stroke={color ?? "url(#gkey)"} strokeWidth="16" strokeLinecap="round" fill="none" />
  </svg>
);

/** Ổ khóa vàng; open = 0..1 (càng khóa nhấc lên và xoay). */
const Padlock: React.FC<{ size: number; open: number; color?: string }> = ({ size, open, color = K.accentHi }) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 100 115" style={{ overflow: "visible", filter: `drop-shadow(0 0 30px ${K.accentGlow})` }}>
    <g transform={`translate(0 ${-14 * open}) rotate(${-28 * open} 72 52)`}>
      <path d="M28 54 V34 a22 22 0 0 1 44 0 V54" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    </g>
    <rect x="12" y="50" width="76" height="62" rx="13" fill={color} />
    <circle cx="50" cy="76" r="8" fill="#1A1306" />
    <rect x="46" y="78" width="8" height="17" rx="3" fill="#1A1306" />
  </svg>
);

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

/** Dòng chữ giả (thanh xám) cho bảng hướng dẫn / điều khoản; dòng `hot` sáng vàng từ frame `hotAt`. */
const Lines: React.FC<{ n: number; w: number; hot?: number; hotAt?: number; gap?: number }> = ({ n, w, hot = -1, hotAt = 0, gap = 26 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {Array.from({ length: n }).map((_, k) => {
        const ww = w * (0.55 + ((k * 37) % 40) / 100);
        const on = k === hot && f >= hotAt;
        const p = on ? lerp(f, hotAt, hotAt + 10, 0, 1) : 0;
        return (
          <div key={k} style={{ position: "relative", height: 18, width: ww, borderRadius: 9, background: on ? K.accent : "rgba(255,255,255,0.13)", boxShadow: on ? `0 0 ${24 * p}px ${K.accentGlow}` : "none" }}>
            {on && <div style={{ position: "absolute", left: -14, right: -14, top: -12, bottom: -12, borderRadius: 14, border: `3px solid ${K.accentHi}`, opacity: p }} />}
          </div>
        );
      })}
    </div>
  );
};

/** Kính lúp di chuyển giữa các điểm. */
const Magnifier: React.FC<{ at: number; path: [number, number, number][]; size?: number }> = ({ at, path, size = 200 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  let x = path[0][1], y = path[0][2];
  for (let k = 1; k < path.length; k++) {
    const t = spr(f, path[k][0], 16, 110);
    x += (path[k][1] - path[k - 1][1]) * t;
    y += (path[k][2] - path[k - 1][2]) * t;
  }
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, ...enter(f, at, { s: 0.4, y: 0 }) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: size, border: `9px solid ${K.accentHi}`, background: "rgba(240,206,128,0.10)", boxShadow: `0 0 40px ${K.accentGlow}, inset 0 0 30px rgba(255,255,255,0.15)` }} />
      <div style={{ position: "absolute", left: size * 0.83, top: size * 0.83, width: size * 0.42, height: 22, borderRadius: 12, background: K.accentHi, rotate: "45deg", transformOrigin: "0 50%" }} />
    </div>
  );
};

/** Thanh hạn mức: v = 0..1, nhãn bên trên. */
const Meter: React.FC<{ x: number; y: number; w: number; v: number; label: string; right?: React.ReactNode; tone?: "accent" | "warn" | "ok" }> = ({ x, y, w, v, label, right, tone = "accent" }) => {
  const c = tone === "warn" ? K.warn : tone === "ok" ? K.ok : K.accent;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, fontFamily: FONT }}>
      <div style={{ ...row, justifyContent: "space-between", fontSize: 34, fontWeight: 700, color: K.text, marginBottom: 14 }}><span>{label}</span><span style={{ color: c }}>{right}</span></div>
      <div style={{ height: 40, borderRadius: 20, background: "rgba(255,255,255,0.08)", border: `2px solid ${K.line}`, overflow: "hidden" }}>
        <div style={{ width: `${Math.max(0, Math.min(1, v)) * 100}%`, height: "100%", borderRadius: 20, background: tone === "accent" ? `linear-gradient(90deg, #8A6418, ${K.accent}, ${K.accentHi})` : c, boxShadow: `0 0 30px ${c}` }} />
      </div>
    </div>
  );
};

/** Ô chứa một số to + chú thích (dùng cho phép tính). */
const NumBox: React.FC<{ at: number; x: number; y: number; w: number; tone?: "glass" | "warn" | "accent"; label: string; children: React.ReactNode }> = ({ at, x, y, w, tone = "glass", label, children }) => (
  <Glass at={at} x={x} y={y} w={w} h={250} tone={tone} on={tone === "glass" ? at + 4 : undefined} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 86, lineHeight: 1.1, color: tone === "warn" ? "#FFB3B3" : tone === "accent" ? "#1A1306" : K.text }}>{children}</div>
    <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 30, color: tone === "warn" ? "#FFB3B3" : tone === "accent" ? "#3A2A08" : K.muted, marginTop: 6 }}>{label}</div>
  </Glass>
);

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
const SCATTER: [number, number, number][] = [[60, 330, -7], [600, 300, 6], [110, 590, 5], [630, 560, -6], [70, 850, -4], [600, 830, 7]];
export const A0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const k1 = q("một khóa API", 0, -2);
  const tv = q("thay vì");
  const CX = 540, CY = 720;
  const fly = spr(f, k1, 16, 140);
  const keyS = spr(f, k1 + 2, 9, 180);
  const ring = spr(f, tv, 14, 80);
  const mp = q("miễn phí"), kc = q("không có nghĩa"), tm = q("thoải mái"), ktt = q("không trả tiền.");
  const dk = q("Điều kiện");
  const swing = Math.sin(f / 9) * 6 * Math.max(0.2, 1 - (f - mp) / 60);
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={k1 + 2} amp={22} dur={14}>
            {/* 6 khóa riêng lộn xộn → hút về 1 khóa vàng */}
            {f < k1 + 24 && BRANDS.map((b, k) => {
              const [x, y, r] = SCATTER[k];
              const at = k < 2 ? 0 : k * 3;
              if (f < at) return null;
              const jx = Math.sin(f / 7 + k * 2) * 10, jy = Math.cos(f / 9 + k) * 8;
              const px = x + (CX - 200 - x) * fly, py = y + (CY - 70 - y) * fly;
              return (
                <div key={b.id} style={{ position: "absolute", left: px + jx * (1 - fly), top: py + jy * (1 - fly), width: 400, height: 140, rotate: `${r * (1 - fly) + Math.sin(f / 5 + k) * 2 * (1 - fly)}deg`, scale: String(1 - 0.85 * fly), opacity: 1 - fly, ...enter(f, at, { y: 60, s: 0.5, damping: 11 }) }}>
                  <div style={{ ...row, gap: 20, width: 400, height: 140, boxSizing: "border-box", padding: "0 24px", borderRadius: 26, background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))", border: `2px solid ${k % 2 ? "rgba(255,77,77,0.6)" : K.line}`, boxShadow: "0 20px 50px rgba(0,0,0,0.55)" }}>
                    <Brand id={b.id} size={88} />
                    <div style={{ fontFamily: FONT }}>
                      <div style={{ fontSize: 36, fontWeight: 800, color: K.text }}>{b.name}</div>
                      <div style={{ fontFamily: MONO, fontSize: 24, color: K.muted }}>sk-{"•".repeat(6)}{String.fromCharCode(97 + k * 3)}{k + 3}</div>
                    </div>
                  </div>
                </div>
              );
            })}
            {f < k1 + 8 && <AbsoluteFill style={{ opacity: 1 - lerp(f, k1, k1 + 8, 0, 1) }}><PunchText at={0} y={150} text="Nhiều mô hình AI" size={96} /></AbsoluteFill>}
            <PunchText at={k1} y={150} text="1 khóa API" size={130} gold />
            {/* vòng quỹ đạo + logo bay quanh chìa khóa vàng */}
            {f >= tv && (
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
                <circle cx={CX} cy={CY} r={330 * ring} fill="none" stroke={K.accent} strokeOpacity={0.45} strokeWidth={3} strokeDasharray="10 16" strokeDashoffset={-f * 2} />
                {BRANDS.map((_, k) => {
                  const ang = (k / 6) * Math.PI * 2 + f / 70;
                  return <line key={k} x1={CX} y1={CY} x2={CX + Math.cos(ang) * 330 * ring} y2={CY + Math.sin(ang) * 330 * ring} stroke={K.accent} strokeOpacity={0.35} strokeWidth={2.5} />;
                })}
              </svg>
            )}
            {f >= tv && BRANDS.map((b, k) => {
              const ang = (k / 6) * Math.PI * 2 + f / 70;
              const s = spr(f, tv + k * 2, 12, 140);
              return <div key={b.id} style={{ position: "absolute", left: CX + Math.cos(ang) * 330 * ring - 60, top: CY + Math.sin(ang) * 330 * ring - 60, scale: String(s), opacity: Math.min(1, s * 1.5) }}><Brand id={b.id} size={120} /></div>;
            })}
            {f >= k1 + 2 && (
              <div style={{ position: "absolute", left: CX - 210, top: CY - 105, scale: String(0.2 + 0.8 * keyS), rotate: `${(1 - keyS) * -40 + Math.sin(f / 20) * 3}deg` }}>
                <GoldKey w={420} />
              </div>
            )}
            <Burst at={k1 + 3} x={CX} y={CY} r={420} n={24} />
            <CPill at={q("từng khóa riêng.")} y={1170} tone="warn" size={36}><span style={{ textDecoration: "line-through" }}>Quản lý từng khóa riêng</span></CPill>
          </Shake>
        ),
      },
      {
        a: q("Nhưng", 0, -3), t: "zoom", el: (
          <Shake at={ktt} amp={20} dur={14}>
            <Glitch from={kc} to={kc + 24}>
              {/* thẻ giá "miễn phí" đung đưa */}
              <div style={{ position: "absolute", left: 190, top: 300, width: 700, height: 420, transformOrigin: "120px 60px", rotate: `${swing}deg`, ...enter(f, mp - 6, { y: -120, s: 0.6, damping: 10 }), opacity: f < mp - 6 ? 0 : 1 }}>
                <div style={{ position: "absolute", inset: 0, clipPath: "polygon(18% 0, 100% 0, 100% 100%, 18% 100%, 0 50%)", background: `linear-gradient(160deg, ${K.accentHi}, ${K.accent} 55%, #A87C22)`, boxShadow: `0 0 60px ${K.accentGlow}` }} />
                <div style={{ position: "absolute", left: 60, top: 185, width: 50, height: 50, borderRadius: 50, background: K.bg }} />
                <div style={{ position: "absolute", left: 170, top: 60, fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.15, color: "#1A1306" }}>MIỄN PHÍ</div>
                <div style={{ position: "absolute", left: 175, top: 210, fontFamily: MONO, fontWeight: 700, fontSize: 58, color: "#2A1D05" }}>
                  $0.00<span style={{ fontSize: 30 }}> / 1M token</span>
                  {f >= kc && <div style={{ position: "absolute", left: -10, top: 32, height: 9, width: `${lerp(f, kc, kc + 8, 0, 110)}%`, background: K.warn, borderRadius: 5, boxShadow: `0 0 18px ${K.warn}` }} />}
                </div>
                {f >= kc && <div style={{ position: "absolute", left: 560, top: 150, fontFamily: FONT, fontWeight: 800, fontSize: 150, color: K.warn, ...enter(f, kc + 4, { s: 2, y: 0 }) }}>?</div>}
              </div>
            </Glitch>
            <Glass at={tm - 4} x={250} y={820} w={580} h={170} style={{ ...row, justifyContent: "center", gap: 24 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 110, lineHeight: 1, color: K.accentHi }}>∞</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 44 }}>Dùng thoải mái</div>
            </Glass>
            <XMark at={tm + 6} x={288} y={838} size={140} />
            <Stamp at={ktt} x={540} y={1150} text="CÓ ĐIỀU KIỆN" size={92} rot={-7} />
            <Burst at={ktt + 2} x={540} y={1150} r={380} color={K.warn} />
          </Shake>
        ),
      },
      {
        a: q("Điều kiện", 0, -3), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 540 - 150, top: 330, rotate: `${Math.sin(f / 3) * 4 * Math.max(0, 1 - (f - dk) / 40)}deg`, ...enter(f, dk - 3, { s: 0.4, y: 40 }) }}>
              <Padlock size={300} open={0} />
            </div>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              <circle cx={540} cy={510} r={260 * spr(f, dk, 14, 90)} fill="none" stroke={K.accent} strokeOpacity={0.4} strokeWidth={3} strokeDasharray="6 14" strokeDashoffset={f * 1.5} />
            </svg>
            <Chip3 at={dk + 8} x={90} y={300} text="Nạp tiền?" />
            <Chip3 at={dk + 14} x={720} y={420} text="Điểm danh?" />
            <Chip3 at={dk + 20} x={110} y={700} text="Hệ số?" />
            <Meter x={140} y={940} w={800} v={0.04 + 0.02 * Math.sin(f / 6)} label="Hạn mức" right="Đang khóa" tone="warn" />
            <PunchText at={q("xem trước.", 0, -2)} y={1130} text="Xem trước" size={120} gold />
          </>
        ),
      },
    ]} />
  );
};

/** Nhãn câu hỏi trôi lơ lửng. */
const Chip3: React.FC<{ at: number; x: number; y: number; text: string }> = ({ at, x, y, text }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin(f / 14 + x) * 10, ...enter(f, at, { s: 0.5, y: 30, damping: 10 }) }}>
      <Pill tone="glass" size={38}><span style={{ color: K.accentHi }}>{text}</span></Pill>
    </div>
  );
};

/* ═════════════ 1 · APInex là gì ═════════════ */
const FREE = [["free/deepseek-v4.1-flash", "$0.00"], ["free/glm-5.3-flash", "$0.00"], ["free/qwen-3.8-max", "$0.00"]];
const PAID = [["claude-sonnet-5.5", "$0.40"], ["gpt-6.1-sol", "$0.30"], ["gemini-4-argon", "$0.60"]];
export const A1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const ax = q("APInex", 0, -4);
  const b3 = q("bên thứ ba,");
  const gom = q("gom", 0, -3);
  const dv = q("Dịch vụ", 0, -3), mp = q("miễn phí"), tt = q("tính tiền");
  const kp = q("Đây không phải", 0, -3), cc = q("chính chủ");
  return (
    <Beats end={end} list={[
      {
        a: ax, t: "zoom", el: (
          <>
            <Mascot at={ax} x={330} y={190} w={420} from={60} />
            <Wordmark at={ax + 4} x={110} y={600} w={860} />
            <Burst at={ax + 16} x={900} y={686} r={300} />
            {/* sơ đồ cổng: Bạn → APInex → nhà cung cấp */}
            <In at={q("cổng API", 0, -2)} x={90} y={900} s={0.5}><IcoTile name="user" size={150} on /></In>
            <In at={q("cổng API", 0, 4)} x={465} y={900} s={0.5}><IcoTile name="share" size={150} on /></In>
            <In at={q("cổng API", 0, 10)} x={840} y={900} s={0.5}><IcoTile name="cloud" size={150} /></In>
            <Wire at={q("cổng API", 0, 2)} d="M250 975 H455" dots={2} />
            <Wire at={q("cổng API", 0, 8)} d="M625 975 H830" dots={2} />
            <CPill at={b3} y={1110} tone="accent" size={44}>Cổng API bên thứ ba</CPill>
          </>
        ),
      },
      {
        a: gom, t: "whipL", el: (
          <>
            <Glass at={gom} x={140} y={420} w={800} h={560} on={gom + 4} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ ...row, gap: 18 }}><Ico name="user" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 52 }}>1 tài khoản</span></div>
              <Wordmark at={gom + 2} x={230} y={130} w={340} reveal={10} />
            </Glass>
            {BRANDS.map((b, k) => {
              const at = gom + 4 + k * 3;
              const p = spr(f, at, 13, 120);
              const sx = k % 2 ? 1180 : -220, sy = 200 + k * 220;
              const tx = 225 + (k % 3) * 240, ty = 640 + Math.floor(k / 3) * 165;
              if (f < at) return null;
              return <div key={b.id} style={{ position: "absolute", left: sx + (tx - sx) * p, top: sy + (ty - sy) * p, rotate: `${(1 - p) * (k % 2 ? 60 : -60)}deg` }}><Brand id={b.id} size={140} /></div>;
            })}
            <PunchText at={gom + 2} y={200} text="Gom về một chỗ" size={92} gold />
          </>
        ),
      },
      {
        a: dv, t: "zoom", el: (
          <>
            <In at={mp - 6} x={60} y={250} w={460}><div style={{ textAlign: "center" }}><Pill tone="ok" size={32}>MIỄN PHÍ</Pill></div></In>
            <In at={tt - 6} x={560} y={250} w={460}><div style={{ textAlign: "center" }}><Pill tone="accent" size={30}>TÍNH THEO LƯỢNG DÙNG</Pill></div></In>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              <line x1={540} y1={250} x2={540} y2={250 + 900 * lerp(f, dv, dv + 20, 0, 1)} stroke={K.accent} strokeOpacity={0.5} strokeWidth={3} strokeDasharray="8 12" />
            </svg>
            {[...FREE.map((m, k) => ({ m, k, free: true, at: mp + k * 4 })), ...PAID.map((m, k) => ({ m, k, free: false, at: tt + k * 4 }))].map(({ m, k, free, at }) => {
              if (f < at - 8) return null;
              const p = spr(f, at, 13, 130);
              const tx = free ? 60 : 560, ty = 420 + k * 230;
              const sx = 340, sy = 80;
              return (
                <div key={m[0]} style={{ position: "absolute", left: sx + (tx - sx) * p, top: sy + (ty - sy) * p, width: 460, height: 190, boxSizing: "border-box", padding: "26px 28px", borderRadius: 26, background: "linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03))", border: `2px solid ${free ? "rgba(61,220,132,0.65)" : "rgba(212,168,67,0.7)"}`, boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${free ? "rgba(61,220,132,0.25)" : K.accentGlow}`, opacity: Math.min(1, p * 1.5), rotate: `${(1 - p) * (free ? -25 : 25)}deg` }}>
                  <div style={{ fontFamily: MONO, fontSize: 28, color: K.text, whiteSpace: "nowrap" }}>{m[0]}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 62, color: free ? K.ok : K.accentHi, marginTop: 8 }}>{m[1]}<span style={{ fontSize: 26, color: K.muted, fontWeight: 600 }}> / 1M token</span></div>
                </div>
              );
            })}
            <In at={tt + 14} x={60} y={1150} w={960}><div style={{ textAlign: "center" }}><Kicker size={22} color={K.muted}>Ví dụ trong README của APInex · giá có thể đổi</Kicker></div></In>
          </>
        ),
      },
      {
        a: kp, t: "zoom", el: (
          <Shake at={cc} amp={18}>
            <In at={kp} x={170} y={250} s={0.5}><div style={{ textAlign: "center" }}><Brand id="gpt" size={200} /><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, marginTop: 16, color: K.text }}>OpenAI</div></div></In>
            <In at={kp + 4} x={710} y={250} s={0.5}><div style={{ textAlign: "center" }}><AnthropicTile size={200} /><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, marginTop: 16, color: K.text }}>Anthropic</div></div></In>
            <Kicker size={26} color={K.muted}><span style={{ position: "absolute", left: 0, top: 560, width: 1080, textAlign: "center", opacity: f >= kp + 8 ? 1 : 0 }}>API chính chủ</span></Kicker>
            <Wordmark at={kp + 6} x={240} y={940} w={600} reveal={10} />
            <Wire at={kp + 12} d="M420 930 C 400 760, 300 700, 270 640" dots={2} />
            <Wire at={kp + 14} d="M660 930 C 680 760, 780 700, 810 640" dots={2} />
            <In at={q("không phải", 0, 0)} x={0} y={690} w={1080} s={2.2}><div style={{ textAlign: "center" }}><GradNum size={170}>≠</GradNum></div></In>
            <Stamp at={cc} x={540} y={1210} text="KHÔNG PHẢI CHÍNH CHỦ" size={64} rot={-5} />
            <Burst at={cc + 2} x={540} y={1210} r={360} color={K.warn} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Điều kiện: $7, điểm danh, thuê bao ═════════════ */
const DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
export const A2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const hd = q("hướng dẫn");
  const g7 = q("APInex hiện ghi", 0, -3), s7 = q("7"), mo = q("mở"), hm = q("hạn mức"), nm = q("nhóm miễn phí.");
  const tk = q("Tài khoản còn", 0, -3), dd = q("điểm danh"), tr = q("trừ trường hợp"), gt = q("gói thuê bao");
  const vv = q("Vì vậy,", 0, -3), dk = q("đăng ký"), dm = q("dùng mãi"), kt = q("không tốn"), dn = q("đồng nào.");
  const open = spr(f, mo, 10, 140);
  const fill = lerp(f, hm, hm + 24, 0, 0.82);
  const subOn = spr(f, tr, 14, 120);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={4} y={170} text="Đọc kỹ" size={120} gold />
            <Glass at={hd - 8} x={130} y={400} w={820} h={760} on={hd}>
              <div style={{ ...row, gap: 16, marginBottom: 36 }}><Ico name="book" size={50} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Hướng dẫn tích hợp</span></div>
              <Lines n={11} w={740} hot={6} hotAt={q("tích hợp.")} gap={30} />
            </Glass>
            <ScanLine at={hd} x={130} y={400} w={820} h={760} dur={40} />
            <Magnifier at={hd + 2} size={210} path={[[hd, 330, 620], [hd + 14, 700, 760], [q("tích hợp.", 0, -4), 420, 905]]} />
          </>
        ),
      },
      {
        a: g7, t: "whipL", el: (
          <Shake at={s7} amp={20}>
            <In at={g7} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>APInex hiện ghi</Kicker></div></In>
            <In at={s7 - 4} x={0} y={230} w={1080} s={2.6} dy={0}><div style={{ ...row, justifyContent: "center", gap: 18 }}><span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 60, color: K.muted }}>từ</span><GradNum size={300}>$7</GradNum></div></In>
            <Burst at={s7} x={560} y={420} r={360} n={22} />
            {[0, 1, 2, 3, 4].map((k) => {
              const t = f - s7 - k * 2;
              if (t < 0 || t > 40) return null;
              const x = 540 + Math.cos(k * 1.3 + 0.4) * t * 12, y = 420 - t * 14 + t * t * 0.45;
              return <div key={k} style={{ position: "absolute", left: x, top: y, opacity: 1 - t / 40 }}><Ico name="coin" size={70} color={K.accentHi} /></div>;
            })}
            <div style={{ position: "absolute", left: 160, top: 640, ...enter(f, mo - 10, { s: 0.5 }), opacity: f < mo - 10 ? 0 : 1, rotate: `${Math.sin(f / 2) * 6 * Math.max(0, 1 - Math.abs(f - mo) / 10)}deg` }}>
              <Padlock size={190} open={open} color={open > 0.5 ? K.ok : K.accentHi} />
            </div>
            <Burst at={mo + 3} x={255} y={760} r={220} color={K.ok} />
            <Meter x={420} y={720} w={540} v={fill} label="Hạn mức hằng ngày" tone="ok" right={f >= hm ? "Mở" : ""} />
            <CPill at={nm} y={1000} tone="ok" size={40}>cho nhóm miễn phí</CPill>
          </Shake>
        ),
      },
      {
        a: tk, t: "zoom", el: (
          <>
            <In at={tk} x={0} y={180} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Điểm danh mỗi ngày</Kicker></div></In>
            <div style={{ position: "absolute", left: 70, top: 260, width: 940, display: "flex", gap: 14, opacity: 1 - 0.6 * subOn }}>
              {DAYS.map((d, k) => {
                const at = dd + k * 4;
                const on = f >= at;
                return (
                  <div key={d} style={{ width: 122, height: 170, borderRadius: 22, border: `2px solid ${on ? K.accent : K.line}`, background: on ? "rgba(212,168,67,0.14)" : "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly", fontFamily: FONT, ...enter(f, tk + k * 2, { y: 40, s: 0.6 }) }}>
                    <span style={{ fontWeight: 700, fontSize: 32, color: K.muted }}>{d}</span>
                    <Tick at={at} size={56} />
                  </div>
                );
              })}
            </div>
            <Cursor at={dd - 14} click={dd} from={[900, 900]} to={[130, 400]} />
            <div style={{ position: "absolute", left: 0, top: 560, width: 1080, display: "flex", justifyContent: "center", opacity: f >= tr ? 1 : 0 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.warn, ...enter(f, tr, { s: 1.8, y: 0 }) }}>TRỪ KHI</div>
            </div>
            <Glass at={gt - 6} x={140} y={700} w={800} h={300} tone="accent" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", translate: `0px ${(1 - subOn) * 300}px` }}>
              <div style={{ ...row, gap: 16 }}><Ico name="star" size={60} color="#1A1306" /><span style={{ fontWeight: 800, fontSize: 56 }}>Gói thuê bao</span></div>
              <div style={{ ...row, gap: 12, marginTop: 16, fontSize: 36, fontWeight: 700 }}><span style={{ width: 22, height: 22, borderRadius: 22, background: "#137A3E", boxShadow: "0 0 16px #3DDC84", opacity: 0.6 + 0.4 * Math.sin(f / 4) }} />Đang hoạt động</div>
            </Glass>
            <CPill at={q("hoạt động.")} y={1080} tone="ok" size={36}>Không cần điểm danh</CPill>
          </>
        ),
      },
      {
        a: vv, t: "zoom", el: (
          <Shake at={dn} amp={22} dur={14}>
            <Glitch from={dn} to={dn + 26}>
              <In at={dk - 4} x={90} y={430} s={0.5}><Glass at={0} x={0} y={0} w={280} h={240} on={dk} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}><Ico name="user" size={80} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 38 }}>Đăng ký</span></Glass></In>
              <In at={dm - 4} x={400} y={430} s={0.5}><Glass at={0} x={0} y={0} w={280} h={240} on={dm} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}><span style={{ fontWeight: 800, fontSize: 110, lineHeight: 1, color: K.accentHi }}>∞</span><span style={{ fontWeight: 800, fontSize: 38 }}>Dùng mãi</span></Glass></In>
              <In at={kt - 4} x={710} y={430} s={0.5}><Glass at={0} x={0} y={0} w={280} h={240} on={kt} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}><span style={{ fontWeight: 800, fontSize: 100, lineHeight: 1.05, color: K.accentHi }}>0đ</span><span style={{ fontWeight: 800, fontSize: 38 }}>Mãi mãi</span></Glass></In>
              <Wire at={dm - 6} d="M375 550 H395" width={5} />
              <Wire at={kt - 6} d="M685 550 H705" width={5} />
            </Glitch>
            <PunchText at={q("đừng hiểu")} y={200} text="Đừng hiểu là" size={96} />
            <XMark at={dn - 4} x={300} y={330} size={480} />
            <Stamp at={dn} x={540} y={1020} text="HIỂU SAI" size={120} rot={-8} />
            <Burst at={dn + 2} x={540} y={1020} r={420} color={K.warn} n={22} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Hệ số tiêu hao ═════════════ */
export const A3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const kb = q("không nhất thiết"), gu = q("gửi"), nh = q("nhận.");
  const ad = q("Dịch vụ áp dụng", 0, -3), hs = q("hệ số"), tmh = q("tùy mô hình.");
  const v3 = q("Với hệ số", 0, -3), ba = q("ba,"), mn = q("một nghìn"), tru = q("trừ");
  const kh = q("Khi thử,", 0, -3), nn = q("nhìn");
  const drain = lerp(f, tru + 6, tru + 30, 1, 0.55);
  const dial = spr(f, hs, 12, 80) * 300 + spr(f, tmh, 12, 80) * 60;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={kb} amp={16}>
            <NumBox at={gu - 6} x={80} y={420} w={420} label="Token gửi + nhận"><Counter at={gu} dur={nh - gu + 10} from={0} to={1000} fmt={(n) => Math.round(n).toLocaleString("vi-VN")} /></NumBox>
            <NumBox at={6} x={580} y={420} w={420} tone="warn" label="Hạn mức bị trừ">?</NumBox>
            <In at={kb} x={0} y={680} w={1080} s={2.5} dy={0}><div style={{ textAlign: "center" }}><GradNum size={220}>≠</GradNum></div></In>
            <PunchText at={kb} y={180} text="Không nhất thiết bằng" size={76} gold />
            {/* luồng token chạy lên/xuống */}
            {Array.from({ length: 12 }).map((_, k) => {
              const t = (f - gu + k * 6) % 60;
              if (f < gu) return null;
              const up = k % 2 === 0;
              return <div key={k} style={{ position: "absolute", left: up ? 180 + (k % 3) * 60 : 290 + (k % 3) * 60, top: up ? 1180 - t * 4 : 950 + t * 4, width: 22, height: 22, borderRadius: 6, background: up ? K.accentHi : K.ok, opacity: 0.8 * (1 - t / 60) }} />;
            })}
            <In at={gu} x={120} y={1240}><Pill tone="glass" size={30}>↑ Gửi</Pill></In>
            <In at={nh} x={330} y={1240}><Pill tone="ok" size={30}>↓ Nhận</Pill></In>
          </Shake>
        ),
      },
      {
        a: ad, t: "whipR", el: (
          <>
            <In at={ad} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Hệ số tiêu hao</Kicker></div></In>
            {/* núm xoay "hệ số" */}
            <div style={{ position: "absolute", left: 340, top: 250, width: 400, height: 400, ...enter(f, ad + 2, { s: 0.4 }) }}>
              <svg width={400} height={400} viewBox="0 0 400 400">
                {Array.from({ length: 24 }).map((_, k) => {
                  const a = (k / 24) * Math.PI * 2;
                  return <line key={k} x1={200 + Math.cos(a) * 170} y1={200 + Math.sin(a) * 170} x2={200 + Math.cos(a) * 190} y2={200 + Math.sin(a) * 190} stroke={K.accent} strokeWidth={k % 6 ? 3 : 7} />;
                })}
                <circle cx={200} cy={200} r={145} fill="url(#dialg)" stroke={K.accentHi} strokeWidth={4} />
                <defs><radialGradient id="dialg"><stop offset="0" stopColor="#3A2C10" /><stop offset="1" stopColor="#14100A" /></radialGradient></defs>
                <g transform={`rotate(${dial} 200 200)`}><rect x={192} y={70} width={16} height={80} rx={8} fill={K.accentHi} /></g>
                <text x={200} y={230} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={80} fill={K.text}>×{f >= tmh ? 3 : f >= hs + 10 ? 2 : 1}</text>
              </svg>
            </div>
            {["Mô hình A", "Mô hình B", "Mô hình C"].map((m, k) => {
              const at = tmh - 6 + k * 4;
              const roll = f < at + 10 ? Math.floor((f / 2) % 4) + 1 : k + 1;
              return (
                <Glass key={m} at={at} x={140} y={720 + k * 170} w={800} h={140} on={at + 10} style={{ ...row, justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: 44 }}>{m}</span>
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: K.accentHi }}>×{roll}</span>
                </Glass>
              );
            })}
            <In at={tmh + 10} x={0} y={1240} w={1080}><div style={{ textAlign: "center" }}><Kicker size={22} color={K.muted}>Số liệu minh họa</Kicker></div></In>
          </>
        ),
      },
      {
        a: v3, t: "zoom", el: (
          <Shake at={tru} amp={20} dur={14}>
            <PunchText at={ba - 2} y={170} text="Hệ số ×3" size={130} gold />
            <NumBox at={mn - 6} x={240} y={360} w={600} label="1 yêu cầu (gửi + nhận)"><Counter at={mn} dur={14} from={0} to={1000} /><span style={{ fontSize: 44 }}> token</span></NumBox>
            <In at={mn + 10} x={0} y={615} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={100}>↓ ×3</GradNum></div></In>
            <NumBox at={tru - 4} x={240} y={760} w={600} tone="warn" label="Hạn mức bị trừ">−<Counter at={tru} dur={14} from={0} to={3000} /></NumBox>
            <Meter x={140} y={1090} w={800} v={drain} label="Hạn mức còn lại" right={`${Math.round(drain * 100)}%`} tone={f >= tru + 6 ? "warn" : "accent"} />
            {f >= tru + 6 && f < tru + 14 && <AbsoluteFill style={{ background: "rgba(255,77,77,0.18)" }} />}
            <Burst at={tru + 4} x={540} y={885} r={360} color={K.warn} />
          </Shake>
        ),
      },
      {
        a: kh, t: "rise", el: (
          <>
            <Glass at={kh} x={90} y={300} w={900} h={900} style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ ...row, gap: 0, height: 110, borderBottom: `2px solid ${K.line}`, padding: "0 30px" }}>
                <Img src={staticFile(M("ax_wordmark.png"))} style={{ width: 200, height: 40 }} />
                <div style={{ flex: 1 }} />
                {["Khóa", "Số dư", "Sử dụng"].map((t, k) => {
                  const on = k === 2 && f >= nn;
                  return <div key={t} style={{ marginLeft: 16, padding: "12px 22px", borderRadius: 14, fontSize: 30, fontWeight: 700, color: on ? "#1A1306" : K.muted, background: on ? K.accent : "transparent" }}>{t}</div>;
                })}
              </div>
              <div style={{ padding: 40, opacity: f >= nn + 4 ? 1 : 0.15 }}>
                <div style={{ fontWeight: 800, fontSize: 44, marginBottom: 26 }}>Sử dụng thực tế</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 360, borderBottom: `2px solid ${K.line}` }}>
                  {[0.35, 0.6, 0.45, 0.8, 0.5, 0.95, 0.7].map((v, k) => (
                    <div key={k} style={{ flex: 1, height: `${v * 100 * spr(f, nn + 4 + k * 2, 14, 100)}%`, borderRadius: "12px 12px 4px 4px", background: k === 5 ? K.accent : "rgba(212,168,67,0.35)", boxShadow: k === 5 ? `0 0 30px ${K.accentGlow}` : "none" }} />
                  ))}
                </div>
                <div style={{ ...row, justifyContent: "space-between", marginTop: 30, fontSize: 34 }}>
                  <span style={{ color: K.muted }}>Hạn mức đã trừ</span>
                  <span style={{ fontWeight: 800, color: K.accentHi }}><Counter at={nn + 10} dur={18} from={0} to={3000} /></span>
                </div>
              </div>
            </Glass>
            <Cursor at={kh + 4} click={nn} from={[500, 1200]} to={[880, 355]} />
            <PunchText at={q("thực tế")} y={160} text="Xem số thật" size={96} gold />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Bắt đầu & kết nối công cụ ═════════════ */
const FIELDS: [string, string, string][] = [["Địa chỉ API", "https://api.apinex.bond", "địa chỉ API,"], ["Khóa", "sk-apx-••••••••••", "khóa và"], ["Mã mô hình", "claude-sonnet-5.5", "mã mô hình."]];
export const A4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const dm = q("danh mục,"), dk = q("điều kiện"), sd = q("số dư"), tk = q("tạo khóa.");
  const kn = q("Khi nối", 0, -3), ct = q("công cụ");
  const hd = q("APInex có", 0, -3), cl = q("Claude"), cx = q("Codex,");
  const nk = q("nhưng không", 0, -3), mc = q("mọi công cụ"), dan = q("dán khóa"), ch = q("là chạy.");
  const drag = spr(f, dan - 6, 16, 110);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={4} y={170} text="Trước khi tạo khóa" size={84} gold />
            <StepRow at={dm - 8} on={dm} done={dm + 6} y={360} icon="layers" label="Danh mục mô hình" />
            <StepRow at={dk - 8} on={dk} done={dk + 6} y={540} icon="search" label="Điều kiện hiện tại" />
            <StepRow at={sd - 8} on={sd} done={sd + 6} y={720} icon="coin" label="Số dư" />
            <Glass at={tk - 12} x={300} y={950} w={480} h={140} tone={f >= tk ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="key" size={60} color={f >= tk ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 48 }}>Tạo khóa</span>
            </Glass>
            <Cursor at={tk - 14} click={tk} from={[900, 1250]} to={[620, 1030]} />
            <Burst at={tk + 2} x={540} y={1020} r={300} />
          </>
        ),
      },
      {
        a: kn, t: "whipL", el: (
          <>
            <In at={kn} x={90} y={220}><div style={{ ...row, gap: 20 }}><IcoTile name="monitor" size={130} on={f >= ct} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 48, color: K.text }}>Công cụ lập trình</span></div></In>
            <Wire at={ct} d="M155 360 V 470" width={4} dots={2} />
            <Glass at={kn + 6} x={90} y={470} w={900} h={700} on={ct}>
              <div style={{ ...row, gap: 12, marginBottom: 30 }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 20, height: 20, borderRadius: 20, background: c }} />)}
                <span style={{ marginLeft: 16, fontFamily: MONO, fontSize: 26, color: K.muted }}>cấu hình kết nối</span>
              </div>
              {FIELDS.map(([lab, val, cue]) => {
                const at = q(cue, 0, -4);
                return (
                  <div key={lab} style={{ marginBottom: 34, opacity: f >= at - 10 ? 1 : 0.3 }}>
                    <div style={{ fontSize: 30, fontWeight: 700, color: f >= at ? K.accentHi : K.muted, marginBottom: 10 }}>{lab}</div>
                    <div style={{ ...row, justifyContent: "space-between", height: 92, boxSizing: "border-box", padding: "0 26px", borderRadius: 18, background: "rgba(0,0,0,0.35)", border: `2px solid ${f >= at ? K.accent : K.line}` }}>
                      <span style={{ fontFamily: MONO, fontSize: 34, color: K.text }}>{f >= at ? <Typed at={at} text={val} cps={1.6} caret={f < at + val.length / 1.6 + 6} /> : ""}</span>
                      {f >= at && <Tick at={at + Math.ceil(val.length / 1.6) + 2} size={50} color={K.ok} />}
                    </div>
                  </div>
                );
              })}
            </Glass>
            <PunchText at={q("cần cấu hình")} y={1205} text="Cấu hình đúng" size={70} gold />
          </>
        ),
      },
      {
        a: hd, t: "zoom", el: (
          <>
            <Wordmark at={hd} x={240} y={200} w={600} reveal={10} />
            <Kicker size={30}><span style={{ position: "absolute", left: 0, top: 360, width: 1080, textAlign: "center", opacity: f >= hd + 8 ? 1 : 0 }}>Có hướng dẫn cho</span></Kicker>
            {([["claude", "Claude Code", cl], ["codex", "Codex", cx]] as [BrandId, string, number][]).map(([id, name, at], k) => (
              <Glass key={id} at={at - 6} x={80 + k * 480} y={460} w={440} h={560} on={at} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
                <Brand id={id} size={220} />
                <span style={{ fontWeight: 800, fontSize: 52 }}>{name}</span>
                <Tick at={at + 8} size={70} color={K.ok} />
              </Glass>
            ))}
            <Burst at={cl + 2} x={300} y={640} r={240} />
            <Burst at={cx + 2} x={780} y={640} r={240} />
          </>
        ),
      },
      {
        a: nk, t: "zoom", el: (
          <Shake at={ch} amp={20} dur={14}>
            <PunchText at={mc - 2} y={170} text="Dán khóa = chạy?" size={96} />
            <Glitch from={ch} to={ch + 24}>
              <Glass at={nk + 4} x={240} y={480} w={600} h={460} tone={f >= ch ? "warn" : "glass"} style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ ...row, gap: 10, height: 70, padding: "0 24px", borderBottom: `2px solid ${K.line}` }}>
                  {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 18, height: 18, borderRadius: 18, background: c }} />)}
                  <span style={{ marginLeft: 12, fontSize: 28, color: K.muted, fontWeight: 600 }}>Công cụ bất kỳ</span>
                </div>
                <div style={{ padding: 36, fontFamily: MONO, fontSize: 30, lineHeight: 1.6, color: f >= ch ? "#FFB3B3" : K.muted }}>
                  {f >= ch ? <>✕ Sai địa chỉ API<br />✕ Sai mã mô hình</> : <>Chờ cấu hình…</>}
                </div>
              </Glass>
            </Glitch>
            {/* thẻ khóa bị kéo thả vào công cụ */}
            <div style={{ position: "absolute", left: 120 + (330 - 120) * drag, top: 1100 + (720 - 1100) * drag, scale: String(1 - 0.25 * drag), ...enter(f, nk + 6, { y: 60, s: 0.6 }), opacity: f < nk + 6 ? 0 : 1 }}>
              <div style={{ ...row, gap: 16, padding: "22px 30px", borderRadius: 24, background: K.accent, boxShadow: `0 0 40px ${K.accentGlow}` }}>
                <Ico name="key" size={54} color="#1A1306" /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#1A1306" }}>sk-apx-••••</span>
              </div>
            </div>
            <Cursor at={dan - 14} click={dan - 6} from={[700, 1300]} to={[200, 1150]} />
            <Stamp at={ch} x={540} y={1180} text="CHƯA CHẮC CHẠY" size={70} rot={-6} />
            <Burst at={ch + 2} x={540} y={710} r={380} color={K.warn} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Thử an toàn ═════════════ */
export const A5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const tv = q("tác vụ nhỏ"), kc = q("không chứa");
  const rk = q("rồi kiểm tra", 0, -3), kq = q("kết quả,"), td = q("tốc độ"), lh = q("lượng hạn mức");
  const cx = q("Chưa xác minh", 0, -3), cs = q("chính sách"), dg = q("đừng gửi"), mn = q("mã nguồn"), tt = q("thông tin");
  const gk = q("Giữ kín", 0, -3), kk = q("khóa API"), dk = q("đọc điều khoản"), nt = q("nạp tiền.");
  const needle = -90 + 150 * spr(f, td, 10, 60);
  const block = (at: number) => {
    const go = lerp(f, at, at + 18, 0, 1);
    const back = spr(f, dg + 2, 9, 200);
    return f < dg ? go : 1 - 0.5 * back;
  };
  const vault = spr(f, kk, 14, 120);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={4} y={170} text="Thử nhỏ trước" size={110} gold />
            <Glass at={tv - 6} x={190} y={420} w={700} h={420} on={tv} style={{ scale: String(1.25 - 0.25 * spr(f, tv, 12, 120)) }}>
              <div style={{ ...row, gap: 16, marginBottom: 26 }}><Ico name="target" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Tác vụ nhỏ</span></div>
              <div style={{ fontFamily: MONO, fontSize: 32, color: K.muted, lineHeight: 1.5 }}><Typed at={tv + 4} text={'"Tóm tắt đoạn văn mẫu này"'} cps={1.4} /></div>
            </Glass>
            <In at={kc} x={0} y={920} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 18 }}><IcoTile name="shield" size={110} on /><Pill tone="ok" size={38}>Không dữ liệu nhạy cảm</Pill></div></In>
          </>
        ),
      },
      {
        a: rk, t: "whipR", el: (
          <>
            <In at={rk} x={0} y={180} w={1080}><div style={{ textAlign: "center" }}><Kicker size={32}>Kiểm tra 3 thứ</Kicker></div></In>
            <Glass at={kq - 6} x={60} y={330} w={300} h={420} on={kq} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <Tick at={kq + 4} size={130} color={K.ok} />
              <span style={{ fontWeight: 800, fontSize: 40 }}>Kết quả</span>
            </Glass>
            <Glass at={td - 6} x={390} y={330} w={300} h={420} on={td} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <svg width={200} height={130} viewBox="0 0 200 130">
                <path d="M20 115 A80 80 0 0 1 180 115" fill="none" stroke={K.line} strokeWidth={14} strokeLinecap="round" />
                <path d="M20 115 A80 80 0 0 1 180 115" fill="none" stroke={K.accent} strokeWidth={14} strokeLinecap="round" strokeDasharray={251} strokeDashoffset={251 * (1 - (needle + 90) / 180)} />
                <g transform={`rotate(${needle} 100 115)`}><line x1={100} y1={115} x2={100} y2={45} stroke={K.text} strokeWidth={7} strokeLinecap="round" /></g>
                <circle cx={100} cy={115} r={10} fill={K.text} />
              </svg>
              <span style={{ fontWeight: 800, fontSize: 40 }}>Tốc độ</span>
            </Glass>
            <Glass at={lh - 6} x={720} y={330} w={300} h={420} on={lh} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <span style={{ fontWeight: 800, fontSize: 64, color: "#FFB3B3" }}>−<Counter at={lh} dur={16} from={0} to={3000} /></span>
              <span style={{ fontWeight: 800, fontSize: 36, textAlign: "center" }}>Hạn mức bị trừ</span>
            </Glass>
            <Meter x={140} y={880} w={800} v={lerp(f, lh, lh + 20, 1, 0.7)} label="Hạn mức" right={f >= lh ? "đã trừ" : ""} />
          </>
        ),
      },
      {
        a: cx, t: "zoom", el: (
          <Shake at={dg} amp={20}>
            <In at={cx} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Chưa xác minh</Kicker></div></In>
            <CPill at={cs} y={230} tone="glass" size={38}>Chính sách lưu dữ liệu <span style={{ color: K.accentHi }}>?</span></CPill>
            <Wordmark at={cx + 2} x={290} y={1040} w={500} reveal={10} />
            {/* vạch chặn */}
            {f >= dg && <div style={{ position: "absolute", left: 90, top: 900, width: 900 * lerp(f, dg, dg + 8, 0, 1), height: 20, borderRadius: 10, background: `repeating-linear-gradient(45deg, ${K.warn} 0 30px, #3A0E0E 30px 60px)`, boxShadow: `0 0 30px ${K.warn}` }} />}
            {([["</>", "Mã nguồn riêng", mn, 120], ["user", "Thông tin khách hàng", tt, 580]] as [string, string, number, number][]).map(([ic, lab, at, x]) => {
              const p = block(cx + 6);
              return (
                <div key={lab} style={{ position: "absolute", left: x, top: 360 + 380 * p, width: 380, ...enter(f, Math.min(at, cx + 6) - 4, { y: -40, s: 0.6 }) }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "30px 20px", borderRadius: 26, background: "rgba(255,255,255,0.07)", border: `2px solid ${f >= dg ? K.warn : K.line}`, fontFamily: FONT, color: K.text }}>
                    {ic === "</>" ? <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 64, color: K.accentHi }}>{"</>"}</span> : <Ico name="user" size={70} color={K.accentHi} />}
                    <span style={{ fontWeight: 800, fontSize: 32, whiteSpace: "nowrap" }}>{lab}</span>
                  </div>
                </div>
              );
            })}
            <Stamp at={dg} x={540} y={830} text="ĐỪNG GỬI" size={100} rot={-7} />
            <Burst at={dg + 2} x={540} y={900} r={400} color={K.warn} n={22} />
          </Shake>
        ),
      },
      {
        a: gk, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 120 + (380 - 120) * vault, top: 300, scale: String(1 - 0.55 * vault), opacity: 1 - lerp(f, kk + 10, kk + 16, 0, 1), ...enter(f, gk, { s: 0.6 }) }}><GoldKey w={300} /></div>
            <div style={{ position: "absolute", left: 640, top: 230, ...enter(f, gk + 2, { s: 0.5 }) }}><Padlock size={220} open={1 - spr(f, kk + 12, 9, 200)} /></div>
            <Burst at={kk + 14} x={750} y={360} r={240} />
            <CPill at={kk + 8} y={540} tone="accent" size={40}>Giữ kín khóa API</CPill>
            <Glass at={dk - 6} x={140} y={680} w={520} h={560} on={dk}>
              <div style={{ ...row, gap: 14, marginBottom: 26 }}><Ico name="book" size={46} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 40 }}>Điều khoản</span></div>
              <Lines n={9} w={440} hot={4} hotAt={dk + 14} gap={24} />
            </Glass>
            <Magnifier at={dk} size={170} path={[[dk, 300, 830], [dk + 12, 480, 1000], [dk + 24, 330, 1080]]} />
            <Glass at={nt - 8} x={700} y={900} w={300} h={150} tone={f >= nt + 4 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 12 }}>
              <Ico name="coin" size={50} color={f >= nt + 4 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 40 }}>Nạp tiền</span>
            </Glass>
            <Wire at={nt - 6} d="M660 960 H 695" width={5} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Kết + kêu gọi ═════════════ */
export const A6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const yt = q("ý tưởng"), da = q("dự án nhỏ,");
  const kp = q("không phải", 0, -3), bd = q("bảo đảm"), mp = q("miễn phí vĩnh viễn.");
  const bl = q("Bình luận", 0, -3), kn = q("kết nối,");
  const cs = q("chia sẻ", 0, -3);
  const td = q("theo dõi", 0, -3);
  const tools: [BrandId, string][] = [["claude", "Claude Code"], ["codex", "Codex"]];
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={4} y={170} text="Đáng thử khi" size={110} gold />
            <Glass at={yt - 6} x={90} y={420} w={420} h={480} on={yt} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="brain" size={150} on={f >= yt} />
              <span style={{ fontWeight: 800, fontSize: 46 }}>Thử ý tưởng</span>
              <Tick at={yt + 6} size={70} color={K.ok} />
            </Glass>
            <Glass at={da - 6} x={570} y={420} w={420} h={480} on={da} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="box" size={150} on={f >= da} />
              <span style={{ fontWeight: 800, fontSize: 46 }}>Dự án nhỏ</span>
              <Tick at={da + 6} size={70} color={K.ok} />
            </Glass>
            <Burst at={da + 8} x={780} y={660} r={260} color={K.ok} />
          </>
        ),
      },
      {
        a: kp, t: "zoom", el: (
          <Shake at={mp + 4} amp={20}>
            <PunchText at={kp + 2} y={170} text="Không phải" size={110} />
            <Glitch from={bd + 6} to={bd + 20}>
              <Glass at={bd - 6} x={140} y={420} w={800} h={220} tone="warn" style={{ ...row, justifyContent: "center", gap: 22 }}><Ico name="shield" size={80} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 52 }}>Bảo đảm chất lượng</span></Glass>
            </Glitch>
            <XMark at={bd + 8} x={225} y={460} size={130} />
            <Glitch from={mp + 4} to={mp + 20}>
              <Glass at={mp - 6} x={140} y={760} w={800} h={220} tone="warn" style={{ ...row, justifyContent: "center", gap: 22 }}><span style={{ fontWeight: 800, fontSize: 90, lineHeight: 1, color: "#FFB3B3" }}>∞</span><span style={{ fontWeight: 800, fontSize: 52 }}>Miễn phí vĩnh viễn</span></Glass>
            </Glitch>
            <XMark at={mp + 4} x={190} y={805} size={130} />
          </Shake>
        ),
      },
      {
        a: bl, t: "whipL", el: (
          <>
            <Glass at={bl} x={90} y={300} w={900} h={430} on={bl + 4}>
              <div style={{ ...row, gap: 16, marginBottom: 26 }}><Ico name="chat" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 48 }}>Bình luận</span></div>
              <div style={{ fontSize: 40, color: K.text, lineHeight: 1.4 }}><Typed at={bl + 8} text="Mình muốn kết nối với…" cps={1.2} /></div>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 800, width: 1080, display: "flex", justifyContent: "center", gap: 40 }}>
              {tools.map(([id, name], k) => (
                <div key={id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, ...enter(f, kn - 8 + k * 5, { y: 50, s: 0.5, damping: 10 }) }}>
                  <Brand id={id} size={170} />
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>{name}</span>
                </div>
              ))}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, ...enter(f, kn + 2, { y: 50, s: 0.5, damping: 10 }) }}>
                <div style={{ width: 170, height: 170, borderRadius: 44, border: `3px dashed ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 90, color: K.accentHi }}>?</div>
                <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>Công cụ khác</span>
              </div>
            </div>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <In at={cs} x={440} y={560} s={0.4}><IcoTile name="share" size={200} on /></In>
            {[[150, 300], [830, 300], [150, 1050], [830, 1050]].map(([x, y], k) => (
              <React.Fragment key={k}>
                <Wire at={cs + 6 + k * 2} d={`M540 660 L ${x + 50} ${y + 50}`} dots={1} />
                <In at={cs + 10 + k * 2} x={x} y={y} s={0.3}><IcoTile name="user" size={100} on /></In>
              </React.Fragment>
            ))}
            <PunchText at={cs + 4} y={160} text="Chia sẻ" size={110} gold />
            <CPill at={q("người đang")} y={1220} tone="glass" size={36}>cho người đang thử AI</CPill>
          </>
        ),
      },
      {
        a: td, t: "zoom", el: (
          <>
            <Mascot at={td} x={290} y={220} w={500} from={150} />
            <Wordmark at={td + 6} x={240} y={680} w={600} reveal={12} />
            <Glass at={td + 4} x={290} y={900} w={500} h={150} tone={f >= td + 18 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 16 }}>
              <Ico name="bell" size={54} color={f >= td + 18 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 52 }}>{f >= td + 18 ? "Đã theo dõi" : "Theo dõi"}</span>
            </Glass>
            <Cursor at={td + 4} click={td + 18} from={[900, 1300]} to={[620, 990]} />
            <Burst at={td + 20} x={540} y={975} r={380} n={24} />
          </>
        ),
      },
    ]} />
  );
};

export const APINEX_SCENES = [A0, A1, A2, A3, A4, A5, A6];
