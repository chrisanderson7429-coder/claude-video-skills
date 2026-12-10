// Video "Để Claude tự soi đối thủ mỗi sáng" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (12/2026): Claude in Chrome là tiện ích Chrome chính thức của Anthropic, cho các gói trả phí;
// shortcut có thể hẹn giờ chạy (một lần / hằng ngày / hằng tuần…) bằng biểu tượng đồng hồ trên panel — chỉ chạy khi máy bật và Chrome đang mở.
// Trang Facebook, số lượt xem, câu hook và bản tóm tắt trong video là minh hoạ (không phải dữ liệu thật của trang nào).
import React from "react";
import { useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Cursor, Glass, Ico, IcoTile, In, Tick, TitleCard, Typed, Wire, enter, lerp } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);
const Tile: React.FC<{ n: string; size: number; bg: string; color?: string; glow?: boolean }> = ({ n, size, bg, color = "#FFF", glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 60px ${K.accentGlow}, 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n={n} size={size * 0.6} color={color} />
  </div>
);
const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => <Tile n="claude" size={size} bg="#D97757" glow={glow} />;
const ChromeTile: React.FC<{ size: number }> = ({ size }) => <Tile n="googlechrome" size={size} bg="#F5F1EA" color="#1A73E8" />;
const FbTile: React.FC<{ size: number }> = ({ size }) => <Tile n="facebook" size={size} bg="#0866FF" />;

const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.6, damping: 11 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};

/** Tên trang đối thủ (minh hoạ). */
const PAGES = ["Shop Mỹ Phẩm A", "Thời Trang B", "Cafe C", "Spa D", "Gym E", "Nội Thất F", "Bánh G", "Giày H", "Du Lịch I", "Học Tiếng Anh K", "Thú Cưng L", "Đồ Gia Dụng M", "Nước Hoa N", "Mẹ & Bé O", "Trà Sữa P", "Phụ Kiện Q", "Đồng Hồ R", "Skincare S", "Decor T", "Sách U"];
const HUES = ["#E8963A", "#4D7CF0", "#3FB27F", "#D9577A", "#8E6CF0", "#D4A843"];

const PageRow: React.FC<{ i: number; w: number; size?: number; on?: boolean; tick?: number }> = ({ i, w, size = 30, on, tick }) => (
  <div style={{ ...row, gap: 14, width: w, boxSizing: "border-box", padding: `${size * 0.32}px ${size * 0.5}px`, borderRadius: size * 0.5, background: on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.06)", border: `2px solid ${on ? K.accent : K.line}` }}>
    <div style={{ width: size * 1.3, height: size * 1.3, borderRadius: 99, background: HUES[i % HUES.length], display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: size * 0.6, color: "#FFF" }}>{PAGES[i][PAGES[i].length - 1]}</div>
    <div style={{ flex: 1, fontFamily: FONT, fontWeight: 700, fontSize: size, color: K.text, whiteSpace: "nowrap" }}>{PAGES[i]}</div>
    {tick !== undefined && <Tick at={tick} size={size * 1.2} color={K.ok} />}
  </div>
);

const Phone: React.FC<{ w: number; children: React.ReactNode; glow?: boolean }> = ({ w, children, glow }) => (
  <div style={{ width: w, height: w * 1.95, borderRadius: w * 0.14, padding: w * 0.035, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${K.accent}`, boxShadow: `0 40px 90px rgba(0,0,0,0.6)${glow ? `, 0 0 60px ${K.accentGlow}` : ""}` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.11, overflow: "hidden", background: "#16181C" }}>{children}</div>
  </div>
);

/** Bài đăng Facebook giả lập (minh hoạ). */
const FbPost: React.FC<{ i: number; w: number; views?: string; hot?: boolean }> = ({ i, w, views, hot }) => (
  <div style={{ width: w, borderRadius: 18, background: "#23262B", border: `2px solid ${hot ? K.accent : "rgba(255,255,255,0.08)"}`, padding: 14, boxSizing: "border-box", boxShadow: hot ? `0 0 30px ${K.accentGlow}` : undefined }}>
    <div style={{ ...row, gap: 10 }}>
      <div style={{ width: 40, height: 40, borderRadius: 99, background: HUES[i % HUES.length] }} />
      <div><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, color: "#E4E6EB" }}>{PAGES[i]}</div><div style={{ height: 8, width: 80, borderRadius: 4, background: "rgba(255,255,255,0.18)", marginTop: 6 }} /></div>
    </div>
    <div style={{ marginTop: 12, height: w * 0.55, borderRadius: 12, background: `linear-gradient(135deg, ${HUES[i % HUES.length]}55, #111)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <Ico name="play" size={w * 0.16} color="rgba(255,255,255,0.85)" />
      {views && <div style={{ position: "absolute", left: 10, bottom: 10, padding: "4px 10px", borderRadius: 8, background: hot ? K.accent : "rgba(0,0,0,0.6)", fontFamily: MONO, fontWeight: 800, fontSize: 20, color: hot ? "#1A1306" : "#FFF" }}>▶ {views}</div>}
    </div>
  </div>
);

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const R0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const lf = q("lướt Facebook?"), bc = q("Bạn có", 0, -3), gv = q("giao việc"), cl = q("Claude,"), b3 = q("3 bước.");
  const scroll = (f * 22) % 380;
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={0} x={0} y={110} w={1080} s={0.6}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}><Ico name="calendar" size={56} color={K.accentHi} />06:30 · Mỗi sáng</div></In>
            <div style={{ position: "absolute", left: 300, top: 220, ...enter(f, 0, { s: 0.8, y: 60 }) }}>
              <Phone w={480}>
                <div style={{ ...row, gap: 10, padding: "16px 18px", background: "#1C1E22" }}><FbTile size={44} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "#E4E6EB" }}>facebook</span></div>
                <div style={{ position: "absolute", left: 16, right: 16, top: 90 - scroll, display: "flex", flexDirection: "column", gap: 14 }}>
                  {Array.from({ length: 8 }).map((_, i) => <FbPost key={i} i={i} w={412} />)}
                </div>
              </Phone>
            </div>
            <div style={{ position: "absolute", left: 650, top: 760 + Math.sin(f / 3) * 90, fontSize: 90, opacity: f >= 8 ? 1 : 0 }}>👆</div>
            <PunchText at={lf - 8} y={1180} text="Lướt mãi không hết…" size={60} />
          </>
        ),
      },
      {
        a: bc, t: "zoom", el: (
          <>
            <In at={bc} x={0} y={150} w={1080}><div style={{ ...row, justifyContent: "center", gap: 26 }}><FbTile size={130} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: K.accentHi }}>→</span><ClaudeTile size={150} glow={f >= cl} /></div></In>
            <PunchText at={gv} y={380} text="Giao cho Claude" size={100} gold />
            {[0, 1, 2].map((k) => (
              <Glass key={k} at={b3 - 6 + k * 3} x={90 + k * 310} y={620} w={280} h={300} on={b3 + k * 3} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 110, lineHeight: 1, color: K.accentHi }}>{k + 1}</div>
                <Ico name={["download", "file", "calendar"][k]} size={60} color={K.accentHi} />
              </Glass>
            ))}
            <In at={b3} x={0} y={970} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={110} style={{ whiteSpace: "nowrap" }}>Chỉ 3 bước</GradNum></div></In>
            <Burst at={b3 + 4} x={540} y={770} r={460} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Cài Claude in Chrome ═════════════ */
export const R1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const dl = q("Đây là", 0, -3), tm = q("tự mở"), td = q("trình duyệt"), tc = q("thay cho");
  const tabs = [0, 1, 2, 3];
  const active = Math.max(0, Math.min(3, Math.floor((f - tm) / 8)));
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="Claude in Chrome" repo="Tiện ích Chrome của Anthropic" plain logo={<ChromeTile size={110} />} /> },
      {
        a: dl, t: "whipL", el: (
          <>
            <div style={{ position: "absolute", left: 60, top: 200, width: 960, height: 760, borderRadius: 26, overflow: "hidden", background: "#121010", border: "2px solid rgba(255,255,255,0.14)", boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 60px rgba(212,168,67,0.18)`, ...enter(f, dl, { s: 0.88, y: 50 }) }}>
              <div style={{ ...row, gap: 8, padding: "12px 16px 0", background: "#1A1715" }}>
                {tabs.map((t) => f >= tm + t * 8 ? (
                  <div key={t} style={{ ...row, gap: 8, padding: "10px 14px", borderRadius: "12px 12px 0 0", background: active === t ? "#26221F" : "transparent", fontFamily: FONT, fontWeight: 700, fontSize: 20, color: "#D8D1C7", whiteSpace: "nowrap", ...enter(f, tm + t * 8, { s: 0.6, y: 0 }) }}>
                    <Logo n="facebook" size={20} color="#4D8BFF" />{PAGES[t].slice(0, 12)}
                  </div>
                ) : null)}
              </div>
              <div style={{ height: 50, ...row, gap: 12, padding: "0 18px", background: "#26221F" }}>
                <Ico name="lock" size={20} color="#8F877C" /><span style={{ fontFamily: MONO, fontSize: 22, color: "#B5ADA3" }}>{f >= tm ? `facebook.com/page-${active + 1}` : "chrome://newtab"}</span>
              </div>
              <div style={{ position: "absolute", left: 0, top: 112, width: 620, bottom: 0, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
                {f >= tm ? [0, 1].map((k) => <FbPost key={`${active}-${k}`} i={active * 2 + k} w={560} />) : <div style={{ margin: "auto", ...row, gap: 14 }}><ChromeTile size={90} /></div>}
              </div>
              <div style={{ position: "absolute", right: 0, top: 112, width: 330, bottom: 0, background: "#1C1915", borderLeft: `2px solid ${K.accent}`, padding: 20, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ ...row, gap: 10, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: K.text }}><ClaudeTile size={44} />Claude</div>
                {[["Mở trang 1", tm], ["Mở trang 2", tm + 8], ["Mở trang 3", tm + 16], ["Mở trang 4", tm + 24]].map(([t, at]) => f >= (at as number) ? (
                  <div key={t as string} style={{ ...row, gap: 10, fontFamily: FONT, fontWeight: 700, fontSize: 22, color: "#D8D1C7", ...enter(f, at as number, { x: 20, y: 0 }) }}><Tick at={(at as number) + 6} size={28} color={K.ok} />{t as string}</div>
                ) : null)}
              </div>
            </div>
            {f >= dl + 4 && <Cursor at={dl + 4} click={tm} from={[900, 1200]} to={[260, 240]} />}
            <CPill at={td} y={1020} tone="glass" size={36}><span style={{ ...row, gap: 12 }}><ChromeTile size={40} />Tự mở web trên trình duyệt</span></CPill>
            <CPill at={tc} y={1120} tone="accent" size={40}>Thay cho bạn</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Danh sách đối thủ ═════════════ */
export const R2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const ds = q("danh sách", 0, -3), n20 = q("20"), dt = q("đối thủ.");
  const shown = Math.round(lerp(f, ds + 2, n20 + 10, 0, 20));
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="Danh sách" repo="Khoảng 20 trang đối thủ" plain logo={<IcoTile name="file" size={110} on />} /> },
      {
        a: ds, t: "whipL", el: (
          <>
            <In at={ds} x={0} y={140} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}><IcoTile name="file" size={80} on />doi-thu.txt</div></In>
            <div style={{ position: "absolute", left: 70, top: 290, width: 940, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} style={{ opacity: i < shown ? 1 : 0, ...(i < shown ? enter(f, ds + 2 + i * 0.9, { x: -30, y: 0, s: 0.8 }) : {}) }}><PageRow i={i} w={464} size={24} on={f >= dt} /></div>
              ))}
            </div>
            <In at={n20 - 2} x={0} y={1060} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={120} style={{ whiteSpace: "nowrap" }}>{shown} trang</GradNum></div></In>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Câu lệnh + hẹn giờ ═════════════ */
const PROMPT = ["Mở từng trang trong danh sách", "Tìm video có lượt xem gấp 3 lần bình thường", "Ghi lại câu hook và lý do hút người xem", "Gửi cho mình một bản tóm tắt"];
const PromptCard: React.FC<{ at: number; step: number; y?: number }> = ({ at, step, y = 140 }) => (
  <Glass at={at} x={70} y={y} w={940} h={300} on={at + 4} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 30, color: K.accentHi }}><Ico name="file" size={34} color={K.accentHi} />Câu lệnh · mỗi sáng</div>
    {PROMPT.map((t, i) => (
      <div key={t} style={{ ...row, gap: 12, fontSize: 28, fontWeight: 700, color: i === step ? K.text : "rgba(255,255,255,0.4)" }}>
        <span style={{ fontFamily: MONO, color: i === step ? K.accentHi : "rgba(255,255,255,0.35)", width: 28 }}>{i + 1}.</span>{t}
      </div>
    ))}
  </Glass>
);

export const R3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const hg = q("hẹn giờ", 0, -3), g7 = q("7 giờ"), mn = q("mỗi ngày.");
  const nd = q("Nội dung", 0, -3), dg = q("đơn giản."), ms = q("Mỗi sáng,"), mt = q("mở từng");
  const tn = q("Tìm những", 0, -3), g3 = q("gấp 3"), bt = q("bình thường.");
  const gl = q("Ghi lại", 0, -3), ch = q("câu hook"), hn = q("hút người");
  const cc = q("Cuối cùng", 0, -3), bt2 = q("bản tóm");
  const hour = Math.round(lerp(f, hg + 4, g7 + 2, 12, 7));
  const VIEWS = [12, 9, 15, 11, 41, 10, 13, 8];
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="Câu lệnh + hẹn giờ" repo="Dán 1 câu lệnh · hẹn giờ chạy" plain logo={<IcoTile name="calendar" size={110} on />} /> },
      {
        a: hg, t: "whipL", el: (
          <>
            <In at={hg} x={0} y={150} w={1080}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}><ClaudeTile size={80} />Hẹn giờ chạy</div></In>
            <Glass at={hg + 2} x={190} y={330} w={700} h={420} on={g7} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 170, lineHeight: 1, color: f >= g7 ? K.accentHi : K.text }}>{String(hour).padStart(2, "0")}:00</div>
              <div style={{ ...row, gap: 14 }}>
                {["Một lần", "Hằng ngày", "Hằng tuần"].map((t) => <Pill key={t} tone={t === "Hằng ngày" && f >= mn ? "accent" : "glass"} size={30}>{t}</Pill>)}
              </div>
            </Glass>
            <CPill at={mn} y={820} tone="accent" size={40}>⏰ 7 giờ sáng mỗi ngày</CPill>
            <Burst at={g7 + 2} x={540} y={480} r={380} />
          </>
        ),
      },
      {
        a: nd, t: "zoom", el: (
          <>
            <PromptCard at={nd + 1} step={f >= ms ? 0 : -1} />
            {f < ms && <CPill at={dg - 2} y={520} tone="glass" size={36}>Rất đơn giản</CPill>}
            <div style={{ position: "absolute", left: 120, top: 500, display: "flex", flexDirection: "column", gap: 14 }}>
              {[0, 1, 2, 3, 4].map((i) => f >= mt - 4 + i * 4 ? <div key={i} style={{ ...enter(f, mt - 4 + i * 4, { x: -40, y: 0 }) }}><PageRow i={i} w={840} size={30} on={f >= mt + i * 4 + 4} tick={mt + i * 4 + 4} /></div> : null)}
            </div>
            {f >= mt && <Cursor at={mt} click={mt + 20} from={[900, 600]} to={[300, 560 + Math.min(4, Math.floor((f - mt) / 4)) * 84]} />}
          </>
        ),
      },
      {
        a: tn, t: "whipL", el: (
          <>
            <PromptCard at={tn + 1} step={1} />
            <div style={{ position: "absolute", left: 110, top: 500, width: 860, height: 460 }}>
              {VIEWS.map((v, i) => {
                const h = lerp(f, tn + 2 + i * 2, tn + 12 + i * 2, 0, v * 9);
                const hot = v > 30 && f >= g3;
                return (
                  <div key={i} style={{ position: "absolute", left: i * 106, bottom: 40, width: 80, height: h, borderRadius: 12, background: hot ? `linear-gradient(180deg, ${K.accentHi}, ${K.accent})` : "rgba(255,255,255,0.18)", boxShadow: hot ? `0 0 40px ${K.accentGlow}` : undefined }}>
                    <div style={{ position: "absolute", top: -40, width: "100%", textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 24, color: hot ? K.accentHi : K.muted }}>{v}K</div>
                  </div>
                );
              })}
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 40 + 11 * 9, height: 0, borderTop: `3px dashed ${f >= bt - 6 ? K.accentHi : "rgba(255,255,255,0.3)"}`, opacity: f >= tn + 14 ? 1 : 0 }}>
                <span style={{ position: "absolute", right: 0, top: 112, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: K.muted }}>mức bình thường ~11K</span>
              </div>
            </div>
            <Stamp at={g3} x={540} y={1140} text="GẤP 3 LẦN" size={90} rot={-6} tone="accent" />
            <Burst at={g3} x={530} y={700} r={320} />
          </>
        ),
      },
      {
        a: gl, t: "zoom", el: (
          <>
            <PromptCard at={gl + 1} step={2} />
            <div style={{ position: "absolute", left: 90, top: 500, ...enter(f, gl + 2, { s: 0.6, x: -60, y: 0 }) }}><FbPost i={4} w={340} views="41K" hot /></div>
            <Glass at={ch - 4} x={470} y={500} w={520} h={190} on={ch} style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.35 }}>
              <div style={{ fontFamily: MONO, fontSize: 22, color: K.accentHi }}>CÂU HOOK</div>
              <Typed at={ch} text="“3 lỗi khiến da bạn xuống sắc mỗi sáng”" cps={1.8} />
            </Glass>
            <Glass at={hn - 4} x={470} y={720} w={520} h={220} on={hn} style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.4 }}>
              <div style={{ fontFamily: MONO, fontSize: 22, color: K.accentHi }}>VÌ SAO HÚT</div>
              <div>• Nêu đúng nỗi đau</div><div>• Con số cụ thể</div><div>• Mở đầu dưới 2 giây</div>
            </Glass>
          </>
        ),
      },
      {
        a: cc, t: "rise", el: (
          <>
            <PromptCard at={cc + 1} step={3} />
            <Glass at={cc + 4} x={200} y={500} w={600} h={330} on={bt2} tone={f >= bt2 + 10 ? "accent" : "glass"} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 34 }}><Ico name="file" size={40} color={f >= bt2 + 10 ? "#1A1306" : K.accentHi} />Tóm tắt sáng nay</div>
              {["3 video vượt 3×", "Hook mạnh nhất: “3 lỗi…”", "Xu hướng: video trước–sau"].map((t, i) => (
                <div key={t} style={{ fontSize: 28, fontWeight: 700, opacity: f >= cc + 8 + i * 4 ? 1 : 0 }}>• {t}</div>
              ))}
            </Glass>
            {f >= bt2 + 6 && <div style={{ position: "absolute", left: 840, top: 600, ...enter(f, bt2 + 6, { s: 0.3, x: -40, y: 0 }) }}><IcoTile name="mail" size={120} on /></div>}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Thế là xong ═════════════ */
export const R4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const tx = q("xong."), dt = q("đi từng");
  const bc = q("bạn chỉ", 0, -3), tt = q("tóm tắt ngắn"), dt2 = q("điện thoại.");
  const step = Math.max(0, Math.min(5, Math.floor((f - dt + 6) / 5)));
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={tx - 4} y={130} text="Thế là xong!" size={110} gold />
            <In at={tx} x={440} y={490} s={0.3}><ClaudeTile size={200} glow /></In>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const ang = (i / 6) * Math.PI * 2 - Math.PI / 2;
              const x = 540 + Math.cos(ang) * 320, y = 590 + Math.sin(ang) * 320;
              const done = f >= dt - 6 + i * 5;
              return (
                <React.Fragment key={i}>
                  {done && <Wire at={dt - 6 + i * 5} d={`M540 590 L${x} ${y}`} dur={5} dots={1} />}
                  <div style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 30, background: done ? "rgba(212,168,67,0.2)" : "rgba(255,255,255,0.06)", border: `2px solid ${done ? K.accent : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", ...enter(f, tx + i, { s: 0.4, y: 0 }) }}>
                    <Logo n="facebook" size={56} color={done ? "#4D8BFF" : "rgba(255,255,255,0.4)"} />
                  </div>
                </React.Fragment>
              );
            })}
            <In at={dt} x={0} y={1010} w={1080}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}>Claude tự đi từng trang <span style={{ color: K.accentHi }}>{step}/6</span></div></In>
          </>
        ),
      },
      {
        a: bc, t: "rise", el: (
          <>
            <div style={{ position: "absolute", left: 330, top: 140, ...enter(f, bc, { s: 0.8, y: 80 }) }}>
              <Phone w={420} glow={f >= dt2}>
                <div style={{ padding: "30px 20px", textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: "#FFF" }}>07:02</div>
                {f >= bc + 4 && (
                  <div style={{ margin: "0 16px", padding: 18, borderRadius: 22, background: "rgba(245,241,234,0.95)", color: "#111", ...enter(f, bc + 4, { y: -40, s: 0.9 }) }}>
                    <div style={{ ...row, gap: 10, fontFamily: FONT, fontWeight: 800, fontSize: 22 }}><ClaudeTile size={36} />Claude · Tóm tắt sáng nay</div>
                    <div style={{ marginTop: 10, fontFamily: FONT, fontWeight: 600, fontSize: 20, lineHeight: 1.4, opacity: f >= tt ? 1 : 0.0 }}>3 video vượt 3× · Hook mạnh nhất: “3 lỗi khiến da…” · Nên thử: video trước–sau</div>
                  </div>
                )}
              </Phone>
            </div>
            <CPill at={tt} y={1000} tone="accent" size={40}>Đọc 1 phút là xong</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Báo cáo tuần ═════════════ */
export const R5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const mt = q("Mỗi tuần,"), nc = q("nhờ Claude");
  const gl = q("gom lại", 0, -3), vt = q("video thắng,"), dl = q("đang lên,");
  const db = q("để biết", 0, -3), tk = q("trước khi"), kl = q("kịp làm.");
  const DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const TREND: [string, number][] = [["Video trước–sau", 92], ["Hỏi đáp nhanh", 64], ["Unbox", 38]];
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={140} text="Chưa dừng ở đó" size={96} gold />
            <div style={{ position: "absolute", left: 70, top: 330, width: 940, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12 }}>
              {DAYS.map((d, i) => (
                <div key={d} style={{ height: 220, borderRadius: 18, background: f >= mt + i * 2 ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.05)", border: `2px solid ${f >= mt + i * 2 ? K.accent : K.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: K.text }}>{d}</div>
                  {f >= mt + i * 2 && <div style={{ ...enter(f, mt + i * 2, { s: 0.3, y: 0 }) }}><Ico name="file" size={44} color={K.accentHi} /></div>}
                </div>
              ))}
            </div>
            <Wire at={nc} d="M540 570 V 700" dur={8} dots={2} />
            <In at={nc} x={0} y={720} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 18 }}><ClaudeTile size={110} glow /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}>Báo cáo tuần</span></div></In>
          </>
        ),
      },
      {
        a: gl, t: "whipL", el: (
          <>
            <In at={gl} x={0} y={140} w={1080}><div style={{ ...row, justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: 54, color: K.text }}><IcoTile name="star" size={76} on />Video thắng tuần này</div></In>
            <div style={{ position: "absolute", left: 0, top: 290, width: 1080, ...row, justifyContent: "center", gap: 18 }}>
              {[4, 7, 11].map((pi, i) => <div key={pi} style={{ ...enter(f, gl + 2 + i * 3, { s: 0.4, y: 40 }) }}><FbPost i={pi} w={290} views={["41K", "36K", "52K"][i]} hot={f >= vt} /></div>)}
            </div>
            <Glass at={dl - 8} x={90} y={720} w={900} h={360} on={dl} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 34 }}><Ico name="chart" size={40} color={K.accentHi} />Kiểu nội dung đang lên</div>
              {TREND.map(([t, v], i) => (
                <div key={t} style={{ ...row, gap: 16 }}>
                  <div style={{ width: 280, fontWeight: 700, fontSize: 28 }}>{t}</div>
                  <div style={{ flex: 1, height: 34, borderRadius: 17, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}><div style={{ width: `${lerp(f, dl - 4 + i * 3, dl + 10 + i * 3, 0, v)}%`, height: "100%", borderRadius: 17, background: i === 0 ? `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` : "rgba(255,255,255,0.3)" }} /></div>
                  <div style={{ fontFamily: MONO, fontSize: 30, color: i === 0 ? K.accentHi : K.muted, width: 40 }}>{i === 0 ? "▲" : ""}</div>
                </div>
              ))}
            </Glass>
          </>
        ),
      },
      {
        a: db, t: "zoom", el: (
          <>
            <PunchText at={db + 2} y={150} text="Đi trước 1 bước" size={100} gold />
            {[["Bạn", 0, K.accentHi], ["Đối thủ", 1, "rgba(255,255,255,0.5)"]].map(([t, i, c]) => {
              const k = i as number;
              const p = lerp(f, tk - 6, kl, 0, k === 0 ? 0.92 : 0.5);
              return (
                <div key={t as string} style={{ position: "absolute", left: 90, top: 420 + k * 220, width: 900 }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: c as string, marginBottom: 14 }}>{t as string}</div>
                  <div style={{ height: 24, borderRadius: 12, background: "rgba(255,255,255,0.06)" }}>
                    <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 12, background: k === 0 ? `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` : "rgba(255,255,255,0.3)" }} />
                  </div>
                  <div style={{ position: "absolute", left: p * 900 - 40, top: 40, ...row }}>{k === 0 ? <ClaudeTile size={70} glow /> : <div style={{ width: 70, height: 70, borderRadius: 99, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="user" size={40} color="#FFF" /></div>}</div>
                </div>
              );
            })}
            <Stamp at={kl - 4} x={540} y={1050} text="NHANH HƠN" size={96} rot={-6} tone="accent" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Kêu gọi ═════════════ */
export const R6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const lv = q("lưu video"), ml = q("mai làm");
  const bd = q("Bạn đang", 0, -3), bl = q("Bình luận"), mb = q("mình biết.");
  const fo = q("Follow", 0, -3), me = q("mẹo");
  const cs = q("và chia", 0, -3), mk = q("marketing.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={2} x={390} y={260} s={0.3}><IcoTile name="book" size={300} on={f >= lv} /></In>
            <Cursor at={4} click={lv + 4} from={[900, 1100]} to={[560, 420]} />
            <Burst at={lv + 6} x={540} y={410} r={400} />
            <PunchText at={lv + 2} y={640} text="Lưu video lại!" size={110} gold />
            <CPill at={ml - 2} y={860} tone="accent" size={40}>📅 Mai làm thử ngay</CPill>
          </>
        ),
      },
      {
        a: bd, t: "whipL", el: (
          <>
            <PunchText at={bd + 2} y={150} text="Bạn đang làm cách nào?" size={62} gold />
            {[["Lướt tay mỗi ngày", "phone"], ["Công cụ trả phí", "coin"], ["Để Claude làm", "star"]].map(([t, ic], i) => (
              <div key={t} style={{ position: "absolute", left: 140, top: 340 + i * 150, ...enter(f, bd + 4 + i * 3, { x: -60, y: 0 }) }}>
                <div style={{ ...row, gap: 20, width: 800, boxSizing: "border-box", padding: "18px 26px", borderRadius: 24, background: i === 2 && f >= mb ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${i === 2 && f >= mb ? K.accent : K.line}` }}>
                  <IcoTile name={ic} size={70} on={i === 2 && f >= mb} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>{t}</span>
                </div>
              </div>
            ))}
            <Glass at={bl - 4} x={190} y={830} w={700} h={150} on={mb} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={60} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 46 }}>Bình luận cho mình biết</span></Glass>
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
            <Burst at={fo + 16} x={540} y={560} r={400} n={24} />
            <CPill at={me - 2} y={760} tone="glass" size={36}>💡 Mẹo dùng AI làm nội dung</CPill>
          </>
        ),
      },
      {
        a: cs, t: "whipL", el: (
          <>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={120} gold />
            <In at={cs + 4} x={190} y={440} s={0.4}><IcoTile name="share" size={200} on /></In>
            <Wire at={cs + 10} d="M400 540 C 520 540, 600 560, 680 560" dur={10} dots={3} />
            <In at={cs + 14} x={690} y={440} s={0.4}><div style={{ width: 200, height: 200, borderRadius: 999, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="chart" size={110} color={K.accentHi} /></div></In>
            <CPill at={mk - 12} y={760} tone="ok" size={38}>Cho người bạn đang làm marketing</CPill>
            <In at={mk + 4} x={0} y={880} w={1080}><div style={{ ...row, justifyContent: "center", gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.muted }}><ChromeTile size={44} />Claude in Chrome · hẹn giờ mỗi sáng</div></In>
          </>
        ),
      },
    ]} />
  );
};

export const RIVAL3_SCENES = [R0, R1, R2, R3, R4, R5, R6];
