// Video "4 công cụ SEO cho Claude" — motion graphics vàng gold, chế độ "êm" (chống nhấp nháy).
// Nguồn đã kiểm (README từng repo, 12/2026):
//  Auriti-Labs/geo-optimizer-skill (MIT) — chấm 0–100 mức sẵn sàng của website cho ChatGPT, Perplexity, Gemini, Claude, Google AI Overviews, rồi tạo bản sửa.
//  every-app/open-seo (MIT) — "Open source alternative to Semrush and Ahrefs": keyword research, rank tracking, competitor insights, backlinks… (trả theo dùng qua DataForSEO).
//  AminForou/mcp-gsc (MIT) — MCP server nối Google Search Console với Claude; có công cụ tìm truy vấn vị trí 11–20 (trang 2).
//  AgriciDaniel/claude-seo (MIT) — plugin Claude Code: /seo audit chạy song song các agent (kỹ thuật, nội dung, schema, GEO…) rồi ra kế hoạch ưu tiên.
// Hình demo: terminal geo audit (assets/demo.gif), ảnh giao diện OpenSEO (docs/images), demo /seo audit (screenshots) — lấy từ chính các repo.
// Từ khóa, số click, vị trí, danh sách ưu tiên trong cảnh là minh hoạ.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Shake, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `seo4/media/${f}`;

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);
const LTile: React.FC<{ n: string; size: number; bg: string; color?: string }> = ({ n, size, bg, color = "#FFF" }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 44px rgba(0,0,0,0.5)", flexShrink: 0 }}><Logo n={n} size={size * 0.6} color={color} /></div>
);
const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 50px rgba(217,119,87,0.5), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
  </div>
);
const ImgTile: React.FC<{ src: string; size: number; bg?: string; pad?: number }> = ({ src, size, bg = "#0E1116", pad = 0.1 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 18px 44px rgba(0,0,0,0.5), 0 0 0 3px ${K.accent}`, flexShrink: 0, overflow: "hidden" }}>
    <Img src={staticFile(M(src))} style={{ width: size * (1 - pad * 2), height: size * (1 - pad * 2), objectFit: "contain" }} />
  </div>
);
const GscTile: React.FC<{ size: number }> = ({ size }) => <LTile n="googlesearchconsole" size={size} bg="#F5F1EA" color="#458CF5" />;

const TOOLS: { name: string; el: (s: number) => React.ReactNode; job: string }[] = [
  { name: "GEO Optimizer", el: (s) => <ImgTile src="geo_mark.png" size={s} bg="#0B1220" pad={0.06} />, job: "Chấm điểm AI search" },
  { name: "OpenSEO", el: (s) => <ImgTile src="os_icon.png" size={s} bg="#2A2A2A" pad={0} />, job: "Từ khóa · backlink" },
  { name: "Search Console MCP", el: (s) => <GscTile size={s} />, job: "Dữ liệu Google thật" },
  { name: "Claude SEO", el: (s) => <ClaudeTile size={s} />, job: "Kiểm tra toàn bộ" },
];

const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.7, damping: 13 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};
const Head: React.FC<{ at: number; y?: number; icon?: React.ReactNode; children: React.ReactNode; size?: number }> = ({ at, y = 140, icon, children, size = 54 }) => (
  <In at={at} x={0} y={y} w={1080} s={0.7}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, whiteSpace: "nowrap" }}>{icon}{children}</div></In>
);
const Chip: React.FC<{ ic?: string; logo?: string; t: string; on?: boolean; warn?: boolean; size?: number }> = ({ ic, logo, t, on, warn, size = 34 }) => (
  <div style={{ ...row, gap: 12, padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.7, whiteSpace: "nowrap", background: warn ? "rgba(255,77,77,0.12)" : on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${warn ? K.warn : on ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text }}>
    {ic && <Ico name={ic} size={size * 1.2} color={warn ? "#FFB3B3" : on ? K.accentHi : K.muted} />}
    {logo && <Logo n={logo} size={size * 1.1} color={on ? K.accentHi : K.text} />}
    {t}
  </div>
);

/* ═════════════ 0 · Mở đầu (hook) — mô phỏng ═════════════ */
/** Trang kết quả Google giả lập: ô tìm kiếm tự gõ, danh sách cuộn, website của bạn tụt dần. */
const SERP_SITES = ["seo-agency.vn", "topseo.com", "wiki/seo", "blog.ahrefs.com", "moz.com", "seo-hanoi.vn", "searchengineland.com", "semrush.com/blog", "neilpatel.com", "backlinko.com"];
const Serp: React.FC<{ at: number; x: number; y: number; w: number; h: number; sink: number }> = ({ at, x, y, w, h, sink }) => {
  const f = useCurrentFrame();
  const rowH = 96;
  const myPos = Math.round(lerp(f, at + 8, at + 8 + sink, 3, 47));
  const scroll = lerp(f, at + 8, at + 8 + sink, 0, rowH * 6);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 28, overflow: "hidden", background: "#15161A", border: `2px solid ${K.line}`, boxShadow: "0 30px 70px rgba(0,0,0,0.5)", ...enter(f, at, { s: 0.92, y: 40 }) }}>
      <div style={{ ...row, gap: 16, padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Logo n="google" size={44} color="#F5F1EA" />
        <div style={{ flex: 1, ...row, gap: 12, padding: "14px 22px", borderRadius: 40, background: "#23252B", fontFamily: FONT, fontWeight: 600, fontSize: 30, color: K.text }}>
          <Ico name="search" size={30} color={K.muted} /><Typed at={at + 2} text="dịch vụ seo" cps={1.2} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 96 - scroll }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ height: rowH, padding: "12px 24px", boxSizing: "border-box", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontFamily: MONO, fontSize: 20, color: "#8AB4F8" }}>{SERP_SITES[i % SERP_SITES.length]}</div>
            <div style={{ marginTop: 8, height: 14, width: `${60 + ((i * 17) % 30)}%`, borderRadius: 7, background: "rgba(255,255,255,0.14)" }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, ...row, gap: 16, padding: "18px 22px", borderRadius: 20, background: "rgba(255,77,77,0.14)", border: `2px solid ${K.warn}` }}>
        <Ico name="monitor" size={40} color="#FFB3B3" />
        <div style={{ flex: 1, fontFamily: MONO, fontSize: 26, color: K.text }}>website-cua-ban.com</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#FF9A9A" }}>#{myPos} ↓</div>
      </div>
    </div>
  );
};

/** Khung chat Claude: câu hỏi + câu trả lời chạy chữ. */
const GENERIC = ["Hãy viết nội dung chất lượng.", "Dùng từ khóa phù hợp.", "Tối ưu tốc độ trang.", "Xây dựng backlink uy tín."];

export const E0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const sk = q("SEO"), nh = q("nhưng");
  const kq = q("kết quả", 0, -3), cc = q("chung chung,"), dl = q("dữ liệu thật,"), sg = q("sửa gì");
  const ld = q("Lý do", 0, -3), md = q("mặc định"), cd = q("chuyên dụng");
  const ce = q("chấm điểm", 0, -3), tk = q("từ khóa"), sl = q("số liệu");
  const lid = spr(f, md - 2, 12, 90);
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <Serp at={0} x={70} y={150} w={940} h={760} sink={nh - 4} />
            <In at={sk - 2} x={0} y={960} w={1080} s={0.7} dy={20}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}><ClaudeTile size={80} />Dùng Claude làm SEO…</div></In>
            <Stamp at={nh} x={540} y={1150} text="TỤT HẠNG" size={84} rot={-5} />
          </>
        ),
      },
      {
        a: kq, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 230, top: 150, width: 760, ...enter(f, kq, { x: 60, y: 0 }) }}>
              <div style={{ padding: "22px 28px", borderRadius: 30, borderTopRightRadius: 8, background: "rgba(212,168,67,0.18)", border: `2px solid ${K.accent}`, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: K.text }}>Tối ưu SEO cho website của mình</div>
            </div>
            <div style={{ position: "absolute", left: 70, top: 310, width: 900, ...row, alignItems: "flex-start", gap: 18, ...enter(f, kq + 3, { x: -60, y: 0 }) }}>
              <ClaudeTile size={70} />
              <div style={{ flex: 1, padding: "22px 28px", borderRadius: 30, borderTopLeftRadius: 8, background: "rgba(255,255,255,0.07)", border: `2px solid ${K.line}`, fontFamily: FONT, fontWeight: 600, fontSize: 32, lineHeight: 1.6, color: K.text }}>
                {GENERIC.map((t, i) => {
                  const at = kq + 4 + i * 5;
                  const gray = f >= cc;
                  return f >= at ? (
                    <div key={t} style={{ position: "relative", opacity: gray ? 0.45 : 1 }}>
                      • <Typed at={at} text={t} cps={2.4} caret={false} />
                      {gray && <div style={{ position: "absolute", left: 0, top: "52%", height: 4, borderRadius: 2, background: K.warn, width: `${lerp(f, cc + i * 2, cc + i * 2 + 8, 0, 100)}%` }} />}
                    </div>
                  ) : null;
                })}
              </div>
            </div>
            <In at={cc - 2} x={90} y={720} s={0.5}><Chip ic="chat" t="Chung chung" warn size={36} /></In>
            <In at={dl - 2} x={470} y={720} s={0.5}><Chip ic="chart" t="Không có số liệu" warn size={36} /></In>
            {f >= sg - 2 && ["?", "?", "?"].map((c, i) => (
              <div key={i} style={{ position: "absolute", left: 300 + i * 200, top: 850 + Math.sin((f - sg) / 4 + i * 2) * 26, fontFamily: FONT, fontWeight: 800, fontSize: 110, color: K.accentHi, ...enter(f, sg - 2 + i * 2, { s: 0.3, y: 0 }) }}>{c}</div>
            ))}
            <Stamp at={sg + 8} x={540} y={1130} text="SỬA GÌ TRƯỚC?" size={74} rot={-5} />
          </>
        ),
      },
      {
        a: ld, t: "zoom", el: (
          <>
            <Head at={ld}>Vì sao vậy?</Head>
            <In at={ld + 1} x={440} y={260} s={0.5}><ClaudeTile size={200} /></In>
            <CPill at={md - 2} y={490} tone="glass" size={36}>Claude mặc định</CPill>
            <div style={{ position: "absolute", left: 240, top: 640, width: 600, height: 340, ...enter(f, ld + 4, { s: 0.7, y: 40 }) }}>
              <div style={{ position: "absolute", left: 0, top: 90, width: 600, height: 250, borderRadius: 30, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
                {[0, 1, 2].map((k) => <div key={k} style={{ width: 130, height: 130, borderRadius: 24, border: `3px dashed ${f >= cd ? K.warn : "rgba(255,255,255,0.25)"}`, translate: `${f >= cd ? Math.sin((f - cd) * 1.2 + k) * 4 * Math.max(0, 1 - (f - cd) / 24) : 0}px 0px` }} />)}
              </div>
              <div style={{ position: "absolute", left: 0, top: 90, width: 600, height: 60, borderRadius: "30px 30px 0 0", background: K.accent, transformOrigin: "0% 100%", rotate: `${-lid * 16}deg`, translate: `${-lid * 20}px ${-lid * 14}px` }} />
            </div>
            <CPill at={cd - 2} y={1010} tone="warn" size={40}>Hộp đồ nghề SEO: trống</CPill>
          </>
        ),
      },
      {
        a: ce, t: "zoom", el: (
          <>
            <Head at={ce}>Thiếu công cụ để…</Head>
            {/* 1. Chấm điểm: kim đồng hồ quay loạn */}
            <Glass at={ce + 1} x={70} y={290} w={940} h={210} style={{ ...row, gap: 26 }}>
              <svg width={150} height={100} viewBox="0 0 150 100"><path d="M10 90 A65 65 0 0 1 140 90" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={12} strokeLinecap="round" />
                <line x1={75} y1={90} x2={75 + Math.cos(Math.PI + ((Math.sin(f / 5) + 1) / 2) * Math.PI) * 55} y2={90 + Math.sin(Math.PI + ((Math.sin(f / 5) + 1) / 2) * Math.PI) * 55} stroke={K.accentHi} strokeWidth={6} strokeLinecap="round" /></svg>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 40 }}>Chấm điểm website</div><div style={{ fontFamily: MONO, fontSize: 30, color: "#FF9A9A" }}>??/100</div></div>
              <XMark at={ce + 10} x={800} y={40} size={110} />
            </Glass>
            {/* 2. Từ khóa: ô tìm quay vòng, không có dữ liệu */}
            <Glass at={tk - 6} x={70} y={530} w={940} h={210} style={{ ...row, gap: 26 }}>
              <div style={{ width: 130, height: 130, borderRadius: 99, border: "10px solid rgba(255,255,255,0.12)", borderTopColor: K.accentHi, rotate: `${f * 12}deg` }} />
              <div style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 40 }}>Nghiên cứu từ khóa</div><div style={{ fontFamily: MONO, fontSize: 30, color: "#FF9A9A" }}>Không có dữ liệu</div></div>
              <XMark at={tk + 6} x={800} y={40} size={110} />
            </Glass>
            {/* 3. Số liệu Google: biểu đồ khóa */}
            <Glass at={sl - 6} x={70} y={770} w={940} h={210} style={{ ...row, gap: 26 }}>
              <div style={{ position: "relative", width: 130, height: 130 }}>
                <LTile n="google" size={130} bg="#F5F1EA" color="#4285F4" />
                <div style={{ position: "absolute", right: -14, bottom: -14, width: 60, height: 60, borderRadius: 99, background: "#1C1813", border: `3px solid ${K.warn}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="lock" size={32} color="#FFB3B3" /></div>
              </div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 40 }}>Số liệu Google</div><div style={{ fontFamily: MONO, fontSize: 30, color: "#FF9A9A" }}>Không truy cập được</div></div>
              <XMark at={sl + 6} x={800} y={40} size={110} />
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Rất dở – trừ khi thêm 4 công cụ ═════════════ */
export const E1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const nt = q("Nói thẳng"), rd = q("rất dở,"), tk = q("trừ khi"), c4 = q("4 công");
  const vc = q("Và các", 0, -3), tki = q("tiết kiệm"), dd = q("đắt đỏ");
  const plugged = f >= c4 + 14;
  const months = Math.min(12, Math.max(0, Math.floor((f - vc - 4) / 4)));
  const drain = lerp(f, tki, tki + 18, 0, 1);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={rd} amp={10}>
            <Head at={nt} icon={<IcoTile name="file" size={76} on />}>Phiếu điểm SEO của Claude</Head>
            <Glass at={2} x={240} y={290} w={600} h={460} on={c4 + 14} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <ClaudeTile size={110} glow={plugged} />
              <div style={{ position: "relative", height: 220, width: 400, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", fontFamily: FONT, fontWeight: 800, fontSize: 220, lineHeight: 1, color: f >= rd ? "#FF6B6B" : "rgba(255,255,255,0.25)", opacity: plugged ? 1 - lerp(f, c4 + 14, c4 + 22, 0, 1) : 1, scale: String(f >= rd ? 2 - spr(f, rd, 12, 160) : 0.9 + Math.sin(f / 6) * 0.04) }}>{f >= rd ? "F" : "?"}</div>
                {plugged && <div style={{ position: "absolute", ...enter(f, c4 + 16, { s: 0.3, y: 0 }) }}><GradNum size={200}>A+</GradNum></div>}
              </div>
            </Glass>
            {TOOLS.map((t, i) => {
              const at = c4 - 4 + i * 3;
              const p = spr(f, at, 13, 110);
              const x0 = 120 + i * 220, y0 = 1250, x1 = 120 + i * 220, y1 = 840;
              return f >= at ? (
                <React.Fragment key={t.name}>
                  <div style={{ position: "absolute", left: x0 + (x1 - x0) * p, top: y0 + (y1 - y0) * p, opacity: Math.min(1, p * 2) }}>{t.el(170)}</div>
                  <Wire at={at + 8} d={`M${x1 + 85} 840 C ${x1 + 85} 780, 540 800, 540 752`} dur={8} dots={1} />
                </React.Fragment>
              ) : null;
            })}
            <In at={tk} x={0} y={1060} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={90} style={{ whiteSpace: "nowrap" }}>…trừ khi có 4 công cụ</GradNum></div></In>
            <Stamp at={rd} x={790} y={330} text="RẤT DỞ" size={64} rot={8} />
          </Shake>
        ),
      },
      {
        a: vc, t: "zoom", el: (
          <>
            <Head at={vc} icon={<IcoTile name="coin" size={80} on />}>Phí SEO mỗi tháng</Head>
            <div style={{ position: "absolute", left: 70, top: 290, width: 940, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{ height: 120, borderRadius: 18, background: i < months ? (f >= tki ? "rgba(63,178,127,0.16)" : "rgba(255,77,77,0.14)") : "rgba(255,255,255,0.04)", border: `2px solid ${i < months ? (f >= tki ? K.ok : K.warn) : K.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: K.muted }}>T{i + 1}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: f >= tki ? "#7FE0A8" : "#FF9A9A", opacity: i < months ? 1 : 0 }}>{f >= tki ? "✓" : "$$$"}</div>
                </div>
              ))}
            </div>
            {/* chồng đồng xu cao dần rồi rút về khi "tiết kiệm" */}
            <div style={{ position: "absolute", left: 0, top: 600, width: 1080, height: 360 }}>
              {Array.from({ length: 12 }).map((_, i) => i < months ? (
                <div key={i} style={{ position: "absolute", left: 440 + (i % 2) * 10, top: 320 - i * 26 - drain * (i * 26 + 40) * 0, width: 200, height: 36, borderRadius: 99, background: `linear-gradient(180deg, ${K.accentHi}, ${K.accent})`, border: "2px solid #7E5C17", opacity: 1 - drain * (i / 12 + 0.2), translate: `${drain * (i % 2 ? 260 : -260)}px ${drain * 40}px` }} />
              ) : null)}
            </div>
            <CPill at={dd - 2} y={980} tone="warn" size={38}>Đắt đỏ, tháng nào cũng trả</CPill>
            <CPill at={tki} y={1080} tone="ok" size={44}>✓ Tiết kiệm khoản phí này</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · GEO Optimizer ═════════════ */
const Engine: React.FC<{ at: number; x: number; y: number; label: string; logo?: string; ic?: string; color: string; read: number }> = ({ at, x, y, label, logo, ic, color, read }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 280, ...enter(f, at, { s: 0.5, y: 30 }) }}>
      <div style={{ ...row, gap: 12, justifyContent: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: 22, background: "#F5F1EA", display: "flex", alignItems: "center", justifyContent: "center" }}>{logo ? <Logo n={logo} size={48} color={color} /> : <Ico name={ic ?? "chat"} size={48} color={color} />}</div>
      </div>
      <div style={{ marginTop: 10, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.text }}>{label}</div>
      <div style={{ marginTop: 10, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ width: `${lerp(f, at + 6, at + 26, 0, read) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
    </div>
  );
};

export const E2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const nc = q("Nó chấm", 0, -3), t100 = q("100,");
  const xm = q("xem", 0, -3), cg = q("ChatGPT,"), px = q("Perplexity"), ga = q("Google AI"), dh = q("đọc hiểu");
  const rt = q("rồi tạo", 0, -3), bs = q("bản sửa");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="GEO Optimizer" repo="Auriti-Labs/geo-optimizer-skill" logo={<ImgTile src="geo_mark.png" size={110} bg="#0B1220" pad={0.06} />} /> },
      {
        a: nc, t: "zoom", el: (
          <>
            <Head at={nc} icon={<ImgTile src="geo_mark.png" size={80} bg="#0B1220" pad={0.06} />}>Chấm điểm website</Head>
            <In at={nc + 1} x={0} y={300} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={260} style={{ whiteSpace: "nowrap" }}><Counter at={nc + 1} dur={t100 - nc + 6} from={0} to={94} /><span style={{ fontSize: 110 }}>/100</span></GradNum></div></In>
            {(() => {
              const v = lerp(f, nc + 1, t100 + 6, 0, 0.94);
              const ang = Math.PI + v * Math.PI;
              return (
                <svg width={600} height={330} viewBox="0 0 600 330" style={{ position: "absolute", left: 240, top: 560, ...enter(f, nc + 2, { s: 0.8, y: 30 }) }}>
                  <path d="M40 300 A260 260 0 0 1 560 300" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={34} strokeLinecap="round" />
                  <path d="M40 300 A260 260 0 0 1 560 300" fill="none" stroke={K.accentHi} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${v} 1`} />
                  <line x1={300} y1={300} x2={300 + Math.cos(ang) * 210} y2={300 + Math.sin(ang) * 210} stroke="#FFF" strokeWidth={10} strokeLinecap="round" />
                  <circle cx={300} cy={300} r={22} fill={K.accentHi} />
                </svg>
              );
            })()}
            <CPill at={t100 - 2} y={920} tone="accent" size={40}>Thang điểm 100</CPill>
            <div style={{ position: "absolute", left: 0, top: 1020, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 22, color: K.muted }}>Ví dụ trong README: geoready.dev đạt 94/100</div>
          </>
        ),
      },
      {
        a: xm, t: "zoom", el: (
          <>
            <Head at={xm}>AI đọc hiểu bạn dễ đến đâu?</Head>
            <Engine at={cg - 4} x={70} y={320} label="ChatGPT" ic="chat" color="#10A37F" read={0.82} />
            <Engine at={px - 4} x={400} y={320} label="Perplexity" logo="perplexity" color="#1F8A9E" read={0.7} />
            <Engine at={ga - 4} x={730} y={320} label="Google AI" logo="googlegemini" color="#4285F4" read={0.9} />
            <Glass at={dh - 6} x={140} y={640} w={800} h={330} on={dh} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 32 }}><Ico name="file" size={38} color={K.accentHi} />website-cua-ban.com</div>
              {[0.9, 0.75, 0.82, 0.6].map((w, i) => <div key={i} style={{ height: 22, width: `${w * 100}%`, borderRadius: 11, background: f >= dh + i * 4 ? "rgba(212,168,67,0.5)" : "rgba(255,255,255,0.12)" }} />)}
              <div style={{ position: "absolute", left: 0, right: 0, top: 70 + ((f - xm) * 6) % 240, height: 6, background: `linear-gradient(90deg, transparent, ${K.accentHi}, transparent)`, opacity: 0.8 }} />
            </Glass>
          </>
        ),
      },
      {
        a: rt, t: "rise", el: (
          <>
            <Head at={rt} icon={<IcoTile name="edit" size={76} on />}>Tạo luôn bản sửa</Head>
            <DarkShot src={M("geo_term.mp4")} url="geo audit --url https://geoready.dev" ar={0.56} at={rt + 1} x={40} y={300} w={1000} h={620} video={{ from: 12 }} looks={[{ at: rt + 1, fx: 0.5, fy: 0.62, z: 1.35 }]} />
            <CPill at={bs - 2} y={980} tone="accent" size={40}>Danh sách việc cần sửa, xếp theo ưu tiên</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · OpenSEO ═════════════ */
export const E3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const ml = q("một lựa", 0, -3), mn = q("mã nguồn"), sr = q("Semrush"), ah = q("Ahrefs.");
  const bc = q("Bạn có", 0, -3), tk = q("từ khóa,"), th = q("thứ hạng,");
  const pt = q("phân tích", 0, -3), bl = q("backlink"), dt = q("đối thủ"), gd = q("doanh nghiệp.");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="OpenSEO" repo="every-app/open-seo" logo={<ImgTile src="os_icon.png" size={110} bg="#2A2A2A" pad={0} />} /> },
      {
        a: ml, t: "zoom", el: (
          <>
            <Head at={ml}>Thay cho công cụ trả phí</Head>
            <Glass at={sr - 6} x={90} y={300} w={420} h={300} on={sr} tone={f >= ah + 6 ? "warn" : "glass"} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
              <LTile n="semrush" size={110} bg="#FF642D" /><div style={{ fontWeight: 800, fontSize: 40 }}>Semrush</div>
            </Glass>
            <Glass at={ah - 6} x={570} y={300} w={420} h={300} on={ah} tone={f >= ah + 6 ? "warn" : "glass"} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
              <div style={{ width: 110, height: 110, borderRadius: 28, background: "#FF8800", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 52, color: "#FFF" }}>a</div><div style={{ fontWeight: 800, fontSize: 40 }}>Ahrefs</div>
            </Glass>
            <In at={mn - 4} x={0} y={680} w={1080} s={0.6}><div style={{ ...row, justifyContent: "center", gap: 20 }}><ImgTile src="os_icon.png" size={120} bg="#2A2A2A" pad={0} /><GradNum size={84} style={{ whiteSpace: "nowrap" }}>Mã nguồn mở</GradNum></div></In>
            <CPill at={ah + 4} y={880} tone="ok" size={38}><span style={{ ...row, gap: 10 }}><GithubMark size={34} color="#7FE0A8" />MIT · tự host được</span></CPill>
          </>
        ),
      },
      {
        a: bc, t: "zoom", el: (
          <>
            <DarkShot src={M("os_kw.png")} url="openseo.so · Keyword Research" ar={0.618} at={bc} x={40} y={150} w={1000} h={680} looks={[{ at: bc, fx: 0.55, fy: 0.3, z: 1.6 }, { at: th - 8, fx: 0.55, fy: 0.75, z: 1.6 }]} />
            <In at={tk - 4} x={120} y={900} s={0.5}><Chip ic="search" t="Nghiên cứu từ khóa" on size={36} /></In>
            <In at={th - 4} x={560} y={1010} s={0.5}><Chip ic="chart" t="Theo dõi thứ hạng" on size={36} /></In>
          </>
        ),
      },
      {
        a: pt, t: "zoom", el: (
          <>
            <Head at={pt} icon={<ImgTile src="os_icon.png" size={80} bg="#2A2A2A" pad={0} />}>Đủ bộ công cụ SEO</Head>
            {([["search", "Nghiên cứu từ khóa", pt + 2], ["chart", "Theo dõi thứ hạng", pt + 4], ["link", "Phân tích backlink", bl], ["eye", "Theo dõi đối thủ", dt]] as [string, string, number][]).map(([ic, t, at], i) => (
              <Glass key={t} at={at - 4} x={90 + (i % 2) * 460} y={300 + Math.floor(i / 2) * 230} w={440} h={200} on={at} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
                <IcoTile name={ic} size={84} on={f >= at} /><div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 32 }}>{t}<Tick at={at + 4} size={34} color={K.ok} /></div>
              </Glass>
            ))}
            <Stamp at={gd - 6} x={540} y={900} text="KHÔNG GIÁ DOANH NGHIỆP" size={60} rot={-4} tone="accent" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Google Search Console MCP ═════════════ */
export const E4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const nk = q("Nó kết", 0, -3), dl = q("dữ liệu thật");
  const dt = q("để tìm", 0, -3), ll = q("lưu lượng");
  const vn = q("và những", 0, -3), kt = q("kẹt"), v2 = q("số 2.");
  const ROWS: [string, number][] = [["dịch vụ seo hà nội", 1240], ["cách tối ưu website", 860], ["seo là gì", 610], ["công cụ seo miễn phí", 420]];
  const POS: [string, number][] = [["/bang-gia-seo", 3], ["/huong-dan-seo-onpage", 12], ["/seo-local", 14], ["/audit-website", 17]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Search Console MCP" repo="AminForou/mcp-gsc" logo={<GscTile size={110} />} /> },
      {
        a: nk, t: "zoom", el: (
          <>
            <Head at={nk}>Nối Claude với dữ liệu thật</Head>
            <In at={nk + 1} x={120} y={420} s={0.5}><ClaudeTile size={220} glow={f >= dl} /></In>
            <In at={nk + 3} x={740} y={420} s={0.5}><GscTile size={220} /></In>
            <Wire at={nk + 6} d="M350 530 C 480 470, 610 470, 730 530" dur={12} dots={3} />
            <Wire at={nk + 10} d="M730 560 C 610 620, 480 620, 350 560" dur={12} dots={3} />
            <div style={{ position: "absolute", left: 0, top: 690, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text, opacity: f >= nk + 4 ? 1 : 0 }}>Google Search Console</div>
            <CPill at={dl} y={820} tone="accent" size={42}>Dữ liệu thật của website bạn</CPill>
          </>
        ),
      },
      {
        a: dt, t: "zoom", el: (
          <>
            <Head at={dt} icon={<GscTile size={80} />}>Từ khóa mang lại truy cập</Head>
            <Glass at={dt + 1} x={70} y={300} w={940} h={520} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ ...row, fontFamily: MONO, fontSize: 24, color: K.muted }}><span style={{ flex: 1 }}>Truy vấn</span><span>Click</span></div>
              {ROWS.map(([k, c], i) => (
                <div key={k} style={{ ...row, gap: 16, opacity: f >= dt + 3 + i * 3 ? 1 : 0 }}>
                  <span style={{ width: 420, fontWeight: 700, fontSize: 30 }}>{k}</span>
                  <div style={{ flex: 1, height: 26, borderRadius: 13, background: "rgba(255,255,255,0.06)" }}><div style={{ width: `${lerp(f, dt + 4 + i * 3, dt + 18 + i * 3, 0, c / 1240) * 100}%`, height: "100%", borderRadius: 13, background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
                  <span style={{ width: 90, textAlign: "right", fontFamily: MONO, fontSize: 28, color: K.accentHi }}>{c}</span>
                </div>
              ))}
            </Glass>
            <CPill at={ll} y={880} tone="accent" size={40}>Đang mang lại lưu lượng truy cập</CPill>
            <div style={{ position: "absolute", left: 0, top: 980, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 22, color: K.muted }}>Số liệu minh hoạ</div>
          </>
        ),
      },
      {
        a: vn, t: "zoom", el: (
          <>
            <Head at={vn}>Trang kẹt ở trang 2 Google</Head>
            <Glass at={vn + 1} x={70} y={300} w={940} h={560} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ ...row, fontFamily: MONO, fontSize: 24, color: K.muted }}><span style={{ flex: 1 }}>Trang</span><span>Vị trí TB</span></div>
              {POS.map(([p, v], i) => {
                const stuck = v > 10 && f >= kt;
                return (
                  <div key={p} style={{ ...row, gap: 16, padding: "12px 18px", borderRadius: 16, background: stuck ? "rgba(212,168,67,0.16)" : "transparent", border: `2px solid ${stuck ? K.accent : "transparent"}`, opacity: f >= vn + 3 + i * 3 ? 1 : 0 }}>
                    <span style={{ flex: 1, fontFamily: MONO, fontSize: 30, color: K.text }}>{p}</span>
                    <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, color: stuck ? K.accentHi : K.ok }}>#{v}</span>
                  </div>
                );
              })}
            </Glass>
            {(() => {
              const k = Math.min(3, Math.max(0, (f - vn - 6) / 8));
              const y = 400 + k * 104;
              return f >= vn + 6 ? <div style={{ position: "absolute", left: 760, top: y, width: 150, height: 150, borderRadius: 99, border: `8px solid ${K.accentHi}`, background: "rgba(212,168,67,0.08)", boxShadow: `0 0 30px ${K.accentGlow}` }}><div style={{ position: "absolute", right: -40, bottom: -30, width: 70, height: 14, borderRadius: 7, background: K.accentHi, rotate: "45deg" }} /></div> : null;
            })()}
            <CPill at={v2 - 4} y={920} tone="accent" size={40}>Vị trí 11–20 = trang 2 → cơ hội lên top</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Claude SEO ═════════════ */
export const E5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const cm = q("Chỉ một", 0, -3), kt = q("kỹ thuật,"), nd = q("nội dung,"), sc = q("schema"), ai = q("tìm kiếm");
  const rd = q("rồi đưa", 0, -3), ut = q("ưu tiên"), st = q("sửa trước.");
  const PRI: [string, string, string][] = [["Cao", "Sửa lỗi index / crawl", "warn"], ["Cao", "Thêm schema cho trang chính", "warn"], ["TB", "Viết lại tiêu đề trang 2", "accent"], ["Thấp", "Bổ sung llms.txt", "glass"]];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="Claude SEO" repo="AgriciDaniel/claude-seo" logo={<ClaudeTile size={110} />} /> },
      {
        a: cm, t: "zoom", el: (
          <>
            <Head at={cm} icon={<IcoTile name="play" size={76} on />}><span style={{ fontFamily: MONO }}>/seo audit</span></Head>
            <DarkShot src={M("cs_audit.mp4")} url="Claude Code · /seo audit" ar={0.652} at={cm + 1} x={40} y={290} w={1000} h={706} video={{ from: 1.5 }} looks={[{ at: cm + 1, fx: 0.3, fy: 0.3, z: 1.35 }]} />
            <div style={{ position: "absolute", left: 40, top: 1030, width: 1000, ...row, justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              {([["gear", "Kỹ thuật", kt], ["file", "Nội dung", nd], ["layers", "Schema", sc], ["search", "Tìm kiếm AI", ai]] as [string, string, number][]).map(([ic, t, at]) => f >= at - 2 ? <div key={t} style={{ ...enter(f, at - 2, { s: 0.6, y: 20 }) }}><Chip ic={ic} t={t} on size={30} /></div> : null)}
            </div>
          </>
        ),
      },
      {
        a: rd, t: "rise", el: (
          <>
            <Head at={rd} icon={<IcoTile name="target" size={76} on />}>Kế hoạch ưu tiên</Head>
            {PRI.map(([lv, t, tone], i) => (
              <div key={t} style={{ position: "absolute", left: 90, top: 300 + ([2, 0, 3, 1][i] + ([0, 1, 2, 3][i] - [2, 0, 3, 1][i]) * spr(f, ut - 6, 14, 110)) * 150, width: 900, ...enter(f, rd + 2 + i * 2, { x: -50, y: 0 }) }}>
                <div style={{ ...row, gap: 20, padding: "20px 26px", borderRadius: 24, background: "rgba(255,255,255,0.06)", border: `2px solid ${i === 0 && f >= ut ? K.accent : K.line}` }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 44, color: K.accentHi, width: 40 }}>{i + 1}</div>
                  <div style={{ flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>{t}</div>
                  <Pill tone={tone as "warn" | "accent" | "glass"} size={26}>{lv}</Pill>
                </div>
              </div>
            ))}
            <CPill at={st - 4} y={930} tone="accent" size={40}>Biết ngay cái gì cần sửa trước</CPill>
            <div style={{ position: "absolute", left: 0, top: 1030, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 22, color: K.muted }}>Danh sách minh hoạ</div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Kêu gọi ═════════════ */
export const E6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const bl = q("Bình luận"), nh = q("nhé.");
  const fo = q("Follow", 0, -3), cc = q("công cụ");
  const cs = q("và chia", 0, -3), ws = q("website.");
  const STAGES: [string, string][] = [["search", "Nghiên cứu từ khóa"], ["edit", "Viết nội dung"], ["gear", "SEO kỹ thuật"], ["link", "Backlink"]];
  const pick = f >= nh ? 0 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={140} text="Bạn khó nhất khâu nào?" size={70} gold />
            {STAGES.map(([ic, t], i) => (
              <div key={t} style={{ position: "absolute", left: 140, top: 300 + i * 140, width: 800, opacity: pick >= 0 && pick !== i ? 0.5 : 1 }}>
                <div style={{ ...row, gap: 20, padding: "16px 24px", borderRadius: 24, background: pick === i ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}`, ...enter(f, 4 + i * 3, { x: -60, y: 0 }) }}>
                  <IcoTile name={ic} size={76} on={pick === i} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>{t}</span>
                </div>
              </div>
            ))}
            <Glass at={bl - 4} x={190} y={900} w={700} h={140} on={nh} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận cho mình biết</span></Glass>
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
            <CPill at={cc - 2} y={760} tone="glass" size={36}>💡 Công cụ AI hay mỗi ngày</CPill>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={120} gold />
            <In at={cs + 4} x={190} y={440} s={0.5}><IcoTile name="share" size={200} on /></In>
            <Wire at={cs + 10} d="M400 540 C 520 540, 600 560, 680 560" dur={10} dots={3} />
            <In at={cs + 14} x={690} y={440} s={0.5}><div style={{ width: 200, height: 200, borderRadius: 999, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="monitor" size={110} color={K.accentHi} /></div></In>
            <CPill at={cs + 20} y={760} tone="ok" size={36}>Cho người bạn đang làm website</CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 22 }}>
              {TOOLS.map((t, i) => <div key={t.name} style={{ opacity: f < ws - 14 + i * 2 ? 0 : 1, ...(f >= ws - 14 + i * 2 ? enter(f, ws - 14 + i * 2, { s: 0.5, y: 20 }) : {}) }}>{t.el(120)}</div>)}
            </div>
            <In at={ws + 4} x={0} y={1040} w={1080}><div style={{ ...row, justifyContent: "center", gap: 12, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.muted }}><GithubMark size={34} color={K.muted} />Cả 4 đều mã nguồn mở trên GitHub</div></In>
          </>
        ),
      },
    ]} />
  );
};

export const SEO4_SCENES = [E0, E1, E2, E3, E4, E5, E6];
