// Video "Claude làm marketing với Marketing Skills" — motion graphics vàng gold.
// Nguồn: github.com/coreyhaines31/marketingskills (MIT). Tên skill, nhóm skill và 12 cố vấn lấy đúng từ repo.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import {
  K, FONT, Beats, Big, Chip, Cursor, Glass, GithubMark, Ico, IcoTile, In, Kicker, KWords, Mono, TitleCard, Typed, Wire, XMark, enter, lerp, spr,
} from "../../components/motion/kit";
import { BrandTile, GradNum, Node, Pill, StepRow, col, row } from "../../components/motion/blocks";

type SceneProps = { end: number };
const M = (f: string) => `marketing/media/${f}`;
const CLAUDE = "#D97757";
const ClaudeLogo = ({ size = 110 }: { size?: number }) => <BrandTile path={LOGO_PATHS.claude} size={size} bg="#F4EFE6" color={CLAUDE} />;
const ADVISORS = ["Seth Godin", "David Ogilvy", "Eugene Schwartz", "Claude Hopkins", "Gary Halbert", "Russell Brunson", "Alex Hormozi", "April Dunford", "Rory Sutherland", "Byron Sharp", "Ann Handley", "Gary Vaynerchuk"];

/** Viên nhãn sáng lên khi giọng đọc tới mốc `at`. */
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

/** Trang bán hàng minh họa; vùng `hl` (0..3) được khoanh: thông điệp, tiêu đề, bằng chứng, nút. */
const LandingMock: React.FC<{ at: number; marks: number[] }> = ({ at, marks }) => {
  const f = useCurrentFrame();
  const cur = marks.filter((m) => f >= m).length - 1;
  const box = (k: number): React.CSSProperties => ({ borderRadius: 14, outline: cur === k ? `4px solid ${K.accent}` : "none", outlineOffset: 8, boxShadow: cur === k ? `0 0 40px ${K.accentGlow}` : "none" });
  return (
    <div style={{ position: "absolute", left: 90, top: 290, width: 900, height: 860, borderRadius: 30, overflow: "hidden", background: "#F7F3EC", border: "2px solid rgba(255,255,255,0.2)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", ...enter(f, at, { y: 60, s: 0.9 }) }}>
      <div style={{ height: 54, ...row, gap: 10, padding: "0 22px", background: "#1A1715" }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}<Mono size={22} style={{ marginLeft: 12 }}>trang-ban-hang.vn</Mono></div>
      <div style={{ padding: "50px 60px", fontFamily: FONT, color: "#1A1306" }}>
        <div style={{ ...box(0), fontSize: 26, fontWeight: 700, color: "#8A6A20", letterSpacing: 3 }}>KHÓA HỌC ONLINE</div>
        <div style={{ ...box(1), marginTop: 26, fontSize: 64, fontWeight: 800, lineHeight: 1.2 }}>Bán hàng online trong 30 ngày</div>
        <div style={{ ...box(2), marginTop: 40, ...row, gap: 16, padding: 18, background: "#fff" }}>
          <div style={{ fontSize: 36, color: "#E0A100" }}>★★★★★</div><div style={{ fontSize: 28, fontWeight: 600 }}>1.200 học viên đánh giá</div>
        </div>
        <div style={{ marginTop: 44, display: "inline-block", padding: "26px 60px", borderRadius: 20, background: "#1A1306", color: "#F5F1EA", fontSize: 40, fontWeight: 800, ...box(3) }}>Đăng ký ngay</div>
      </div>
    </div>
  );
};

/* ═════════════ 0 · Mở đầu ═════════════ */
export const K0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  return (
    <Beats noIntro end={end} list={[
      {
        a: q("Claude"), t: "zoom", el: (
          <>
            <In at={0} x={90} y={290} w={900} style={{ ...col }}><ClaudeLogo size={190} /></In>
            <Glass at={6} x={190} y={560} w={700} h={150} pad={26} style={{ ...row, gap: 18 }}>
              <Ico name="edit" size={50} color={K.muted} /><span style={{ fontSize: 40, fontWeight: 600, color: K.muted }}>Viết caption…</span>
            </Glass>
            <KWords at={q("nhiều hơn", 0, -2)} y={780} size={92} text={"Marketing\nnhiều hơn thế"} hot={["nhiều", "hơn", "thế"]} step={2} />
          </>
        ),
      },
      {
        a: q("Khi có bộ kỹ năng", 0, -3), t: "whipL", el: (
          <>
            <Node at={q("bộ kỹ năng", 0, -4)} on={q("bộ kỹ năng")} x={270} y={420} icon="book" label="Bộ kỹ năng" r={100} />
            <div style={{ position: "absolute", left: 490, top: 370, width: 100, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 90, color: K.accent, ...enter(f, q("phù hợp", 0, 0), { y: 0, s: 0.3 }) }}>+</div>
            <Node at={q("dữ liệu doanh nghiệp,", 0, -4)} on={q("dữ liệu doanh nghiệp,")} x={810} y={420} icon="chart" label="Dữ liệu doanh nghiệp" r={100} />
            <Wire at={q("dữ liệu doanh nghiệp,", 0, 6)} d="M540 640 L540 790" dur={10} dots={2} />
            <In at={q("dữ liệu doanh nghiệp,", 0, 10)} x={90} y={810} w={900} style={{ ...col }}><ClaudeLogo size={180} /></In>
          </>
        ),
      },
      {
        a: q("bạn có thể dùng", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("bạn có thể dùng", 0, -3)} y={290} size={80} text="Dùng Claude để" hot={["Claude"]} step={2} />
            {([["eye", "Rà trang bán hàng", "rà trang bán hàng,"], ["search", "Nghiên cứu đối thủ", "nghiên cứu đối thủ"], ["chat", "Phản biện chiến lược", "phản biện chiến lược."]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 220} h={180} icon={ic} label={t} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Marketing Skills ═════════════ */
export const K1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const cueOf: Record<string, string> = { "seo-audit": "rà website,", "customer-research": "nghiên cứu thị trường", "marketing-plan": "lập kế hoạch," };
  const all = ["cro", "copywriting", "seo-audit", "ab-testing", "pricing", "competitors", "customer-research", "launch", "emails", "ads", "marketing-plan", "marketing-council"];
  return (
    <Beats end={end} list={[
      {
        a: q("Một lựa chọn"), t: "zoom", el: (
          <>
            <In at={q("Một lựa chọn")} x={90} y={290} w={900} style={{ textAlign: "center" }}><Kicker size={28}>Bộ kỹ năng cộng đồng</Kicker></In>
            <Glass at={q("Marketing Skills", 0, -4)} x={70} y={380} w={940} pad={0} r={34} on={q("Marketing Skills")}>
              <div style={{ ...row, gap: 22, padding: "34px 38px" }}>
                <Img src={staticFile(M("avatar_corey.png"))} style={{ width: 130, height: 130, borderRadius: 999, border: `3px solid ${K.accent}` }} />
                <div style={{ flex: 1 }}>
                  <div style={{ ...row, gap: 12 }}><GithubMark size={40} color={K.text} /><Mono size={34} color={K.muted}>coreyhaines31 /</Mono></div>
                  <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.26 }}>marketingskills</div>
                </div>
              </div>
              <div style={{ ...row, gap: 14, padding: "0 38px 34px" }}>
                <Pill tone="glass" size={28}>Corey Haines</Pill><Pill tone="ok" size={28}>MIT</Pill><Pill tone="accent" size={28}>50+ skills</Pill>
              </div>
            </Glass>
          </>
        ),
      },
      {
        a: q("bộ kỹ năng cộng đồng", 0, -3), t: "whipL", el: (
          <>
            <LogoClaudeCode at={q("bộ kỹ năng cộng đồng", 0, -3)} />
            <Wire at={q("dành cho Claude Code", 0, 4)} d="M540 690 L540 780" dur={8} dots={2} />
            <div style={{ position: "absolute", left: 90, top: 800, width: 900, ...row, justifyContent: "center", gap: 18 }}>
              {["Claude Code", "Codex", "Cursor", "…"].map((t, k) => (
                <div key={t} style={{ padding: "18px 30px", borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: k === 0 ? "#1A1306" : K.text, background: k === 0 ? K.accent : "rgba(255,255,255,0.06)", border: `2px solid ${k === 0 ? K.accent : K.line}`, ...enter(f, q(k === 0 ? "dành cho Claude Code" : "agent tương thích.", 0, k * 3 - 4), { y: 20, s: 0.6 }) }}>{t}</div>
              ))}
            </div>
          </>
        ),
      },
      {
        a: q("Bạn có thể dùng", 0, -3), t: "zoom", el: (
          <>
            <Glass at={q("Bạn có thể dùng", 0, -3)} x={70} y={290} w={940} pad={30}>
              <div style={{ ...row, gap: 14 }}><Ico name="folder" size={44} color={K.accentHi} /><Mono size={32} color={K.text}>skills/</Mono></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 22 }}>
                {all.map((s, k) => {
                  const lit = !!cueOf[s] && f >= q(cueOf[s]);
                  return <div key={s} style={{ padding: "12px 18px", borderRadius: 14, fontFamily: "monospace", fontSize: 26, color: lit ? "#1A1306" : "#D8D1C7", background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `1.5px solid ${lit ? K.accent : K.line}`, ...enter(f, q("Bạn có thể dùng", 0, k * 1.5), { y: 14, s: 0.7 }) }}>{s}</div>;
                })}
              </div>
            </Glass>
            <LitPills y={860} items={[["eye", "Rà website", q("rà website,")], ["search", "Nghiên cứu thị trường", q("nghiên cứu thị trường")], ["plan", "Lập kế hoạch", q("lập kế hoạch,")]]} size={30} />
          </>
        ),
      },
      {
        a: q("thay vì viết lại", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("thay vì viết lại", 0, -3)} x={90} y={330} w={900} h={190} pad={28} style={{ ...row, gap: 24 }}>
              <IcoTile name="edit" size={130} /><span style={{ fontSize: 42, fontWeight: 700, flex: 1 }}>Viết lại hướng dẫn từ đầu</span>
            </Glass>
            <XMark at={q("viết lại", 0, 4)} x={118} y={360} size={130} />
            <Glass at={q("từ đầu.", 0, -2)} x={90} y={570} w={900} h={190} tone="accent" pad={28} style={{ ...row, gap: 24 }}>
              <Ico name="book" size={100} color="#1A1306" /><span style={{ fontSize: 42, fontWeight: 800, flex: 1, color: "#1A1306" }}>Dùng quy trình có sẵn</span>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};
/** Logo Claude + chữ "Claude Code" (dùng trong cảnh agent tương thích). */
const LogoClaudeCode: React.FC<{ at: number }> = ({ at }) => (
  <In at={at} x={90} y={330} w={900} style={{ ...col, gap: 20 }}>
    <ClaudeLogo size={200} />
    <Big size={60} style={{ textTransform: "none" }}>Claude Code</Big>
  </In>
);

/* ═════════════ 2 · Tối ưu chuyển đổi ═════════════ */
export const K2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const lm = q("tiêu đề,", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Nhóm tối ưu"), t: "zoom", el: <TitleCard at={q("Nhóm tối ưu")} n={1} name="Tối ưu chuyển đổi" repo="skills/cro" /> },
      {
        a: lm, t: "whipL", el: (
          <>
            <LandingMock at={lm} marks={[lm, q("tiêu đề,"), q("bằng chứng"), q("nút hành động")]} />
            <LitPills y={1180} items={[["chat", "Thông điệp", lm], ["edit", "Tiêu đề", q("tiêu đề,")], ["star", "Bằng chứng", q("bằng chứng")], ["target", "Nút hành động", q("nút hành động")]]} size={26} />
          </>
        ),
      },
      {
        a: q("Nó đề xuất", 0, -3), t: "zoom", el: (
          <>
            <Glass at={q("Nó đề xuất", 0, -3)} x={70} y={300} w={940} pad={32} on={q("điểm cần thử,")}>
              <div style={{ ...row, gap: 14 }}><Ico name="test" size={46} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 700 }}>Điểm cần thử</span></div>
              {["Tiêu đề nêu kết quả cụ thể", "Đưa đánh giá lên gần nút", "Nút: “Học thử miễn phí”"].map((t, k) => (
                <div key={t} style={{ ...row, gap: 16, marginTop: 20, ...enter(f, q("điểm cần thử,", 0, k * 4), { x: 50, y: 0, blur: 6 }) }}><Ico name="play" size={32} color={K.accent} /><span style={{ fontSize: 34, fontWeight: 600 }}>{t}</span></div>
              ))}
            </Glass>
            <Glass at={q("không tự biết chắc", 0, -4)} x={70} y={760} w={940} h={200} tone="warn" pad={30} style={{ ...row, gap: 22 }}>
              <Ico name="warn" size={80} color={K.warn} /><span style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.26, flex: 1 }}>Không tự biết chắc vì sao khách bỏ đi</span>
            </Glass>
          </>
        ),
      },
      {
        a: q("Muốn kết luận,", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("Muốn kết luận,", 0, -3)} y={290} size={80} text="Muốn kết luận" hot={["kết", "luận"]} step={2} />
            {([["Bản A", 0.42], ["Bản B", 0.58]] as const).map(([t, v], k) => (
              <Glass key={t} at={q("dữ liệu hành vi", 0, -6 + k * 4)} x={90} y={470 + k * 220} w={900} h={180} pad={30} on={q("kiểm thử.")}>
                <div style={{ ...row, justifyContent: "space-between" }}><span style={{ fontSize: 40, fontWeight: 700 }}>{t}</span><Mono size={28} color={K.accentHi}>tỷ lệ chuyển đổi</Mono></div>
                <div style={{ marginTop: 22, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ height: "100%", width: `${lerp(f, q("kiểm thử."), q("kiểm thử.", 0, 24), 0, v * 100)}%`, background: k ? K.accent : K.muted }} /></div>
              </Glass>
            ))}
            <LitPills y={950} items={[["chart", "Dữ liệu hành vi", q("dữ liệu hành vi")], ["test", "Kiểm thử A/B", q("kiểm thử.")]]} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Nghiên cứu đối thủ ═════════════ */
export const K3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const tb = q("định vị", 0, -3);
  const cols = ["Giá", "Định vị", "Tính năng"];
  const rows: [string, string, string, string][] = [["Bạn", "1.490k", "Thực hành", "12 bài"], ["Đối thủ A", "990k", "Giá rẻ", "8 bài"], ["Đối thủ B", "2.900k", "Cao cấp", "20 bài"]];
  return (
    <Beats end={end} list={[
      { a: q("Nhóm nghiên cứu"), t: "zoom", el: <TitleCard at={q("Nhóm nghiên cứu")} n={2} name="Nghiên cứu đối thủ" repo="skills/competitor-profiling" /> },
      {
        a: tb, t: "whipL", el: (
          <>
            <Glass at={tb} x={50} y={300} w={980} pad={26}>
              <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr", gap: 10, fontFamily: FONT }}>
                <div />
                {cols.map((c, k) => <div key={c} style={{ fontSize: 28, fontWeight: 800, color: K.accentHi, textAlign: "center", ...enter(f, tb + k * 3, { y: 14 }) }}>{c}</div>)}
                {rows.map((r, i) => r.map((c, j) => (
                  <div key={`${i}${j}`} style={{ padding: "22px 10px", borderRadius: 14, fontSize: 30, fontWeight: j === 0 ? 800 : 600, textAlign: j ? "center" : "left", background: i === 0 ? "rgba(212,168,67,0.14)" : "rgba(255,255,255,0.04)", ...enter(f, tb + 6 + i * 4 + j, { y: 14, blur: 4 }) }}>{c}</div>
                )))}
              </div>
              <Mono size={24} style={{ display: "block", marginTop: 16 }}>số liệu minh họa</Mono>
            </Glass>
            <Chip at={q("nguồn bạn cung cấp.", 0, -2)} x={240} y={920} size={38}>Từ nguồn bạn cung cấp</Chip>
          </>
        ),
      },
      {
        a: q("Bạn có thể dùng kết quả", 0, -3), t: "zoom", el: (
          <>
            <In at={q("Bạn có thể dùng kết quả", 0, -3)} x={90} y={320} w={900} style={{ ...col }}>
              <div style={{ ...row, gap: 30 }}>
                <div style={{ padding: "30px 40px", borderRadius: 30, background: "rgba(255,255,255,0.06)", border: `2px solid ${K.line}`, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: K.muted, textDecoration: f >= q("mức giá") ? "line-through" : "none" }}>1.490k</div>
                <Ico name="share" size={60} color={K.accentHi} />
                <div style={{ padding: "30px 40px", borderRadius: 30, background: K.accent, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: "#1A1306", ...enter(f, q("mức giá", 0, 2), { y: 0, s: 0.4 }) }}>?</div>
              </div>
            </In>
            <LitPills y={620} items={[["coin", "Bàn lại mức giá", q("mức giá")], ["star", "Ưu đãi", q("ưu đãi,")]]} size={36} />
          </>
        ),
      },
      {
        a: q("nhưng phải kiểm nguồn,", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("nhưng phải kiểm nguồn,", 0, -3)} y={290} size={64} text="Trước khi quyết định" hot={["quyết", "định"]} step={2} />
            {([["link", "Kiểm nguồn", "kiểm nguồn,"], ["calendar", "Thời điểm", "thời điểm"], ["coin", "Chi phí kinh doanh", "chi phí kinh doanh"]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 220} h={180} icon={ic} label={t} done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Kế hoạch marketing ═════════════ */
export const K4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const brief: [string, string, string][] = [["Sản phẩm", "Khóa học bán hàng online", "sản phẩm,"], ["Khách hàng", "Chủ shop nhỏ, mới bán online", "khách hàng,"], ["Mục tiêu", "200 học viên trong quý", "mục tiêu"], ["Nguồn lực", "2 người · 20 triệu/tháng", "nguồn lực,"]];
  const ag = q("Agent hỗ trợ", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Các kỹ năng"), t: "zoom", el: <TitleCard at={q("Các kỹ năng")} n={3} name="Kế hoạch marketing" repo="skills/marketing-plan" /> },
      {
        a: q("Hãy nêu", 0, -3), t: "whipL", el: (
          <Glass at={q("Hãy nêu", 0, -3)} x={70} y={300} w={940} pad={32}>
            <div style={{ ...row, gap: 14 }}><Ico name="plan" size={46} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 700 }}>Bản mô tả cho agent</span></div>
            {brief.map(([lb, v, ph]) => {
              const on = f >= q(ph);
              return (
                <div key={lb} style={{ marginTop: 20, padding: "18px 22px", borderRadius: 18, background: on ? "rgba(212,168,67,0.12)" : "rgba(255,255,255,0.04)", border: `1.5px solid ${on ? K.accent : K.line}` }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: K.accentHi }}>{lb}</div>
                  <div style={{ fontSize: 34, fontWeight: 600, minHeight: 44 }}>{on ? <Typed at={q(ph)} text={v} cps={1.8} caret={false} /> : ""}</div>
                </div>
              );
            })}
          </Glass>
        ),
      },
      {
        a: q("thay vì chỉ bảo", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("thay vì chỉ bảo", 0, -3)} x={190} y={420} w={700} h={200} pad={30} style={{ ...row, gap: 20 }}>
              <IcoTile name="chat" size={120} /><span style={{ fontSize: 48, fontWeight: 700 }}>“Tăng traffic đi”</span>
            </Glass>
            <XMark at={q("tăng traffic.", 0, 0)} x={222} y={460} size={120} />
          </>
        ),
      },
      {
        a: ag, t: "zoom", el: (
          <>
            <In at={ag} x={90} y={290} w={900} style={{ ...col }}><ClaudeLogo size={160} /></In>
            {[["cro", 230], ["copywriting", 540], ["emails", 850]].map(([s, x], k) => (
              <React.Fragment key={s as string}>
                <Wire at={q("chọn quy trình", 0, -6 + k * 3)} d={`M540 470 C 540 560, ${x} 540, ${x} 640`} dur={10} dots={1} />
                <div style={{ position: "absolute", left: (x as number) - 140, top: 650, width: 280, textAlign: "center", padding: "18px 0", borderRadius: 18, fontFamily: "monospace", fontSize: 30, color: "#1A1306", background: K.accent, ...enter(f, q("chọn quy trình", 0, k * 3), { y: 30, s: 0.5 }) }}>{s}</div>
              </React.Fragment>
            ))}
            <Chip at={q("phù hợp,", 0, -2)} x={290} y={820} size={38}>Chọn quy trình phù hợp</Chip>
          </>
        ),
      },
      {
        a: q("còn tài khoản", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("còn tài khoản", 0, -3)} y={290} size={80} text="Vẫn cần cấu hình" hot={["cấu", "hình"]} step={2} />
            {([["chart", "Tài khoản dữ liệu", "tài khoản dữ liệu"], ["key", "Quyền truy cập", "quyền truy cập"]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 230} h={190} icon={ic} label={t} sub="tự kết nối, giới hạn quyền" done={q("cần cấu hình.", 0, k * 4)} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Marketing Council ═════════════ */
export const K5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const mp = q("Nó mô phỏng", 0, -3);
  const hz = q("Alex Hormozi,");
  return (
    <Beats end={end} list={[
      { a: q("Marketing Council"), t: "zoom", el: <TitleCard at={q("Marketing Council")} n={4} name="Marketing Council" repo="skills/marketing-council" /> },
      {
        a: mp, t: "whipL", el: (
          <>
            <In at={mp} x={90} y={270} w={900} style={{ textAlign: "center" }}><Kicker size={28}>Hội đồng mô phỏng · 12 góc nhìn</Kicker></In>
            <div style={{ position: "absolute", left: 60, top: 340, width: 960, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {ADVISORS.map((n, k) => {
                const hot = n === "Alex Hormozi" && f >= hz;
                return (
                  <div key={n} style={{ height: 150, borderRadius: 22, ...col, gap: 8, fontFamily: FONT, background: hot ? K.accent : "rgba(255,255,255,0.06)", border: `1.5px solid ${hot ? K.accent : K.line}`, boxShadow: hot ? `0 0 40px ${K.accentGlow}` : "none", scale: String(hot ? 1 + 0.06 * spr(f, hz, 10, 160) : 1), ...enter(f, mp + 4 + k * 2, { y: 30, s: 0.6 }) }}>
                    <Ico name="user" size={44} color={hot ? "#1A1306" : K.accentHi} />
                    <span style={{ fontSize: 28, fontWeight: 700, color: hot ? "#1A1306" : K.text, lineHeight: 1.2 }}>{n}</span>
                  </div>
                );
              })}
            </div>
          </>
        ),
      },
      {
        a: q("để làm rõ bất đồng.", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("để làm rõ bất đồng.", 0, -3)} y={290} size={84} text="Bản đồ bất đồng" hot={["bất", "đồng"]} step={2} />
            <Glass at={q("bất đồng.", 0, -6)} x={60} y={480} w={430} h={300} pad={26} style={{ ...col }}>
              <Mono size={26} color={K.accentHi}>Hormozi</Mono><div style={{ marginTop: 14, fontSize: 34, fontWeight: 700, lineHeight: 1.3 }}>Làm ưu đãi khó cưỡng</div>
            </Glass>
            <Glass at={q("bất đồng.", 0, -3)} x={590} y={480} w={430} h={300} pad={26} style={{ ...col }}>
              <Mono size={26} color={K.accentHi}>Godin</Mono><div style={{ marginTop: 14, fontSize: 34, fontWeight: 700, lineHeight: 1.3 }}>Đừng đua giảm giá</div>
            </Glass>
            <div style={{ position: "absolute", left: 490, top: 580, width: 100, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 80, color: K.warn, ...enter(f, q("bất đồng.", 0, 2), { y: 0, s: 0.2 }) }}>⚡</div>
          </>
        ),
      },
      {
        a: q("Đây không phải", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("Đây không phải", 0, -3)} x={90} y={300} w={900} h={190} tone="accent" r={40} style={{ ...col }}>
              <Big size={62} color="#1A1306">Mô phỏng</Big><Mono size={28} color="#3A2A0A">dựa trên sách & phát biểu đã công bố</Mono>
            </Glass>
            <Glass at={q("người thật", 0, -4)} x={90} y={540} w={900} h={170} pad={26} style={{ ...row, gap: 22 }}>
              <IcoTile name="user" size={118} /><span style={{ fontSize: 40, fontWeight: 700, flex: 1 }}>Người thật tư vấn</span>
            </Glass>
            <XMark at={q("người thật", 0, 4)} x={118} y={566} size={118} />
            <Glass at={q("12 chuyên gia độc lập", 0, -4)} x={90} y={740} w={900} h={170} pad={26} style={{ ...row, gap: 22 }}>
              <IcoTile name="shield" size={118} /><span style={{ fontSize: 40, fontWeight: 700, flex: 1 }}>12 chuyên gia kiểm chứng</span>
            </Glass>
            <XMark at={q("kiểm chứng;", 0, 0)} x={118} y={766} size={118} />
          </>
        ),
      },
      {
        a: q("bạn vẫn phải chọn", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("bạn vẫn phải chọn", 0, -3)} y={290} size={80} text="Bạn quyết định" hot={["Bạn"]} step={2} />
            {([["target", "Chọn phương án", "chọn phương án"], ["test", "Thử nghiệm", "thử nghiệm."]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 230} h={190} icon={ic} label={t} done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Bắt đầu ═════════════ */
export const K6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  return (
    <Beats end={end} list={[
      {
        a: q("Bắt đầu"), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 260, width: 1080, ...col, ...enter(f, q("Bắt đầu"), { y: 0, s: 2, blur: 20, damping: 13 }) }}><GradNum size={340}>1</GradNum></div>
            <LitPills y={720} items={[["file", "Một trang bán hàng", q("một trang bán hàng")], ["target", "Một mục tiêu nhỏ", q("một mục tiêu nhỏ.")]]} size={38} />
          </>
        ),
      },
      {
        a: q("Bộ kỹ năng dùng", 0, -3), t: "whipL", el: (
          <Glass at={q("Bộ kỹ năng dùng", 0, -3)} x={90} y={380} w={900} h={260} pad={34} on={q("giấy phép MIT,")} style={{ ...row, gap: 26 }}>
            <div style={{ width: 170, height: 170, borderRadius: 40, ...col, background: "rgba(255,255,255,0.08)" }}><GithubMark size={110} color="#FFF" /></div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 40, fontWeight: 700 }}>marketingskills</div><div style={{ marginTop: 14 }}><Pill tone="ok" size={34}>Giấy phép MIT</Pill></div></div>
          </Glass>
        ),
      },
      {
        a: q("nhưng Claude,", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("nhưng Claude,", 0, -3)} y={290} size={80} text="Có thể tốn phí" hot={["tốn", "phí"]} step={2} />
            {([["claude", "Claude", "nhưng Claude,"], ["key", "API", "API"], ["chart", "Công cụ dữ liệu", "công cụ dữ liệu"]] as const).map(([ic, t, ph], k) => (
              <Glass key={t} at={q(ph, 0, -4)} x={90} y={470 + k * 210} w={900} h={180} pad={26} on={q(ph)} style={{ ...row, gap: 24 }}>
                {ic === "claude" ? <ClaudeLogo size={128} /> : <IcoTile name={ic} size={128} on={f >= q(ph)} />}
                <span style={{ fontSize: 44, fontWeight: 700, flex: 1 }}>{t}</span>
                <Ico name="coin" size={70} color={K.accentHi} />
              </Glass>
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const K7: React.FC<SceneProps> = ({ end }) => {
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
            <Glass at={q("Bình luận")} x={70} y={360} w={940} h={300} pad={34} on={q("Bình luận", 0, 4)} style={{ ...row }}>
              <IcoTile name="chat" size={160} on />
              <div style={{ flex: 1 }}>
                <Kicker size={24} color={K.muted}>Bình luận</Kicker>
                <GradNum size={92}><Typed at={q("MARKETING", 0, -2)} text="MARKETING" cps={0.8} caret={false} /></GradNum>
              </div>
            </Glass>
            <KWords at={q("trao đổi", 0, -2)} y={740} size={76} text={"trao đổi kỹ năng\nmuốn thử"} hot={["muốn", "thử"]} step={2} />
          </>
        ),
      },
      {
        a: q("Chia sẻ", 0, -3), t: "whipL", el: (
          <Glass at={q("Chia sẻ", 0, -3)} x={90} y={420} w={900} h={280} pad={36} on={q("Chia sẻ")} style={{ ...row }}>
            <IcoTile name="share" size={170} on />
            <div style={{ flex: 1, fontSize: 44, fontWeight: 700, lineHeight: 1.26 }}>Chia sẻ cho người làm kinh doanh</div>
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
            <KWords at={q("xem thêm", 0, -2)} y={740} size={76} text={"Hướng dẫn\ncó kiểm chứng"} hot={["kiểm", "chứng"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const MARKETING_SCENES = [K0, K1, K2, K3, K4, K5, K6, K7];
