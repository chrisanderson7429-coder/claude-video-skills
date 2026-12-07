// Video "5 công cụ mã nguồn mở thay phần mềm trả phí" — motion graphics vàng gold, dựng kiểu "hành động".
// Nguồn đã kiểm (README + LICENSE từng repo, 12/2026):
//  upscayl/upscayl (AGPL-3.0, AI làm nét ảnh, chạy trên máy) · AppFlowy-IO/AppFlowy (AGPL-3.0, "Open Source Alternative To Notion")
//  localsend/localsend (Apache-2.0, mạng nội bộ, không cần internet, Windows/macOS/Linux/Android/iOS)
//  webadderallorg/Recordly (AGPL-3.0, quay màn hình + auto-zoom, webcam, timeline) · harry0703/MoneyPrinterTurbo (MIT).
// Ảnh/video thật: icon từng app, ảnh trước/sau của Upscayl, ảnh giao diện AppFlowy, ảnh store LocalSend, GIF demo Recordly, WebUI MoneyPrinterTurbo.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Kicker, Tick, TitleCard, Typed, Wire, XMark, enter, lerp, spr } from "../../components/motion/kit";
import { BrandTile, GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, Glitch, PunchText, Shake, Stamp, WipeCompare } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `freetools/media/${f}`;

const TOOLS: { img: string; name: string; vs: string }[] = [
  { img: "up_icon.png", name: "Upscayl", vs: "Làm nét ảnh" },
  { img: "af_logo.png", name: "AppFlowy", vs: "Notion" },
  { img: "ls_logo.png", name: "LocalSend", vs: "AirDrop" },
  { img: "rc_logo.png", name: "Recordly", vs: "Screen Studio" },
  { img: "mp_icon.png", name: "MoneyPrinterTurbo", vs: "Video ngắn" },
];
const AppIcon: React.FC<{ k: number; size: number }> = ({ k, size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.24, overflow: "hidden", background: "#FFFFFF", boxShadow: `0 20px 50px rgba(0,0,0,0.55), 0 0 0 3px ${K.accent}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile(M(TOOLS[k].img))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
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

const Chip: React.FC<{ ic?: string; logo?: string; t: string; on?: boolean; warn?: boolean; size?: number; w?: number }> = ({ ic, logo, t, on, warn, size = 38, w }) => (
  <div style={{ ...row, gap: 16, width: w, boxSizing: "border-box", padding: `${size * 0.4}px ${size * 0.6}px`, borderRadius: size * 0.7, whiteSpace: "nowrap", background: warn ? "rgba(255,77,77,0.14)" : on ? "rgba(212,168,67,0.16)" : "rgba(255,255,255,0.07)", border: `2px solid ${warn ? K.warn : on ? K.accent : K.line}`, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, boxShadow: on ? `0 0 34px ${K.accentGlow}` : "0 16px 40px rgba(0,0,0,0.45)" }}>
    {logo ? <svg width={size * 1.15} height={size * 1.15} viewBox="0 0 24 24"><path d={LOGO_PATHS[logo]} fill={on ? K.accentHi : K.text} /></svg> : ic ? <Ico name={ic} size={size * 1.2} color={warn ? "#FFB3B3" : on ? K.accentHi : K.muted} /> : null}
    {t}
  </div>
);

/** Thẻ hoá đơn thuê bao (vẽ riêng, giá chỉ để minh hoạ). */
const Bill: React.FC<{ t: string; price: string; hot?: boolean }> = ({ t, price, hot }) => (
  <div style={{ ...row, gap: 18, width: 640, whiteSpace: "nowrap", boxSizing: "border-box", padding: "22px 28px", borderRadius: 24, background: hot ? "rgba(255,77,77,0.14)" : "rgba(255,255,255,0.07)", border: `2px solid ${hot ? K.warn : K.line}`, fontFamily: FONT, color: K.text, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
    <Ico name="calendar" size={46} color={hot ? "#FFB3B3" : K.accentHi} />
    <span style={{ fontWeight: 800, fontSize: 36, flex: 1 }}>{t}</span>
    <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#FF9A9A" }}>{price}</span>
  </div>
);

/** Khung điện thoại chứa ảnh hoặc nội dung tự do. */
const Phone: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <div style={{ width: w, height: w * 1.95, borderRadius: w * 0.14, padding: w * 0.035, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${K.accent}`, boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 50px ${K.accentGlow}` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.11, overflow: "hidden", background: "#151311" }}>{children}</div>
  </div>
);

/** Laptop đơn giản (vẽ bằng CSS). */
const Laptop: React.FC<{ w: number; children?: React.ReactNode; glow?: boolean }> = ({ w, children, glow }) => (
  <div style={{ width: w }}>
    <div style={{ position: "relative", width: w, height: w * 0.62, borderRadius: 22, padding: 14, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${glow ? K.accent : K.line}`, boxShadow: glow ? `0 0 50px ${K.accentGlow}` : "0 30px 70px rgba(0,0,0,0.55)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 10, overflow: "hidden", background: "#1A1715" }}>{children}</div>
    </div>
    <div style={{ width: w * 1.12, marginLeft: -w * 0.06, height: 22, borderRadius: "0 0 18px 18px", background: "linear-gradient(180deg, #3A342D, #1E1A16)" }} />
  </div>
);

const toolTitle = (k: number) => <AppIcon k={k} size={110} />;

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const F0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const mp = q("miễn phí"), yh = q("y hệt?");
  const hn = q("Hôm nay", 0, -3), nc = q("năm công cụ"), gh = q("GitHub,"), tp = q("trả phí đắt đỏ.");
  const BILLS: [string, string][] = [["Phần mềm ảnh", "$9.99"], ["Ghi chú", "$10"], ["Quay màn hình", "$9"], ["Dựng video", "$15"]];
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={mp} amp={20} dur={14}>
            <PunchText at={2} y={170} text="Trả tiền" size={130} gold />
            {BILLS.map(([t, p], k) => (
              <div key={t} style={{ position: "absolute", left: 210 + (k % 2) * 20, top: 400 + k * 130, rotate: `${(k % 2 ? 2 : -2) * (1 - spr(f, 6 + k * 5, 12))}deg`, ...enter(f, 6 + k * 5, { y: -60, s: 0.7, damping: 11 }) }}>
                <Bill t={t} price={`${p}/th`} hot={f >= mp} />
              </div>
            ))}
            <In at={mp - 6} x={0} y={960} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={110}>Miễn phí?</GradNum></div></In>
            <Burst at={mp} x={540} y={1030} r={400} />
            {[0, 1, 2, 3].map((k) => <XMark key={k} at={yh + k * 3} x={240 + (k % 2) * 20} y={410 + k * 130} size={90} />)}
          </Shake>
        ),
      },
      {
        a: hn, t: "whipL", el: (
          <>
            <In at={hn} x={0} y={170} w={1080} s={0.5}><div style={{ display: "flex", justifyContent: "center" }}><BrandTile path={LOGO_PATHS.github} size={170} bg="#F5F1EA" color="#0C0A07" /></div></In>
            <In at={hn + 3} x={0} y={380} w={1080} s={2.2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={140}>{f >= nc ? "5 công cụ" : "Hôm nay"}</GradNum></div></In>
            <Burst at={nc} x={540} y={460} r={380} />
            {TOOLS.map((t, k) => (
              <In key={t.name} at={hn + 6 + k * 3} x={60 + k * 196} y={640} s={0.3}>
                <div style={{ width: 176, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <AppIcon k={k} size={150} />
                  <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 22, color: K.text, whiteSpace: "nowrap" }}>{t.name === "MoneyPrinterTurbo" ? "MoneyPrinter" : t.name}</span>
                </div>
              </In>
            ))}
            <CPill at={gh - 4} y={900} tone="accent" size={34}>Mã nguồn mở trên GitHub</CPill>
            <Glass at={tp - 8} x={190} y={1030} w={700} h={150} tone="warn" style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="coin" size={60} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 44 }}>Dịch vụ trả phí</span></Glass>
            <XMark at={tp + 2} x={210} y={1045} size={120} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Upscayl ═════════════ */
export const F1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const ba = q("Bạn có", 0, -3), bm = q("bị mờ"), cl = q("chất lượng");
  const cc = q("Chỉ cần", 0, -3), ke = q("kéo ảnh"), ln = q("làm nét"), tm = q("trên máy");
  const kc = q("Không cần", 0, -3), gt = q("gói tháng,"), tl = q("tải ảnh"), nl = q("người lạ.");
  const drag = spr(f, ke, 16, 90);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="Upscayl" repo="github.com/upscayl/upscayl" logo={toolTitle(0)} /> },
      {
        a: ba, t: "whipL", el: (
          <Shake at={bm} amp={14}>
            <div style={{ position: "absolute", left: 140, top: 200, width: 800, height: 800, borderRadius: 28, overflow: "hidden", border: "3px solid rgba(255,255,255,0.25)", rotate: `${-3 + 3 * spr(f, ba, 12)}deg`, ...enter(f, ba, { s: 0.8, y: 40 }) }}>
              <Img src={staticFile(M("up_before.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `sepia(${f >= ba ? 0.35 : 0}) blur(${f >= bm ? 3 : 1}px)` }} />
            </div>
            <Stamp at={bm} x={540} y={600} text="MỜ" size={130} rot={-8} />
            <CPill at={cl} y={1060} tone="warn" size={38}>Ảnh cũ · chất lượng thấp</CPill>
          </Shake>
        ),
      },
      {
        a: cc, t: "zoom", el: (
          <>
            <In at={cc} x={0} y={160} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><AppIcon k={0} size={80} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 46, color: K.text }}>Kéo ảnh vào Upscayl</span></div></In>
            {f < ln ? (
              <>
                <div style={{ position: "absolute", left: 180, top: 330, width: 720, height: 720, borderRadius: 30, border: `4px dashed ${f >= ke + 10 ? K.accent : K.line}`, background: f >= ke + 10 ? "rgba(212,168,67,0.1)" : "rgba(255,255,255,0.03)", display: "flex", alignItems: "center", justifyContent: "center", ...enter(f, cc + 2, { s: 0.85 }) }}>
                  <Ico name="download" size={120} color={K.accentHi} />
                </div>
                <div style={{ position: "absolute", left: 760 - 520 * drag, top: 1120 - 720 * drag, width: 400 + 200 * drag, height: 400 + 200 * drag, borderRadius: 20, overflow: "hidden", border: "3px solid #FFF", rotate: `${8 * (1 - drag)}deg`, opacity: f >= ke - 6 ? 1 : 0, boxShadow: "0 30px 70px rgba(0,0,0,0.6)" }}>
                  <Img src={staticFile(M("up_before.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(3px)" }} />
                </div>
                <Cursor at={ke - 6} click={ke} from={[900, 1250]} to={[860, 1180]} />
              </>
            ) : (
              <WipeCompare at={ln} before={M("up_before.jpg")} after={M("up_after.jpg")} x={180} y={330} w={720} h={720} from={ln} to={ln + 22} />
            )}
            <Burst at={ln + 22} x={540} y={690} r={420} />
            <In at={tm} x={0} y={1110} w={1080}><div style={{ ...row, justifyContent: "center", gap: 16 }}><Ico name="monitor" size={50} color={K.accentHi} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>Xử lý ngay trên máy bạn</span></div></In>
          </>
        ),
      },
      {
        a: kc, t: "zoom", el: (
          <Shake at={nl} amp={14}>
            <Glass at={kc} x={160} y={190} w={760} h={170} tone="warn" style={{ ...row, justifyContent: "center", gap: 20 }}><Ico name="calendar" size={60} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 48 }}>Gói tháng</span></Glass>
            <XMark at={gt} x={190} y={210} size={130} />
            {/* ảnh bay lên máy chủ lạ → bị chặn */}
            <In at={kc + 4} x={140} y={520} s={0.5}><Laptop w={340} glow><Img src={staticFile(M("up_after.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Laptop></In>
            <Wire at={tl} d="M500 640 C 620 560, 700 560, 760 600" dur={10} dots={2} color={K.warn} />
            <In at={tl + 4} x={760} y={500} s={0.5}><IcoTile name="server" size={180} color="#FFB3B3" /></In>
            <In at={tl + 10} x={730} y={700} w={240}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 28, color: K.muted }}>Máy chủ người lạ</div></In>
            <XMark at={nl - 4} x={780} y={520} size={140} />
            <CPill at={nl + 2} y={980} tone="ok" size={40}>✓ Ảnh ở lại máy của bạn</CPill>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · AppFlowy ═════════════ */
export const F2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const bt = q("bản thay thế", 0, -3), mp = q("miễn phí"), no = q("Notion.");
  const gc = q("Ghi chú,", 0, -3);
  const FEATS: [string, string, number][] = [["edit", "Ghi chú", gc + 3], ["layers", "Cơ sở dữ liệu", q("cơ sở")], ["target", "Dự án", q("dự án,")], ["book", "Tài liệu", q("tài liệu,")]];
  const tc = q("tất cả");
  const dl = q("Dữ liệu không", 0, -3), rk = q("rời khỏi"), kp = q("không mất");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="AppFlowy" repo="github.com/AppFlowy-IO/AppFlowy" logo={toolTitle(1)} /> },
      {
        a: bt, t: "whipL", el: (
          <>
            <In at={bt} x={110} y={330} s={0.5}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}><BrandTile path={LOGO_PATHS.notion} size={260} bg="#FFFFFF" color="#000000" /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>Notion</span></div></In>
            <In at={bt + 6} x={480} y={420} s={0.4}><Ico name="loop" size={110} color={K.accentHi} /></In>
            <In at={bt + 10} x={690} y={330} s={0.5}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}><AppIcon k={1} size={260} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>AppFlowy</span></div></In>
            <In at={mp - 4} x={0} y={790} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={120}>0đ</GradNum></div></In>
            <Burst at={mp} x={540} y={860} r={360} />
            <CPill at={no - 4} y={1010} tone="accent" size={36}>Mã nguồn mở · miễn phí</CPill>
          </>
        ),
      },
      {
        a: gc, t: "zoom", el: (
          <>
            <DarkShot src={M("af_start.png")} url="AppFlowy · desktop" ar={516 / 882} at={gc} x={90} y={170} w={900} h={580} />
            {FEATS.map(([ic, t, at], k) => (
              <In key={t} at={Math.min(at - 3, gc + 4 + k * 4)} x={110 + (k % 2) * 440} y={800 + Math.floor(k / 2) * 130} s={0.5}><Chip ic={ic} t={t} on={f >= at} size={34} w={420} /></In>
            ))}
            <CPill at={tc} y={1090} tone="ok" size={36}>Chạy ngay trên máy bạn</CPill>
          </>
        ),
      },
      {
        a: dl, t: "zoom", el: (
          <Shake at={kp} amp={12}>
            <In at={dl} x={290} y={220} s={0.5}><Laptop w={500} glow><div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="lock" size={130} color={K.accentHi} /></div></Laptop></In>
            {/* dữ liệu muốn bay ra ngoài nhưng bật lại */}
            {[0, 1, 2].map((k) => {
              const t = f - rk - k * 4;
              if (t < 0) return null;
              const out = Math.min(t, 10) * 22 - Math.max(0, t - 10) * 22;
              return <div key={k} style={{ position: "absolute", left: 520 + (k - 1) * 120, top: 360 - Math.max(0, out), opacity: t > 24 ? 0 : 1 }}><Ico name="file" size={56} color={K.accentHi} /></div>;
            })}
            <CPill at={rk} y={660} tone="ok" size={40}>Dữ liệu không rời khỏi thiết bị</CPill>
            <Glass at={kp - 6} x={190} y={800} w={700} h={160} tone="warn" style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="coin" size={60} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 44 }}>Phí hàng tháng</span></Glass>
            <XMark at={kp + 2} x={210} y={815} size={130} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · LocalSend ═════════════ */
export const F3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const lc = q("lựa chọn", 0, -3), ad = q("AirDrop,"), mp = q("miễn phí");
  const mt = q("mọi thiết bị:", 0, -3);
  const OS: [string, string, number][] = [["windows", "Windows", q("Windows,")], ["apple", "Mac", q("Mac,")], ["linux", "Linux", q("Linux,")], ["android", "Android", q("Android")], ["apple", "iOS", q("iOS.")]];
  const gf = q("Gửi file", 0, -3), tt = q("tức thì,"), ki = q("internet,"), dm = q("đám mây,"), gh = q("giới hạn");
  const fly = lerp(f, gf + 10, tt + 4, 0, 1);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={3} name="LocalSend" repo="github.com/localsend/localsend" logo={toolTitle(2)} /> },
      {
        a: lc, t: "whipL", el: (
          <>
            <Glass at={lc} x={110} y={240} w={400} h={360} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <svg width={130} height={130} viewBox="0 0 24 24"><path d={LOGO_PATHS.apple} fill={K.text} /></svg>
              <span style={{ fontWeight: 800, fontSize: 44 }}>AirDrop</span>
              <span style={{ fontSize: 26, fontWeight: 700, color: K.muted }}>chỉ trong hệ Apple</span>
            </Glass>
            <In at={lc + 4} x={505} y={380} s={0.4}><Ico name="loop" size={70} color={K.accentHi} /></In>
            <Glass at={lc + 6} x={570} y={240} w={400} h={360} on={ad} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
              <AppIcon k={2} size={150} />
              <span style={{ fontWeight: 800, fontSize: 44 }}>LocalSend</span>
              <span style={{ fontSize: 26, fontWeight: 700, color: K.accentHi }}>mọi nền tảng</span>
            </Glass>
            <In at={mp - 4} x={0} y={700} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={120}>Miễn phí</GradNum></div></In>
            <Burst at={mp} x={540} y={770} r={360} />
          </>
        ),
      },
      {
        a: mt, t: "zoom", el: (
          <>
            <In at={mt} x={0} y={170} w={1080}><div style={{ ...row, justifyContent: "center", gap: 20 }}><AppIcon k={2} size={100} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text }}>Dùng trên mọi thiết bị</span></div></In>
            {OS.map(([lg, t, at], k) => (
              <In key={t} at={Math.min(at - 4, mt + 4 + k * 3)} x={k < 3 ? 70 + k * 320 : 230 + (k - 3) * 320} y={k < 3 ? 380 : 560} s={0.4}><Chip logo={lg} t={t} on={f >= at} size={40} w={300} /></In>
            ))}
            {OS.map((_, k) => <Wire key={k} at={OS[k][2]} d={`M${k < 3 ? 220 + k * 320 : 380 + (k - 3) * 320} ${k < 3 ? 470 : 650} C 540 ${k < 3 ? 600 : 760}, 540 780, 540 860`} dur={8} dots={1} />)}
            <In at={mt + 8} x={440} y={860} s={0.5}><AppIcon k={2} size={200} /></In>
          </>
        ),
      },
      {
        a: gf, t: "whipR", el: (
          <>
            <In at={gf} x={80} y={230} s={0.6}><Laptop w={420} glow={fly >= 1}><div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="folder" size={110} color={K.accentHi} /></div></Laptop></In>
            <div style={{ position: "absolute", left: 700, top: 150, ...enter(f, gf + 4, { s: 0.7, y: 40 }) }}><Phone w={290}><Img src={staticFile(M(fly >= 1 ? "ls_shot3.jpg" : "ls_shot1.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Phone></div>
            {[0, 1, 2].map((k) => {
              const p = lerp(f, gf + 10 + k * 3, tt + k * 3, 0, 1);
              if (p <= 0 || p >= 1) return null;
              return <div key={k} style={{ position: "absolute", left: 420 + 330 * p, top: 360 - Math.sin(p * Math.PI) * 120, scale: String(1 - 0.3 * p) }}><Ico name="file" size={64} color={K.accentHi} /></div>;
            })}
            <In at={tt} x={140} y={540} dy={0} s={0.5}><Pill tone="accent" size={34}>⚡ Gần như tức thì</Pill></In>
            {([["wave", "Internet", ki], ["cloud", "Đám mây", dm]] as [string, string, number][]).map(([ic, t, at], k) => (
              <React.Fragment key={t}>
                <In at={at - 4} x={110 + k * 440} y={760} s={0.5}><Chip ic={ic} t={t} warn size={40} w={410} /></In>
                <XMark at={at + 2} x={130 + k * 440} y={755} size={100} />
              </React.Fragment>
            ))}
            <In at={gh - 4} x={0} y={920} w={1080} s={1.6} dy={0}><div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}><span style={{ color: K.accentHi, fontSize: 90 }}>∞</span> Không giới hạn dung lượng</div></In>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Recordly ═════════════ */
export const F4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const tt = q("thay thế", 0, -3), ss = q("Screen Studio,"), gia = q("có giá"), cm = q("chín mươi");
  const qm = q("Quay màn hình", 0, -3), zm = q("zoom"), kc = q("khung camera"), tl = q("timeline");
  const cl = q("Chất lượng", 0, -3), cn = q("chuyên nghiệp"), mn = q("mỗi năm.");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="Recordly" repo="github.com/webadderallorg/Recordly" logo={toolTitle(3)} /> },
      {
        a: tt, t: "whipL", el: (
          <Shake at={cm} amp={16}>
            <Glass at={tt} x={140} y={200} w={800} h={220} on={ss} style={{ ...row, gap: 26 }}>
              <IcoTile name="rec" size={140} on={f >= ss} />
              <div><div style={{ fontWeight: 800, fontSize: 54 }}>Screen Studio</div><div style={{ fontSize: 28, fontWeight: 600, color: K.muted }}>Phần mềm quay màn hình trả phí</div></div>
            </Glass>
            <In at={gia - 4} x={0} y={470} w={1080} s={2} dy={0}><div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 130, color: "#FF9A9A" }}>~$<Counter at={gia} dur={16} from={0} to={90} /></div></In>
            <Stamp at={cm + 4} x={540} y={720} text="TRẢ PHÍ" size={80} rot={-6} />
            <In at={tt + 8} x={0} y={880} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 22 }}><AppIcon k={3} size={120} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text }}>Recordly · <span style={{ color: K.accentHi }}>0đ</span></span></div></In>
          </Shake>
        ),
      },
      {
        a: qm, t: "zoom", el: (
          <>
            <DarkShot src={M(f >= tl ? "rc_f2.mp4" : "rc_f1.mp4")} video={{ from: f >= tl ? 3 : 0.5, rate: 1 }} url="Recordly · demo trong repo" ar={720 / 1280} at={qm} x={60} y={170} w={960} h={600} />
            {([["search", "Zoom mượt", zm], ["user", "Khung camera", kc], ["chart", "Timeline", tl]] as [string, string, number][]).map(([ic, t, at], k) => (
              <In key={t} at={Math.min(at - 4, qm + 6 + k * 4)} x={70 + k * 320} y={830} s={0.5}><Chip ic={ic} t={t} on={f >= at} size={32} w={300} /></In>
            ))}
            <div style={{ position: "absolute", left: 140, top: 990, width: 800, height: 260, borderRadius: 22, overflow: "hidden", border: `2px solid ${f >= tl ? K.accent : K.line}`, ...enter(f, tl - 6, { y: 40, s: 0.8 }), opacity: f < tl - 6 ? 0 : 1 }}>
              <Img src={staticFile(M("rc_f3.jpg"))} style={{ width: "100%", position: "absolute", top: -260 * 1.75 + 120 }} />
            </div>
          </>
        ),
      },
      {
        a: cl, t: "zoom", el: (
          <Shake at={mn} amp={14}>
            <PunchText at={cl + 2} y={190} text="Chuyên nghiệp" size={100} gold />
            <In at={cn} x={0} y={420} w={1080} s={0.5}><div style={{ display: "flex", justifyContent: "center" }}><AppIcon k={3} size={220} /></div></In>
            <Burst at={cn + 2} x={540} y={530} r={360} />
            <Glitch from={mn} to={mn + 18}>
              <Glass at={q("trước đây", 0, -6)} x={190} y={790} w={700} h={160} tone="warn" style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="calendar" size={56} color="#FFB3B3" /><span style={{ fontWeight: 800, fontSize: 44 }}>Trả tiền mỗi năm</span></Glass>
            </Glitch>
            <XMark at={mn + 2} x={210} y={805} size={130} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · MoneyPrinterTurbo ═════════════ */
export const F5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const bc = q("Bạn chỉ cần", 0, -3), cl = q("câu lệnh,"), tr = q("tạo ra"), re = q("Reels"), tk = q("TikTok.");
  const cs = q("Có sẵn", 0, -3), gd = q("giọng đọc,"), pd = q("phụ đề,"), kd = q("không cần dựng");
  const made = f >= tr + 6;
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={5} name="MoneyPrinterTurbo" repo="github.com/harry0703/MoneyPrinterTurbo" logo={toolTitle(4)} /> },
      {
        a: bc, t: "whipL", el: (
          <>
            <Glass at={bc} x={70} y={190} w={940} h={150} on={cl} style={{ ...row, gap: 18 }}>
              <IcoTile name="edit" size={90} on={f >= cl} />
              <span style={{ fontFamily: MONO, fontSize: 34, color: K.text }}><Typed at={bc + 4} text="5 mẹo tiết kiệm điện mùa hè" cps={2.4} /></span>
            </Glass>
            <Wire at={tr - 4} d="M540 350 V 430" dur={8} dots={2} />
            <div style={{ position: "absolute", left: 540 - 175, top: 440, ...enter(f, tr - 2, { s: 0.6, y: 40 }), opacity: f < tr - 2 ? 0 : 1 }}>
              <Phone w={350}>
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${160 + f}deg, #3B2A10, #0E1C2C)` }} />
                {made && <div style={{ position: "absolute", left: 20, right: 20, top: 120, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#FFF", textAlign: "center", lineHeight: 1.25, ...enter(f, tr + 6, { y: 20 }) }}>Mẹo 1: Tắt thiết bị chờ</div>}
                {made && <div style={{ position: "absolute", left: 30, right: 30, bottom: 120, padding: "10px 14px", borderRadius: 12, background: "rgba(0,0,0,0.65)", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: K.accentHi, textAlign: "center", ...enter(f, tr + 10, { y: 20 }) }}>phụ đề tự động…</div>}
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, height: 6, background: "rgba(255,255,255,0.25)" }}><div style={{ width: `${lerp(f, tr, tk + 20, 0, 100)}%`, height: 6, background: K.accent }} /></div>
              </Phone>
            </div>
            <In at={re - 4} x={70} y={760} s={0.4}><Chip logo="instagram" t="Reels" on={f >= re} size={36} w={250} /></In>
            <In at={tk - 4} x={760} y={760} s={0.4}><Chip logo="tiktok" t="TikTok" on={f >= tk} size={36} w={250} /></In>
            <In at={tr + 8} x={60} y={1150} w={960}><div style={{ textAlign: "center" }}><Kicker size={22} color={K.muted}>Minh họa video tạo ra</Kicker></div></In>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <DarkShot src={M("mp_webui.jpg")} url="MoneyPrinterTurbo · WebUI" ar={1776 / 2550} at={cs} x={60} y={170} w={960} h={620} looks={[{ at: cs, fx: 0.5, fy: 0.15, z: 1.2 }, { at: gd, fx: 0.62, fy: 0.25, z: 1.7 }, { at: pd, fx: 0.86, fy: 0.25, z: 1.7 }]} />
            {([["mic", "Giọng đọc", gd], ["chat", "Phụ đề", pd]] as [string, string, number][]).map(([ic, t, at], k) => (
              <In key={t} at={Math.min(at - 4, cs + 6 + k * 4)} x={110 + k * 450} y={840} s={0.5}><Chip ic={ic} t={t} on={f >= at} size={40} w={410} /></In>
            ))}
            {f >= pd + 4 && <div style={{ position: "absolute", left: 830, top: 830, ...enter(f, pd + 4, { s: 0.3, y: 0 }) }}><Tick at={pd + 4} size={90} color={K.ok} /></div>}
            <CPill at={kd} y={1000} tone="ok" size={38}>Gần như không cần dựng thêm</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Tóm lại ═════════════ */
export const F6: React.FC<SceneProps> = () => {
  const q = cues(6);
  const f = useCurrentFrame();
  const nc = q("năm công cụ,"), kp = q("không phí"), mp = q("miễn phí"), gh = q("GitHub.");
  return (
    <Beats end={9999} list={[
      {
        a: 0, t: "zoom", el: (
          <Shake at={gh} amp={14}>
            <PunchText at={2} y={170} text="Tóm lại" size={110} gold />
            {TOOLS.map((t, k) => {
              const ang = (k / 5) * Math.PI * 2 - Math.PI / 2 + f / 90;
              return <div key={t.name} style={{ position: "absolute", left: 540 + Math.cos(ang) * 300 - 75, top: 700 + Math.sin(ang) * 300 - 75, ...enter(f, nc - 4 + k * 2, { s: 0.3, y: 0 }) }}><AppIcon k={k} size={150} /></div>;
            })}
            <In at={nc} x={0} y={650} w={1080} s={2} dy={0}><div style={{ textAlign: "center" }}><GradNum size={110}>5</GradNum></div></In>
            <In at={kp - 2} x={0} y={1040} w={1080} s={0.5}><div style={{ display: "flex", justifyContent: "center", gap: 16 }}><Pill tone="ok" size={32}>0đ đăng ký</Pill>{f >= mp && <Pill tone="accent" size={32}>Miễn phí</Pill>}</div></In>
            <In at={gh - 4} x={0} y={1150} w={1080} s={0.5}><div style={{ ...row, justifyContent: "center", gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}><GithubMark size={50} color={K.text} />trên GitHub</div></In>
            <Burst at={gh} x={540} y={700} r={460} n={24} />
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const F7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const fl = q("follow kênh"), mo = q("mẹo công nghệ");
  const bl = q("Bình luận", 0, -3), ct = q("công cụ nào"), dt = q("đầu tiên,");
  const cs = q("chia sẻ", 0, -3), tt = q("trả tiền");
  const pick = f >= dt ? 3 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={200} text="Hữu ích?" size={110} gold />
            <Glass at={fl - 8} x={240} y={480} w={600} h={160} tone={f >= fl + 14 ? "accent" : "glass"} style={{ ...row, justifyContent: "center", gap: 18 }}>
              <Ico name="bell" size={58} color={f >= fl + 14 ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 54 }}>{f >= fl + 14 ? "Đã follow" : "Follow kênh"}</span>
            </Glass>
            <Cursor at={fl - 6} click={fl + 14} from={[900, 1250]} to={[640, 580]} />
            <Burst at={fl + 16} x={540} y={560} r={400} n={24} />
            <CPill at={mo} y={760} tone="glass" size={36}>💡 Mẹo công nghệ mỗi ngày</CPill>
          </>
        ),
      },
      {
        a: bl, t: "whipL", el: (
          <>
            <Glass at={bl} x={90} y={190} w={900} h={170} on={bl + 4} style={{ ...row, gap: 20 }}>
              <IcoTile name="chat" size={100} on /><span style={{ fontWeight: 800, fontSize: 42 }}>Bạn muốn thử cái nào trước?</span>
            </Glass>
            {TOOLS.map((t, k) => (
              <In key={t.name} at={Math.min(ct, bl + 6) + k * 3} x={110 + (k % 3) * 300 + (k >= 3 ? 150 : 0)} y={460 + Math.floor(k / 3) * 290} s={0.4}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: 260, opacity: pick >= 0 && pick !== k ? 0.4 : 1, scale: String(pick === k ? 1.12 : 1) }}>
                  <AppIcon k={k} size={170} />
                  <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: pick === k ? K.accentHi : K.text, whiteSpace: "nowrap" }}>{t.name}</span>
                </div>
              </In>
            ))}
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <In at={cs} x={440} y={420} s={0.4}><IcoTile name="share" size={200} on /></In>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={110} gold />
            <Wire at={cs + 6} d="M640 520 C 760 520, 800 600, 820 680" dur={10} dots={2} />
            <In at={cs + 10} x={720} y={690} s={0.4}><div style={{ width: 200, height: 200, borderRadius: 999, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="user" size={110} color={K.accentHi} /></div></In>
            <In at={tt - 4} x={90} y={700} s={0.5}><Bill t="Phần mềm" price="$/th" hot /></In>
            <XMark at={tt + 8} x={100} y={700} size={110} />
            <CPill at={tt + 10} y={1000} tone="ok" size={36}>Gửi cho bạn đang trả tiền phần mềm</CPill>
          </>
        ),
      },
    ]} />
  );
};

export const FREETOOLS_SCENES = [F0, F1, F2, F3, F4, F5, F6, F7];
