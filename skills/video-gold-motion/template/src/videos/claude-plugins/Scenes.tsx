// Video "5 công cụ cho Claude Code khi chạm hạn mức" — motion graphics vàng gold.
// Mỗi đoạn chia thành cảnh ngắn (≤ 6 giây), cắt đúng chỗ ngắt câu. Ảnh thật lấy từ repo của từng dự án.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import {
  K, FONT, Beats, Big, Chip, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Kicker, KWords, Mono, TitleCard, Typed, Wire, XMark, enter, lerp, spr,
} from "../../components/motion/kit";
import { BrandTile, GradNum, Node, Pair, Pill, ShotSwap, StepRow, col, row } from "../../components/motion/blocks";

type SceneProps = { end: number };
const M = (f: string) => `claude-plugins/media/${f}`;
const Brand: React.FC<{ name?: string; img?: string; size?: number; bg?: string; color?: string; pad?: number }> = ({ name, ...p }) => <BrandTile path={name ? LOGO_PATHS[name] : undefined} {...p} />;
const CLAUDE = "#D97757";
const ClaudeLogo = ({ size = 110 }: { size?: number }) => <Brand name="claude" size={size} bg="#F4EFE6" color={CLAUDE} />;
const AnthropicLogo = ({ size = 110 }: { size?: number }) => <Brand name="anthropic" size={size} bg="#F4EFE6" color="#191919" />;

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

/** Dòng có dấu X đỏ: điều công cụ KHÔNG làm. */
const NotRow: React.FC<{ at: number; y: number; icon: string; text: string }> = ({ at, y, icon, text }) => (
  <>
    <Glass at={at} x={90} y={y} w={900} h={180} pad={26} style={{ ...row, gap: 24 }}>
      <IcoTile name={icon} size={128} />
      <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.26, flex: 1 }}>{text}</span>
    </Glass>
    <XMark at={at + 6} x={122} y={y + 30} size={124} />
  </>
);

/* ═════════════ 0 · Mở đầu ═════════════ */
export const P0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const hit = q("chạm hạn mức,");
  const prog = Math.min(lerp(f, 0, hit, 0, 68), 68);
  return (
    <Beats noIntro end={end} list={[
      {
        a: q("Claude Code"), t: "zoom", el: (
          <>
            <In at={0} x={90} y={300} w={900} style={{ ...col }}><ClaudeLogo size={170} /></In>
            <Glass at={4} x={70} y={540} w={940} pad={34} tone={f >= hit ? "warn" : "glass"} on={8}>
              <div style={{ ...row, gap: 14 }}><Mono size={30} color={K.accentHi}>claude</Mono><Mono size={30} color={K.muted}>› đang sửa 12 file…</Mono></div>
              <div style={{ marginTop: 24, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ height: "100%", width: `${prog}%`, background: f >= hit ? K.warn : K.accent }} /></div>
              {f >= hit && <div style={{ marginTop: 24, ...row, gap: 14, ...enter(f, hit, { y: -20, s: 0.7, damping: 9 }) }}><Ico name="warn" size={46} color={K.warn} /><span style={{ fontSize: 40, fontWeight: 800, color: "#FFB3B3" }}>Chạm hạn mức</span></div>}
            </Glass>
          </>
        ),
      },
      {
        a: q("trả lời dài", 0, -3), t: "whipL", el: (
          <>
            <Glass at={q("trả lời dài", 0, -3)} x={70} y={290} w={940} h={520} pad={30} style={{ overflow: "hidden" }}>
              <Kicker size={22} color={K.muted}>Câu trả lời</Kicker>
              <div style={{ marginTop: 16, translate: `0px ${-lerp(f, q("trả lời dài"), q("vẫn rối.", 0, 20), 0, 380)}px` }}>
                {Array.from({ length: 18 }).map((_, k) => <div key={k} style={{ height: 18, borderRadius: 9, marginTop: 18, width: `${60 + ((k * 37) % 38)}%`, background: "rgba(255,255,255,0.14)" }} />)}
              </div>
            </Glass>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d="M160 900 C 400 1150, 600 820, 820 1050 S 300 1200, 920 950" fill="none" stroke={K.warn} strokeWidth={6} strokeLinecap="round" strokeDasharray={1800} strokeDashoffset={1800 * (1 - lerp(f, q("vẫn rối.", 0, -8), q("vẫn rối.", 0, 12), 0, 1))} opacity={0.8} />
            </svg>
            <Chip at={q("vẫn rối.", 0, 0)} x={330} y={1180} tone="warn" size={38}>Việc vẫn rối</Chip>
          </>
        ),
      },
      {
        a: q("5 công cụ", 0, -3), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 260, width: 1080, ...col, ...enter(f, q("5 công cụ", 0, -3), { y: 0, s: 2.2, blur: 24, damping: 13 }) }}><GradNum size={380}>5</GradNum></div>
            <In at={q("5 công cụ", 0, 4)} x={90} y={720} w={900} style={{ textAlign: "center" }}><Big size={64}>công cụ giúp bạn</Big></In>
            <LitPills y={860} items={[["split", "Đổi model", q("đổi model,")], ["plan", "Tổ chức quy trình", q("tổ chức quy trình")], ["shield", "Rà lỗi bảo mật", q("rà lỗi bảo mật")]]} size={36} />
          </>
        ),
      },
      {
        a: q("chứ không biến", 0, -3), t: "spin", el: (
          <>
            <KWords at={q("chứ không biến", 0, -3)} y={290} size={84} text="Nhưng không…" hot={["không…"]} step={2} />
            <NotRow at={q("hạn mức thành vô hạn", 0, -4)} y={480} icon="loop" text="Biến hạn mức thành vô hạn" />
            <NotRow at={q("thay cả đội", 0, -4)} y={700} icon="user" text="Thay cả đội lập trình" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · OmniRoute ═════════════ */
export const P1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const sw = q("chuyển sang model");
  return (
    <Beats end={end} list={[
      { a: q("Đầu tiên"), t: "zoom", el: <TitleCard at={q("Đầu tiên")} n={1} name="OmniRoute" repo="github.com/cheaper-inference/OmniRoute" logo={<Brand img={M("logo_omni.png")} size={110} bg="transparent" />} /> },
      {
        a: q("Khi một tuyến", 0, -3), t: "whipL", el: (
          <>
            <ShotSwap at={q("Khi một tuyến", 0, -3)} x={40} y={280} w={1000} h={600} url="OmniRoute" list={[
              { at: 0, src: M("omni_providers.jpg"), ar: 790 / 1380, fx: 0.55, fy: 0.15, z: 1.3, url: "OmniRoute · Providers" },
              { at: sw - 4, src: M("omni_combos.jpg"), ar: 828 / 1600, fx: 0.55, fy: 0.25, z: 1.5, url: "OmniRoute · Combos (fallback)" },
            ]} />
            <div style={{ position: "absolute", left: 40, top: 930, width: 1000, ...row, justifyContent: "center", gap: 20 }}>
              <div style={{ ...row, gap: 12, padding: "18px 26px", borderRadius: 22, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: K.text, background: "rgba(255,77,77,0.12)", border: `2px solid ${K.warn}`, ...enter(f, q("hết hạn mức,", 0, -4), { y: 20, s: 0.6 }) }}><Ico name="warn" size={36} color={K.warn} />Tuyến A: hết hạn mức</div>
              <Ico name="share" size={46} color={K.accentHi} />
              <div style={{ ...row, gap: 12, padding: "18px 26px", borderRadius: 22, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: "#1A1306", background: f >= sw ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${K.accent}`, ...enter(f, sw - 4, { y: 20, s: 0.6 }) }}><Ico name="play" size={36} color="#1A1306" />Model B</div>
            </div>
          </>
        ),
      },
      {
        a: q("Đây không phải", 0, -3), t: "spin", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 300, width: 1080, ...row, justifyContent: "center", gap: 30, ...enter(f, q("Đây không phải", 0, -3), { y: 0, s: 0.4 }) }}>
              <ClaudeLogo size={200} /><IcoTile name="lock" size={200} on />
            </div>
            <XMark at={q("mở khóa", 0, 0)} x={390} y={290} size={300} />
            <In at={q("mở khóa", 0, -2)} x={90} y={580} w={900} style={{ textAlign: "center" }}><Big size={60}>Không mở khóa<br />Claude miễn phí</Big></In>
            <Chip at={q("cần tài khoản", 0, -2)} x={230} y={860} size={40}>Cần tài khoản phù hợp</Chip>
          </>
        ),
      },
      {
        a: q("vẫn chịu giới hạn", 0, -3), t: "whipR", el: (
          <>
            <DarkShot at={q("vẫn chịu giới hạn", 0, -3)} src={M("omni_usage.jpg")} url="OmniRoute · Usage & limits" ar={828 / 1600} x={40} y={280} w={1000} h={620} looks={[{ at: 0, fx: 0.55, fy: 0.2, z: 1.6 }]} />
            <LitPills y={950} items={[["warn", "Giới hạn", q("giới hạn")], ["coin", "Phí từng nhà cung cấp", q("phí từng")]]} />
          </>
        ),
      },
      {
        a: q("Đổi model", 0, -3), t: "tilt", el: (
          <>
            <KWords at={q("Đổi model", 0, -3)} y={290} size={80} text="Đổi model…" hot={["model…"]} step={2} />
            {([["Model A", 0.86], ["Model B", 0.62]] as const).map(([t, v], k) => (
              <Glass key={t} at={q("Đổi model", 0, k * 5)} x={90} y={470 + k * 230} w={900} h={190} pad={30} on={k === 1 ? q("đổi chất lượng.") : undefined}>
                <div style={{ ...row, justifyContent: "space-between" }}><span style={{ fontSize: 42, fontWeight: 700 }}>{t}</span><Mono size={30} color={K.accentHi}>chất lượng</Mono></div>
                <div style={{ marginTop: 22, height: 20, borderRadius: 10, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ height: "100%", width: `${lerp(f, q("Đổi model", 0, k * 5), q("Đổi model", 0, k * 5 + 20), 0, v * 100)}%`, background: k ? K.warn : K.accent }} /></div>
              </Glass>
            ))}
            <Chip at={q("đổi chất lượng.", 0, 0)} x={240} y={960} tone="warn" size={38}>…có thể đổi chất lượng</Chip>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Superpowers ═════════════ */
export const P2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const steps: [string, string, string][] = [["chat", "Làm rõ yêu cầu", "làm rõ yêu cầu,"], ["palette", "Chốt thiết kế", "chốt thiết kế,"], ["plan", "Lập kế hoạch", "lập kế hoạch,"], ["test", "Viết kiểm thử", "viết kiểm thử"], ["play", "Triển khai", "triển khai"], ["eye", "Rà lại", "rà lại."]];
  const ag = q("Các agent", 0, -3);
  const subs = [230, 540, 850];
  return (
    <Beats end={end} list={[
      { a: q("Thứ hai,"), t: "zoom", el: <TitleCard at={q("Thứ hai,")} n={2} name="Superpowers" repo="github.com/obra/superpowers" logo={<Brand img={M("logo_superpowers.png")} size={110} bg="#FFFFFF" pad={14} />} /> },
      {
        a: q("làm rõ yêu cầu,", 0, -3), t: "whipL", el: (
          <>
            {steps.map(([ic, t, ph], k) => {
              const on = q(ph), lit = f >= on;
              return (
                <Glass key={t} at={on - 8} x={90} y={260 + k * 160} w={900} h={136} pad={18} r={24} on={on} style={{ ...row, gap: 20 }}>
                  <Mono size={30} color={K.accentHi}>0{k + 1}</Mono>
                  <IcoTile name={ic} size={96} on={lit} />
                  <span style={{ fontSize: 40, fontWeight: 700, flex: 1, color: lit ? K.text : "#D8D1C7" }}>{t}</span>
                </Glass>
              );
            })}
          </>
        ),
      },
      {
        a: ag, t: "zoom", el: (
          <>
            {subs.map((x, k) => <Wire key={k} at={q("chia nhiệm vụ,", 0, -8)} d={`M540 560 C 540 680, ${x} 640, ${x} 790`} dur={10} dots={1} />)}
            <Node at={ag} on={ag} x={540} y={460} icon="brain" label="Agent chính" r={90} />
            {subs.map((x, k) => <Node key={k} at={q("chia nhiệm vụ,", 0, -4 + k * 3)} on={q("chia nhiệm vụ,", 0, k * 3)} x={x} y={880} icon="user" label={`Nhiệm vụ ${k + 1}`} r={72} />)}
          </>
        ),
      },
      {
        a: q("nhưng bạn vẫn cần", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("nhưng bạn vẫn cần", 0, -3)} y={290} size={80} text="Bạn vẫn cần" hot={["Bạn"]} step={2} />
            {([["palette", "Duyệt thiết kế", "duyệt thiết kế,"], ["play", "Chạy thử", "chạy thử"], ["eye", "Kiểm mã", "kiểm mã;"]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 220} h={180} icon={ic} label={t} done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
      {
        a: q("không phải thay trọn", 0, -3), t: "spin", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 330, width: 1080, ...row, justifyContent: "center", gap: 24, ...enter(f, q("không phải thay trọn", 0, -3), { y: 0, s: 0.5 }) }}>
              {[0, 1, 2, 3].map((k) => <IcoTile key={k} name="user" size={170} on />)}
            </div>
            <KWords at={q("thay trọn", 0, -2)} y={620} size={80} text={"Không thay trọn\nđội phát triển"} hot={["Không"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Caveman ═════════════ */
export const P3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const cut = q("bỏ lời xã giao", 0, -3);
  const strike = (k: number) => lerp(f, q("câu thừa", 0, k * 4), q("câu thừa", 0, k * 4 + 8), 0, 1);
  const fluff = ["Câu hỏi rất hay! Mình rất vui được giúp bạn.", "Trước hết, hãy cùng nhìn tổng quan vấn đề nhé…", "Hy vọng giải thích này hữu ích cho bạn!"];
  const tk = q("Mục tiêu", 0, -3);
  const shrink = lerp(f, q("giảm token"), q("giảm token", 0, 24), 0, 1);
  return (
    <Beats end={end} list={[
      { a: q("Thứ ba,"), t: "zoom", el: <TitleCard at={q("Thứ ba,")} n={3} name="Caveman" repo="github.com/JuliusBrussee/caveman" /> },
      {
        a: cut, t: "whipL", el: (
          <>
            <In at={cut} x={140} y={270} w={800}><Img src={staticFile(M("cave_banner.png"))} style={{ width: 800, borderRadius: 24 }} /></In>
            <Glass at={cut + 4} x={70} y={560} w={940} pad={30}>
              {fluff.map((t, k) => (
                <div key={t} style={{ position: "relative", marginTop: k ? 18 : 0, fontSize: 34, lineHeight: 1.3, color: strike(k) > 0.5 ? K.dim : K.text }}>
                  {t}
                  <div style={{ position: "absolute", left: 0, top: "52%", height: 4, width: `${strike(k) * 100}%`, background: K.warn, borderRadius: 2 }} />
                </div>
              ))}
              <div style={{ marginTop: 22, padding: "16px 22px", borderRadius: 16, background: "rgba(212,168,67,0.14)", border: `1.5px solid ${K.accent}`, fontSize: 36, fontWeight: 700, ...enter(f, q("ngắn hơn,", 0, -6), { y: 20, s: 0.8 }) }}>Lỗi ở dòng 42. Sửa: thêm await.</div>
            </Glass>
          </>
        ),
      },
      {
        a: q("giữ nguyên mã,", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("giữ nguyên mã,", 0, -3)} y={290} size={80} text="Giữ nguyên" hot={["nguyên"]} step={2} />
            <Glass at={q("giữ nguyên mã,", 0, 0)} x={70} y={460} w={940} pad={30} on={q("giữ nguyên mã,", 0, 4)}>
              <div style={{ ...row, gap: 12 }}><Ico name="lock" size={40} color={K.accentHi} /><Mono size={26} color={K.muted}>không bị cắt</Mono></div>
              {["const user = await getUser(id)", "$ npm run build", "Node 20 · port 3000"].map((l, k) => (
                <div key={l} style={{ marginTop: 18, padding: "14px 20px", borderRadius: 14, background: "rgba(0,0,0,0.35)", ...enter(f, q("giữ nguyên mã,", 0, 4 + k * 5), { x: 50, y: 0, blur: 6 }) }}><Mono size={32} color="#E8E1D6">{l}</Mono></div>
              ))}
            </Glass>
            <LitPills y={940} items={[["file", "Mã", q("giữ nguyên mã,")], ["play", "Lệnh", q("lệnh")], ["gear", "Thông tin kỹ thuật", q("thông tin kỹ thuật.")]]} />
          </>
        ),
      },
      {
        a: tk, t: "rise", el: (
          <>
            <KWords at={tk} y={290} size={66} text="Giảm token diễn giải" hot={["diễn", "giải"]} step={2} />
            <Glass at={tk + 4} x={70} y={480} w={940} pad={34}>
              {([["Diễn giải", 1 - 0.6 * shrink, K.accent], ["Mã & lệnh", 1, "#8F877C"]] as const).map(([t, v, c]) => (
                <div key={t} style={{ marginTop: 18 }}>
                  <div style={{ fontSize: 32, fontWeight: 700 }}>{t}</div>
                  <div style={{ marginTop: 12, height: 40, borderRadius: 12, width: `${v * 100}%`, background: c }} />
                </div>
              ))}
            </Glass>
          </>
        ),
      },
      {
        a: q("không bảo đảm", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("không bảo đảm", 0, -3)} x={190} y={320} w={700} h={420} pad={40} style={{ ...col }}>
              <Ico name="file" size={110} color={K.text} />
              <div style={{ marginTop: 16, fontSize: 40, fontWeight: 700 }}>Tổng hóa đơn</div>
              <GradNum size={110}>−??%</GradNum>
            </Glass>
            <Chip at={q("tỷ lệ cố định.", 0, 0)} x={150} y={800} tone="warn" size={38}>Không bảo đảm giảm cố định</Chip>
          </>
        ),
      },
      {
        a: q("Nội dung khó", 0, -3), t: "tilt", el: (
          <>
            <In at={q("Nội dung khó", 0, -3)} x={90} y={320} w={900} style={{ ...col }}><IcoTile name="book" size={220} on /></In>
            <KWords at={q("giải thích", 0, -4)} y={620} size={84} text={"Khó vẫn cần\ngiải thích đủ rõ"} hot={["đủ", "rõ"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Claude Code Setup ═════════════ */
export const P4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const rd = q("Nó đọc dự án", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ tư,"), t: "zoom", el: <TitleCard at={q("Thứ tư,")} n={4} name="Claude Code Setup" repo="anthropics/claude-plugins-official" logo={<AnthropicLogo />} /> },
      {
        a: rd, t: "whipL", el: (
          <>
            <DarkShot at={rd} src={M("setup_example.jpg")} url="claude-code-setup · automation recommender" ar={896 / 1600} x={40} y={280} w={1000} h={640} looks={[{ at: 0, fx: 0.15, fy: 0.3, z: 1.6 }, { at: q("đề xuất", 0, 0), fx: 0.55, fy: 0.45, z: 1.4 }]} />
            <LitPills y={970} items={[["bell", "Hooks", q("hooks,")], ["book", "Skills", q("skills,")], ["user", "Subagents", q("subagents")], ["server", "MCP servers", q("MCP servers")]]} size={30} />
          </>
        ),
      },
      {
        a: q("Điểm dễ hiểu nhầm", 0, -3), t: "zoom", el: (
          <>
            <In at={q("Điểm dễ hiểu nhầm", 0, -3)} x={90} y={300} w={900} style={{ ...col }}><IcoTile name="eye" size={220} on /></In>
            <KWords at={q("chỉ phân tích", 0, -4)} y={600} size={80} text={"Chỉ phân tích\nvà khuyến nghị"} hot={["Chỉ"]} step={2} />
            <Chip at={q("khuyến nghị,", 0, 0)} x={380} y={880} size={40}>read-only</Chip>
          </>
        ),
      },
      {
        a: q("không tự sửa file", 0, -3), t: "spin", el: (
          <>
            <NotRow at={q("không tự sửa file", 0, -3)} y={380} icon="edit" text="Không tự sửa file" />
            <NotRow at={q("cài hết cấu hình", 0, -4)} y={600} icon="gear" text="Không cài hết cấu hình thay bạn" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Claude Security ═════════════ */
export const P5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const kc = q("kiểm chứng", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ năm,"), t: "zoom", el: <TitleCard at={q("Thứ năm,")} n={5} name="Claude Security" repo="anthropics/claude-plugins-official" logo={<AnthropicLogo />} /> },
      {
        a: kc, t: "whipL", el: (
          <>
            <Wire at={q("đề xuất bản vá", 0, -10)} d="M300 545 C 300 640, 780 560, 780 650" dur={10} dots={2} />
            <Wire at={q("xét duyệt.", 0, -10)} d="M780 900 C 780 980, 300 930, 300 1010" dur={10} dots={2} />
            <Node at={kc} on={q("kiểm chứng")} x={300} y={380} icon="shield" label="Kiểm chứng" />
            <Node at={q("đề xuất bản vá", 0, -4)} on={q("đề xuất bản vá")} x={780} y={740} icon="file" label="Đề xuất bản vá" />
            <Node at={q("xét duyệt.", 0, -4)} on={q("xét duyệt.")} x={300} y={1100} icon="user" label="Bạn xét duyệt" />
          </>
        ),
      },
      {
        a: q("Plugin đang beta,", 0, -3), t: "zoom", el: (
          <>
            <In at={q("Plugin đang beta,", 0, -3)} x={90} y={310} w={900} style={{ ...col }}><Pill tone="accent" size={64}>BETA</Pill></In>
            <Glass at={q("dùng model", 0, -4)} x={90} y={540} w={900} pad={34} on={q("hạn mức tài khoản;")}>
              <div style={{ ...row, gap: 16 }}><ClaudeLogo size={80} /><span style={{ fontSize: 40, fontWeight: 700, flex: 1 }}>Dùng model & hạn mức tài khoản</span></div>
              <div style={{ marginTop: 26, height: 20, borderRadius: 10, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ height: "100%", width: `${lerp(f, q("hạn mức tài khoản;"), q("hạn mức tài khoản;", 0, 30), 10, 70)}%`, background: K.accent }} /></div>
            </Glass>
          </>
        ),
      },
      {
        a: q("cần gói trả phí", 0, -3), t: "tilt", el: (
          <>
            <KWords at={q("cần gói trả phí", 0, -3)} y={290} size={70} text="Cần một trong hai" hot={["hai"]} step={2} />
            <Pair at={q("gói trả phí", 0, -2)} atR={q("quyền truy cập API", 0, -4)} y={480} h={500}
              left={["coin", "Gói trả phí", <Mono size={26}>tài khoản Claude</Mono>]}
              right={["key", "Quyền API", <Mono size={26}>truy cập phù hợp</Mono>]} />
          </>
        ),
      },
      {
        a: q("Quét có thể", 0, -3), t: "spin", el: (
          <>
            <In at={q("Quét có thể", 0, -3)} x={90} y={290} w={900} style={{ ...col }}>
              <IcoTile name="coin" size={150} on />
              <Big size={64} style={{ marginTop: 20 }}>Tốn <span style={{ color: K.accent }}>nhiều token</span></Big>
            </In>
            <NotRow at={q("không thay kiểm thử", 0, -4)} y={600} icon="test" text="Không thay kiểm thử" />
            <NotRow at={q("bảo đảm hết lỗ hổng.", 0, -4)} y={810} icon="bug" text="Không bảo đảm hết lỗ hổng" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Bắt đầu ═════════════ */
export const P6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  return (
    <Beats end={end} list={[
      {
        a: q("Muốn thử,"), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 260, width: 1080, ...col, ...enter(f, q("Muốn thử,"), { y: 0, s: 2, blur: 20, damping: 13 }) }}><GradNum size={360}>1</GradNum></div>
            <KWords at={q("một công cụ", 0, -2)} y={720} size={84} text={"công cụ\ntrên dự án nhỏ"} hot={["dự", "án", "nhỏ"]} step={2} />
          </>
        ),
      },
      {
        a: q("Tìm đúng nguồn", 0, -3), t: "whipL", el: (
          <>
            <Glass at={q("Tìm đúng nguồn", 0, -3)} x={90} y={360} w={900} h={210} pad={28} on={q("nguồn chính thức,")} style={{ ...row, gap: 24 }}>
              <div style={{ width: 150, height: 150, borderRadius: 40, ...col, background: "rgba(255,255,255,0.08)" }}><GithubMark size={100} color="#FFF" /></div>
              <span style={{ fontSize: 44, fontWeight: 700, flex: 1 }}>Nguồn chính thức</span>
            </Glass>
            <StepRow at={q("đọc quyền truy cập", 0, -6)} on={q("đọc quyền truy cập")} y={620} h={210} icon="key" label="Đọc quyền truy cập" sub="trước khi cài" done={q("trước khi cài;", 0, 4)} />
          </>
        ),
      },
      {
        a: q("riêng OmniRoute", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("riêng OmniRoute", 0, -3)} x={90} y={320} w={900} h={260} tone="accent" r={44} style={{ ...row, gap: 30, justifyContent: "center" }}>
              <Brand img={M("logo_omni.png")} size={150} bg="transparent" />
              <div><Big size={66} color="#1A1306">OmniRoute</Big><Mono size={32} color="#3A2A0A">= gateway</Mono></div>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 600, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 130, lineHeight: 1.26, color: K.warn, ...enter(f, q("không phải plugin", 0, -4), { y: 0, s: 0.2 }) }}>≠</div>
            <Glass at={q("không phải plugin", 0, -2)} x={90} y={800} w={900} h={220} pad={30} style={{ ...row, gap: 26, justifyContent: "center" }}>
              <ClaudeLogo size={140} />
              <span style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.26 }}>Plugin Claude<br />thông thường</span>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const P7: React.FC<SceneProps> = ({ end }) => {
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
                <GradNum size={104}><Typed at={q("PLUGINS", 0, -2)} text="PLUGINS" cps={0.7} caret={false} /></GradNum>
              </div>
            </Glass>
            <KWords at={q("trao đổi", 0, -2)} y={740} size={76} text={"trao đổi công cụ\nmuốn thử"} hot={["muốn", "thử"]} step={2} />
          </>
        ),
      },
      {
        a: q("Chia sẻ", 0, -3), t: "whipL", el: (
          <Glass at={q("Chia sẻ", 0, -3)} x={90} y={420} w={900} h={280} pad={36} on={q("Chia sẻ")} style={{ ...row }}>
            <IcoTile name="share" size={170} on />
            <div style={{ flex: 1, fontSize: 44, fontWeight: 700, lineHeight: 1.26 }}>Chia sẻ cho người đang dùng Claude Code</div>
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
            <KWords at={q("xem thêm", 0, -2)} y={740} size={76} text={"Cách dùng\ncó kiểm chứng"} hot={["kiểm", "chứng"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const CLAUDE_PLUGINS_SCENES = [P0, P1, P2, P3, P4, P5, P6, P7];
