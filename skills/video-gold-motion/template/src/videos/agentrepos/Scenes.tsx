// Video "7 repo GitHub cho người xây AI Agent" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (README + LICENSE từng repo, 12/2026):
//  browser-use/browser-use (MIT) · rohitg00/agentmemory (Apache-2.0) · K-Dense-AI/scientific-agent-skills (MIT, 177 skills)
//  cathrynlavery/diagram-design (MIT, HTML + SVG, 54 loại sơ đồ) · mukul975/Anthropic-Cybersecurity-Skills (Apache-2.0, 818 skills,
//  README ghi "Not affiliated with Anthropic PBC") · ai-boost/awesome-harness-engineering (CC0) · volcengine/OpenViking
//  (LICENSING.md: máy chủ lõi AGPL-3.0, SDK/CLI Apache-2.0).
// Ảnh/video thật: logo, ảnh đại diện GitHub, demo.mp4 của agentmemory, demo.gif của diagram-design, k-dense-web.gif của K-Dense.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Kicker, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, ScanLine, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `agentrepos/media/${f}`;

/** Logo / ảnh đại diện của 7 repo (theo thứ tự trong video). */
const REPOS: { img: string; name: string; tag: string; round?: boolean; bg?: string }[] = [
  { img: "bu_icon.png", name: "Browser Use", tag: "Trình duyệt" },
  { img: "am_icon.png", name: "agentmemory", tag: "Bộ nhớ" },
  { img: "av_K-Dense-AI.png", name: "Scientific Skills", tag: "Khoa học", bg: "#FFFFFF" },
  { img: "av_cathrynlavery.png", name: "Diagram Design", tag: "Sơ đồ", round: true },
  { img: "av_mukul975.png", name: "Cybersecurity", tag: "An ninh", round: true },
  { img: "av_ai-boost.png", name: "Harness Eng.", tag: "Điều phối", round: true },
  { img: "av_volcengine.png", name: "OpenViking", tag: "Ngữ cảnh", bg: "#FFFFFF" },
];
const Logo: React.FC<{ k: number; size: number }> = ({ k, size }) => {
  const r = REPOS[k];
  return (
    <div style={{ width: size, height: size, borderRadius: r.round ? 999 : size * 0.26, overflow: "hidden", background: r.bg ?? "#0C0F17", border: `3px solid ${K.accent}`, boxShadow: "0 20px 50px rgba(0,0,0,0.55)", flexShrink: 0 }}>
      <Img src={staticFile(M(r.img))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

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

/** Ô chức năng: biểu tượng + chữ. */
const Chip: React.FC<{ ic: string; t: string; on?: boolean; warn?: boolean; size?: number; w?: number }> = ({ ic, t, on, warn, size = 38, w }) => (
  <div style={{ ...row, gap: 16, width: w, boxSizing: "border-box", padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.7, whiteSpace: "nowrap", background: warn ? "rgba(255,77,77,0.14)" : on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${warn ? K.warn : on ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, boxShadow: on ? `0 0 34px ${K.accentGlow}` : "0 16px 40px rgba(0,0,0,0.45)" }}>
    <Ico name={ic} size={size * 1.2} color={warn ? "#FFB3B3" : on ? K.accentHi : K.muted} />{t}
  </div>
);

/** Robot agent (vẽ riêng): đầu tròn, 2 mắt chớp. */
const Bot: React.FC<{ size: number; glow?: number }> = ({ size, glow = 0 }) => {
  const f = useCurrentFrame();
  const blink = f % 70 < 4 ? 0.15 : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible", filter: `drop-shadow(0 0 ${30 * glow}px ${K.accentGlow})` }}>
      <line x1={50} y1={8} x2={50} y2={20} stroke={K.accentHi} strokeWidth={4} strokeLinecap="round" />
      <circle cx={50} cy={7} r={5} fill={K.accentHi} />
      <rect x={14} y={20} width={72} height={60} rx={20} fill="#1C1813" stroke={K.accent} strokeWidth={4} />
      <rect x={24} y={34} width={52} height={28} rx={14} fill="#0C0A07" />
      <ellipse cx={39} cy={48} rx={6} ry={7 * blink} fill={K.accentHi} />
      <ellipse cx={61} cy={48} rx={6} ry={7 * blink} fill={K.accentHi} />
      <rect x={30} y={84} width={40} height={10} rx={5} fill={K.accent} opacity={0.6} />
    </svg>
  );
};

/** Cửa sổ trình duyệt giả lập: thanh địa chỉ + nội dung tự do. */
const Browser: React.FC<{ at: number; x: number; y: number; w: number; h: number; url: React.ReactNode; children: React.ReactNode }> = ({ at, x, y, w, h, url, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", background: "#F6F3EE", border: "2px solid rgba(255,255,255,0.2)", boxShadow: "0 40px 90px rgba(0,0,0,0.6), 0 0 60px rgba(212,168,67,0.2)", ...enter(f, at, { y: 60, s: 0.88, blur: 14 }) }}>
      <div style={{ height: 64, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", background: "#1A1715" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 15, height: 15, borderRadius: 8, background: c }} />)}
        <div style={{ marginLeft: 14, flex: 1, height: 40, borderRadius: 12, background: "#26221F", display: "flex", alignItems: "center", padding: "0 16px", fontFamily: MONO, fontSize: 24, color: "#D8D1C7", whiteSpace: "nowrap", overflow: "hidden", gap: 10 }}>
          <Ico name="lock" size={20} color="#8F877C" />{url}
        </div>
      </div>
      <div style={{ position: "relative", height: h - 64, fontFamily: FONT, color: "#1A1715" }}>{children}</div>
    </div>
  );
};

/** Ô vuông có biểu tượng giấy phép. */
const Lic: React.FC<{ t: string; warn?: boolean }> = ({ t, warn }) => (
  <div style={{ ...row, gap: 12, padding: "14px 24px", borderRadius: 18, background: warn ? "rgba(255,77,77,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${warn ? K.warn : K.line}`, fontFamily: MONO, fontWeight: 700, fontSize: 32, color: warn ? "#FFB3B3" : K.text, whiteSpace: "nowrap" }}>
    <Ico name="file" size={34} color={warn ? "#FFB3B3" : K.accentHi} />{t}
  </div>
);

const repoTitle = (k: number) => <Logo k={k} size={110} />;

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const A0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const ll = q("làm lại"), bn = q("bộ nhớ"), td = q("trình duyệt?");
  const dl = q("Đây", 0, -3), r7 = q("7 repo"), gh = q("GitHub"), mr = q("mỗi repo");
  const dg = q("Đừng", 0, -3), ch = q("hết,"), cd = q("chọn đúng"), th = q("đang thiếu.");
  // 3 khối bị dựng lại liên tục: xoay vòng quanh agent
  const PARTS: [string, string, number][] = [["brain", "Bộ nhớ", bn - 2], ["monitor", "Trình duyệt", td - 4], ["gear", "Công cụ", q("công cụ") - 3]];
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={ll} amp={20} dur={14}>
            <div style={{ position: "absolute", left: 540 - 170, top: 520, scale: String(2.2 - 1.2 * spr(f, 0, 10, 200)), opacity: Math.min(1, f / 3) }}><Bot size={340} glow={0.6} /></div>
            <Burst at={2} x={540} y={690} r={420} n={22} />
            <PunchText at={4} y={190} text="AI Agent" size={140} gold />
            {/* vòng "làm lại" quay quanh agent */}
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              {f >= ll && (
                <g transform={`translate(540 690) rotate(${(f - ll) * 9})`} opacity={lerp(f, ll, ll + 6, 0, 1)}>
                  <path d="M 0 -300 A 300 300 0 1 1 -212 -212" fill="none" stroke={K.warn} strokeWidth={10} strokeLinecap="round" strokeDasharray="30 22" />
                  <path d="M -250 -250 L -212 -212 L -260 -190" fill="none" stroke={K.warn} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </svg>
            {PARTS.map(([ic, t, at], k) => {
              const ang = (k / 3) * Math.PI * 2 - Math.PI / 2 + (f >= ll ? (f - ll) / 30 : 0);
              const R = 290;
              return (
                <div key={t} style={{ position: "absolute", left: 540 + Math.cos(ang) * R - 140, top: 690 + Math.sin(ang) * R * 0.95 - 45, ...enter(f, at, { s: 0.4, y: 0 }), opacity: f < at ? 0 : 1 }}>
                  <Chip ic={ic} t={t} warn={f >= ll} size={30} w={280} />
                </div>
              );
            })}
            <Stamp at={ll} x={540} y={1210} text="LÀM LẠI TỪ ĐẦU" size={78} rot={-6} />
          </Shake>
        ),
      },
      {
        a: dl, t: "whipL", el: (
          <>
            <In at={dl} x={0} y={170} w={1080} s={0.5}><div style={{ display: "flex", justifyContent: "center" }}><BrandTile path={LOGO_PATHS.github} size={170} bg="#F5F1EA" color="#0C0A07" /></div></In>
            <In at={r7 - 4} x={0} y={370} w={1080} s={2.2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={150}>7 repo</GradNum></div></In>
            <Burst at={r7} x={540} y={460} r={380} />
            {REPOS.map((r, k) => {
              const at = gh + k * 3;
              const col = k < 4 ? k : k - 4;
              const x = k < 4 ? 75 + col * 240 : 195 + col * 240;
              const y = k < 4 ? 650 : 960;
              const lit = f >= mr + k * 4;
              return (
                <In key={r.name} at={at} x={x} y={y} s={0.3}>
                  <div style={{ width: 210, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                    <Logo k={k} size={150} />
                    <div style={{ opacity: lit ? 1 : 0, translate: `0px ${lit ? 0 : 14}px`, transition: "none" }}><Pill tone={lit ? "accent" : "glass"} size={24}>{r.tag}</Pill></div>
                  </div>
                </In>
              );
            })}
          </>
        ),
      },
      {
        a: dg, t: "zoom", el: (
          <Shake at={ch} amp={18}>
            {REPOS.map((r, k) => {
              const pick = k === 1;
              const out = f >= cd && !pick;
              const p = spr(f, cd, 13, 110);
              const x0 = 90 + (k % 4) * 230 + (k >= 4 ? 115 : 0), y0 = 360 + Math.floor(k / 4) * 200;
              const x = pick ? x0 + (465 - x0) * p : x0, y = pick ? y0 + (800 - y0) * p : y0;
              return <div key={r.name} style={{ position: "absolute", left: x, top: y, ...enter(f, dg + k, { s: 0.5, y: 20 }) }}><div style={{ opacity: out ? 0.25 : 1, scale: String(pick ? 1 + 0.25 * p : out ? 0.85 : 1), filter: out ? "grayscale(1)" : undefined }}><Logo k={k} size={150} /></div></div>;
            })}
            <Stamp at={ch} x={540} y={240} text="ĐỪNG CÀI HẾT" size={76} rot={-6} />
            {/* agent + ô trống đang thiếu */}
            <In at={cd - 2} x={170} y={830} s={0.5}><Bot size={200} glow={f >= th ? 1 : 0.2} /></In>
            <Wire at={cd + 4} d="M380 930 H 450" dur={6} />
            {f >= th && <div style={{ position: "absolute", left: 720, top: 830, ...enter(f, th, { s: 0.3, y: 0 }) }}><Tick at={th} size={110} color={K.ok} /></div>}
            <Burst at={th + 2} x={600} y={930} r={320} color={K.ok} />
            <CPill at={th} y={1130} tone="ok" size={38}>Chọn đúng thứ đang thiếu</CPill>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Browser Use ═════════════ */
export const A1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const t0 = q("Đầu tiên", 0, 0);
  const da = q("Dự án", 0, -3), tt = q("trình duyệt thật,"), mo = q("mở trang,"), bn = q("bấm nút"), di = q("điền biểu mẫu.");
  const ph = q("Phù hợp", 0, -3), gd = q("giao diện web,"), gh = q("giới hạn quyền"), kt = q("kiểm tra trước");
  const clicked = f >= bn + 6;
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={1} name="Browser Use" repo="github.com/browser-use/browser-use" logo={repoTitle(0)} /> },
      {
        a: da, t: "whipL", el: (
          <>
            <In at={da} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><Bot size={90} glow={0.4} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 46, color: K.text }}>Agent tự thao tác</span></div></In>
            <Browser at={tt - 6} x={70} y={300} w={940} h={900} url={<Typed at={mo - 2} text="booking.example/test" cps={2} caret={f < bn} />}>
              {f >= mo + 4 && (
                <div style={{ padding: 40, ...enter(f, mo + 4, { y: 20 }) }}>
                  <div style={{ fontWeight: 800, fontSize: 48 }}>Đặt lịch thi</div>
                  <div style={{ fontSize: 28, color: "#6E655B", marginTop: 6 }}>Chọn ngày sớm nhất còn trống</div>
                  <div style={{ marginTop: 40, display: "inline-flex", ...row, gap: 14, padding: "22px 40px", borderRadius: 18, background: clicked ? K.accent : "#1A1715", color: clicked ? "#1A1306" : "#FFF", fontWeight: 800, fontSize: 36, scale: String(f >= bn && f < bn + 6 ? 0.94 : 1) }}>
                    {clicked ? "✓ Đã chọn 12/12" : "Xem lịch trống"}
                  </div>
                  {[["Họ tên", "Nguyễn Văn A"], ["Email", "a@example.com"]].map(([lab, val], k) => (
                    <div key={lab} style={{ marginTop: k === 0 ? 50 : 26, opacity: f >= di - 6 ? 1 : 0.25 }}>
                      <div style={{ fontSize: 26, fontWeight: 700, color: "#6E655B" }}>{lab}</div>
                      <div style={{ marginTop: 8, height: 76, borderRadius: 14, border: `3px solid ${f >= di + k * 10 ? K.accent : "#D8D1C7"}`, background: "#FFF", display: "flex", alignItems: "center", padding: "0 22px", fontFamily: MONO, fontSize: 30 }}>
                        {f >= di + k * 10 && <Typed at={di + k * 10} text={val} cps={2.2} caret={false} />}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Browser>
            <Cursor at={mo} click={bn} from={[900, 1250]} to={[330, 690]} />
            <In at={mo} x={760} y={240} s={0.4}><Pill tone="accent" size={26}>Mở trang</Pill></In>
            <In at={bn + 2} x={760} y={240} s={0.4}><Pill tone="accent" size={26}>Bấm nút</Pill></In>
            <In at={di} x={760} y={240} s={0.4}><Pill tone="accent" size={26}>Điền form</Pill></In>
          </>
        ),
      },
      {
        a: ph, t: "zoom", el: (
          <>
            <Glass at={ph} x={140} y={190} w={800} h={150} on={gd} style={{ ...row, justifyContent: "center", gap: 20 }}><Ico name="monitor" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Việc qua giao diện web</span></Glass>
            <Glass at={gh - 6} x={90} y={420} w={420} h={430} on={gh} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="lock" size={130} on={f >= gh} />
              <span style={{ fontWeight: 800, fontSize: 40 }}>Giới hạn quyền</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 26, fontWeight: 700 }}>
                <span style={{ color: K.ok }}>✓ Trang được phép</span><span style={{ color: "#FF9A9A" }}>✗ Ví, mật khẩu</span>
              </div>
            </Glass>
            <Glass at={kt - 6} x={570} y={420} w={420} h={430} on={kt} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="eye" size={130} on={f >= kt} />
              <span style={{ fontWeight: 800, fontSize: 40, textAlign: "center" }}>Kiểm tra trước</span>
              <span style={{ fontSize: 26, fontWeight: 700, color: K.muted }}>thao tác quan trọng</span>
            </Glass>
            {/* hộp xác nhận trước khi bấm "Thanh toán" */}
            <Glass at={q("quan trọng.", 0, -8)} x={190} y={920} w={700} h={250} tone="warn" style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 800, fontSize: 38 }}>Agent muốn bấm “Thanh toán”</div>
              <div style={{ ...row, justifyContent: "center", gap: 20, marginTop: 26 }}><Pill tone="ok" size={28}>Cho phép</Pill><Pill tone="glass" size={28}>Từ chối</Pill></div>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · agentmemory ═════════════ */
export const A2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const t0 = q("Thứ hai", 0, 0);
  const no = q("Nó", 0, -3), pl = q("phiên làm việc"), ca = q("coding agent"), ti = q("tìm");
  const tv = q("thay vì", 0, -3), gt = q("giải thích lại.");
  const dl = q("Đây là", 0, -3), lu = q("lưu và"), tx = q("truy xuất,"), hl = q("huấn luyện");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={2} name="agentmemory" repo="github.com/rohitg00/agentmemory" logo={repoTitle(1)} /> },
      {
        a: no, t: "whipL", el: (
          <>
            {[0, 1, 2].map((k) => (
              <In key={k} at={no + k * 4} x={70 + k * 320} y={200} s={0.5}>
                <div style={{ width: 300, padding: "22px 0", borderRadius: 24, background: "rgba(255,255,255,0.07)", border: `2px solid ${f >= pl ? K.accent : K.line}`, textAlign: "center", fontFamily: FONT, color: K.text }}>
                  <Ico name="chat" size={54} color={K.accentHi} />
                  <div style={{ fontWeight: 800, fontSize: 34, marginTop: 8 }}>Phiên {k + 1}</div>
                </div>
              </In>
            ))}
            {[0, 1, 2].map((k) => <Wire key={k} at={pl + k * 3} d={`M${220 + k * 320} 380 C ${220 + k * 320} 480, 540 440, 540 540`} dur={10} dots={2} />)}
            <In at={pl + 4} x={400} y={540} s={0.4}><div style={{ width: 280, height: 280, borderRadius: 70, overflow: "hidden", border: `4px solid ${K.accent}`, boxShadow: `0 0 70px ${K.accentGlow}` }}><Img src={staticFile(M("am_icon.png"))} style={{ width: "100%", height: "100%" }} /></div></In>
            <In at={pl + 8} x={0} y={845} w={1080}><div style={{ textAlign: "center" }}><Kicker size={28}>Bộ nhớ lâu dài</Kicker></div></In>
            <Glass at={ca - 4} x={140} y={940} w={800} h={170} on={ti} style={{ ...row, gap: 22 }}>
              <Bot size={110} glow={f >= ti ? 0.6 : 0} />
              <div style={{ fontFamily: MONO, fontSize: 32, color: K.text }}><Ico name="search" size={34} color={K.accentHi} /> <Typed at={ti} text="auth dùng JWT ở đâu?" cps={2} /></div>
            </Glass>
          </>
        ),
      },
      {
        a: tv, t: "zoom", el: (
          <Shake at={gt} amp={18}>
            {["Dự án này dùng Next.js…", "Nhắc lại: DB là Postgres…", "Như hôm qua mình nói…"].map((t, k) => (
              <Glass key={t} at={tv + k * 5} x={110 + (k % 2) * 60} y={280 + k * 220} w={800} h={170} tone={f >= gt ? "warn" : "glass"} style={{ ...row, gap: 20 }}>
                <Ico name="user" size={56} color={K.muted} /><span style={{ fontWeight: 700, fontSize: 38 }}>{t}</span>
              </Glass>
            ))}
            <XMark at={gt} x={390} y={420} size={300} />
            <Stamp at={gt + 2} x={540} y={1060} text="KHÔNG GIẢI THÍCH LẠI" size={64} rot={-6} />
          </Shake>
        ),
      },
      {
        a: dl, t: "zoom", el: (
          <>
            <DarkShot src={M("am_demo.mp4")} video={{ from: 5.5, rate: 0.8 }} url="agentmemory · viewer" ar={720 / 1280} at={dl} x={60} y={170} w={960} h={600} />
            <In at={dl + 30} x={70} y={790} w={940}><div style={{ textAlign: "right" }}><Kicker size={20} color={K.muted}>Video demo trong repo</Kicker></div></In>
            <CPill at={lu} y={870} tone="ok" size={38}>✓ Lưu</CPill>
            <CPill at={tx} y={960} tone="ok" size={38}>✓ Truy xuất</CPill>
            <Glass at={hl - 8} x={190} y={1070} w={700} h={150} tone="warn" style={{ ...row, justifyContent: "center", gap: 20 }}><Ico name="brain" size={60} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 40 }}>Huấn luyện lại mô hình</span></Glass>
            <XMark at={hl + 4} x={210} y={1085} size={120} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Scientific Agent Skills ═════════════ */
const DOMAINS: [string, string][] = [["bug", "Sinh học"], ["test", "Hóa học"], ["shield", "Y khoa"], ["target", "Vật lý"], ["chart", "Dữ liệu"], ["book", "Tài liệu"]];
export const A3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const t0 = q("Thứ ba", 0, 0);
  const bn = q("Bộ này", 0, -3), hd = q("hướng dẫn"), nc = q("nghiên cứu"), pt = q("phân tích");
  const hi = q("Hữu ích", 0, -3), kh = q("khoa học"), qt = q("quy trình"), kc = q("kiểm chứng.");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={3} name="Scientific Agent Skills" repo="github.com/K-Dense-AI/scientific-agent-skills" logo={repoTitle(2)} /> },
      {
        a: bn, t: "whipL", el: (
          <>
            <In at={bn} x={0} y={170} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={150}><Counter at={bn} dur={18} from={0} to={177} /></GradNum></div></In>
            <In at={bn + 10} x={0} y={370} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>skills khoa học · theo README</Kicker></div></In>
            <Burst at={bn + 18} x={540} y={260} r={340} />
            {DOMAINS.map(([ic, t], k) => {
              const at = hd + k * 3;
              const lit = (k === 5 && f >= nc) || (k === 4 && f >= pt) || (k < 4 && f >= nc);
              return <In key={t} at={at} x={110 + (k % 2) * 450} y={480 + Math.floor(k / 2) * 190} s={0.5}><Chip ic={ic} t={t} on={lit} size={40} w={410} /></In>;
            })}
          </>
        ),
      },
      {
        a: hi, t: "zoom", el: (
          <>
            <DarkShot src={M("kd_web.mp4")} video={{ from: 4, rate: 1 }} url="K-Dense BYOK · dùng bộ skills này" ar={720 / 1280} at={hi} x={60} y={170} w={960} h={600} looks={[{ at: hi, fx: 0.5, fy: 0.3, z: 1.25 }]} />
            {["Câu hỏi", "Kế hoạch", "Phân tích"].map((t, k) => (
              <React.Fragment key={t}>
                <In at={qt + k * 4} x={80 + k * 320} y={830} s={0.5}><Pill tone="accent" size={30}>{`${k + 1}. ${t}`}</Pill></In>
              </React.Fragment>
            ))}
            <In at={kh - 4} x={0} y={790} w={1080}><div style={{ textAlign: "center" }}><Kicker size={20} color={K.muted}>Ảnh demo K-Dense BYOK (repo k-dense-byok)</Kicker></div></In>
            <Shake at={kc} amp={14}>
              <Stamp at={kc} x={540} y={1080} text="VẪN CẦN KIỂM CHỨNG" size={64} rot={-5} />
            </Shake>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Diagram Design ═════════════ */
const BOXES: [string, string][] = [["monitor", "Frontend"], ["server", "Backend"], ["box", "Database"]];
export const A4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const t0 = q("Thứ tư", 0, 0);
  const sk = q("skill", 0, -3), ht = q("HTML"), sv = q("SVG,");
  const kt = q("từ kiến trúc", 0, -3), lx = q("luồng xử lý."), hk = q("Hợp khi", 0, 0), bi = q("biến"), dh = q("dễ hiểu.");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={4} name="Diagram Design" repo="github.com/cathrynlavery/diagram-design" logo={repoTitle(3)} /> },
      {
        a: sk, t: "whipL", el: (
          <>
            <DarkShot src={M("dd_demo.mp4")} video={{ from: 4.5, rate: 1.1 }} url="diagram-design · demo" ar={720 / 1280} at={sk} x={60} y={170} w={960} h={600} />
            <In at={sk + 30} x={70} y={790} w={940}><div style={{ textAlign: "right" }}><Kicker size={20} color={K.muted}>Video demo trong repo</Kicker></div></In>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 30 }}>
              {[["HTML", ht], ["SVG", sv]].map(([t, at]) => (
                <div key={t as string} style={{ ...enter(f, at as number, { s: 0.3, y: 30, damping: 10 }), opacity: f < (at as number) ? 0 : 1 }}>
                  <div style={{ width: 300, height: 170, borderRadius: 30, background: `linear-gradient(160deg, ${K.accentHi}, ${K.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 70, color: "#1A1306", boxShadow: `0 0 50px ${K.accentGlow}` }}>{t as string}</div>
                </div>
              ))}
            </div>
            <Burst at={sv + 2} x={705} y={965} r={260} />
            <In at={sv + 8} x={0} y={1090} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 32, color: K.muted }}>Một file, mở bằng trình duyệt</div></In>
          </>
        ),
      },
      {
        a: kt, t: "zoom", el: (
          <>
            <In at={kt} x={0} y={170} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Kiến trúc hệ thống</Kicker></div></In>
            {BOXES.map(([ic, t], k) => (
              <Glass key={t} at={kt + 2 + k * 4} x={330} y={260 + k * 250} w={420} h={150} on={f >= lx ? lx + k * 6 : undefined} style={{ ...row, justifyContent: "center", gap: 18 }}>
                <Ico name={ic} size={58} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>{t}</span>
              </Glass>
            ))}
            <Wire at={kt + 8} d="M540 410 V 510" dur={8} dots={f >= lx ? 2 : 0} />
            <Wire at={kt + 12} d="M540 660 V 760" dur={8} dots={f >= lx ? 2 : 0} />
            <CPill at={lx} y={940} tone="accent" size={34}>Luồng xử lý</CPill>
            {/* ý tưởng → hình */}
            <In at={hk} x={140} y={1060} s={0.4}><IcoTile name="brain" size={120} on /></In>
            <Wire at={bi} d="M290 1120 H 780" dur={10} dots={2} />
            <In at={bi + 6} x={800} y={1060} s={0.4}><IcoTile name="image" size={120} on={f >= dh} /></In>
            <PunchText at={dh} y={1215} text="Dễ hiểu" size={70} gold />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Anthropic Cybersecurity Skills ═════════════ */
export const A5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const t0 = q("Thứ năm", 0, 0);
  const dt = q("Dù tên", 0, -3), an = q("Anthropic,", 1), cd = q("cộng đồng"), dl = q("độc lập.");
  const bs = q("Nó bổ sung", 0, -3), anm = q("an ninh mạng"), cn = q("chỉ nên"), sh = q("sở hữu"), dp = q("được phép");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={5} name="Anthropic Cybersecurity Skills" repo="github.com/mukul975/Anthropic-Cybersecurity-Skills" logo={repoTitle(4)} /> },
      {
        a: dt, t: "whipL", el: (
          <Shake at={cd} amp={16}>
            <Glass at={dt} x={90} y={200} w={900} h={190} on={an} style={{ ...row, justifyContent: "center" }}>
              <span style={{ fontWeight: 800, fontSize: 64 }}><span style={{ color: f >= an ? K.accentHi : K.text }}>Anthropic</span> Cybersecurity</span>
            </Glass>
            <ScanLine at={an} x={90} y={200} w={900} h={190} dur={16} />
            <Stamp at={cd} x={540} y={560} text="KHÔNG THUỘC ANTHROPIC" size={50} rot={-5} />
            <In at={cd + 4} x={0} y={730} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 26 }}><Logo k={4} size={160} /><div style={{ fontFamily: FONT, color: K.text }}><div style={{ ...row, gap: 10, fontSize: 30, color: K.muted, fontWeight: 600 }}><GithubMark size={32} color={K.text} />mukul975</div><div style={{ fontSize: 52, fontWeight: 800 }}>Dự án cộng đồng</div></div></div></In>
            <CPill at={dl} y={960} tone="accent" size={40}>Độc lập</CPill>
            <In at={dl + 8} x={0} y={1080} w={1080}><div style={{ textAlign: "center", fontFamily: MONO, fontSize: 28, color: K.muted }}>README: “Not affiliated with Anthropic PBC”</div></In>
          </Shake>
        ),
      },
      {
        a: bs, t: "zoom", el: (
          <>
            <In at={bs} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 24 }}><IcoTile name="shield" size={120} on={f >= anm} /><div style={{ fontFamily: FONT, color: K.text }}><GradNum size={84}>818 skills</GradNum><div style={{ fontSize: 30, fontWeight: 700, color: K.muted }}>34 lĩnh vực an ninh mạng</div></div></div></In>
            {([["server", "Hệ thống của bạn", sh, true], ["key", "Được phép kiểm tra", dp, true], ["warn", "Hệ thống người khác", dp + 10, false]] as [string, string, number, boolean][]).map(([ic, t, at, ok], k) => (
              <React.Fragment key={t}>
                <Glass at={cn + k * 4} x={110} y={420 + k * 230} w={860} h={190} tone={ok ? "glass" : "warn"} on={ok ? at : undefined} style={{ ...row, gap: 26 }}>
                  <IcoTile name={ic} size={120} on={ok && f >= at} color={ok ? undefined : "#FFB3B3"} />
                  <span style={{ fontWeight: 800, fontSize: 44, flex: 1 }}>{t}</span>
                  {ok && f >= at && <Tick at={at} size={80} color={K.ok} />}
                </Glass>
                {!ok && <XMark at={at} x={820} y={455 + k * 230} size={120} />}
              </React.Fragment>
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Awesome Harness Engineering ═════════════ */
export const A6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const t0 = q("Thứ sáu", 0, 0);
  const dl = q("Đây là", 0, -3), ds = q("danh sách"), mt = q("mẫu thiết kế");
  const ITEMS: [string, string, number][] = [["brain", "Bộ nhớ", q("bộ nhớ,")], ["lock", "Quyền truy cập", q("quyền truy cập,")], ["test", "Kiểm chứng", q("kiểm chứng")], ["share", "Điều phối agent", q("điều phối")]];
  const hx = q("Hãy xem", 0, -3), bd = q("bản đồ"), kp = q("không phải"), cx = q("cài xong");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={6} name="Awesome Harness Engineering" repo="github.com/ai-boost/awesome-harness-engineering" logo={repoTitle(5)} /> },
      {
        a: dl, t: "whipL", el: (
          <>
            <Glass at={dl} x={90} y={170} w={900} h={170} on={ds} style={{ ...row, gap: 22 }}>
              <IcoTile name="book" size={110} on={f >= ds} />
              <div><div style={{ fontWeight: 800, fontSize: 44 }}>Tài liệu + mẫu thiết kế</div><div style={{ fontSize: 28, color: K.muted, fontWeight: 600 }}>Danh sách “awesome” · CC0</div></div>
            </Glass>
            {ITEMS.map(([ic, t, at], k) => (
              <In key={t} at={(k === 0 ? Math.min(at, mt + 6) : at) - 4} x={150} y={420 + k * 190} dx={-70} dy={0}><Chip ic={ic} t={t} on={f >= at} size={44} w={780} /></In>
            ))}
          </>
        ),
      },
      {
        a: hx, t: "zoom", el: (
          <Shake at={cx} amp={16}>
            <div style={{ position: "absolute", left: 140, top: 170, width: 800, height: 470, borderRadius: 30, overflow: "hidden", border: `3px solid ${K.accent}`, boxShadow: `0 0 60px ${K.accentGlow}`, ...enter(f, hx, { s: 0.7, y: 40 }) }}>
              <Img src={staticFile(M("he_banner.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.05 + (f - hx) * 0.0015) }} />
            </div>
            <CPill at={bd} y={680} tone="accent" size={40}>Bản đồ tham khảo</CPill>
            <Glitch from={cx} to={cx + 20}>
              <Glass at={kp - 4} x={110} y={820} w={860} h={200} tone="warn">
                <div style={{ fontFamily: MONO, fontSize: 34, lineHeight: 1.6, color: K.text }}><span style={{ color: K.accentHi }}>$ </span><Typed at={kp} text="install framework && run" cps={2.4} /></div>
                <div style={{ fontFamily: MONO, fontSize: 28, color: "#FFB3B3" }}>{f >= cx + 6 ? "✗ không phải framework chạy ngay" : ""}</div>
              </Glass>
            </Glitch>
            <XMark at={cx + 2} x={810} y={850} size={130} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · OpenViking ═════════════ */
export const A7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const t0 = q("Cuối cùng", 0, 0);
  const tc = q("tổ chức", 0, -3);
  const SRC: [string, string, number][] = [["book", "Kiến thức", q("kiến thức,")], ["brain", "Bộ nhớ", q("bộ nhớ")], ["puzzle", "Skills", q("skills")]];
  const ht = q("hệ thống"), ag = q("agent"), tm = q("tìm"), doc = q("đọc");
  return (
    <Beats end={end} list={[
      { a: t0, t: "zoom", el: <TitleCard at={t0} n={7} name="OpenViking" repo="github.com/volcengine/OpenViking" logo={repoTitle(6)} /> },
      {
        a: tc, t: "whipL", el: (
          <>
            <In at={tc} x={0} y={170} w={1080} s={0.6}><div style={{ display: "flex", justifyContent: "center" }}><Img src={staticFile(M("ov_logo.png"))} style={{ width: 480 }} /></div></In>
            {SRC.map(([ic, t, at], k) => {
              return <In key={t} at={at - 4} x={70 + k * 320} y={330} s={0.5}><Chip ic={ic} t={t} on size={36} w={300} /></In>;
            })}
            {SRC.map((_, k) => <Wire key={k} at={ht + k * 2} d={`M${220 + k * 320} 440 C ${220 + k * 320} 520, 540 500, 540 580`} dur={8} dots={1} />)}
            {/* hệ thống ngữ cảnh: cây thư mục */}
            <Glass at={ht} x={170} y={590} w={740} h={380} on={ht + 4} style={{ fontFamily: MONO, fontSize: 32, lineHeight: 1.7 }}>
              <div style={{ color: K.accentHi, fontWeight: 700 }}>viking://</div>
              {["├─ resources/", "├─ memories/", "└─ skills/"].map((l, k) => <div key={l} style={{ color: K.text, opacity: lerp(f, ht + 6 + k * 4, ht + 12 + k * 4, 0, 1) }}>{l}</div>)}
              <div style={{ marginTop: 6, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: K.muted }}>Hệ thống ngữ cảnh cho agent</div>
            </Glass>
            <In at={ag - 4} x={150} y={1010} s={0.5}><Bot size={170} glow={f >= doc ? 0.8 : 0.2} /></In>
            <In at={tm} x={360} y={1050} dx={-40} dy={0}><Chip ic="search" t={f >= doc ? "Đọc đúng thứ cần" : "Tìm thông tin"} on={f >= doc} size={36} w={560} /></In>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 8 · Lưu ý chi phí + giấy phép ═════════════ */
export const A8: React.FC<SceneProps> = ({ end }) => {
  const q = cues(8);
  const f = useCurrentFrame();
  const mn = q("mã nguồn"), mp = q("miễn phí.");
  const bv = q("Bạn vẫn", 0, -3), mh = q("mô hình,"), mc = q("máy chủ"), gp = q("giấy phép");
  const db = q("Đặc biệt,", 0, -3), ov = q("OpenViking"), ag = q("AGPL");
  const dk = q("cần đọc kỹ", 0, -3), th = q("tích hợp.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={mp} amp={18}>
            <PunchText at={2} y={170} text="Lưu ý" size={120} gold />
            <In at={mn - 4} x={0} y={420} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 26 }}><BrandTile path={LOGO_PATHS.github} size={170} bg="#F5F1EA" color="#0C0A07" /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: K.text }}>Mã nguồn mở</span></div></In>
            <In at={mp - 6} x={0} y={680} w={1080} s={0.6}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 90, color: K.text }}>= Miễn phí?</div></In>
            <XMark at={mp + 2} x={400} y={650} size={180} />
            <Stamp at={mp + 4} x={540} y={1010} text="KHÔNG ĐỒNG NGHĨA" size={70} rot={-6} />
          </Shake>
        ),
      },
      {
        a: bv, t: "whipL", el: (
          <>
            {([["brain", "Phí mô hình", mh], ["server", "Máy chủ", mc]] as [string, string, number][]).map(([ic, t, at], k) => (
              <Glass key={t} at={at - 6} x={90 + k * 470} y={180} w={430} h={300} on={at} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
                <IcoTile name={ic} size={110} on={f >= at} /><span style={{ fontWeight: 800, fontSize: 42 }}>{t}</span>
              </Glass>
            ))}
            {[0, 1, 2, 3, 4].map((k) => {
              const t = f - mh - k * 4;
              if (t < 0 || t > 40) return null;
              return <div key={k} style={{ position: "absolute", left: 240 + k * 140, top: 500 + t * 6, opacity: 1 - t / 40 }}><Ico name="coin" size={60} color={K.accentHi} /></div>;
            })}
            <In at={mh + 6} x={0} y={560} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.warn }}>Vẫn tốn phí vận hành</div></In>
            <In at={gp - 4} x={0} y={700} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Giấy phép từng dự án</Kicker></div></In>
            <div style={{ position: "absolute", left: 60, top: 790, width: 960, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18 }}>
              {["MIT", "Apache-2.0", "CC0", "AGPL-3.0"].map((t, k) => <div key={t} style={{ ...enter(f, gp + k * 3, { s: 0.4, y: 20, damping: 10 }), opacity: f < gp + k * 3 ? 0 : 1 }}><Lic t={t} warn={k === 3} /></div>)}
            </div>
          </>
        ),
      },
      {
        a: db, t: "zoom", el: (
          <Shake at={ag} amp={18}>
            <In at={ov - 6} x={0} y={180} w={1080} s={0.6}><div style={{ display: "flex", justifyContent: "center" }}><Img src={staticFile(M("ov_logo.png"))} style={{ width: 520 }} /></div></In>
            <Glass at={ov} x={290} y={360} w={500} h={260} on={ov + 4} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <IcoTile name="server" size={110} on /><span style={{ fontWeight: 800, fontSize: 40 }}>Phần máy chủ</span>
            </Glass>
            <Stamp at={ag} x={540} y={790} text="AGPL-3.0" size={110} rot={-6} />
            <Burst at={ag + 2} x={540} y={790} r={400} color={K.warn} />
            <In at={ag + 16} x={0} y={960} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.muted }}>SDK, CLI: Apache-2.0 · theo LICENSING.md</div></In>
          </Shake>
        ),
      },
      {
        a: dk, t: "zoom", el: (
          <>
            <Glass at={dk} x={140} y={200} w={800} h={560} on={dk + 4} style={{ fontFamily: MONO, fontSize: 28, lineHeight: 1.6 }}>
              <div style={{ ...row, gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: 40, marginBottom: 16 }}><Ico name="file" size={46} color={K.accentHi} />LICENSING.md</div>
              {["openviking/ → AGPL-3.0", "openviking_gateway/ → AGPL-3.0", "sdk/ → Apache-2.0", "crates/ov_cli/ → Apache-2.0"].map((l, k) => <div key={l} style={{ color: k < 2 ? "#FFB3B3" : K.text, opacity: lerp(f, dk + 4 + k * 3, dk + 10 + k * 3, 0, 1) }}>{l}</div>)}
            </Glass>
            <ScanLine at={dk + 6} x={140} y={200} w={800} h={560} dur={24} />
            <In at={th - 4} x={0} y={860} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 20 }}><IcoTile name="eye" size={110} on /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>Đọc kỹ trước khi tích hợp</span></div></In>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 9 · Kêu gọi ═════════════ */
export const A9: React.FC<SceneProps> = ({ end }) => {
  const q = cues(9);
  const f = useCurrentFrame();
  const OPT: [string, string, number][] = [["brain", "Bộ nhớ", q("bộ nhớ,")], ["monitor", "Trình duyệt", q("trình duyệt")], ["share", "Điều phối", q("điều phối?")]];
  const bl = q("Bình luận", 0, -3), cs = q("chia sẻ"), td = q("theo dõi", 0, -3);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={0} x={440} y={170} s={0.5}><Bot size={200} glow={0.6} /></In>
            <In at={4} x={0} y={400} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>Agent của bạn đang thiếu…</div></In>
            {OPT.map(([ic, t, at], k) => (
              <In key={t} at={at - 3} x={190} y={540 + k * 190} dx={-60} dy={0}><Chip ic={ic} t={t} on={f >= at && f < (OPT[k + 1]?.[2] ?? 9999)} size={46} w={700} /></In>
            ))}
            <In at={q("điều phối?") + 6} x={0} y={1130} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 80, color: K.accentHi }}>?</div></In>
          </>
        ),
      },
      {
        a: bl, t: "zoom", el: (
          <>
            <Glass at={bl} x={90} y={200} w={900} h={190} on={bl + 4} style={{ ...row, gap: 20 }}>
              <IcoTile name="chat" size={110} on /><span style={{ fontWeight: 800, fontSize: 48 }}>Bình luận bên dưới</span>
            </Glass>
            <In at={cs - 2} x={440} y={520} s={0.4}><IcoTile name="share" size={200} on /></In>
            {[[160, 470], [800, 470], [160, 830], [800, 830]].map(([x, y], k) => (
              <React.Fragment key={k}>
                <Wire at={cs + 2 + k * 2} d={`M540 620 L ${x + 60} ${y + 60}`} dur={8} />
                <In at={cs + 6 + k * 2} x={x} y={y} s={0.3}><div style={{ width: 120, height: 120, borderRadius: 999, background: "#1C1813", border: `2px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Bot size={80} /></div></In>
              </React.Fragment>
            ))}
            <In at={cs + 12} x={0} y={1030} w={1080}><div style={{ textAlign: "center" }}><Kicker size={30}>Người đang xây agent</Kicker></div></In>
          </>
        ),
      },
      {
        a: td, t: "zoom", el: (
          <>
            <PunchText at={td + 2} y={200} text="Làm Chủ AI Agent" size={92} gold />
            <Glass at={td + 6} x={240} y={560} w={600} h={160} tone={f >= td + 20 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= td + 20 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= td + 20 ? "Đã theo dõi" : "Theo dõi"}</span>
            </Glass>
            <Cursor at={td + 6} click={td + 20} from={[900, 1250]} to={[640, 660]} />
            <Burst at={td + 22} x={540} y={640} r={400} n={24} />
            <div style={{ position: "absolute", left: 0, top: 830, width: 1080, display: "flex", justifyContent: "center", gap: 18 }}>
              {REPOS.map((r, k) => <div key={r.name} style={{ ...enter(f, td + 26 + k * 2, { s: 0.3, y: 20, damping: 10 }), opacity: f < td + 26 + k * 2 ? 0 : 1 }}><Logo k={k} size={110} /></div>)}
            </div>
            <CPill at={td + 44} y={1000} tone="glass" size={34}>Biến repo thành ứng dụng thực tế</CPill>
          </>
        ),
      },
    ]} />
  );
};

export const AGENTREPOS_SCENES = [A0, A1, A2, A3, A4, A5, A6, A7, A8, A9];
