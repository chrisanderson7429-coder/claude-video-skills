// Video "5 repo GitHub biến Claude thành motion designer" — motion graphics vàng gold, chế độ "êm" (chống nhấp nháy).
// Nguồn đã kiểm (README từng repo, 12/2026):
//  Leonxlnx/cinetic (MIT) — phim ra mắt / motion design viết bằng code (Remotion), 192 hiệu ứng, 15 "thế giới" đồ hoạ.
//  NiazMorshed2007/reanimate (MIT) — skill Claude Code: quay bản gốc, dựng lại, quay bản sao rồi so sánh tới khi khớp.
//  Tejashmakwana/motionmaxxing (Apache-2.0) — biến video "AI slop" thành phim như designer làm; timing đo từ 53 khoảnh khắc chuyển động.
//  librosa/librosa (ISC) — thư viện Python phân tích âm thanh/âm nhạc, có dò nhịp (beat tracking).
//  m-bain/whisperX (BSD-2-Clause) — nhận dạng giọng nói có mốc thời gian theo từng từ.
// Video demo: trích từ video chính thức trong repo cinetic, reanimate, motionmaxxing. Logo cinetic, librosa lấy từ repo.
// Cảnh librosa: nhịp do librosa thật dò trên chính nhạc nền của video này (bgm_beats.json).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues, sceneStart } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import beatsJson from "./bgm_beats.json";
import wordsJson from "./words.json";
import { K, FONT, MONO, Beats, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, TitleCard, Wire, enter, lerp, spr } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `motion5/media/${f}`;
const BEATS = beatsJson as { tempo: number; beats: number[]; rms: number[] };
type W = { t: string; p: number; s: number; e: number };
const WORDS = wordsJson as W[];

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);
const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 50px rgba(217,119,87,0.5), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
  </div>
);
const ImgTile: React.FC<{ src: string; size: number; bg?: string; pad?: number }> = ({ src, size, bg = "#121212", pad = 0.14 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 0 3px ${K.accent}`, flexShrink: 0, overflow: "hidden" }}>
    <Img src={staticFile(M(src))} style={{ width: size * (1 - pad * 2), height: size * (1 - pad * 2), objectFit: "contain" }} />
  </div>
);

/** Biểu tượng 5 repo dùng chung. */
const REPOS: { name: string; repo: string; el: (s: number) => React.ReactNode; job: string }[] = [
  { name: "cinetic", repo: "Leonxlnx/cinetic", el: (s) => <ImgTile src="cn_mark.png" size={s} bg="#0E1116" />, job: "Dựng phim" },
  { name: "reanimate", repo: "NiazMorshed2007/reanimate", el: (s) => <IcoTile name="loop" size={s} on />, job: "Học mẫu" },
  { name: "motionmaxxing", repo: "Tejashmakwana/motionmaxxing", el: (s) => <IcoTile name="wave" size={s} on />, job: "Chỉnh nhịp" },
  { name: "librosa", repo: "librosa/librosa", el: (s) => <ImgTile src="lb_mark.png" size={s} bg="#16121C" />, job: "Bắt nhịp nhạc" },
  { name: "WhisperX", repo: "m-bain/whisperX", el: (s) => <IcoTile name="mic" size={s} on />, job: "Phụ đề" },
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
const Head: React.FC<{ at: number; y?: number; icon: React.ReactNode; children: React.ReactNode; size?: number }> = ({ at, y = 140, icon, children, size = 54 }) => (
  <In at={at} x={0} y={y} w={1080} s={0.7}><div style={{ ...row, justifyContent: "center", gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: size, color: K.text, whiteSpace: "nowrap" }}>{icon}{children}</div></In>
);

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const M0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const r5 = q("5 repo"), mp = q("miễn phí"), bc = q("biến Claude", 0, -3), md = q("motion designer"), cn = q("chuyên nghiệp.");
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <In at={0} x={0} y={170} w={1080} s={0.6}><div style={{ ...row, justifyContent: "center", gap: 22 }}><div style={{ width: 120, height: 120, borderRadius: 32, background: "#F5F1EA", display: "flex", alignItems: "center", justifyContent: "center" }}><GithubMark size={80} color="#111" /></div><GradNum size={130} style={{ whiteSpace: "nowrap" }}>5 repo</GradNum></div></In>
            {REPOS.map((r, i) => {
              const at = r5 + 2 + i * 3;
              const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
              const x = 540 + Math.cos(ang) * 300, y = 760 + Math.sin(ang) * 280;
              return f >= at ? (
                <div key={r.name} style={{ position: "absolute", left: x - 75, top: y - 75, ...enter(f, at, { s: 0.5, y: 30 }) }}>{r.el(150)}</div>
              ) : null;
            })}
            <CPill at={mp - 2} y={1160} tone="ok" size={44}>Miễn phí trên GitHub</CPill>
          </>
        ),
      },
      {
        a: bc, t: "zoom", el: (
          <>
            <DarkShot src={M("cn_b.mp4")} url="github.com/Leonxlnx/cinetic" ar={0.5625} at={bc} x={70} y={150} w={940} h={587} video={{ from: 0 }} />
            <In at={bc + 2} x={440} y={680} s={0.5}><ClaudeTile size={200} glow={f >= md} /></In>
            <In at={md - 2} x={0} y={920} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={110} style={{ whiteSpace: "nowrap" }}>Motion designer</GradNum></div></In>
            <CPill at={cn - 2} y={1080} tone="accent" size={40}>chuyên nghiệp</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · cinetic ═════════════ */
export const M1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const ng = q("Nó giúp", 0, -3), gt = q("giới thiệu"), tr = q("trailer,");
  const vh = q("viết hoàn", 0, -3), bc = q("bằng code,"), nc = q("nhiều phong");
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={1} name="cinetic" repo="Leonxlnx/cinetic" logo={<ImgTile src="cn_mark.png" size={110} bg="#0E1116" />} /> },
      {
        a: ng, t: "zoom", el: (
          <>
            <Head at={ng} icon={<ImgTile src="cn_mark.png" size={80} bg="#0E1116" />}>Phim giới thiệu sản phẩm</Head>
            <DarkShot src={M("cn_a.mp4")} url="cinetic 2 · launch film" ar={0.5625} at={ng + 1} x={70} y={300} w={940} h={587} video={{ from: 0 }} />
            <CPill at={gt} y={950} tone="glass" size={36}>🎬 Video giới thiệu sản phẩm</CPill>
            <CPill at={tr - 2} y={1050} tone="accent" size={42}>Chất lượng như trailer</CPill>
          </>
        ),
      },
      {
        a: vh, t: "rise", el: (
          <>
            <Glass at={vh} x={70} y={150} w={940} h={250} on={bc} style={{ fontFamily: MONO, fontSize: 30, lineHeight: 1.55 }}>
              <div style={{ color: K.muted }}>{"// 100% code · Remotion"}</div>
              <div><span style={{ color: K.accentHi }}>{"<Launch"}</span>{" world=\"cobalt\""}</div>
              <div>{"  beats={[hook, turn, payoff]} />"}</div>
            </Glass>
            <DarkShot src={M("cn_c.mp4")} url="15 thế giới đồ hoạ · 192 hiệu ứng" ar={0.5625} at={vh + 2} x={140} y={450} w={800} h={508} video={{ from: 0, rate: 0.66 }} />
            <CPill at={nc - 2} y={1020} tone="accent" size={42}>Nhiều phong cách để chọn</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · reanimate ═════════════ */
export const M2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const bt = q("Bạn thấy", 0, -3), tk = q("từng khung");
  const rl = q("rồi liên", 0, -3), ss = q("so sánh"), gh = q("giống hệt");
  const diff = lerp(f, ss, gh + 4, 12.4, 0.5);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={2} name="reanimate" repo="NiazMorshed2007/reanimate" logo={<IcoTile name="loop" size={110} on />} /> },
      {
        a: bt, t: "zoom", el: (
          <>
            <Head at={bt} icon={<IcoTile name="play" size={76} on />}>Thấy video hay trên mạng</Head>
            <DarkShot src={M("ra_a.mp4")} url="stripe.com · resend.com · clerk.com" ar={0.5625} at={bt + 1} x={70} y={300} w={940} h={587} video={{ from: 0 }} />
            <div style={{ position: "absolute", left: 70, top: 930, width: 940, ...row, gap: 10 }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} style={{ flex: 1, height: 90, borderRadius: 12, border: `2px solid ${f >= tk + i * 2 ? K.accent : K.line}`, background: f >= tk + i * 2 ? "rgba(212,168,67,0.14)" : "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 20, color: f >= tk + i * 2 ? K.accentHi : K.muted }}>{String(i + 1).padStart(3, "0")}</div>
              ))}
            </div>
            <CPill at={tk} y={1060} tone="accent" size={38}>Dựng lại từng khung hình</CPill>
          </>
        ),
      },
      {
        a: rl, t: "zoom", el: (
          <>
            <Head at={rl} icon={<IcoTile name="split" size={76} on />}>So sánh liên tục</Head>
            <DarkShot src={M("ra_b.mp4")} url="reanimate · verify → repeat" ar={0.5625} at={rl + 1} x={70} y={300} w={940} h={587} video={{ from: 0.5 }} />
            <Glass at={ss - 2} x={240} y={930} w={600} h={160} on={gh} style={{ ...row, justifyContent: "center", gap: 20 }}>
              <span style={{ fontWeight: 800, fontSize: 36 }}>Độ lệch</span>
              <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 64, color: f >= gh ? K.ok : K.accentHi }}>{diff.toFixed(1)}%</span>
            </Glass>
            <Stamp at={gh + 2} x={540} y={1170} text="GIỐNG HỆT" size={84} rot={-5} tone="accent" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · motionmaxxing ═════════════ */
const EaseBox: React.FC<{ at: number; y: number; label: string; good?: boolean; dur?: number }> = ({ at, y, label, good, dur = 30 }) => {
  const f = useCurrentFrame();
  const t = ((f - at) % (dur + 18) + dur + 18) % (dur + 18);
  const p = good ? spr(t, 0, 13, 120) : Math.min(1, t / dur);
  return (
    <div style={{ position: "absolute", left: 90, top: y, width: 900, ...enter(f, at, { y: 20 }) }}>
      <div style={{ ...row, gap: 12, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: good ? K.accentHi : "#FFB3B3", marginBottom: 14 }}><Ico name={good ? "star" : "warn"} size={40} color={good ? K.accentHi : "#FFB3B3"} />{label}</div>
      <div style={{ position: "relative", height: 130, borderRadius: 24, background: "rgba(255,255,255,0.04)", border: `2px solid ${good ? K.accent : "rgba(255,77,77,0.5)"}` }}>
        <div style={{ position: "absolute", left: 20 + p * 740, top: 15, width: 100, height: 100, borderRadius: 22, background: good ? `linear-gradient(160deg, ${K.accentHi}, ${K.accent})` : "rgba(255,255,255,0.35)", rotate: good ? `${(1 - p) * -12}deg` : "0deg" }} />
      </div>
    </div>
  );
};

export const M3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const cg = q("cứng và");
  const vv = q("Vì vậy", 0, -3);
  const nc = q("Nó chỉnh", 0, -3), tg = q("thời gian"), nh = q("nhịp chuyển");
  const dk = q("để kết", 0, -3), dt = q("designer thật");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <Head at={2} icon={<IcoTile name="warn" size={76} />}>Hoạt ảnh AI làm ra…</Head>
            <EaseBox at={4} y={330} label="Chuyển động đều tăm tắp" />
            <EaseBox at={8} y={560} label="Dừng khựng, không nhịp" dur={20} />
            <Stamp at={cg} x={540} y={980} text="CỨNG & GIẢ" size={96} rot={-5} />
          </>
        ),
      },
      { a: vv, t: "zoom", el: <TitleCard at={2} n={3} name="motionmaxxing" repo="Tejashmakwana/motionmaxxing" logo={<IcoTile name="wave" size={110} on />} /> },
      {
        a: nc, t: "zoom", el: (
          <>
            <Head at={nc} icon={<IcoTile name="wave" size={76} on />}>Chỉnh thời gian & nhịp</Head>
            <EaseBox at={nc + 1} y={330} label="Trước: chạy đều, cứng" />
            <EaseBox at={tg - 2} y={560} label="Sau: tăng tốc – hãm mềm" good />
            <CPill at={nh} y={860} tone="accent" size={38}>Timing đo từ 53 cảnh chuyển động thật</CPill>
          </>
        ),
      },
      {
        a: dk, t: "rise", el: (
          <>
            <DarkShot src={M("mm_wispr.mp4")} url="motionmaxxing · trước / sau" ar={1.3333} at={dk} x={230} y={130} w={620} h={885} video={{ from: 0 }} />
            <CPill at={dt - 4} y={1060} tone="accent" size={40}>Như designer thật làm</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · librosa ═════════════ */
/** Sóng nhạc nền + nhịp do librosa dò, chạy đúng theo thời gian nhạc đang phát. */
const BeatTrack: React.FC<{ x: number; y: number; w: number; h: number; start: number; at: number }> = ({ x, y, w, h, start, at }) => {
  const f = useCurrentFrame();
  const t = (start + f) / 30;
  const span = 3;
  const n = 90;
  const near = BEATS.beats.some((b) => Math.abs(b - t) < 0.05);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", background: "rgba(255,255,255,0.04)", border: `2px solid ${K.line}`, opacity: Math.min(1, (f - at) / 6) }}>
      {Array.from({ length: n }).map((_, i) => {
        const tt = t - span / 2 + (i / n) * span;
        const v = BEATS.rms[Math.max(0, Math.round(tt * 30))] ?? 0;
        return <div key={i} style={{ position: "absolute", left: (i / n) * w, width: (w / n) * 0.6, top: h / 2 - v * h * 0.42, height: Math.max(4, v * h * 0.84), borderRadius: 4, background: tt <= t ? "rgba(212,168,67,0.75)" : "rgba(255,255,255,0.22)" }} />;
      })}
      {BEATS.beats.filter((b) => b > t - span / 2 && b < t + span / 2).map((b) => {
        const bx = ((b - (t - span / 2)) / span) * w;
        return <div key={b} style={{ position: "absolute", left: bx - 2, top: 0, width: 4, height: h, background: K.accentHi, opacity: 0.8 }} />;
      })}
      <div style={{ position: "absolute", left: w / 2 - 2, top: 0, width: 4, height: h, background: "#FFF" }} />
      <div style={{ position: "absolute", left: w / 2 - 18, top: 14, width: 36, height: 36, borderRadius: 99, background: K.accentHi, scale: String(near ? 1.25 : 0.9), boxShadow: `0 0 24px ${K.accentGlow}` }} />
    </div>
  );
};

export const M4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const start = sceneStart(4);
  const cc = q("Công cụ", 0, -3), bn = q("bài nhạc"), tn = q("từng nhịp,");
  const mc = q("mỗi cú", 0, -3), hu = q("hiệu ứng"), kh = q("khớp hoàn");
  const t = (start + f) / 30;
  const passed = BEATS.beats.filter((b) => b <= t).length;
  // Khối cảnh trên timeline: mép mỗi khối đặt đúng lên một nhịp thật (cứ 4 nhịp một cú cắt).
  const t0 = (start + mc) / 30;
  const firstIdx = BEATS.beats.findIndex((b) => b > t0);
  const cutBeats = [0, 4, 8, 12, 16].map((k) => BEATS.beats[firstIdx + k]).filter(Boolean);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={4} name="librosa" repo="librosa/librosa" logo={<ImgTile src="lb_mark.png" size={110} bg="#16121C" />} /> },
      {
        a: cc, t: "zoom", el: (
          <>
            <Head at={cc} icon={<ImgTile src="lb_mark.png" size={80} bg="#16121C" />}>Phân tích bài nhạc</Head>
            <BeatTrack x={70} y={300} w={940} h={360} start={start} at={cc} />
            <div style={{ position: "absolute", left: 70, top: 690, width: 940, ...row, justifyContent: "space-between", fontFamily: MONO, fontSize: 26, color: K.muted, opacity: f >= bn ? 1 : 0 }}>
              <span>Nhạc nền của chính video này</span><span>beat_track()</span>
            </div>
            <In at={tn - 4} x={0} y={790} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={130} style={{ whiteSpace: "nowrap" }}>{Math.round(BEATS.tempo)} BPM</GradNum></div></In>
            <CPill at={tn} y={990} tone="accent" size={38}>Nhịp thứ {passed} vừa qua</CPill>
          </>
        ),
      },
      {
        a: mc, t: "rise", el: (
          <>
            <Head at={mc} icon={<IcoTile name="split" size={76} on />}>Cắt cảnh đúng nhịp</Head>
            <BeatTrack x={70} y={290} w={940} h={220} start={start} at={mc} />
            <div style={{ position: "absolute", left: 70, top: 560, width: 940, height: 300, borderRadius: 26, background: "rgba(255,255,255,0.03)", border: `2px solid ${K.line}`, overflow: "hidden" }}>
              {cutBeats.slice(0, 4).map((b, i) => {
                const b2 = cutBeats[i + 1] ?? b + 2;
                // trục thời gian của khung này: t0 → t0 + 8s ánh xạ lên 940px
                const x1 = ((b - t0) / 8) * 940, x2 = ((b2 - t0) / 8) * 940;
                const on = t >= b;
                return (
                  <div key={b} style={{ position: "absolute", left: x1 + 4, width: x2 - x1 - 8, top: 40 + (i % 2) * 120, height: 100, borderRadius: 16, background: on ? "rgba(212,168,67,0.25)" : "rgba(255,255,255,0.06)", border: `2px solid ${on ? K.accent : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 28, color: K.text }}>{["Cảnh 1", "Hiệu ứng", "Cảnh 2", "Chữ to"][i]}</div>
                );
              })}
              <div style={{ position: "absolute", left: ((t - t0) / 8) * 940, top: 0, width: 4, height: 300, background: "#FFF", opacity: 0.85 }} />
            </div>
            <CPill at={hu} y={900} tone="glass" size={36}>Mỗi cú cắt rơi đúng một nhịp</CPill>
            <CPill at={kh - 2} y={1000} tone="accent" size={42}>Khớp hoàn hảo với nhạc</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · WhisperX ═════════════ */
export const M5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const start = sceneStart(5);
  const nt = q("Nó tạo", 0, -3), pd = q("phụ đề"), pn = q("phần nghìn"), dl = q("đúng lúc.");
  const t = ((start + f) / 30) * 1000;
  const SENT = WORDS.filter((w) => w.p === 5 && w.s >= 48900);
  return (
    <Beats end={end} list={[
      { a: 0, t: "zoom", el: <TitleCard at={2} n={5} name="WhisperX" repo="m-bain/whisperX" logo={<IcoTile name="mic" size={110} on />} /> },
      {
        a: nt, t: "zoom", el: (
          <>
            <Head at={nt} icon={<IcoTile name="mic" size={76} on />}>Phụ đề theo từng từ</Head>
            <div style={{ position: "absolute", left: 70, top: 290, width: 940, display: "flex", flexWrap: "wrap", gap: 12 }}>
              {SENT.map((w, i) => {
                const on = t >= w.s;
                const cur = t >= w.s && t < w.e + 60;
                return (
                  <div key={i} style={{ padding: "12px 16px", borderRadius: 16, background: cur ? "rgba(212,168,67,0.3)" : on ? "rgba(212,168,67,0.12)" : "rgba(255,255,255,0.05)", border: `2px solid ${cur ? K.accentHi : on ? K.accent : K.line}`, ...enter(f, nt + 2 + i * 0.6, { y: 16, s: 0.9 }) }}>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: on ? K.text : K.muted }}>{w.t}</div>
                    <div style={{ fontFamily: MONO, fontSize: 19, color: on ? K.accentHi : "rgba(255,255,255,0.35)" }}>{(w.s / 1000).toFixed(3)}s</div>
                  </div>
                );
              })}
            </div>
            <In at={pn - 2} x={0} y={790} w={1080} s={0.8} dy={20}><div style={{ textAlign: "center" }}><GradNum size={110} style={{ whiteSpace: "nowrap" }}>Chính xác tới ms</GradNum></div></In>
            <CPill at={dl - 4} y={980} tone="accent" size={42}>Chữ luôn hiện đúng lúc</CPill>
            <div style={{ position: "absolute", left: 0, top: 1080, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 22, color: K.muted, opacity: f >= pd ? 1 : 0 }}>Mốc thời gian thật của câu bạn đang nghe</div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Ghép lại ═════════════ */
export const M6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const gc = q("Ghép cả"), cl = q("Claude"), hc = q("hoàn chỉnh"), dc = q("đến cuối.");
  const fill = lerp(f, cl, dc + 4, 0, 1);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={gc} y={130} text="Ghép cả 5 lại" size={96} gold />
            {REPOS.map((r, i) => {
              const at = gc + 2 + i * 3;
              const y = 300 + i * 125;
              return f >= at ? (
                <React.Fragment key={r.name}>
                  <div style={{ position: "absolute", left: 70, top: y, ...row, gap: 18, ...enter(f, at, { x: -50, y: 0 }) }}>
                    {r.el(96)}
                    <div><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: K.text }}>{r.name}</div><div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: K.muted }}>{r.job}</div></div>
                  </div>
                  <Wire at={at + 3} d={`M490 ${y + 48} C 590 ${y + 48}, 620 640, 700 640`} dur={10} dots={1} />
                </React.Fragment>
              ) : null;
            })}
            <In at={cl - 2} x={700} y={500} s={0.5}>
              <div style={{ width: 300, height: 300, borderRadius: 40, background: "#15120E", border: `3px solid ${K.accent}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, boxShadow: `0 0 ${40 * fill}px ${K.accentGlow}` }}>
                <ClaudeTile size={110} glow={f >= hc} />
                <div style={{ width: 220, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}><div style={{ width: `${fill * 100}%`, height: "100%", background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: K.accentHi }}>{Math.round(fill * 100)}%</div>
              </div>
            </In>
            <CPill at={hc - 2} y={980} tone="accent" size={42}>▶ Video hoàn chỉnh từ đầu đến cuối</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const M7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const bl = q("Bình luận"), nh = q("nhé.");
  const fo = q("Follow", 0, -3), cc = q("công cụ");
  const cs = q("và chia", 0, -3), cl = q("Claude.");
  const pick = f >= nh ? 3 : -1;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={140} text="Repo nào hữu ích nhất?" size={70} gold />
            {REPOS.map((r, i) => (
              <div key={r.name} style={{ position: "absolute", left: 140, top: 300 + i * 125, width: 800, opacity: pick >= 0 && pick !== i ? 0.5 : 1, scale: String(pick === i ? 1.04 : 1) }}>
                <div style={{ ...row, gap: 20, padding: "12px 24px", borderRadius: 24, background: pick === i ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.06)", border: `2px solid ${pick === i ? K.accent : K.line}`, ...enter(f, 4 + i * 3, { x: -60, y: 0 }) }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 44, color: K.accentHi, width: 40 }}>{i + 1}</div>
                  {r.el(76)}<span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: K.text }}>{r.name}</span>
                </div>
              </div>
            ))}
            <Glass at={bl - 4} x={190} y={960} w={700} h={140} on={nh} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận: <span style={{ color: K.accentHi }}>{f >= nh ? "“Số 4” 🎵" : "…"}</span></span></Glass>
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
            <CPill at={cc - 2} y={760} tone="glass" size={36}>🎬 Công cụ AI cho người làm video</CPill>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={120} gold />
            <In at={cs + 4} x={190} y={440} s={0.5}><IcoTile name="share" size={200} on /></In>
            <Wire at={cs + 10} d="M400 540 C 520 540, 600 560, 680 560" dur={10} dots={3} />
            <In at={cs + 14} x={690} y={440} s={0.5}><ClaudeTile size={200} /></In>
            <CPill at={cs + 20} y={760} tone="ok" size={36}>Cho người bạn đang dựng video bằng Claude</CPill>
            <div style={{ position: "absolute", left: 0, top: 880, width: 1080, ...row, justifyContent: "center", gap: 20 }}>
              {REPOS.map((r, i) => <div key={r.name} style={{ opacity: f < cl - 12 + i * 2 ? 0 : 1, ...(f >= cl - 12 + i * 2 ? enter(f, cl - 12 + i * 2, { s: 0.5, y: 20 }) : {}) }}>{r.el(110)}</div>)}
            </div>
            <In at={cl + 6} x={0} y={1030} w={1080}><div style={{ ...row, justifyContent: "center", gap: 12, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.muted }}><GithubMark size={34} color={K.muted} />Cả 5 đều miễn phí trên GitHub</div></In>
          </>
        ),
      },
    ]} />
  );
};

export const MOTION5_SCENES = [M0, M1, M2, M3, M4, M5, M6, M7];
