// Video "9 dự án mã nguồn mở thay phần mềm thuê bao" — motion graphics vàng gold.
// Mỗi đoạn kịch bản chia thành nhiều cảnh ngắn (≤ 6 giây), cắt đúng chỗ ngắt câu của giọng đọc.
// q("cụm từ", lần, lệch) = frame (trong đoạn) khi giọng bắt đầu nói cụm đó.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import {
  K, FONT, MONO, Beats, DarkShot, GithubMark, Big, Chip, Counter, Cursor, Glass, Ico, IcoTile, In, Kicker, KWords, Mono, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr,
} from "../../components/motion/kit";

type SceneProps = { end: number };
const row: React.CSSProperties = { display: "flex", alignItems: "center", gap: 22 };
const col: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" };

/* ───────────── Thành phần dùng chung ───────────── */

/** Dòng bước: ô icon + nhãn, sáng viền khi tới lượt, tick khi xong. */
const StepRow: React.FC<{ at: number; on: number; y: number; icon: string; label: string; sub?: string; x?: number; w?: number; h?: number; done?: number; warn?: boolean }> = ({ at, on, y, icon, label, sub, x = 90, w = 900, h = 150, done, warn }) => {
  const f = useCurrentFrame();
  const lit = f >= on;
  return (
    <Glass at={at} x={x} y={y} w={w} h={h} pad={24} r={26} on={on} tone={warn && lit ? "warn" : "glass"} style={{ ...row }}>
      <IcoTile name={icon} size={h - 50} on={lit} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.26, color: lit ? K.text : "#D8D1C7" }}>{label}</div>
        {sub && <Mono size={26}>{sub}</Mono>}
      </div>
      {done !== undefined && <Tick at={done} size={50} />}
    </Glass>
  );
};

/** Nút tròn phát sáng (nút sơ đồ). */
const Node: React.FC<{ at: number; x: number; y: number; icon: string; label: string; on?: number; r?: number; warn?: boolean }> = ({ at, x, y, icon, label, on, r = 88, warn }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const lit = on === undefined || f >= on;
  const a = on === undefined ? 1 : lerp(f, on, on + 8, 0, 1);
  const c = warn ? K.warn : K.accent;
  return (
    <div style={{ position: "absolute", left: x - 170, top: y - r, width: 340, ...col, ...enter(f, at, { y: 30, s: 0.4, damping: 11 }) }}>
      <div style={{ width: r * 2, height: r * 2, borderRadius: 999, ...col, background: lit ? (warn ? `rgba(255,77,77,${0.14 * a})` : `radial-gradient(circle at 35% 30%, rgba(240,206,128,${0.35 * a}), rgba(212,168,67,${0.12 * a}) 60%, rgba(255,255,255,0.04))`) : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? c : K.line}`, boxShadow: lit ? `0 0 ${50 * a}px ${warn ? "rgba(255,77,77,0.45)" : K.accentGlow}` : "none" }}>
        <Ico name={icon} size={r * 0.9} color={lit ? (warn ? K.warn : K.accentHi) : K.muted} />
      </div>
      <div style={{ marginTop: 16, fontFamily: FONT, fontWeight: 700, fontSize: 34, lineHeight: 1.26, color: lit ? K.text : K.muted }}>{label}</div>
    </div>
  );
};

/** Số / chữ lớn tô gradient vàng. */
const GradNum: React.FC<{ children: React.ReactNode; size: number; style?: React.CSSProperties }> = ({ children, size, style }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.1, background: "linear-gradient(180deg, #FFF1CC 0%, #E6BE63 40%, #D4A843 65%, #7E5C17 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 40px rgba(212,168,67,0.5))", ...style }}>{children}</div>
);

/** Thẻ repo kiểu GitHub: chủ repo / tên repo, vài file, vùng sáng. */
const RepoCard: React.FC<{ at: number; owner: string; name: string; y?: number; files?: string[] }> = ({ at, owner, name, y = 420, files = ["README.md", "src/", "docker-compose.yml"] }) => {
  const f = useCurrentFrame();
  return (
    <Glass at={at} x={70} y={y} w={940} pad={0} r={30} on={at + 10}>
      <div style={{ ...row, gap: 16, padding: "30px 34px", borderBottom: `1.5px solid ${K.line}` }}>
        <GithubMark size={50} color={K.text} />
        <div style={{ fontFamily: FONT, fontSize: owner.length + name.length > 28 ? 36 : 44, lineHeight: 1.26 }}>
          <span style={{ color: K.muted, fontWeight: 600 }}>{owner} / </span>
          <span style={{ color: K.text, fontWeight: 800 }}>{name}</span>
        </div>
      </div>
      <div style={{ padding: "14px 34px 26px" }}>
        {files.map((fl, k) => (
          <div key={fl} style={{ ...row, gap: 16, height: 70, borderBottom: k < files.length - 1 ? `1px solid ${K.line}` : "none", ...enter(f, at + 8 + k * 4, { y: 14, blur: 6 }) }}>
            <Ico name={fl.endsWith("/") ? "folder" : "file"} size={34} color={k === 0 ? K.accentHi : K.muted} />
            <Mono size={32} color={k === 0 ? K.text : "#B5ADA3"}>{fl}</Mono>
          </div>
        ))}
      </div>
    </Glass>
  );
};

/** Hai thẻ cạnh nhau để so sánh. */
const Pair: React.FC<{ at: number; y: number; h?: number; left: [string, string, React.ReactNode]; right: [string, string, React.ReactNode]; atR?: number; rightTone?: "glass" | "accent" | "warn" }> = ({ at, y, h = 520, left, right, atR, rightTone = "glass" }) => (
  <>
    <Glass at={at} x={60} y={y} w={465} h={h} pad={34} on={at + 6} style={{ ...col }}>
      <IcoTile name={left[0]} size={130} on />
      <Big size={46} style={{ marginTop: 30 }}>{left[1]}</Big>
      <div style={{ marginTop: 20 }}>{left[2]}</div>
    </Glass>
    <Glass at={atR ?? at + 6} x={555} y={y} w={465} h={h} pad={34} tone={rightTone} on={(atR ?? at + 6) + 6} style={{ ...col }}>
      <IcoTile name={right[0]} size={130} on color={rightTone === "accent" ? "#1A1306" : undefined} />
      <Big size={46} color={rightTone === "accent" ? "#1A1306" : K.text} style={{ marginTop: 30 }}>{right[1]}</Big>
      <div style={{ marginTop: 20 }}>{right[2]}</div>
    </Glass>
  </>
);

/** Nhãn nhỏ dạng viên thuốc nằm trong luồng (không định vị tuyệt đối). */
const Pill: React.FC<{ tone: "ok" | "warn" | "accent" | "glass"; children: React.ReactNode; size?: number }> = ({ tone, children, size = 30 }) => {
  const st: Record<string, React.CSSProperties> = {
    accent: { background: K.accent, color: "#1A1306" },
    warn: { background: "rgba(255,77,77,0.14)", color: "#FFB3B3", border: `2px solid ${K.warn}` },
    ok: { background: "rgba(61,220,132,0.14)", color: "#B9F5D2", border: `2px solid ${K.ok}` },
    glass: { background: "rgba(255,255,255,0.07)", color: K.text, border: `2px solid ${K.line}` },
  };
  return <div style={{ display: "inline-block", padding: `${size * 0.32}px ${size * 0.7}px`, borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.3, ...st[tone] }}>{children}</div>;
};

/** Sóng âm động (cột vàng nhảy). */
const Waveform: React.FC<{ x: number; y: number; w: number; h: number; n?: number; at: number; color?: string }> = ({ x, y, w, h, n = 28, at, color = K.accent }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const grow = lerp(f, at, at + 12, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      {Array.from({ length: n }).map((_, k) => {
        const v = 0.25 + 0.75 * Math.abs(Math.sin(f / 4 + k * 0.7) * Math.sin(f / 9 + k * 0.3));
        return <div key={k} style={{ width: (w / n) * 0.55, height: h * v * grow, borderRadius: 99, background: color, boxShadow: `0 0 16px ${K.accentGlow}` }} />;
      })}
    </div>
  );
};

/** Logo thật: đường SVG simple-icons (`name`) hoặc ảnh trong public (`img`), đặt trong ô bo góc. */
const Brand: React.FC<{ name?: string; img?: string; size?: number; bg?: string; color?: string; pad?: number }> = ({ name, img, size = 120, bg = "#FFFFFF", color = "#111", pad }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.55)", overflow: "hidden", flexShrink: 0 }}>
    {name ? (
      <svg width={size - (pad ?? size * 0.4)} height={size - (pad ?? size * 0.4)} viewBox="0 0 24 24"><path d={LOGO_PATHS[name]} fill={color} /></svg>
    ) : (
      <Img src={staticFile(img!)} style={{ width: size - (pad ?? 0), height: size - (pad ?? 0), objectFit: "contain" }} />
    )}
  </div>
);
const M = (f: string) => `gold-github/media/${f}`;

/** Khung trình duyệt chứa nhiều ảnh thật, chuyển mờ dần từ ảnh này sang ảnh kia tại các mốc `at`. */
const ShotSwap: React.FC<{ at: number; x: number; y: number; w: number; h: number; url: string; list: { at: number; src: string; ar: number; fx?: number; fy?: number; z?: number; url?: string }[] }> = ({ at, x, y, w, h, url, list }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const BAR = 54, vw = w - 4, vh = h - BAR - 4;
  const cur = [...list].reverse().find((s) => f >= s.at) ?? list[0];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", background: "#121010", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 90px rgba(0,0,0,0.6), 0 0 60px rgba(212,168,67,0.18)", ...enter(f, at, { y: 60, s: 0.88, blur: 18 }) }}>
      <div style={{ height: BAR, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", background: "#1A1715", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.85 }} />)}
        <div style={{ marginLeft: 12, flex: 1, height: 32, borderRadius: 10, background: "#26221F", display: "flex", alignItems: "center", padding: "0 14px", fontFamily: MONO, fontSize: 20, color: "#B5ADA3", whiteSpace: "nowrap", overflow: "hidden" }}>{cur.url ?? url}</div>
      </div>
      <div style={{ position: "relative", width: vw, height: vh, overflow: "hidden" }}>
        {list.map((s, k) => {
          const next = list[k + 1];
          const o = lerp(f, s.at, s.at + 8, k === 0 ? 1 : 0, 1) * (next ? 1 - lerp(f, next.at, next.at + 8, 0, 1) : 1);
          if (o <= 0) return null;
          const z = (s.z ?? 1) * (1 + 0.04 * lerp(f, s.at, s.at + 120, 0, 1));
          const iw = vw * z, ih = iw * s.ar;
          const left = Math.min(0, Math.max(vw - iw, vw / 2 - (s.fx ?? 0.5) * iw));
          const top = Math.min(0, Math.max(vh - ih, vh / 2 - (s.fy ?? 0) * ih));
          return <Img key={s.src} src={staticFile(s.src)} style={{ position: "absolute", left, top, width: iw, height: ih, opacity: o }} />;
        })}
      </div>
    </div>
  );
};

/* ═════════════ 0 · Mở đầu ═════════════ */
export const G0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const bill: [string, string, number][] = [["play", "Tạo video AI", 0.8], ["mic", "Giọng đọc AI", 0.62], ["chart", "Công cụ SEO", 0.95], ["plan", "Ghi chú · tài liệu", 0.4], ["calendar", "Đặt lịch hẹn", 0.35]];
  const cut = q("bớt một phần", 0, 4);
  const needs: [string, string, string][] = [["play", "Tạo video", "tạo video,"], ["mic", "Giọng đọc", "làm giọng đọc"], ["plan", "Quản lý công việc", "quản lý công việc,"]];
  return (
    <Beats noIntro end={end} list={[
      {
        a: q("Trên GitHub"), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...col, ...enter(f, 0, { y: 0, s: 0.3, damping: 11 }) }}>
              <div style={{ width: 300, height: 300, borderRadius: 999, ...col, background: "radial-gradient(circle at 35% 30%, rgba(240,206,128,0.4), rgba(212,168,67,0.12) 60%, rgba(255,255,255,0.03))", border: `2px solid ${K.accent}`, boxShadow: `0 0 ${80 + 20 * Math.sin(f / 6)}px ${K.accentGlow}` }}>
                <div style={{ rotate: `${(1 - spr(f, 0, 12, 90)) * -40}deg` }}><GithubMark size={200} color="#FFFFFF" /></div>
              </div>
            </div>
            <In at={4} x={90} y={630} w={900} style={{ textAlign: "center" }}><Big size={56} style={{ textTransform: "none" }}>GitHub</Big></In>
            <KWords at={q("dự án", 0, -2)} y={740} size={110} text={"Dự án\nmã nguồn mở"} hot={["mã", "nguồn", "mở"]} />
          </>
        ),
      },
      {
        a: q("giúp bạn bớt", 0, -3), t: "whipL", el: (
          <>
            <In at={q("giúp bạn bớt", 0, -3)} x={90} y={270} w={900}><Kicker size={28}>Tiền thuê phần mềm · mỗi tháng</Kicker></In>
            <Glass at={q("giúp bạn bớt", 0, -2)} x={70} y={340} w={940} pad={30}>
              {bill.map(([ic, t, v], k) => {
                const at = q("giúp bạn bớt", 0, k * 3);
                const off = k % 2 === 0 && f >= cut + k * 3;
                const p = lerp(f, cut + k * 3, cut + k * 3 + 10, 0, 1);
                return (
                  <div key={t} style={{ ...row, gap: 18, height: 132, borderBottom: k < bill.length - 1 ? `1px solid ${K.line}` : "none", ...enter(f, at, { y: 20, x: 60, blur: 8 }) }}>
                    <IcoTile name={ic} size={82} on={off} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.26, color: off ? K.accentHi : K.text }}>{t}</div>
                      <div style={{ marginTop: 10, height: 12, borderRadius: 6, background: "rgba(255,255,255,0.08)" }}>
                        <div style={{ height: "100%", width: `${v * 100 * (1 - (k % 2 === 0 ? p : 0))}%`, borderRadius: 6, background: off ? K.accent : "rgba(255,255,255,0.35)" }} />
                      </div>
                    </div>
                    <Mono size={28} color={off ? K.ok : K.muted}>{off ? "bớt" : "/tháng"}</Mono>
                  </div>
                );
              })}
            </Glass>
            <Chip at={cut} x={300} y={1150} size={40}>Bớt một phần mỗi tháng</Chip>
          </>
        ),
      },
      {
        a: q("Từ tạo video,", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("Từ tạo video,", 0, -3)} y={290} size={80} text="Nhu cầu quen thuộc" hot={["quen", "thuộc"]} step={2} />
            {needs.map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -5)} on={q(ph)} y={540 + k * 220} h={180} icon={ic} label={t} />
            ))}
          </>
        ),
      },
      {
        a: q("nhiều nhu cầu", 0, -3), t: "tilt", el: (
          <>
            <Node at={q("nhiều nhu cầu", 0, -3)} x={270} y={520} icon="coin" label="Thuê bao" r={100} />
            <Wire at={q("nhiều nhu cầu", 0, 8)} d="M410 520 C 520 440, 560 600, 670 520" dur={12} dots={2} />
            <In at={q("lựa chọn khác", 0, -6)} x={640} y={420} w={340} style={{ ...col }}>
              <div style={{ width: 200, height: 200, borderRadius: 999, ...col, background: "rgba(212,168,67,0.16)", border: `2px solid ${K.accent}`, boxShadow: `0 0 50px ${K.accentGlow}` }}><GithubMark size={110} color="#FFFFFF" /></div>
              <div style={{ marginTop: 16, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: K.text }}>Mã nguồn mở</div>
            </In>
            <KWords at={q("lựa chọn khác", 0, -2)} y={860} size={100} text={"Có lựa chọn\nkhác"} hot={["khác"]} step={3} />
          </>
        ),
      },
      {
        a: q("Thử xem", 0, -3), t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 250, width: 1080, ...col, ...enter(f, q("Thử xem", 0, -3), { y: 0, s: 2.2, blur: 24, damping: 13 }) }}>
              <GradNum size={460}>9</GradNum>
            </div>
            <KWords at={q("những dự án", 0, -2)} y={790} size={92} text={"dự án\nđáng thử"} hot={["đáng", "thử"]} />
            <div style={{ position: "absolute", left: 0, top: 1130, width: 1080, ...row, justifyContent: "center", gap: 16 }}>
              {Array.from({ length: 9 }).map((_, k) => (
                <div key={k} style={{ width: 70, height: 70, borderRadius: 20, ...col, background: "rgba(212,168,67,0.14)", border: "1.5px solid rgba(212,168,67,0.6)", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: K.accentHi, ...enter(f, q("làm được", 0, k * 2 - 6), { y: 30, s: 0.4, damping: 10 }) }}>{k + 1}</div>
              ))}
            </div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · OpenHiggsfield ═════════════ */
export const G1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const steps: [string, string, string][] = [["file", "Cài theo README", "theo README,"], ["layers", "Chọn mô hình", "chọn mô hình"], ["chat", "Nhập yêu cầu", "nhập yêu cầu."]];
  return (
    <Beats end={end} list={[
      { a: q("Đầu tiên"), t: "zoom", el: <TitleCard at={q("Đầu tiên")} n={1} name="OpenHiggsfield" repo="github.com/Anil-matcha/Open-Generative-AI" logo={<Brand img={M("ogai_banner.jpg")} size={110} bg="#000" />} /> },
      {
        a: q("Video gọi nó", 0, -3), t: "whipL", el: (
          <>
            <In at={q("Video gọi nó", 0, -3)} x={90} y={330} w={900} style={{ textAlign: "center" }}><Kicker size={30} color={K.muted}>Tên gọi trong video</Kicker></In>
            <In at={q("Video gọi nó", 0, -1)} x={250} y={400} w={580}>
              <div style={{ width: 580, height: 580, borderRadius: 48, overflow: "hidden", border: `2px solid ${K.accent}`, boxShadow: `0 0 70px ${K.accentGlow}, 0 40px 80px rgba(0,0,0,0.6)` }}>
                <Img src={staticFile(M("ogai_banner.jpg"))} style={{ width: 580, height: 580, scale: String(1 + 0.04 * lerp(f, q("Video gọi nó"), q("Video gọi nó", 0, 60), 0, 1)) }} />
              </div>
            </In>
            <KWords at={q("OpenHiggsfield", 0, 6)} y={1030} size={72} text={"Tạo ảnh · video AI"} hot={["AI"]} step={2} />
          </>
        ),
      },
      {
        a: q("còn repo", 0, -3), t: "zoom", el: (
          <>
            <In at={q("còn repo", 0, -3)} x={90} y={300} w={900} style={{ textAlign: "center" }}><Kicker size={30}>Repo trên màn hình</Kicker></In>
            <RepoCard at={q("còn repo", 0, -1)} owner="Anil-matcha" name="Open-Generative-AI" y={380} files={["README.md", "app/", "models/"]} />
            <Chip at={q("Anil-matcha/Open-Generative-AI", 0, 10)} x={270} y={900} size={40}>Đối chiếu đúng repo</Chip>
          </>
        ),
      },
      {
        a: q("Bạn cài ứng dụng", 0, -3), t: "rise", el: (
          <>
            <DarkShot at={q("Bạn cài ứng dụng", 0, -3)} src={M("ogai_demo.mp4")} video={{ from: 1.5, rate: 1.9 }} url="localhost · Open-Generative-AI" ar={960 / 1600} x={40} y={290} w={1000} h={660} />
            {steps.map(([ic, t, ph], k) => {
              const lit = f >= q(ph);
              return (
                <div key={t} style={{ position: "absolute", left: 40 + k * 340, top: 1000, width: 320, height: 200, borderRadius: 26, boxSizing: "border-box", ...col, gap: 14, background: lit ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 40px ${K.accentGlow}` : "none", fontFamily: FONT, color: K.text, ...enter(f, q(ph, 0, -8), { y: 40, s: 0.6 }) }}>
                  <Ico name={ic} size={60} color={lit ? K.accentHi : K.muted} /><span style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.26 }}>{t}</span>
                </div>
              );
            })}
          </>
        ),
      },
      {
        a: q("Với dịch vụ", 0, -3), t: "whipR", el: (
          <>
            <KWords at={q("Với dịch vụ", 0, -3)} y={300} size={84} text={"Dịch vụ\nbên ngoài"} hot={["bên", "ngoài"]} step={2} />
            <StepRow at={q("khóa API", 0, -6)} on={q("khóa API")} y={620} h={180} icon="key" label="Cần khóa API" sub="API key của nhà cung cấp" done={q("khóa API", 0, 8)} />
            <StepRow at={q("trả phí", 0, -6)} on={q("trả phí")} y={840} h={180} icon="coin" label="Trả phí tạo nội dung" sub="tính theo lượt tạo" done={q("trả phí", 0, 8)} />
          </>
        ),
      },
      {
        a: q("đừng nhầm", 0, -3), t: "spin", el: (
          <>
            <KWords at={q("đừng nhầm", 0, -3)} y={280} size={92} text="Đừng nhầm" hot={["nhầm"]} />
            <Pair at={q("giao diện", 0, -4)} atR={q("với mô hình", 0, -4)} y={470} h={560}
              left={["monitor", "Giao diện", <Pill tone="ok">Miễn phí</Pill>]}
              right={["layers", "Mô hình", <Pill tone="warn">Có thể tính phí</Pill>]} />
            <div style={{ position: "absolute", left: 490, top: 690, width: 100, ...col, fontFamily: FONT, fontWeight: 800, fontSize: 84, color: K.warn, ...enter(f, q("với mô hình", 0, 2), { y: 0, s: 0.2 }) }}>≠</div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · VoiceStudio ═════════════ */
export const G2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const os = ["Windows", "macOS", "Linux"];
  const dl = q("tải mô hình");
  const g = q("Tốc độ phụ thuộc", 0, -3);
  const needle = -120 + 240 * spr(f, g + 6, 9, 60) * (0.75 + 0.05 * Math.sin(f / 5));
  return (
    <Beats end={end} list={[
      { a: q("Thứ hai"), t: "zoom", el: <TitleCard at={q("Thứ hai")} n={2} name="VoiceStudio" repo="github.com/debpalash/VoiceStudio" logo={<Brand img={M("logo_voicestudio.png")} size={110} bg="transparent" />} /> },
      {
        a: q("Công cụ chạy", 0, -3), t: "zoom", el: (
          <>
            <DarkShot at={q("Công cụ chạy", 0, -3)} src={M("vs_tour.mp4")} video={{ from: 0, rate: 1.6 }} url="VoiceStudio · chạy trên máy bạn" ar={778 / 1120} x={40} y={270} w={1000} h={600} looks={[{ at: 0, fx: 0.5, fy: 0.3, z: 1 }]} />
            <Chip at={q("máy cá nhân", 0, -2)} x={290} y={888} size={34}>Chạy trên máy cá nhân</Chip>
            {([["mic", "Tạo giọng đọc", "tạo giọng đọc,"], ["user", "Nhân bản giọng", "nhân bản giọng"], ["play", "Lồng tiếng video", "lồng tiếng video."]] as const).map(([ic, t, ph], k) => (
              <Glass key={t} at={q(ph, 0, -4)} x={60 + k * 330} y={990} w={300} h={250} pad={18} on={q(ph)} style={{ ...col }}>
                <IcoTile name={ic} size={110} on={f >= q(ph)} />
                <div style={{ marginTop: 22, fontSize: 34, fontWeight: 700, lineHeight: 1.26 }}>{t}</div>
              </Glass>
            ))}
          </>
        ),
      },
      {
        a: q("Cách bắt đầu", 0, -3), t: "whipL", el: (
          <>
            <KWords at={q("Cách bắt đầu", 0, -3)} y={290} size={80} text="Cách bắt đầu" hot={["bắt", "đầu"]} step={2} />
            <div style={{ position: "absolute", left: 0, top: 470, width: 1080, ...row, justifyContent: "center", gap: 24 }}>
              {os.map((o, k) => {
                const on = k === 1 && f >= q("của bạn");
                return <div key={o} style={{ width: 290, height: 150, borderRadius: 28, ...col, fontFamily: FONT, fontWeight: 700, fontSize: 40, color: on ? "#1A1306" : K.text, background: on ? K.accent : "rgba(255,255,255,0.06)", border: `2px solid ${on ? K.accent : K.line}`, boxShadow: on ? `0 0 40px ${K.accentGlow}` : "none", ...enter(f, q("hệ điều hành", 0, -6 + k * 3), { y: 40, s: 0.6 }) }}>{o}</div>;
              })}
            </div>
            <DarkShot at={q("hệ điều hành", 0, 4)} src={M("vs_models.jpg")} url="VoiceStudio · Model packs" ar={1000 / 1440} x={90} y={660} w={900} h={430} looks={[{ at: 0, fx: 0.5, fy: 0.15, z: 1.25 }]} />
            <Glass at={dl - 8} x={90} y={1110} w={900} pad={26} on={dl}>
              <div style={{ ...row, gap: 18 }}><Ico name="download" size={50} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 700, flex: 1 }}>Tải mô hình phù hợp</span><Mono size={34} color={K.accentHi}><Counter at={dl} dur={40} from={0} to={100} />%</Mono></div>
              <div style={{ marginTop: 18, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${lerp(f, dl, dl + 40, 0, 100)}%`, background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})`, boxShadow: `0 0 20px ${K.accentGlow}` }} />
              </div>
            </Glass>
          </>
        ),
      },
      {
        a: g, t: "tilt", el: (
          <>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
              <g transform="translate(540 700)" opacity={lerp(f, g, g + 8, 0, 1)}>
                <path d="M-300 0 A300 300 0 0 1 300 0" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={34} strokeLinecap="round" />
                <path d="M-300 0 A300 300 0 0 1 300 0" fill="none" stroke={K.accent} strokeWidth={34} strokeLinecap="round" strokeDasharray={`${942 * (needle + 120) / 240} 942`} style={{ filter: `drop-shadow(0 0 16px ${K.accent})` }} />
                <line x1={0} y1={0} x2={0} y2={-250} stroke={K.accentHi} strokeWidth={10} strokeLinecap="round" transform={`rotate(${needle * 0.75})`} />
                <circle r={30} fill={K.accentHi} />
              </g>
            </svg>
            <In at={g + 4} x={90} y={760} w={900} style={{ textAlign: "center" }}><Big size={64}>Tốc độ = <span style={{ color: K.accent }}>phần cứng</span></Big></In>
            <Glass at={q("chỉ dùng giọng", 0, -4)} x={90} y={930} w={900} h={190} pad={30} on={q("có quyền")} style={{ ...row }}>
              <IcoTile name="shield" size={120} on={f >= q("có quyền")} />
              <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.26, flex: 1 }}>Chỉ dùng giọng khi có quyền</span>
            </Glass>
          </>
        ),
      },
      {
        a: q("và kiểm tra giấy phép", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("và kiểm tra giấy phép", 0, -3)} y={280} size={80} text="Giấy phép mô hình" hot={["giấy", "phép"]} step={2} />
            <Glass at={q("giấy phép", 0, 2)} x={140} y={450} w={800} pad={40} on={q("giấy phép", 0, 6)}>
              <div style={{ ...row, gap: 16 }}><Ico name="file" size={56} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 800 }}>LICENSE</span></div>
              {["Ai được dùng?", "Dùng thương mại?", "Ghi nguồn?"].map((t, k) => (
                <div key={t} style={{ ...row, gap: 18, marginTop: 28, ...enter(f, q("từng mô hình", 0, -4 + k * 5), { y: 20, x: 50, blur: 6 }) }}>
                  <Tick at={q("từng mô hình", 0, 2 + k * 5)} size={46} /><span style={{ fontSize: 36, fontWeight: 600 }}>{t}</span>
                </div>
              ))}
            </Glass>
            <Chip at={q("thương mại.", 0, -6)} x={150} y={1060} size={38}>Kiểm tra trước khi làm thương mại</Chip>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · OpenSEO ═════════════ */
export const G3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const fr = q("Phần mềm miễn phí", 0, -3);
  const gg = q("Công cụ giúp bạn", 0, -3);
  const results = ["đối thủ A", "đối thủ B", "website của bạn", "đối thủ C"];
  return (
    <Beats end={end} list={[
      { a: q("Thứ ba"), t: "zoom", el: <TitleCard at={q("Thứ ba")} n={3} name="OpenSEO" repo="github.com/duckduckdeploy/openseo" /> },
      {
        a: q("nghiên cứu", 0, -3), t: "whipL", el: (
          <>
            <ShotSwap at={q("nghiên cứu", 0, -3)} x={40} y={280} w={1000} h={700} url="OpenSEO" list={[
              { at: 0, src: M("seo_keyword-overview.jpg"), ar: 1000 / 1600, fx: 0.55, fy: 0.05, z: 1.15, url: "OpenSEO · Keyword overview" },
              { at: q("theo dõi thứ hạng,", 0, -3), src: M("seo_rank-tracker.jpg"), ar: 1000 / 1600, fx: 0.55, fy: 0.05, z: 1.15, url: "OpenSEO · Rank tracker" },
              { at: q("phân tích backlink", 0, -3), src: M("seo_backlinks-history.jpg"), ar: 834 / 1600, fx: 0.5, fy: 0, z: 1.1, url: "OpenSEO · Backlinks" },
              { at: q("kiểm tra website.", 0, -3), src: M("seo_seo-audit.jpg"), ar: 1000 / 1600, fx: 0.55, fy: 0.05, z: 1.15, url: "OpenSEO · Site audit" },
            ]} />
            <div style={{ position: "absolute", left: 40, top: 1020, width: 1000, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {([["search", "Từ khóa", "nghiên cứu"], ["chart", "Thứ hạng", "theo dõi thứ hạng,"], ["share", "Backlink", "phân tích backlink"], ["shield", "Kiểm tra website", "kiểm tra website."]] as const).map(([ic, t, ph]) => {
                const lit = f >= q(ph);
                return <div key={t} style={{ ...row, gap: 12, padding: "16px 26px", borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", ...enter(f, q(ph, 0, -6), { y: 20, s: 0.6 }) }}><Ico name={ic} size={34} color={lit ? "#1A1306" : K.muted} />{t}</div>;
              })}
            </div>
          </>
        ),
      },
      {
        a: q("Repo đối chiếu", 0, -3), t: "zoom", el: (
          <>
            <RepoCard at={q("Repo đối chiếu", 0, -3)} owner="duckduckdeploy" name="openseo" y={300} files={["README.md", "docker-compose.yml"]} />
            <Glass at={q("tự host", 0, -6)} x={70} y={720} w={940} pad={34} on={q("Docker.")}>
              <div style={{ ...row, gap: 20 }}><Brand name="docker" size={90} bg="#2496ED" color="#FFFFFF" /><span style={{ fontSize: 40, fontWeight: 700 }}>Tự host bằng Docker</span></div>
              <div style={{ marginTop: 24, padding: "20px 24px", borderRadius: 18, background: "rgba(0,0,0,0.35)", border: `1.5px solid ${K.line}` }}>
                <Mono size={34} color={K.accentHi}>$ <Typed at={q("tự host", 0, 0)} text="docker compose up -d" cps={1.2} /></Mono>
              </div>
            </Glass>
          </>
        ),
      },
      {
        a: fr, t: "tilt", el: (
          <>
            <Glass at={fr} x={90} y={300} w={900} h={170} pad={30} on={fr + 4} style={{ ...row }}>
              <IcoTile name="git" size={110} on /><span style={{ fontSize: 44, fontWeight: 700, flex: 1 }}>Phần mềm</span><Pill tone="ok" size={34}>Miễn phí</Pill>
            </Glass>
            <Glass at={q("dữ liệu tìm kiếm", 0, -4)} x={90} y={510} w={900} pad={34} on={q("tính tiền")}>
              <div style={{ ...row, gap: 16 }}><Ico name="search" size={50} color={K.accentHi} /><span style={{ fontSize: 40, fontWeight: 700, flex: 1 }}>Dữ liệu tìm kiếm</span></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
                {Array.from({ length: 12 }).map((_, k) => {
                  const at = q("theo lượt", 0, -10 + k * 2);
                  return <div key={k} style={{ ...row, gap: 8, padding: "10px 16px", borderRadius: 14, background: "rgba(212,168,67,0.12)", border: "1.5px solid rgba(212,168,67,0.4)", ...enter(f, at, { y: -30, s: 0.5, blur: 6 }) }}><Ico name="coin" size={26} color={K.accentHi} /><Mono size={24} color={K.text}>tra cứu</Mono></div>;
                })}
              </div>
            </Glass>
            <Chip at={q("tính tiền", 0, 2)} x={170} y={1040} tone="warn" size={38}>Có thể tính tiền theo lượt</Chip>
          </>
        ),
      },
      {
        a: gg, t: "spin", el: (
          <>
            <Glass at={gg} x={70} y={300} w={940} pad={30}>
              <div style={{ ...row, gap: 16, padding: "16px 24px", borderRadius: 999, background: "rgba(255,255,255,0.06)", border: `1.5px solid ${K.line}` }}>
                <Ico name="search" size={40} color={K.muted} /><Mono size={32} color={K.text}><Typed at={gg + 4} text="từ khóa của bạn" cps={1.5} /></Mono>
              </div>
              {results.map((r, k) => {
                const me = k === 2;
                return (
                  <div key={r} style={{ ...row, gap: 18, marginTop: 20, padding: "18px 22px", borderRadius: 18, background: me ? "rgba(212,168,67,0.14)" : "rgba(255,255,255,0.03)", border: `1.5px solid ${me ? K.accent : K.line}`, ...enter(f, gg + 6 + k * 3, { y: 20, blur: 6 }) }}>
                    <Mono size={30} color={me ? K.accentHi : K.muted}>#{k + 1}</Mono><span style={{ fontSize: 34, fontWeight: me ? 800 : 600 }}>{r}</span>
                  </div>
                );
              })}
            </Glass>
            <Glass at={q("không bảo đảm", 0, -4)} x={190} y={930} w={700} h={200} tone="warn" pad={30} style={{ ...col }}>
              <span style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.26 }}>Không bảo đảm lên #1 Google</span>
            </Glass>
            <XMark at={q("lên đầu", 0, -2)} x={800} y={610} size={110} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · AppFlowy ═════════════ */
export const G4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const dk = q("Hãy bắt đầu", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ tư"), t: "zoom", el: <TitleCard at={q("Thứ tư")} n={4} name="AppFlowy" repo="github.com/AppFlowy-IO/AppFlowy" logo={<Brand img={M("logo_appflowy.svg")} size={110} bg="#FFFFFF" pad={26} />} /> },
      {
        a: q("Nếu bạn cần", 0, -3), t: "whipL", el: (
          <>
            {([["edit", "Ghi chú", "ghi chú,"], ["file", "Tài liệu", "tài liệu"], ["plan", "Bảng công việc", "bảng công việc"]] as const).map(([ic, t, ph], k) => (
              <Glass key={t} at={q(ph, 0, -4)} x={60 + k * 330} y={330} w={300} h={330} pad={20} on={q(ph)} style={{ ...col }}>
                <IcoTile name={ic} size={120} on={f >= q(ph)} />
                <div style={{ marginTop: 24, fontSize: 36, fontWeight: 700, lineHeight: 1.26 }}>{t}</div>
              </Glass>
            ))}
            <Glass at={q("chủ động dữ liệu", 0, -4)} x={140} y={760} w={800} h={340} tone="accent" r={50} style={{ ...col }}>
              <div style={{ ...row, gap: 20 }}><Ico name="folder" size={110} color="#1A1306" /><Ico name="lock" size={90} color="#1A1306" /></div>
              <Big size={58} color="#1A1306" style={{ marginTop: 20 }}>Chủ động dữ liệu</Big>
            </Glass>
          </>
        ),
      },
      {
        a: q("đây là lựa chọn", 0, -3), t: "zoom", el: (
          <>
            <In at={q("đây là lựa chọn", 0, -3)} x={120} y={360} w={320}>
              <Brand name="notion" size={320} bg="#FFFFFF" color="#111111" pad={110} />
              <div style={{ marginTop: 20, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 38, color: K.muted }}>Notion</div>
            </In>
            <Wire at={q("thay cho", 0, -6)} d="M470 520 L610 520" dur={8} dots={2} />
            <In at={q("đáng cân nhắc", 0, -4)} x={640} y={360} w={320}>
              <div style={{ borderRadius: 84, boxShadow: `0 0 70px ${K.accentGlow}` }}><Brand img={M("logo_appflowy.svg")} size={320} bg="#FFFFFF" pad={110} /></div>
              <div style={{ marginTop: 20, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 38, color: K.text }}>AppFlowy</div>
            </In>
            <KWords at={q("một phần", 0, -2)} y={880} size={80} text={"Thay một phần\nnhu cầu"} hot={["một", "phần"]} step={2} />
          </>
        ),
      },
      {
        a: dk, t: "rise", el: (
          <>
            <DarkShot at={dk} src={M("af_welcome.jpg")} url="AppFlowy · Desktop" ar={1140 / 1600} x={40} y={290} w={1000} h={620} looks={[{ at: 0, fx: 0.35, fy: 0, z: 1.05 }]} />
            <KWords at={q("ứng dụng desktop", 0, -4)} y={960} size={80} text={"Bắt đầu với\nbản desktop"} hot={["desktop"]} step={2} />
          </>
        ),
      },
      {
        a: q("nếu cần tự host", 0, -3), t: "whipR", el: (
          <>
            <KWords at={q("nếu cần tự host", 0, -3)} y={290} size={80} text="Nếu cần thêm" hot={["thêm"]} step={2} />
            <Node at={q("nếu cần tự host", 0, -1)} on={q("tự host")} x={300} y={640} icon="server" label="Tự host" r={110} />
            <div style={{ position: "absolute", left: 490, top: 580, width: 100, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 80, color: K.muted }}>/</div>
            <Node at={q("tích hợp AI", 0, -4)} on={q("tích hợp AI")} x={780} y={640} icon="brain" label="Tích hợp AI" r={110} />
          </>
        ),
      },
      {
        a: q("đọc hướng dẫn", 0, -3), t: "rise", el: (
          <>
            {([["book", "Đọc hướng dẫn riêng", "đọc hướng dẫn"], ["gear", "Kiểm tra cấu hình", "kiểm tra cấu hình,"], ["coin", "Chi phí tương ứng", "chi phí tương ứng."]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -5)} on={q(ph)} y={380 + k * 240} h={200} icon={ic} label={t} done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · OpenWhisper ═════════════ */
export const G5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const sp = q("để nói", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ năm,"), t: "zoom", el: <TitleCard at={q("Thứ năm,")} n={5} name="OpenWhisper" repo="repo: chưa xác định chắc chắn" /> },
      {
        a: sp, t: "whipL", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 280, width: 1080, ...col, ...enter(f, sp, { y: 0, s: 0.3, damping: 10 }) }}>
              <div style={{ width: 260, height: 260, borderRadius: 999, ...col, background: "radial-gradient(circle at 35% 30%, rgba(240,206,128,0.4), rgba(212,168,67,0.12) 60%, rgba(255,255,255,0.03))", border: `2px solid ${K.accent}`, boxShadow: `0 0 ${60 + 30 * Math.abs(Math.sin(f / 4))}px ${K.accentGlow}` }}><Ico name="mic" size={140} color={K.accentHi} /></div>
            </div>
            <Waveform x={240} y={580} w={600} h={110} at={sp + 4} />
            <Glass at={q("thành văn bản", 0, -4)} x={90} y={760} w={900} h={200} pad={34} on={q("thành văn bản")} style={{ ...row }}>
              <Ico name="file" size={60} color={K.accentHi} />
              <span style={{ fontSize: 42, fontWeight: 600, flex: 1 }}><Typed at={q("thành văn bản")} text="Nói thay vì gõ…" cps={0.9} /></span>
            </Glass>
            <Chip at={q("thay vì gõ.", 0, 0)} x={330} y={1030} size={38}>Giọng nói → văn bản</Chip>
          </>
        ),
      },
      {
        a: q("Tuy nhiên", 0, -3), t: "zoom", el: (
          <>
            {["tác giả A", "tác giả B", "tác giả C"].map((t, k) => {
              const p = spr(f, q("Tuy nhiên", 0, k * 4), 12, 120);
              return (
                <div key={t} style={{ position: "absolute", left: 240, top: 360 + (k === 1 ? 0 : 60), width: 600, height: 320, borderRadius: 34, padding: 34, boxSizing: "border-box", background: k === 1 ? "#241A14" : "#17130F", border: `2px solid ${k === 1 ? K.accent : K.line}`, boxShadow: "0 30px 60px rgba(0,0,0,0.7)", rotate: `${(k - 1) * 12 * p}deg`, translate: `${(k - 1) * 230 * p}px ${(1 - p) * 400}px`, opacity: Math.min(1, p * 1.5) * (k === 1 ? 1 : 0.75), zIndex: k === 1 ? 2 : 1, fontFamily: FONT }}>
                  <Ico name="git" size={56} color={k === 1 ? K.accentHi : K.muted} />
                  <div style={{ fontSize: 48, fontWeight: 800, marginTop: 18, lineHeight: 1.26, color: K.text }}>OpenWhisper</div>
                  <Mono size={28}>{t} / ???</Mono>
                </div>
              );
            })}
            <Chip at={q("trùng tên,")} x={230} y={830} tone="warn" size={42}>Nhiều dự án trùng tên</Chip>
            <Glass at={q("hình nguồn", 0, -4)} x={90} y={970} w={900} h={170} pad={28} on={q("hình nguồn")} style={{ ...row }}>
              <Ico name="eye" size={60} color={K.accentHi} /><span style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.26, flex: 1 }}>Hình nguồn chưa đủ xác định đúng repo</span>
            </Glass>
          </>
        ),
      },
      {
        a: q("Vì vậy", 0, -3), t: "spin", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...col, ...enter(f, q("Vì vậy", 0, -3), { y: 0, s: 0.3, damping: 9 }) }}>
              <div style={{ width: 250, height: 250, borderRadius: 999, ...col, background: "rgba(255,77,77,0.10)", border: `2px solid ${K.warn}`, boxShadow: `0 0 ${50 + 20 * Math.sin(f / 5)}px rgba(255,77,77,0.4)` }}><Ico name="offline" size={140} color={K.warn} /></div>
            </div>
            <KWords at={q("đừng mặc định", 0, -2)} y={620} size={92} text={"Đừng mặc định\nchạy ngoại tuyến"} hot={["ngoại", "tuyến"]} step={2} />
          </>
        ),
      },
      {
        a: q("có bản dùng", 0, -3), t: "whipR", el: (
          <>
            <Pair at={q("có bản dùng", 0, -3)} atR={q("có bản gửi", 0, -4)} y={340} h={620}
              left={["monitor", "Trên máy", <Pill tone="ok" size={28}>Âm thanh ở lại máy</Pill>]}
              right={["cloud", "Qua API", <Pill tone="warn" size={28}>Gửi âm thanh đi</Pill>]} />
            <Waveform x={600} y={1010} w={380} h={80} n={18} at={q("âm thanh", 0, 0)} />
          </>
        ),
      },
      {
        a: q("Kiểm tra đúng", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("Kiểm tra đúng", 0, -3)} y={290} size={80} text="Trước khi dùng" hot={["trước"]} step={2} />
            {([["user", "Đúng tác giả", "tác giả,"], ["cloud", "Nơi xử lý âm thanh", "nơi xử lý"], ["coin", "Phí dịch vụ", "phí dịch vụ"]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 230} h={190} icon={ic} label={t} done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · OpenProject ═════════════ */
export const G6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const gt = q("Công cụ tập trung", 0, -3);
  const mig = q("Nó không tự chuyển", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ sáu"), t: "zoom", el: <TitleCard at={q("Thứ sáu")} n={6} name="OpenProject" repo="github.com/opf/openproject" logo={<Brand name="openproject" size={110} bg="#1A67A3" color="#FFFFFF" />} /> },
      {
        a: gt, t: "whipL", el: (
          <>
            <KWords at={gt} y={270} size={80} text="Quản lý dự án" hot={["dự", "án"]} step={2} />
            <DarkShot at={gt + 2} src={M("op_gantt.mp4")} video={{ from: 27, rate: 3 }} url="OpenProject · Gantt" ar={498 / 1600} x={40} y={420} w={1000} h={640} looks={[{ at: 0, fx: 0.62, fy: 0.45, z: 2.15 }]} />
            <Chip at={q("quản lý dự án,", 0, 0)} x={330} y={1110} size={38}>Lập kế hoạch · Gantt</Chip>
          </>
        ),
      },
      {
        a: q("phân công nhiệm vụ,", 0, -3), t: "zoom", el: (
          <>
            <DarkShot at={q("phân công nhiệm vụ,", 0, -3)} src={M("op_boards.mp4")} video={{ from: 2, rate: 1.4 }} url="OpenProject · Boards" ar={946 / 1600} x={40} y={290} w={1000} h={700} looks={[{ at: 0, fx: 0.55, fy: 0.15, z: 1.25 }]} />
            <div style={{ position: "absolute", left: 40, top: 1040, width: 1000, ...row, justifyContent: "center", gap: 16 }}>
              {([["user", "Phân công", "phân công nhiệm vụ,"], ["chart", "Tiến độ", "tiến độ"], ["share", "Cộng tác nhóm", "cộng tác nhóm."]] as const).map(([ic, t, ph]) => {
                const lit = f >= q(ph);
                return <div key={t} style={{ ...row, gap: 12, padding: "16px 26px", borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", ...enter(f, q(ph, 0, -6), { y: 20, s: 0.6 }) }}><Ico name={ic} size={34} color={lit ? "#1A1306" : K.muted} />{t}</div>;
              })}
            </div>
          </>
        ),
      },
      {
        a: q("Bản Community", 0, -3), t: "zoom", el: (
          <>
            <Glass at={q("Bản Community", 0, -3)} x={140} y={320} w={800} h={420} pad={40} on={q("Bản Community", 0, 4)} style={{ ...col }}>
              <Kicker size={28}>Bản</Kicker>
              <Big size={92} style={{ marginTop: 10, textTransform: "none" }}>Community</Big>
              <div style={{ ...row, gap: 16, marginTop: 30 }}><Pill tone="glass">Tự host</Pill><Pill tone="ok">Miễn phí</Pill></div>
            </Glass>
            <Wire at={q("phù hợp", 0, -4)} d="M540 760 L540 860" dur={8} dots={2} />
            <Glass at={q("người vận hành", 0, -6)} x={90} y={880} w={900} h={200} pad={30} on={q("người vận hành")} style={{ ...row }}>
              <IcoTile name="server" size={130} on={f >= q("người vận hành")} /><span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.26, flex: 1 }}>Cần người vận hành máy chủ</span>
            </Glass>
          </>
        ),
      },
      {
        a: q("bản Enterprise", 0, -3), t: "tilt", el: (
          <>
            <KWords at={q("bản Enterprise", 0, -3)} y={290} size={80} text="Lựa chọn khác" hot={["khác"]} step={2} />
            <Pair at={q("bản Enterprise", 0, -1)} atR={q("dịch vụ quản lý", 0, -4)} y={470} h={560} rightTone="accent"
              left={["star", "Enterprise", <Mono size={28}>tính năng doanh nghiệp</Mono>]}
              right={["cloud", "Quản lý sẵn", <Mono size={28} color="#3A2A0A">không cần tự vận hành</Mono>]} />
          </>
        ),
      },
      {
        a: mig, t: "spin", el: (
          <>
            <In at={mig} x={110} y={320} w={280} style={{ ...col }}><Brand name="asana" size={200} bg="#FFFFFF" color="#F06A6A" /><div style={{ marginTop: 16, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: K.text }}>Asana</div></In>
            <Wire at={q("toàn bộ quy trình", 0, -4)} d="M380 420 L700 420" dur={14} dots={3} color={K.warn} />
            <XMark at={q("sang", 0, 0)} x={490} y={370} size={100} />
            <In at={q("toàn bộ quy trình", 0, 4)} x={690} y={320} w={280} style={{ ...col }}><Brand name="openproject" size={200} bg="#1A67A3" color="#FFFFFF" /><div style={{ marginTop: 16, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: K.text }}>OpenProject</div></In>
            <div style={{ position: "absolute", left: 0, top: 720, width: 1080, ...col, ...enter(f, q("thiết lập.", 0, -8), { y: 0, s: 0.4 }) }}>
              <div style={{ rotate: `${f * 3}deg` }}><Ico name="gear" size={200} color={K.accentHi} /></div>
            </div>
            <KWords at={q("không cần", 0, -2)} y={970} size={78} text={"Không tự chuyển\ncần thiết lập"} hot={["thiết", "lập"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Cal.com ═════════════ */
export const G7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const cal = q("Bạn kết nối lịch", 0, -3);
  const free = [2, 3, 7, 8, 12, 16, 17];
  const pick = q("chọn giờ.");
  return (
    <Beats end={end} list={[
      { a: q("Thứ bảy"), t: "zoom", el: <TitleCard at={q("Thứ bảy")} n={7} name="Cal.com" repo="github.com/calcom/cal.com" logo={<Brand name="caldotcom" size={110} bg="#FFFFFF" color="#111111" pad={30} />} /> },
      {
        a: cal, t: "whipL", el: (
          <>
            <Glass at={cal} x={70} y={290} w={940} pad={30} on={cal + 6}>
              <div style={{ ...row, gap: 14 }}><Ico name="calendar" size={46} color={K.accentHi} /><span style={{ fontSize: 38, fontWeight: 700, flex: 1 }}>Lịch của bạn</span>{f >= q("kết nối lịch", 0, 6) && <Pill tone="ok" size={26}>Đã kết nối</Pill>}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginTop: 24 }}>
                {["T2", "T3", "T4", "T5", "T6"].map((d) => <div key={d} style={{ textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 28, color: K.muted }}>{d}</div>)}
                {Array.from({ length: 20 }).map((_, k) => {
                  const isFree = free.includes(k) && f >= q("khoảng thời gian", 0, free.indexOf(k) * 2);
                  const chosen = k === 8 && f >= pick;
                  return <div key={k} style={{ height: 76, borderRadius: 14, background: chosen ? K.accent : isFree ? "rgba(212,168,67,0.22)" : "rgba(255,255,255,0.04)", border: `1.5px solid ${isFree || chosen ? K.accent : K.line}`, boxShadow: chosen ? `0 0 30px ${K.accentGlow}` : "none", ...col, fontFamily: MONO, fontSize: 22, color: chosen ? "#1A1306" : K.muted }}>{isFree || chosen ? `${9 + Math.floor(k / 5)}:00` : ""}</div>;
                })}
              </div>
            </Glass>
            <Glass at={q("gửi đường dẫn", 0, -4)} x={150} y={940} w={780} h={130} pad={26} on={q("gửi đường dẫn")} style={{ ...row }}>
              <Ico name="link" size={50} color={K.accentHi} /><Mono size={34} color={K.text}><Typed at={q("gửi đường dẫn")} text="cal.com/ban/30-phut" cps={1.4} /></Mono>
            </Glass>
            <Cursor at={pick - 16} click={pick} from={[900, 1250]} to={[600, 640]} />
          </>
        ),
      },
      {
        a: q("Hiện có gói", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("Hiện có gói", 0, -3)} y={290} size={80} text="Các gói" hot={["gói"]} step={2} />
            <Pair at={q("gói cá nhân", 0, -4)} atR={q("tính năng nhóm", 0, -4)} y={470} h={580}
              left={["user", "Cá nhân", <Pill tone="ok">Miễn phí</Pill>]}
              right={["share", "Nhóm · DN", <Pill tone="accent">Trả phí</Pill>]} />
          </>
        ),
      },
      {
        a: q("Lưu ý repo", 0, -3), t: "whipR", el: (
          <>
            <In at={q("Lưu ý repo", 0, -3)} x={90} y={290} w={900} style={{ textAlign: "center" }}><Kicker size={30}>Lưu ý</Kicker></In>
            <Glass at={q("calcom/cal.com", 0, -4)} x={140} y={370} w={800} h={170} pad={30} on={q("calcom/cal.com")} style={{ ...row, justifyContent: "center" }}>
              <GithubMark size={56} color={K.text} /><Mono size={44} color={K.text}>calcom/cal.com</Mono>
            </Glass>
            <Wire at={q("hiện chuyển tới", 0, -4)} d="M540 560 L540 690" dur={10} dots={2} />
            <Glass at={q("Cal.diy,", 0, -6)} x={140} y={710} w={800} h={230} tone="accent" r={50} style={{ ...col }}>
              <Big size={88} color="#1A1306" style={{ textTransform: "none" }}>Cal.diy</Big>
            </Glass>
            <Chip at={q("bản cộng đồng", 0, -2)} x={260} y={1010} tone="glass" size={38}>Bản cộng đồng tự host</Chip>
          </>
        ),
      },
      {
        a: q("đừng coi đó", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("đừng coi đó", 0, -3)} x={190} y={330} w={700} h={210} tone="accent" r={50} style={{ ...col }}>
              <Big size={80} color="#1A1306" style={{ textTransform: "none" }}>Cal.diy</Big>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 560, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 140, lineHeight: 1.26, color: K.warn, textShadow: "0 0 40px rgba(255,77,77,0.5)", ...enter(f, q("là toàn bộ", 0, -4), { y: 0, s: 0.2 }) }}>≠</div>
            <Glass at={q("toàn bộ dịch vụ", 0, -2)} x={90} y={780} w={900} h={300} pad={34} style={{ ...col }}>
              <span style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.26 }}>Toàn bộ dịch vụ Cal.com</span>
              <div style={{ marginTop: 18 }}><Pill tone="warn">không phải tất cả đều miễn phí</Pill></div>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 8 · Chatwoot ═════════════ */
export const G8: React.FC<SceneProps> = ({ end }) => {
  const q = cues(8);
  const f = useCurrentFrame();
  const gom = q("Công cụ gom", 0, -3);
  const chans: [string, string, number][] = [["chat", "Website", 180], ["mail", "Email", 420], ["phone", "Điện thoại", 660], ["share", "Mạng XH", 900]];
  const team = q("giúp đội ngũ", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Thứ tám"), t: "zoom", el: <TitleCard at={q("Thứ tám")} n={8} name="Chatwoot" repo="github.com/chatwoot/chatwoot" logo={<Brand name="chatwoot" size={110} bg="#1F93FF" color="#FFFFFF" />} /> },
      {
        a: gom, t: "zoom", el: (
          <>
            {chans.map(([ic, t, x], k) => <Node key={t} at={gom + k * 4} on={q("các kênh", 0, k * 3)} x={x} y={400} icon={ic} label={t} r={70} />)}
            {chans.map(([, t, x]) => <Wire key={`w${t}`} at={q("đã kết nối", 0, -4)} d={`M${x} 540 C ${x} 700, 540 640, 540 790`} dur={12} dots={1} />)}
            <Glass at={q("đã kết nối", 0, 6)} x={190} y={800} w={700} h={300} tone="accent" r={50} style={{ ...col }}>
              <Ico name="inbox" size={130} color="#1A1306" />
              <Big size={60} color="#1A1306" style={{ marginTop: 14 }}>Hộp thư chung</Big>
            </Glass>
          </>
        ),
      },
      {
        a: team, t: "whipL", el: (
          <>
            <DarkShot at={team} src={M("cw_dashboard.jpg")} url="Chatwoot · Hộp thư chung" ar={864 / 1600} x={40} y={290} w={1000} h={700}
              looks={[{ at: 0, fx: 0.2, fy: 0.2, z: 1.7 }, { at: q("theo dõi phản hồi.", 0, -6), fx: 0.55, fy: 0.3, z: 1.7 }]}
              marks={[{ at: q("phân công", 0, 0), x: 0.06, y: 0.12, w: 0.2, h: 0.2, until: q("theo dõi phản hồi.", 0, -6) }]} />
            <div style={{ position: "absolute", left: 40, top: 1040, width: 1000, ...row, justifyContent: "center", gap: 16 }}>
              {([["user", "Phân công", "phân công"], ["eye", "Theo dõi phản hồi", "theo dõi phản hồi."]] as const).map(([ic, t, ph]) => {
                const lit = f >= q(ph);
                return <div key={t} style={{ ...row, gap: 12, padding: "16px 26px", borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", ...enter(f, q(ph, 0, -6), { y: 20, s: 0.6 }) }}><Ico name={ic} size={34} color={lit ? "#1A1306" : K.muted} />{t}</div>;
              })}
            </div>
          </>
        ),
      },
      {
        a: q("Bạn có thể tự triển khai", 0, -3), t: "rise", el: (
          <>
            <Node at={q("Bạn có thể tự triển khai", 0, -3)} x={300} y={520} icon="book" label="Tài liệu chính thức" r={100} />
            <Wire at={q("tự triển khai", 0, 4)} d="M440 520 L640 520" dur={8} dots={2} />
            <Node at={q("tài liệu chính thức", 0, -4)} x={780} y={520} icon="server" label="Tự triển khai" r={100} />
          </>
        ),
      },
      {
        a: q("nhưng vẫn cần", 0, -3), t: "whipR", el: (
          <>
            <KWords at={q("nhưng vẫn cần", 0, -3)} y={290} size={80} text="Vẫn cần tính" hot={["tính"]} step={2} />
            {([["gear", "Cấu hình từng kênh", "cấu hình từng kênh"], ["server", "Chi phí máy chủ", "chi phí máy chủ"], ["cloud", "Dịch vụ liên quan", "dịch vụ liên quan."]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 230} h={190} icon={ic} label={t} done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 9 · Cap ═════════════ */
export const G9: React.FC<SceneProps> = ({ end }) => {
  const q = cues(9);
  const f = useCurrentFrame();
  const rec = q("dành cho quay màn hình", 0, -3);
  const ed = q("chỉnh sửa");
  return (
    <Beats end={end} list={[
      { a: q("Cuối cùng"), t: "zoom", el: <TitleCard at={q("Cuối cùng")} n={9} name="Cap" repo="github.com/CapSoftware/Cap" logo={<Brand img={M("logo_cap.png")} size={120} bg="transparent" />} /> },
      {
        a: rec, t: "zoom", el: (
          <>
            <ShotSwap at={rec} x={40} y={290} w={1000} h={700} url="Cap" list={[
              { at: 0, src: M("cap_1-record.jpg"), ar: 800 / 1280, fx: 0.5, fy: 0.1, z: 1.05, url: "Cap · Quay màn hình" },
              { at: ed - 3, src: M("cap_2-modes.jpg"), ar: 800 / 1280, fx: 0.5, fy: 0.1, z: 1.05, url: "Cap · Chọn vùng quay" },
              { at: q("chia sẻ video,", 0, -3), src: M("cap_5-share.jpg"), ar: 800 / 1280, fx: 0.5, fy: 0.1, z: 1.05, url: "Cap · Chia sẻ link" },
            ]} />
            <div style={{ position: "absolute", left: 40, top: 1040, width: 1000, ...row, justifyContent: "center", gap: 16 }}>
              {([["rec", "Quay", "dành cho quay màn hình"], ["edit", "Chỉnh sửa", "chỉnh sửa"], ["share", "Chia sẻ", "chia sẻ video,"]] as const).map(([ic, t, ph]) => {
                const lit = f >= q(ph);
                return <div key={t} style={{ ...row, gap: 12, padding: "16px 26px", borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", ...enter(f, q(ph, 0, -6), { y: 20, s: 0.6 }) }}><Ico name={ic} size={34} color={lit ? "#1A1306" : K.muted} />{t}</div>;
              })}
            </div>
          </>
        ),
      },
      {
        a: q("tương tự nhóm", 0, -3), t: "tilt", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 360, width: 1080, ...row, justifyContent: "center", gap: 50, ...enter(f, q("tương tự nhóm", 0, -3), { y: 0, s: 0.5 }) }}>
              <div style={{ ...col, gap: 18 }}><Brand img={M("logo_cap.png")} size={240} bg="transparent" /><Big size={56} style={{ textTransform: "none" }}>Cap</Big></div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 120, color: K.accent, marginTop: -60 }}>≈</div>
              <div style={{ ...col, gap: 18, ...enter(f, q("Loom.", 0, -4), { y: 0, s: 0.4 }) }}><Brand name="loom" size={240} bg="#625DF5" color="#FFFFFF" /><Big size={56} style={{ textTransform: "none" }}>Loom</Big></div>
            </div>
            <KWords at={q("nhu cầu", 0, -2)} y={800} size={72} text="Cùng nhóm nhu cầu" hot={["nhu", "cầu"]} step={2} />
          </>
        ),
      },
      {
        a: q("Bạn tải ứng dụng", 0, -3), t: "whipL", el: (
          <>
            <Wire at={q("quay màn hình rồi", 0, -10)} d="M300 545 C 300 640, 780 560, 780 650" dur={12} dots={2} />
            <Wire at={q("xuất file", 0, -10)} d="M780 900 C 780 980, 300 930, 300 1010" dur={12} dots={2} />
            <Node at={q("Bạn tải ứng dụng", 0, -3)} on={q("tải ứng dụng")} x={300} y={380} icon="download" label="Tải ứng dụng" />
            <Node at={q("quay màn hình rồi", 0, -4)} on={q("quay màn hình rồi")} x={780} y={740} icon="rec" label="Quay màn hình" />
            <Node at={q("xuất file", 0, -4)} on={q("xuất file")} x={300} y={1100} icon="share" label="Xuất file / chia sẻ" />
          </>
        ),
      },
      {
        a: q("Lưu trữ đám mây", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("Lưu trữ đám mây", 0, -3)} y={290} size={80} text="Cần kiểm tra riêng" hot={["riêng"]} step={2} />
            {([["cloud", "Lưu trữ đám mây", "Lưu trữ đám mây"], ["star", "Tính năng", "tính năng"], ["server", "Phương án tự host", "phương án tự host"]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -5)} on={q(ph)} y={470 + k * 230} h={190} icon={ic} label={t} done={q("kiểm tra riêng;", 0, k * 4)} />
            ))}
          </>
        ),
      },
      {
        a: q("mã nguồn mở không", 0, -3), t: "zoom", el: (
          <>
            <In at={q("mã nguồn mở không", 0, -3)} x={90} y={300} w={900} style={{ ...col }}><div style={{ width: 200, height: 200, borderRadius: 999, ...col, background: "rgba(212,168,67,0.16)", border: `2px solid ${K.accent}`, boxShadow: `0 0 50px ${K.accentGlow}` }}><GithubMark size={120} color="#FFFFFF" /></div></In>
            <KWords at={q("mã nguồn mở không", 0, 2)} y={570} size={96} text={"Mã nguồn mở\n≠ mọi dịch vụ\nđều miễn phí"} hot={["≠"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 10 · Cách chọn thực tế ═════════════ */
export const G10: React.FC<SceneProps> = ({ end }) => {
  const q = cues(10);
  const f = useCurrentFrame();
  const subs: [string, string][] = [["play", "Tạo video AI"], ["mic", "Giọng đọc"], ["plan", "Quản lý công việc"], ["calendar", "Đặt lịch"]];
  const pick = q("trả tiền", 0, 0);
  const sc = q("Nếu tiết kiệm", 0, -3);
  const tiltA = 14 * spr(f, q("mất quá nhiều", 0, 0), 10, 70);
  return (
    <Beats end={end} list={[
      {
        a: q("Cách chọn"), t: "zoom", el: (
          <>
            <KWords at={q("Cách chọn")} y={280} size={72} text="Cách chọn thực tế" hot={["thực", "tế"]} step={2} />
            {subs.map(([ic, t], k) => {
              const on = k === 2 && f >= pick;
              return (
                <div key={t} style={{ position: "absolute", left: 90, top: 450 + k * 170, width: 900, height: 140, boxSizing: "border-box", padding: "0 30px", borderRadius: 26, ...row, border: `2px solid ${on ? K.accent : K.line}`, background: on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.05)", boxShadow: on ? `0 0 40px ${K.accentGlow}` : "none", fontFamily: FONT, color: K.text, ...enter(f, q("một công việc", 0, -8 + k * 3), { y: -100, s: 0.7, blur: 10 }) }}>
                  <IcoTile name={ic} size={84} on={on} />
                  <span style={{ fontSize: 38, fontWeight: 700, flex: 1 }}>{t}</span>
                  <Mono size={28} color={on ? K.accentHi : K.muted}>/tháng</Mono>
                </div>
              );
            })}
            <Cursor at={pick - 14} click={pick} from={[900, 1300]} to={[700, 860]} />
          </>
        ),
      },
      {
        a: q("thử công cụ", 0, -3), t: "whipL", el: (
          <>
            <Node at={q("thử công cụ", 0, -3)} x={300} y={500} icon="test" label="Thử công cụ" r={110} />
            <Node at={q("dữ liệu không nhạy cảm", 0, -6)} on={q("không nhạy cảm")} x={780} y={500} icon="shield" label="Dữ liệu không nhạy cảm" r={110} />
            <KWords at={q("tương ứng", 0, -2)} y={880} size={80} text={"Thử trước\nan toàn"} hot={["an", "toàn"]} step={2} />
          </>
        ),
      },
      {
        a: q("rồi so", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("rồi so", 0, -3)} y={290} size={84} text="So sánh" hot={["so"]} step={2} />
            {([["Chất lượng", "chất lượng,", 0.8], ["Thời gian", "thời gian", 0.6], ["Tổng chi phí", "tổng chi phí.", 0.45]] as const).map(([t, ph, v], k) => (
              <Glass key={t} at={q(ph, 0, -6)} x={90} y={470 + k * 220} w={900} h={180} pad={30} on={q(ph)}>
                <div style={{ ...row, justifyContent: "space-between" }}><span style={{ fontSize: 40, fontWeight: 700 }}>{t}</span><Mono size={32} color={K.accentHi}><Counter at={q(ph)} dur={20} from={0} to={v * 10} fmt={(n) => n.toFixed(1)} />/10</Mono></div>
                <div style={{ marginTop: 22, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ height: "100%", width: `${lerp(f, q(ph), q(ph, 0, 20), 0, v * 100)}%`, background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
              </Glass>
            ))}
          </>
        ),
      },
      {
        a: sc, t: "spin", el: (
          <>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: lerp(f, sc, sc + 8, 0, 1) }}>
              <path d="M540 470 L540 900 M440 900 L640 900" stroke={K.accentHi} strokeWidth={8} strokeLinecap="round" />
              <g transform={`rotate(${tiltA} 540 470)`}>
                <line x1={190} y1={470} x2={890} y2={470} stroke={K.accent} strokeWidth={10} strokeLinecap="round" />
                <circle cx={540} cy={470} r={18} fill={K.accentHi} />
                <line x1={190} y1={470} x2={190} y2={600} stroke={K.line} strokeWidth={3} />
                <line x1={890} y1={470} x2={890} y2={600} stroke={K.line} strokeWidth={3} />
              </g>
            </svg>
            {([[190, "coin", "Tiết kiệm thuê bao", -1, sc + 4], [890, "gear", "Công vận hành", 1, q("mất quá nhiều", 0, -4)]] as const).map(([x, ic, t, s, at]) => {
              const dy = s * Math.sin((tiltA * Math.PI) / 180) * 350;
              return (
                <Glass key={t} at={at} x={x - 165} y={600 + dy} w={330} h={240} pad={20} on={at + 4} tone={s > 0 && tiltA > 6 ? "warn" : "glass"} style={{ ...col }}>
                  <Ico name={ic} size={84} color={s > 0 ? K.warn : K.accentHi} />
                  <div style={{ marginTop: 14, fontSize: 32, fontWeight: 700, lineHeight: 1.26 }}>{t}</div>
                </Glass>
              );
            })}
            <Chip at={q("chưa chắc", 0, -2)} x={170} y={1130} tone="warn" size={40}>Chuyển đổi chưa chắc có lợi</Chip>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 11 · Kêu gọi ═════════════ */
export const G11: React.FC<SceneProps> = ({ end }) => {
  const q = cues(11);
  const f = useCurrentFrame();
  const fol = q("Theo dõi kênh", 0, -3);
  const click = q("Theo dõi kênh", 0, 10);
  const followed = f >= click;
  return (
    <Beats end={end} list={[
      {
        a: q("Bạn muốn thử"), t: "zoom", el: (
          <>
            <KWords at={q("Bạn muốn thử")} y={280} size={84} text="Bạn thử gì trước?" hot={["trước?"]} step={2} />
            <Pair at={q("tạo nội dung", 0, -4)} atR={q("quản lý công việc", 0, -4)} y={480} h={560}
              left={["play", "Tạo nội dung", <Mono size={28}>video · giọng đọc</Mono>]}
              right={["plan", "Quản lý việc", <Mono size={28}>dự án · lịch · CSKH</Mono>]} />
          </>
        ),
      },
      {
        a: q("Bình luận", 0, -3), t: "whipL", el: (
          <>
            <Glass at={q("Bình luận", 0, -3)} x={90} y={330} w={900} h={260} pad={36} on={q("Bình luận")} style={{ ...row }}>
              <IcoTile name="chat" size={150} on />
              <div style={{ flex: 1 }}>
                <Kicker size={24} color={K.muted}>Bình luận</Kicker>
                <div style={{ fontSize: 46, fontWeight: 700, marginTop: 10 }}><Typed at={q("tên công cụ", 0, 0)} text="AppFlowy!" cps={0.7} /></div>
              </div>
            </Glass>
            <Glass at={q("Chia sẻ", 0, -4)} x={90} y={650} w={900} h={260} pad={36} on={q("Chia sẻ")} style={{ ...row }}>
              <IcoTile name="share" size={150} on />
              <div style={{ flex: 1, fontSize: 40, fontWeight: 700, lineHeight: 1.26 }}>Chia sẻ cho người đang tối ưu chi phí</div>
            </Glass>
          </>
        ),
      },
      {
        a: fol, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 360, width: 1080, ...col, ...enter(f, fol, { y: 0, s: 0.4, damping: 10 }) }}>
              <div style={{ padding: "44px 90px", borderRadius: 999, ...row, gap: 24, fontFamily: FONT, fontWeight: 800, fontSize: 68, background: followed ? "rgba(255,255,255,0.08)" : `linear-gradient(160deg, ${K.accentHi}, ${K.accent})`, color: followed ? K.text : "#1A1306", border: `3px solid ${K.accent}`, boxShadow: `0 0 ${60 + 20 * Math.sin(f / 5)}px ${K.accentGlow}`, scale: String(followed ? 0.92 + 0.08 * spr(f, click, 10, 170) : 1) }}>
                <Ico name={followed ? "bell" : "user"} size={74} color={followed ? K.accentHi : "#1A1306"} />{followed ? "Đã theo dõi" : "Theo dõi"}
              </div>
            </div>
            <Cursor at={click - 16} click={click} from={[860, 1250]} to={[600, 480]} />
            <KWords at={q("xem thêm", 0, -2)} y={720} size={74} text={"Xem thêm\nhướng dẫn thực tế"} hot={["thực", "tế"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const GOLD_SCENES = [G0, G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11];
