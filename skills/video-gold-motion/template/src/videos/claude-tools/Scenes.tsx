// Video "Claude không chỉ viết chữ: 4 công cụ làm video" — motion graphics vàng gold.
// Mỗi đoạn chia thành cảnh ngắn (≤ 6 giây), cắt đúng chỗ ngắt câu. Ảnh/video thật lấy từ repo của từng dự án.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import {
  K, FONT, Beats, Big, Chip, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Kicker, KWords, Mono, TitleCard, Typed, Wire, XMark, enter, lerp, spr,
} from "../../components/motion/kit";
import { BrandTile, GradNum, Node, Pill, StepRow, Waveform, col, row } from "../../components/motion/blocks";

type SceneProps = { end: number };
const M = (f: string) => `claude-tools/media/${f}`;
const Brand: React.FC<{ name?: string; img?: string; size?: number; bg?: string; color?: string; pad?: number }> = ({ name, ...p }) => <BrandTile path={name ? LOGO_PATHS[name] : undefined} {...p} />;
const CLAUDE = "#D97757";

/** Viên nhãn sáng lên khi giọng đọc tới cụm từ `ph`. */
const LitPills: React.FC<{ y: number; items: [string, string, number][]; size?: number }> = ({ y, items, size = 32 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 40, top: y, width: 1000, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
      {items.map(([ic, t, at]) => {
        const lit = f >= at;
        return <div key={t} style={{ ...row, gap: 12, padding: `${size * 0.5}px ${size * 0.8}px`, borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.26, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", ...enter(f, at - 6, { y: 20, s: 0.6 }) }}><Ico name={ic} size={size * 1.05} color={lit ? "#1A1306" : K.muted} />{t}</div>;
      })}
    </div>
  );
};

/** Logo + nhãn đặt giữa một vị trí (dùng cho sơ đồ nối). */
const LogoNode: React.FC<{ at: number; x: number; y: number; label: string; children: React.ReactNode }> = ({ at, x, y, label, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x - 160, top: y, width: 320, ...col, ...enter(f, at, { y: 40, s: 0.4, damping: 11 }) }}>
      {children}
      <div style={{ marginTop: 18, fontFamily: FONT, fontWeight: 700, fontSize: 36, lineHeight: 1.26, color: K.text }}>{label}</div>
    </div>
  );
};

/* ═════════════ 0 · Mở đầu ═════════════ */
export const C0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const caps: [string, string, string][] = [["javascript", "Chuyển động bằng mã", "chuyển động bằng mã,"], ["box", "Cảnh 3D", "dựng cảnh 3D"], ["play", "Video giới thiệu", "xuất video"]];
  const four: [React.ReactNode, string][] = [
    [<Brand img={M("logo_hyperframes.png")} size={150} bg="#FFFFFF" pad={30} />, "HyperFrames"],
    [<Brand img={M("logo_gsap_sq.svg")} size={150} bg="#0E100F" />, "GSAP Skills"],
    [<Brand name="blender" size={150} bg="#FFFFFF" color="#E87D0D" />, "Blender MCP"],
    [<Brand img={M("logo_shotcraft.svg")} size={150} bg="#F4EFE6" pad={36} />, "video-shotcraft"],
  ];
  return (
    <Beats noIntro end={end} list={[
      {
        a: q("Claude"), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 300, width: 1080, ...col, ...enter(f, 0, { y: 0, s: 0.3, damping: 11 }) }}>
              <div style={{ width: 300, height: 300, borderRadius: 80, ...col, background: "#F4EFE6", boxShadow: `0 0 ${80 + 20 * Math.sin(f / 6)}px rgba(217,119,87,0.55)` }}>
                <div style={{ rotate: `${(1 - spr(f, 0, 12, 90)) * -60}deg` }}><svg width={190} height={190} viewBox="0 0 24 24"><path d={LOGO_PATHS.claude} fill={CLAUDE} /></svg></div>
              </div>
            </div>
            <KWords at={4} y={690} size={104} text={"Không chỉ\nviết chữ"} hot={["viết", "chữ"]} />
            <Chip at={q("Ghép đúng công cụ,")} x={300} y={1010} size={40}>+ đúng công cụ</Chip>
          </>
        ),
      },
      {
        a: q("bạn có thể làm", 0, -3), t: "whipL", el: (
          <>
            <KWords at={q("bạn có thể làm", 0, -3)} y={290} size={80} text="Bạn có thể làm" hot={["làm"]} step={2} />
            {caps.map(([ic, t, ph], k) => {
              const on = q(ph), lit = f >= on;
              return (
                <Glass key={t} at={on - 6} x={90} y={470 + k * 240} w={900} h={200} pad={26} r={28} on={on} style={{ ...row }}>
                  {ic === "javascript" ? <Brand name="javascript" size={148} bg="#F7DF1E" color="#111" pad={50} /> : <IcoTile name={ic} size={148} on={lit} />}
                  <span style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.26, flex: 1 }}>{t}</span>
                </Glass>
              );
            })}
          </>
        ),
      },
      {
        a: q("Bốn dự án", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("Bốn dự án", 0, -3)} y={280} size={84} text="4 dự án · 4 việc" hot={["4"]} step={2} />
            <div style={{ position: "absolute", left: 90, top: 470, width: 900, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
              {four.map(([logo, t], k) => (
                <div key={t} style={{ height: 330, borderRadius: 34, ...col, gap: 18, background: "rgba(255,255,255,0.06)", border: `1.5px solid ${K.line}`, fontFamily: FONT, color: K.text, ...enter(f, q("Bốn dự án", 0, k * 4), { y: 60, s: 0.6, damping: 12 }) }}>
                  <Mono size={26} color={K.accentHi}>0{k + 1}</Mono>{logo}<span style={{ fontSize: 34, fontWeight: 700 }}>{t}</span>
                </div>
              ))}
            </div>
          </>
        ),
      },
      {
        a: q("công cụ cuối", 0, -3), t: "tilt", el: (
          <>
            <In at={q("công cụ cuối", 0, -3)} x={90} y={300} w={900} style={{ ...col }}><Brand img={M("logo_shotcraft.svg")} size={200} bg="#F4EFE6" pad={50} /></In>
            <In at={q("công cụ cuối", 0, 0)} x={90} y={540} w={900} style={{ textAlign: "center" }}><Big size={60} style={{ textTransform: "none" }}>Công cụ cuối còn…</Big></In>
            <Waveform x={140} y={680} w={800} h={130} at={q("khớp nhạc")} />
            <LitPills y={880} items={[["layers", "Lên cảnh", q("lên cảnh,")], ["play", "Khớp nhạc", q("khớp nhạc")], ["bell", "Âm thanh", q("thêm âm thanh.")]]} size={36} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · HyperFrames ═════════════ */
export const C1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const code = q("CSS và JavaScript", 0, -3);
  const lines: [string, string][] = [
    ["html5", '<h1 class="title">Ra mắt</h1>'],
    ["css", ".title { font: 800 96px/1.2 }"],
    ["javascript", 'tl.from(".title", { y: 80 })'],
  ];
  const mp4 = q("MP4.");
  return (
    <Beats end={end} list={[
      { a: q("Đầu tiên"), t: "zoom", el: <TitleCard at={q("Đầu tiên")} n={1} name="HyperFrames" repo="github.com/heygen-com/hyperframes" logo={<Brand img={M("logo_hyperframes.png")} size={110} bg="#FFFFFF" pad={22} />} /> },
      {
        a: q("Bạn mô tả", 0, -3), t: "whipL", el: (
          <>
            <Glass at={q("Bạn mô tả", 0, -3)} x={70} y={320} w={940} h={200} pad={30} on={q("Bạn mô tả")} style={{ ...row }}>
              <IcoTile name="user" size={120} on />
              <div style={{ fontSize: 44, fontWeight: 600, flex: 1, lineHeight: 1.26 }}><Typed at={q("Bạn mô tả", 0, 2)} text="Video ra mắt sản phẩm 15 giây" cps={1.6} /></div>
            </Glass>
            <Wire at={q("agent viết HTML", 0, -8)} d="M540 540 L540 660" dur={8} dots={2} />
            <Glass at={q("agent viết HTML", 0, -4)} x={70} y={680} w={940} pad={30} on={q("agent viết HTML")}>
              <div style={{ ...row, gap: 16 }}><Ico name="brain" size={52} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 700 }}>Agent viết mã</span></div>
              <div style={{ marginTop: 22, padding: "20px 24px", borderRadius: 18, background: "rgba(0,0,0,0.35)", border: `1.5px solid ${K.line}` }}>
                <Mono size={32} color={K.accentHi}><Typed at={q("agent viết HTML", 0, 2)} text={"<section class=\"hero\">…"} cps={1.6} /></Mono>
              </div>
            </Glass>
          </>
        ),
      },
      {
        a: code, t: "zoom", el: (
          <>
            <Glass at={code} x={70} y={290} w={940} pad={30} on={code + 4}>
              <div style={{ ...row, gap: 10 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}<Mono size={26} style={{ marginLeft: 14 }}>composition.html</Mono></div>
              {lines.map(([lg, l], k) => {
                const at = code + 4 + k * 8;
                return (
                  <div key={k} style={{ ...row, gap: 18, marginTop: 24, ...enter(f, at, { x: 60, y: 0, blur: 6 }) }}>
                    <Brand name={lg} size={64} bg={lg === "javascript" ? "#F7DF1E" : lg === "css" ? "#663399" : "#E34F26"} color={lg === "javascript" ? "#111" : "#FFF"} pad={22} />
                    <Mono size={30} color="#E8E1D6" style={{ whiteSpace: "pre" }}>{l}</Mono>
                  </div>
                );
              })}
            </Glass>
            <Wire at={mp4 - 14} d="M540 760 L540 880" dur={10} dots={3} />
            <In at={q("framework render", 0, -4)} x={90} y={900} w={900} style={{ ...col }}>
              <div style={{ ...row, gap: 24, padding: "28px 48px", borderRadius: 34, background: f >= mp4 ? `linear-gradient(160deg, ${K.accentHi}, ${K.accent})` : "rgba(255,255,255,0.06)", border: `2px solid ${K.accent}`, boxShadow: f >= mp4 ? `0 0 50px ${K.accentGlow}` : "none" }}>
                <Ico name="play" size={70} color={f >= mp4 ? "#1A1306" : K.accentHi} />
                <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: f >= mp4 ? "#1A1306" : K.text }}>{f >= mp4 ? "MP4" : "Đang render…"}</span>
              </div>
            </In>
          </>
        ),
      },
      {
        a: q("Hợp với", 0, -3), t: "whipR", el: (
          <>
            <In at={q("Hợp với", 0, -3)} x={90} y={270} w={900} style={{ textAlign: "center" }}><Kicker size={26}>Video render bằng HyperFrames</Kicker></In>
            <DarkShot at={q("Hợp với", 0, -2)} src={M("hf_k3.mp4")} video={{ from: 0.5, rate: 2 }} url="hyperframes-launches · k3-promo.mp4" ar={720 / 1280} x={40} y={330} w={1000} h={620} />
            <LitPills y={1000} items={[["edit", "Chữ chuyển động", q("chữ chuyển động,")], ["chart", "Biểu đồ", q("biểu đồ")], ["play", "Video giải thích", q("video giải thích;")]]} />
          </>
        ),
      },
      {
        a: q("vẫn cần kiểm", 0, -3), t: "spin", el: (
          <>
            <KWords at={q("vẫn cần kiểm", 0, -3)} y={290} size={84} text="Vẫn cần kiểm" hot={["kiểm"]} step={2} />
            <StepRow at={q("bố cục", 0, -6)} on={q("bố cục")} y={470} h={180} icon="layers" label="Bố cục" done={q("bố cục", 0, 6)} />
            <StepRow at={q("đầu ra,", 0, -6)} on={q("đầu ra,")} y={680} h={180} icon="eye" label="Đầu ra" done={q("đầu ra,", 0, 6)} />
            <Chip at={q("không phải cứ", 0, 0)} x={110} y={920} tone="warn" size={38}>Nhập yêu cầu ≠ đẹp ngay</Chip>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · GSAP Skills ═════════════ */
export const C2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const ez = q("easing,", 0, -3);
  const skills = ["gsap-core", "gsap-timeline", "gsap-scrolltrigger", "gsap-plugins", "gsap-performance", "gsap-react"];
  const curveP = lerp(f, q("easing,"), q("easing,", 0, 18), 0, 1);
  const bf = q("nó bổ sung", 0, -3);
  const t = ((f - bf) % 60) / 60;
  const ease = (x: number) => 1 - Math.pow(1 - x, 3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ hai,"), t: "zoom", el: <TitleCard at={q("Thứ hai,")} n={2} name="GSAP Skills" repo="github.com/greensock/gsap-skills" logo={<Brand img={M("logo_gsap_sq.svg")} size={110} bg="#0E100F" />} /> },
      {
        a: q("là bộ hướng dẫn", 0, -3), t: "whipL", el: (
          <>
            <In at={q("là bộ hướng dẫn", 0, -3)} x={90} y={280} w={900} style={{ ...col }}><Img src={staticFile(M("logo_gsap.svg"))} style={{ width: 360 }} /></In>
            <Glass at={q("là bộ hướng dẫn", 0, 0)} x={90} y={470} w={900} pad={30} on={q("giúp agent")}>
              <div style={{ ...row, gap: 14 }}><Ico name="book" size={46} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 700 }}>Bộ hướng dẫn cho agent</span></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 24 }}>
                {skills.map((s, k) => (
                  <div key={s} style={{ ...row, gap: 10, padding: "14px 20px", borderRadius: 16, background: "rgba(10,228,72,0.10)", border: "1.5px solid rgba(10,228,72,0.45)", ...enter(f, q("là bộ hướng dẫn", 0, 4 + k * 3), { y: 20, s: 0.6 }) }}>
                    <Ico name="file" size={28} color="#0AE448" /><Mono size={28} color={K.text}>{s}</Mono>
                  </div>
                ))}
              </div>
            </Glass>
            <Chip at={q("đúng cách:", 0, -4)} x={300} y={1010} size={40}>Dùng GSAP đúng cách</Chip>
          </>
        ),
      },
      {
        a: ez, t: "rise", el: (
          <>
            <Glass at={ez} x={70} y={290} w={460} h={420} pad={26} on={q("easing,")}>
              <Kicker size={22}>Easing</Kicker>
              <svg width={400} height={300} viewBox="0 0 400 300" style={{ marginTop: 14 }}>
                <path d="M20 280 L380 20" stroke="rgba(255,255,255,0.15)" strokeWidth={3} strokeDasharray="8 8" />
                <path d="M20 280 C 120 280, 180 20, 380 20" fill="none" stroke={K.accent} strokeWidth={6} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - curveP)} style={{ filter: `drop-shadow(0 0 10px ${K.accent})` }} />
              </svg>
            </Glass>
            <Glass at={ez + 4} x={550} y={290} w={460} h={420} pad={26} on={q("timeline,")}>
              <Kicker size={22}>Timeline</Kicker>
              {[0, 1, 2, 3].map((k) => {
                const on = f >= q("sắp lớp", 0, k * 3);
                return <div key={k} style={{ marginTop: 26, height: 44, position: "relative" }}><div style={{ position: "absolute", left: `${k * 14}%`, width: `${lerp(f, q("timeline,", 0, k * 4), q("timeline,", 0, k * 4 + 12), 0, 46)}%`, height: 44, borderRadius: 12, background: on ? K.accent : "rgba(212,168,67,0.35)" }} /></div>;
              })}
            </Glass>
            <Glass at={q("tối ưu hiệu năng.", 0, -8)} x={70} y={740} w={940} h={200} pad={30} on={q("tối ưu hiệu năng.")} style={{ ...row }}>
              <IcoTile name="gear" size={130} on={f >= q("tối ưu hiệu năng.")} />
              <span style={{ fontSize: 42, fontWeight: 700, flex: 1 }}>Tối ưu hiệu năng</span>
              <GradNum size={84}><Counter at={q("tối ưu hiệu năng.")} dur={20} from={30} to={60} /> fps</GradNum>
            </Glass>
            <LitPills y={990} items={[["layers", "Sắp lớp chuyển động", q("sắp lớp")]]} size={34} />
          </>
        ),
      },
      {
        a: q("Đây không phải", 0, -3), t: "spin", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 330, width: 1080, ...col, ...enter(f, q("Đây không phải", 0, -3), { y: 0, s: 0.4 }) }}><IcoTile name="play" size={260} /></div>
            <XMark at={q("phần mềm dựng video", 0, 0)} x={400} y={320} size={280} />
            <KWords at={q("phần mềm dựng video", 0, -2)} y={680} size={72} text={"Không phải\nphần mềm dựng video"} hot={["Không", "phải"]} step={2} />
          </>
        ),
      },
      {
        a: bf, t: "whipR", el: (
          <>
            <KWords at={bf} y={290} size={80} text="Bổ sung kiến thức" hot={["kiến", "thức"]} step={2} />
            {([["Cứng", (x: number) => x, K.muted], ["Mượt hơn", ease, K.accent]] as const).map(([lb, fn, c], k) => (
              <Glass key={lb} at={bf + 4 + k * 6} x={70} y={480 + k * 260} w={940} h={220} pad={26} on={k === 1 ? q("bớt cứng") : undefined}>
                <Kicker size={24} color={c}>{lb}</Kicker>
                <div style={{ position: "relative", marginTop: 26, height: 90 }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 43, height: 4, background: "rgba(255,255,255,0.1)" }} />
                  <div style={{ position: "absolute", left: `${fn(Math.max(0, t)) * 86}%`, top: 0, width: 90, height: 90, borderRadius: 24, background: c, boxShadow: k === 1 ? `0 0 30px ${K.accentGlow}` : "none" }} />
                </div>
              </Glass>
            ))}
            <Chip at={q("dễ kiểm soát", 0, -2)} x={290} y={1030} size={38}>Dễ kiểm soát hơn</Chip>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Blender MCP ═════════════ */
export const C3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const nb = q("nối trợ lý AI", 0, -3);
  const mk = q("để tạo vật thể,", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ ba,"), t: "zoom", el: <TitleCard at={q("Thứ ba,")} n={3} name="Blender MCP" repo="github.com/ahujasid/blender-mcp" logo={<Brand name="blender" size={110} bg="#FFFFFF" color="#E87D0D" />} /> },
      {
        a: nb, t: "whipL", el: (
          <>
            <LogoNode at={nb} x={230} y={420} label="Trợ lý AI"><Brand name="claude" size={200} bg="#F4EFE6" color={CLAUDE} /></LogoNode>
            <Wire at={nb + 8} d="M350 520 L730 520" dur={12} dots={3} />
            <In at={nb + 10} x={440} y={470} w={200} style={{ ...col }}><Pill tone="accent" size={30}>MCP</Pill></In>
            <LogoNode at={q("với Blender", 0, -4)} x={850} y={420} label="Blender"><Brand name="blender" size={200} bg="#FFFFFF" color="#E87D0D" /></LogoNode>
            <KWords at={q("với Blender", 0, 2)} y={860} size={80} text={"Nối AI\nvới Blender"} hot={["Blender"]} step={2} />
          </>
        ),
      },
      {
        a: mk, t: "zoom", el: (
          <>
            <DarkShot at={mk} src={M("bl_chat.png")} url="MCP for Blender · tạo kim tự tháp gỗ" ar={832 / 1000} x={40} y={280} w={1000} h={700} looks={[{ at: 0, fx: 0.5, fy: 0.25, z: 1.1 }, { at: q("ánh sáng", 0, -4), fx: 0.78, fy: 0.45, z: 1.7 }]} />
            <LitPills y={1030} items={[["box", "Vật thể", q("tạo vật thể,")], ["palette", "Vật liệu", q("vật liệu,")], ["star", "Ánh sáng", q("ánh sáng")], ["eye", "Camera", q("camera")]]} size={30} />
          </>
        ),
      },
      {
        a: q("Bản của", 0, -3), t: "tilt", el: (
          <>
            <In at={q("Bản của", 0, -3)} x={90} y={290} w={900} style={{ textAlign: "center" }}><Mono size={34} color={K.muted}>ahujasid / blender-mcp</Mono></In>
            <In at={q("hiện dùng tên", 0, -4)} x={90} y={380} w={900} style={{ ...col }}><Ico name="download" size={70} color={K.accentHi} /></In>
            <In at={q("MCP for Blender.", 0, -6)} x={90} y={500} w={900}>
              <div style={{ borderRadius: 30, overflow: "hidden", border: `2px solid ${K.accent}`, boxShadow: `0 0 60px ${K.accentGlow}` }}><Img src={staticFile(M("bl_banner.png"))} style={{ width: 900, display: "block" }} /></div>
            </In>
            <Chip at={q("MCP for Blender.", 0, 4)} x={300} y={900} size={38}>Tên mới: MCP for Blender</Chip>
          </>
        ),
      },
      {
        a: q("Đây là tích hợp", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("Đây là tích hợp", 0, -3)} x={90} y={320} w={900} h={250} tone="accent" r={44} style={{ ...col }}>
              <Big size={70} color="#1A1306">Bên thứ ba</Big>
              <Mono size={30} color="#3A2A0A">tích hợp do cộng đồng làm</Mono>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 590, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 130, lineHeight: 1.26, color: K.warn, ...enter(f, q("không phải sản phẩm", 0, -4), { y: 0, s: 0.2 }) }}>≠</div>
            <Glass at={q("không phải sản phẩm", 0, -2)} x={90} y={790} w={900} h={230} pad={30} style={{ ...row, justifyContent: "center", gap: 30 }}>
              <Brand name="blender" size={150} bg="#FFFFFF" color="#E87D0D" />
              <span style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.26 }}>Sản phẩm chính thức<br />của Blender</span>
            </Glass>
          </>
        ),
      },
      {
        a: q("cần cài addon", 0, -3), t: "whipL", el: (
          <>
            <DarkShot at={q("cần cài addon", 0, -3)} src={M("bl_addon.png")} url="Blender · addon MCP" ar={1058 / 1727} x={40} y={290} w={1000} h={650} looks={[{ at: 0, fx: 0.5, fy: 0.3, z: 1 }, { at: q("máy chủ", 0, -4), fx: 0.88, fy: 0.15, z: 1.9 }]} />
            <LitPills y={990} items={[["puzzle", "Cài addon", q("cần cài addon")], ["server", "Máy chủ kết nối", q("máy chủ")]]} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · video-shotcraft ═════════════ */
export const C4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const rd = q("Theo README,", 0, -3);
  const sb = q("lập storyboard", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ tư"), t: "zoom", el: <TitleCard at={q("Thứ tư")} n={4} name="video-shotcraft" repo="github.com/Vincentwei1021/video-shotcraft" logo={<Brand img={M("logo_shotcraft.svg")} size={110} bg="#F4EFE6" pad={26} />} /> },
      {
        a: rd, t: "whipL", el: (
          <>
            <In at={rd} x={90} y={270} w={900} style={{ textAlign: "center" }}><Kicker size={26}>Quy trình trong README</Kicker></In>
            <DarkShot at={rd + 2} src={M("sc_workflow.mp4")} video={{ from: 0, rate: 1.1 }} url="video-shotcraft · workflow" ar={540 / 1440} x={40} y={330} w={1000} h={600} looks={[{ at: 0, fx: 0.25, fy: 0.45, z: 2.2 }]} />
            <LitPills y={980} items={[["image", "Ảnh trang thật", q("lấy ảnh")], ["eye", "Chọn cách quay", q("chọn cách quay,")]]} />
          </>
        ),
      },
      {
        a: sb, t: "zoom", el: (
          <>
            <DarkShot at={sb} src={M("sc_workflow.mp4")} video={{ from: 3.4, rate: 1.1 }} url="video-shotcraft · workflow" ar={540 / 1440} x={40} y={300} w={1000} h={600} looks={[{ at: 0, fx: 0.62, fy: 0.45, z: 2.2 }]} />
            <LitPills y={950} items={[["plan", "Storyboard", q("lập storyboard")], ["play", "Remotion", q("Remotion,")], ["wave", "Khớp nhịp nhạc", q("khớp nhịp nhạc")], ["bell", "Âm thanh", q("thêm âm thanh.")]]} size={30} />
          </>
        ),
      },
      {
        a: q("Kết quả", 0, -3), t: "rise", el: (
          <>
            <DarkShot at={q("Kết quả", 0, -3)} src={M("sc_cover.mp4")} video={{ from: 0, rate: 1 }} url="video-shotcraft · ví dụ đầu ra" ar={454 / 1208} x={40} y={300} w={1000} h={560} looks={[{ at: 0, fx: 0.5, fy: 0.5, z: 1.4 }]} />
            <LitPills y={920} items={[["play", "MP4", q("MP4")], ["edit", "Còn chỉnh được", q("còn chỉnh được,")]]} size={36} />
          </>
        ),
      },
      {
        a: q("không phải mô hình", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("không phải mô hình", 0, -3)} x={90} y={300} w={900} h={260} pad={30} style={{ ...row, gap: 26 }}>
              <IcoTile name="brain" size={150} />
              <span style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.26, flex: 1 }}>Không phải mô hình sinh video</span>
            </Glass>
            <XMark at={q("sinh video", 0, 0)} x={125} y={360} size={140} />
            <Glass at={q("không bảo đảm", 0, -4)} x={90} y={620} w={900} pad={34} tone="warn" style={{ ...col }}>
              <span style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.3 }}>Không bảo đảm quảng cáo hoàn chỉnh</span>
              <div style={{ marginTop: 16 }}><Pill tone="glass" size={30}>chỉ sau một câu lệnh</Pill></div>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Bắt đầu thế nào ═════════════ */
export const C5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const map: [string, React.ReactNode, string, string][] = [
    ["Video chữ", <Brand img={M("logo_hyperframes.png")} size={110} bg="#FFFFFF" pad={22} />, "HyperFrames", "video chữ"],
    ["Chuyển động web", <Brand img={M("logo_gsap_sq.svg")} size={110} bg="#0E100F" />, "GSAP Skills", "chuyển động web"],
    ["Cảnh 3D", <Brand name="blender" size={110} bg="#FFFFFF" color="#E87D0D" />, "Blender MCP", "cảnh 3D dùng"],
    ["Giới thiệu giao diện", <Brand img={M("logo_shotcraft.svg")} size={110} bg="#F4EFE6" pad={26} />, "video-shotcraft", "giới thiệu giao diện"],
  ];
  const MapRow: React.FC<{ k: number; y: number }> = ({ k, y }) => {
    const [job, logo, tool, ph] = map[k];
    const lit = f >= q(ph);
    return (
      <Glass at={q(ph, 0, -6)} x={70} y={y} w={940} h={220} pad={24} on={q(ph)} style={{ ...row, gap: 24 }}>
        {logo}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 30, fontWeight: 600, color: K.muted }}>{job}</div>
          <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.26, color: lit ? K.text : "#D8D1C7" }}>{tool}</div>
        </div>
        <Mono size={40} color={K.accentHi}>0{k + 1}</Mono>
      </Glass>
    );
  };
  const costs: [string, string][] = [["brain", "Tài khoản AI"], ["key", "API"], ["play", "Nhạc"], ["coin", "Gói dịch vụ"]];
  return (
    <Beats end={end} list={[
      {
        a: q("Muốn bắt đầu"), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 300, width: 1080, ...col, ...enter(f, q("Muốn bắt đầu"), { y: 0, s: 2, blur: 20, damping: 13 }) }}><GradNum size={360}>1</GradNum></div>
            <KWords at={q("chọn một việc:", 0, -2)} y={760} size={96} text={"Chọn một việc"} hot={["một"]} />
          </>
        ),
      },
      { a: q("video chữ", 0, -3), t: "whipL", el: <><MapRow k={0} y={360} /><MapRow k={1} y={620} /></> },
      { a: q("cảnh 3D dùng", 0, -3), t: "whipL", el: <><MapRow k={2} y={360} /><MapRow k={3} y={620} /></> },
      {
        a: q("Đọc README,", 0, -3), t: "rise", el: (
          <>
            <Wire at={q("thử đoạn ngắn", 0, -10)} d="M300 545 C 300 640, 780 560, 780 650" dur={10} dots={2} />
            <Wire at={q("duyệt đầu ra.", 0, -10)} d="M780 900 C 780 980, 300 930, 300 1010" dur={10} dots={2} />
            <Node at={q("Đọc README,", 0, -3)} on={q("Đọc README,")} x={300} y={380} icon="book" label="Đọc README" />
            <Node at={q("thử đoạn ngắn", 0, -4)} on={q("thử đoạn ngắn")} x={780} y={740} icon="play" label="Thử đoạn ngắn" />
            <Node at={q("duyệt đầu ra.", 0, -4)} on={q("duyệt đầu ra.")} x={300} y={1100} icon="eye" label="Duyệt đầu ra" />
          </>
        ),
      },
      {
        a: q("Mã miễn phí", 0, -3), t: "zoom", el: (
          <>
            <Glass at={q("Mã miễn phí", 0, -3)} x={90} y={300} w={900} h={180} pad={30} on={q("Mã miễn phí", 0, 4)} style={{ ...row }}>
              <div style={{ width: 120, height: 120, borderRadius: 30, ...col, background: "rgba(255,255,255,0.08)" }}><GithubMark size={80} color="#FFFFFF" /></div>
              <span style={{ fontSize: 46, fontWeight: 800, flex: 1 }}>Mã nguồn</span>
              <Pill tone="ok" size={34}>Miễn phí</Pill>
            </Glass>
            <In at={q("không đồng nghĩa", 0, -2)} x={90} y={500} w={900} style={{ textAlign: "center" }}><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 100, color: K.warn }}>≠</span></In>
            <div style={{ position: "absolute", left: 90, top: 660, width: 900, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {costs.map(([ic, t], k) => {
                const ph = ["tài khoản AI,", "API,", "nhạc", "gói dịch vụ"][k];
                return (
                  <div key={t} style={{ ...row, gap: 18, padding: "24px 26px", borderRadius: 24, background: "rgba(255,77,77,0.08)", border: "1.5px solid rgba(255,77,77,0.45)", fontFamily: FONT, color: K.text, ...enter(f, q(ph, 0, -4), { y: 30, s: 0.6 }) }}>
                    <Ico name={ic} size={50} color="#FFB3B3" /><span style={{ fontSize: 36, fontWeight: 700, flex: 1 }}>{t}</span><Ico name="coin" size={40} color={K.accentHi} />
                  </div>
                );
              })}
            </div>
            <Chip at={q("đều miễn phí;", 0, 0)} x={200} y={1000} tone="warn" size={36}>Không phải mọi thứ đều miễn phí</Chip>
          </>
        ),
      },
      {
        a: q("giấy phép", 0, -3), t: "tilt", el: (
          <>
            <KWords at={q("giấy phép", 0, -3)} y={290} size={84} text="Kiểm giấy phép" hot={["giấy", "phép"]} step={2} />
            {([[<Brand img={M("logo_gsap_sq.svg")} size={130} bg="#0E100F" />, "GSAP", "GSAP và"], [<div style={{ width: 130, height: 130, borderRadius: 34, ...col, background: "#0B84F3" }}><Ico name="play" size={70} color="#FFFFFF" /></div>, "Remotion", "Remotion cũng"]] as const).map(([logo, t, ph], k) => (
              <Glass key={t} at={q(ph, 0, -4)} x={90} y={480 + k * 250} w={900} h={210} pad={28} on={q(ph)} style={{ ...row, gap: 26 }}>
                {logo}
                <span style={{ fontSize: 50, fontWeight: 800, flex: 1 }}>{t}</span>
                <Ico name="file" size={64} color={K.accentHi} />
              </Glass>
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Cảnh báo Blender MCP ═════════════ */
export const C6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  return (
    <Beats end={end} list={[
      {
        a: q("Riêng Blender MCP"), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...row, justifyContent: "center", gap: 40, ...enter(f, q("Riêng Blender MCP"), { y: 0, s: 0.4 }) }}>
              <Brand name="blender" size={190} bg="#FFFFFF" color="#E87D0D" />
              <Ico name="link" size={90} color={K.warn} />
              <Brand name="python" size={190} bg="#FFFFFF" color="#3776AB" />
            </div>
            <Glass at={q("chạy mã Python,", 0, -4)} x={90} y={560} w={900} pad={30} tone="warn">
              <Mono size={34} color="#FFB3B3">execute_blender_code</Mono>
              <div style={{ marginTop: 14, fontSize: 42, fontWeight: 800, lineHeight: 1.26 }}>Có thể chạy mã Python</div>
            </Glass>
          </>
        ),
      },
      {
        a: q("nên lưu bản sao", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("nên lưu bản sao", 0, -3)} y={290} size={80} text="Trước khi dùng" hot={["trước"]} step={2} />
            <StepRow at={q("lưu bản sao", 0, -6)} on={q("lưu bản sao")} y={470} h={190} icon="folder" label="Lưu bản sao" done={q("lưu bản sao", 0, 8)} />
            <StepRow at={q("kiểm quyền", 0, -6)} on={q("kiểm quyền")} y={700} h={190} icon="shield" label="Kiểm quyền" done={q("kiểm quyền", 0, 8)} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const C7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const fol = q("Theo dõi kênh", 0, -3);
  const click = q("Theo dõi kênh", 0, 10);
  const followed = f >= click;
  return (
    <Beats end={end} list={[
      {
        a: q("Bình luận"), t: "zoom", el: (
          <>
            <Glass at={q("Bình luận")} x={90} y={360} w={900} h={300} pad={36} on={q("Bình luận", 0, 4)} style={{ ...row }}>
              <IcoTile name="chat" size={170} on />
              <div style={{ flex: 1 }}>
                <Kicker size={24} color={K.muted}>Bình luận</Kicker>
                <GradNum size={110}><Typed at={q("MOTION", 0, -2)} text="MOTION" cps={0.6} caret={false} /></GradNum>
              </div>
            </Glass>
            <KWords at={q("hướng bắt đầu", 0, -2)} y={740} size={76} text={"để xem hướng\nbắt đầu"} hot={["bắt", "đầu"]} step={2} />
          </>
        ),
      },
      {
        a: q("Chia sẻ", 0, -3), t: "whipL", el: (
          <Glass at={q("Chia sẻ", 0, -3)} x={90} y={420} w={900} h={280} pad={36} on={q("Chia sẻ")} style={{ ...row }}>
            <IcoTile name="share" size={170} on />
            <div style={{ flex: 1, fontSize: 44, fontWeight: 700, lineHeight: 1.26 }}>Chia sẻ cho người đang làm nội dung</div>
          </Glass>
        ),
      },
      {
        a: fol, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 380, width: 1080, ...col, ...enter(f, fol, { y: 0, s: 0.4, damping: 10 }) }}>
              <div style={{ padding: "44px 90px", borderRadius: 999, ...row, gap: 24, fontFamily: FONT, fontWeight: 800, fontSize: 68, background: followed ? "rgba(255,255,255,0.08)" : `linear-gradient(160deg, ${K.accentHi}, ${K.accent})`, color: followed ? K.text : "#1A1306", border: `3px solid ${K.accent}`, boxShadow: `0 0 ${60 + 20 * Math.sin(f / 5)}px ${K.accentGlow}`, scale: String(followed ? 0.92 + 0.08 * spr(f, click, 10, 170) : 1) }}>
                <Ico name={followed ? "bell" : "user"} size={74} color={followed ? K.accentHi : "#1A1306"} />{followed ? "Đã theo dõi" : "Theo dõi"}
              </div>
            </div>
            <Cursor at={click - 16} click={click} from={[860, 1250]} to={[600, 500]} />
            <KWords at={q("xem thêm", 0, -2)} y={740} size={80} text={"Xem thêm\ncông cụ"} hot={["công", "cụ"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const CLAUDE_TOOLS_SCENES = [C0, C1, C2, C3, C4, C5, C6, C7];
