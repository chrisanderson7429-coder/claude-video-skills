// Video "Quy trình dựng video 0 đồng với Claude" — kiểu tutorial ROADMAP (lộ trình) thay vì thẻ số thứ tự.
// Nguồn đã kiểm (README blotato/contentskills, MIT, 12/2026): cài bằng câu "setup https://github.com/blotato/contentskills"
// trong Claude Code / Codex…; chạy trên máy bạn (localhost:3000), không cần tài khoản; "edit this video in the style of …";
// agent viết storyboard → bạn xem, ghi chú → chỉ bạn mới bấm "Approve and make the video"; pipeline: cắt, tìm khuôn mặt, dựng, kiểm tra.
// Ảnh: icon + ảnh demo (storyboard, style-scan, raw_vs_edit, showcase) lấy từ chính repo. Thao tác trong terminal/chat là minh hoạ.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { phraseFrame } from "../../lib";
import { LOGO_PATHS } from "./logos";
import { K, FONT, MONO, Beats, Cursor, Glass, Ico, IcoTile, In, Tick, Typed, Wire, enter, lerp, spr } from "../../components/motion/kit";
import { GradNum, Pill, row } from "../../components/motion/blocks";
import { Burst, PunchText, Stamp } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `flow0/media/${f}`;

const Logo: React.FC<{ n: string; size: number; color?: string }> = ({ n, size, color = K.text }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", flexShrink: 0 }}><path d={LOGO_PATHS[n]} fill={color} /></svg>
);
const ClaudeTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: "#D97757", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 50px rgba(217,119,87,0.5), 0 20px 50px rgba(0,0,0,0.5)` : "0 20px 50px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Logo n="claude" size={size * 0.62} color="#FFF" />
  </div>
);
const ImgTile: React.FC<{ src: string; size: number; bg?: string }> = ({ src, size, bg = "#FFF" }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, overflow: "hidden", background: bg, boxShadow: "0 16px 40px rgba(0,0,0,0.5)", flexShrink: 0 }}>
    <Img src={staticFile(M(src))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);
const CPill: React.FC<{ at: number; y: number; tone: "ok" | "warn" | "accent" | "glass"; size?: number; children: React.ReactNode }> = ({ at, y, tone, size = 34, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", ...enter(f, at, { y: 24, s: 0.7, damping: 13 }) }}>
      <Pill tone={tone} size={size}>{children}</Pill>
    </div>
  );
};
const Phone: React.FC<{ w: number; children: React.ReactNode; glow?: boolean }> = ({ w, children, glow }) => (
  <div style={{ width: w, height: w * 1.78, borderRadius: w * 0.12, padding: w * 0.03, boxSizing: "border-box", background: "#0E0D0C", border: `3px solid ${K.accent}`, boxShadow: `0 30px 70px rgba(0,0,0,0.6)${glow ? `, 0 0 50px ${K.accentGlow}` : ""}` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.09, overflow: "hidden", background: "#16181C" }}>{children}</div>
  </div>
);

/* ───────── Lộ trình ───────── */
export const STEPS: { label: string; ic: string }[] = [
  { label: "Cài đặt", ic: "download" },
  { label: "Nguyên liệu", ic: "folder" },
  { label: "Duyệt storyboard", ic: "layers" },
  { label: "Dựng & kiểm tra", ic: "play" },
];

/** Thanh lộ trình ngang ở trên cùng (vẽ ở cấp Video, chạy liên tục qua các bước). `stepAt[k]` = frame toàn cục bắt đầu bước k. */
export const Stepper: React.FC<{ stepAt: number[]; doneAt: number; fadeOut: number }> = ({ stepAt, doneAt, fadeOut }) => {
  const f = useCurrentFrame();
  const XS = [150, 345, 540, 735, 930];
  const Y = 150;
  // vị trí con trỏ: trượt mượt tới nút k khi bước k bắt đầu
  let pos = 0;
  [...stepAt, doneAt].forEach((at, k) => { pos += spr(f, at - 4, 16, 90) * (k === 0 ? 0 : 1); });
  const k0 = Math.floor(pos), t = pos - k0;
  const mx = XS[Math.min(4, k0)] + (XS[Math.min(4, k0 + 1)] - XS[Math.min(4, k0)]) * t;
  const op = Math.min(1, (f - stepAt[0] + 10) / 10) * (1 - lerp(f, fadeOut, fadeOut + 10, 0, 1));
  if (op <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 300, opacity: op }}>
      <div style={{ position: "absolute", left: XS[0], top: Y - 4, width: XS[4] - XS[0], height: 8, borderRadius: 4, background: "rgba(255,255,255,0.12)" }} />
      <div style={{ position: "absolute", left: XS[0], top: Y - 4, width: mx - XS[0], height: 8, borderRadius: 4, background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} />
      {XS.map((x, k) => {
        const reached = pos >= k - 0.02;
        const cur = Math.round(pos) === k;
        const done = pos >= k + 0.98 || (k < 4 && f >= doneAt);
        return (
          <div key={k} style={{ position: "absolute", left: x - 34, top: Y - 34 }}>
            <div style={{ width: 68, height: 68, borderRadius: 99, background: reached ? K.accent : "#1C1813", border: `3px solid ${reached ? K.accentHi : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: reached ? "#1A1306" : K.muted, boxShadow: cur ? `0 0 30px ${K.accentGlow}` : undefined, scale: String(cur ? 1.12 : 1) }}>
              {k === 4 ? "🏁" : done ? "✓" : k + 1}
            </div>
            <div style={{ position: "absolute", left: 34 - 90, top: 80, width: 180, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 22, color: cur ? K.accentHi : K.muted, whiteSpace: "nowrap" }}>{["Cài đặt", "Nguyên liệu", "Duyệt", "Dựng", "Xong"][k]}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: mx - 20, top: Y - 78, width: 40, height: 40, ...row, justifyContent: "center", fontSize: 34 }}>📍</div>
    </div>
  );
};

/** Lộ trình lớn uốn lượn (dùng ở phần giới thiệu và phần tổng kết). */
const RPTS = [
  { x: 230, y: 260 }, { x: 830, y: 430 }, { x: 250, y: 630 }, { x: 830, y: 830 }, { x: 250, y: 1030 }, { x: 770, y: 1170 },
];
const seg = (a: { x: number; y: number }, b: { x: number; y: number }) => `C ${a.x} ${(a.y + b.y) / 2}, ${b.x} ${(a.y + b.y) / 2}, ${b.x} ${b.y}`;
const cubic = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => {
  const my = (a.y + b.y) / 2;
  const u = 1 - t;
  return { x: u * u * u * a.x + 3 * u * u * t * a.x + 3 * u * t * t * b.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * my + 3 * u * t * t * my + t * t * t * b.y };
};
const ROAD_D = `M ${RPTS[0].x} ${RPTS[0].y} ` + RPTS.slice(1).map((p, i) => seg(RPTS[i], p)).join(" ");
const BigRoad: React.FC<{ draw: [number, number]; nodesAt: number[]; marker: number; allDone?: number }> = ({ draw, nodesAt, marker, allDone }) => {
  const f = useCurrentFrame();
  const p = lerp(f, draw[0], draw[1], 0, 1);
  const k = Math.min(4, Math.floor(marker)), t = marker - k;
  const mp = cubic(RPTS[k], RPTS[Math.min(5, k + 1)], t);
  const NODE = [{ t: "Bắt đầu", ic: "rec" }, ...STEPS, { t: "Reel sẵn sàng", ic: "star" }].map((s) => ("label" in s ? { t: s.label, ic: s.ic } : s));
  return (
    <>
      <svg width={1080} height={1400} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={ROAD_D} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={70} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
        <path d={ROAD_D} fill="none" stroke={K.accent} strokeWidth={6} strokeDasharray="22 18" strokeLinecap="round" opacity={0.8 * p} />
      </svg>
      {RPTS.map((pt, i) => {
        const at = nodesAt[i];
        if (f < at) return null;
        const reached = marker >= i - 0.02 || (allDone !== undefined && f >= allDone);
        const right = pt.x < 540;
        return (
          <div key={i} style={{ position: "absolute", left: pt.x - 55, top: pt.y - 55, ...enter(f, at, { s: 0.3, y: 0 }) }}>
            <div style={{ width: 110, height: 110, borderRadius: 99, background: reached ? K.accent : "#1C1813", border: `4px solid ${reached ? K.accentHi : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: reached ? `0 0 34px ${K.accentGlow}` : "0 14px 30px rgba(0,0,0,0.5)" }}>
              {i === 0 || i === 5 ? <Ico name={NODE[i].ic} size={54} color={reached ? "#1A1306" : K.accentHi} /> : <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: reached ? "#1A1306" : K.accentHi }}>{i}</span>}
            </div>
            <div style={{ position: "absolute", top: 30, [right ? "left" : "right"]: 130, whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text, textAlign: right ? "left" : "right" } as React.CSSProperties}>{NODE[i].t}</div>
          </div>
        );
      })}
      {marker >= 0 && <div style={{ position: "absolute", left: mp.x - 36, top: mp.y - 100, fontSize: 72 }}>📍</div>}
    </>
  );
};

/* ═════════════ 0 · Mở đầu (hook điện ảnh) ═════════════ */
export const F0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const cl = q("Claude,"), nh = q("nhưng"), tb = q("từng bước");
  const bc = q("Bạn có", 0, -3), ft = q("footage"), rm = q("reel mẫu"), md = q("muốn dựng"), gv = q("giống như");
  const mk = q("mà không", 0, -3), pm = q("phần mềm"), kt = q("không tốn"), dn = q("đồng nào.");
  // tường video làm bằng Claude (ảnh showcase thật của repo): kéo lùi chậm, rồi tối & mất màu khi "nhưng…"
  const wallZ = 1.35 - 0.25 * lerp(f, 0, nh + 10, 0, 1);
  const dim = Math.min(1, Math.max(0, (f - (nh - 4)) / 24)); // tuyến tính, chậm → độ sáng giảm đều
  const maze = "M80 760 C 260 520, 380 980, 540 700 S 820 420, 900 760 S 560 1020, 420 820 S 220 560, 520 560 S 960 640, 1000 520";
  const merge = spr(f, gv - 4, 14, 90);
  const shatter = lerp(f, kt - 12, kt + 4, 0, 1);
  const flip = lerp(f, kt - 4, kt + 14, 0, 1);
  return (
    <Beats noIntro end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 540 - 1100, top: 560 - 619, width: 2200, height: 1238, scale: String(wallZ), filter: `grayscale(${dim * 0.85}) brightness(${0.75 - dim * 0.4})` }}>
              <Img src={staticFile(M("showcase.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 55% at 50% 45%, transparent 30%, rgba(10,8,5,0.85) 100%)" }} />
            <div style={{ position: "absolute", left: 0, top: 1000, width: 1080, textAlign: "center", opacity: 1 - dim }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.text, textShadow: "0 6px 30px rgba(0,0,0,0.9)" }}>Ai cũng đang làm video</div>
              <div style={{ ...row, justifyContent: "center", gap: 16, marginTop: 10 }}><ClaudeTile size={76} glow={f >= cl} /><GradNum size={80} style={{ whiteSpace: "nowrap" }}>bằng Claude</GradNum></div>
            </div>
            <svg width={1080} height={1300} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d={maze} fill="none" stroke={K.accentHi} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lerp(f, nh, tb + 8, 0, 1)} />
            </svg>
            {f >= nh && <div style={{ position: "absolute", left: 40, top: 690, fontSize: 70, ...enter(f, nh, { s: 0.4, y: 0 }) }}>📍</div>}
            {f >= tb - 2 && [0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 300 + i * 220, top: 440 + Math.sin((f - tb) / 6 + i * 2) * 18, fontFamily: FONT, fontWeight: 800, fontSize: 110, color: K.accentHi, ...enter(f, tb - 2 + i * 3, { s: 0.4, y: 0 }) }}>?</div>)}
            <PunchText at={tb - 4} y={1020} text="Làm từng bước ra sao?" size={76} gold />
          </>
        ),
      },
      {
        a: bc, t: "zoom", el: (
          <>
            {/* footage thô */}
            <div style={{ position: "absolute", left: 70 + 200 * merge, top: 300, opacity: 1 - merge * 0.9, scale: String(1 - merge * 0.25), ...enter(f, ft - 4, { x: -80, y: 0 }) }}>
              <Phone w={400}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #5A5650, #2A2826)" }} />
                <div style={{ position: "absolute", left: "50%", top: 170, translate: "-50% 0", width: 150, height: 180, borderRadius: "50% 50% 46% 46%", background: "#8E857A" }} />
                <div style={{ position: "absolute", left: "50%", top: 330, translate: "-50% 0", width: 280, height: 400, borderRadius: "140px 140px 0 0", background: "#5E5852" }} />
                <div style={{ position: "absolute", left: 16, top: 16, padding: "6px 12px", borderRadius: 8, background: "rgba(0,0,0,0.6)", fontFamily: MONO, fontWeight: 800, fontSize: 22, color: "#FF6B6B" }}>● RAW</div>
              </Phone>
              <div style={{ textAlign: "center", marginTop: 14, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>Footage thô</div>
            </div>
            {/* reel mẫu */}
            {f >= rm - 4 && <div style={{ position: "absolute", left: 610 - 200 * merge, top: 300, opacity: 1 - merge * 0.9, scale: String(1 - merge * 0.25), ...enter(f, rm - 4, { x: 80, y: 0 }) }}>
              <Phone w={400}>
                <Img src={staticFile(M("editorial.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.72) sepia(0.15)" }} />
                <div style={{ position: "absolute", right: 14, top: 14, fontSize: 40 }}>❤️</div>
              </Phone>
              <div style={{ textAlign: "center", marginTop: 14, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text }}>Reel mẫu bạn thích</div>
            </div>}
            {f >= md - 4 && <div style={{ position: "absolute", left: 0, top: 190, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: K.accentHi, opacity: 1 - merge, ...enter(f, md - 4, { s: 0.5, y: 0 }) }}>+</div>}
            {/* kết quả */}
            {f >= gv - 4 && <div style={{ position: "absolute", left: 300, top: 260, opacity: Math.min(1, merge * 1.4), scale: String(0.8 + 0.2 * merge) }}>
              <Phone w={480} glow>
                <Img src={staticFile(M("editorial.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.72) sepia(0.15)" }} />
                <div style={{ position: "absolute", left: 20, right: 20, bottom: 60, padding: "10px 0", borderRadius: 10, textAlign: "center", background: K.accent, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#1A1306" }}>VIDEO CỦA BẠN</div>
              </Phone>
            </div>}
            <CPill at={gv + 4} y={1150} tone="accent" size={40}>Giống y phong cách reel mẫu</CPill>
          </>
        ),
      },
      {
        a: mk, t: "zoom", el: (
          <>
            {/* phần mềm dựng vỡ ra */}
            <div style={{ position: "absolute", left: 90, top: 250, width: 900, ...enter(f, mk + 1, { s: 0.9, y: 30 }) }}>
              <div style={{ ...row, gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: K.text, opacity: 1 - shatter, marginBottom: 18 }}><Ico name="monitor" size={44} color={K.muted} />Phần mềm dựng phức tạp</div>
              {[0, 1, 2, 3].map((r) => (
                <div key={r} style={{ ...row, gap: 8, marginBottom: 12 }}>
                  {Array.from({ length: 7 }).map((_, i) => {
                    const dx = (i - 3) * 60 * shatter + Math.sin(i * 3 + r) * 40 * shatter, dy = (r - 1.5) * 90 * shatter + Math.cos(i + r * 2) * 60 * shatter;
                    return <div key={i} style={{ height: 100, flex: 1 + ((i * 7 + r * 3) % 4), borderRadius: 10, background: ["rgba(77,124,240,0.55)", "rgba(63,178,127,0.55)", "rgba(232,150,58,0.55)", "rgba(217,87,122,0.55)"][r], translate: `${dx}px ${dy}px`, rotate: `${(i - 3) * 8 * shatter}deg`, opacity: 1 - shatter }} />;
                  })}
                </div>
              ))}
            </div>
            {f >= pm - 2 && f < kt + 4 && <div style={{ position: "absolute", left: 0, top: 860, width: 1080, ...row, justifyContent: "center", gap: 18, opacity: Math.min(lerp(f, pm - 2, pm + 6, 0, 1), 1 - shatter) }}>
              <Pill tone="warn" size={34}>⏳ Học hàng tháng</Pill><Pill tone="warn" size={34}>💸 Phí thuê bao</Pill>
            </div>}
            {/* đồng xu 0đ lật */}
            {f >= kt - 4 && <div style={{ position: "absolute", left: 540 - 170, top: 520, width: 340, height: 340, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #FFF1CC, ${K.accent} 55%, #7E5C17)`, border: "8px solid #F6E2AA", boxShadow: `0 0 60px ${K.accentGlow}`, display: "flex", alignItems: "center", justifyContent: "center", scale: `${Math.max(0.05, Math.abs(Math.cos(flip * Math.PI * 2)))} 1`, opacity: Math.min(1, flip * 3) }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 150, color: "#1A1306" }}>0đ</span>
            </div>}
            <Stamp at={dn - 4} x={540} y={1000} text="KHÔNG TỐN ĐỒNG NÀO" size={66} rot={-5} tone="accent" />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · Giới thiệu lộ trình ═════════════ */
export const F1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const hd = q("hướng dẫn"), qt = q("quy trình"), td = q("tự động"), d0 = q("0 đồng.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 70, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 46, color: K.text, ...enter(f, hd, { y: 20 }) }}>Lộ trình dựng video tự động</div>
            <div style={{ position: "absolute", left: 0, top: 50, width: 1080, height: 1400, translate: "0px 30px" }}>
              <BigRoad draw={[2, qt + 10]} nodesAt={[4, hd + 4, hd + 10, qt - 2, qt + 4, td]} marker={lerp(f, td, end - 6, 0, 0.3)} />
            </div>
            <Stamp at={d0} x={760} y={1080} text="0 ĐỒNG" size={80} rot={-6} tone="accent" />
          </>
        ),
      },
    ]} />
  );
};

/* ───────── tiêu đề bước (thay cho thẻ số lớn) ───────── */
const StepHead: React.FC<{ at: number; n: number; title: string }> = ({ at, n, title }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 70, top: 300, width: 940, ...row, gap: 20, ...enter(f, at, { x: -60, y: 0 }) }}>
      <div style={{ padding: "10px 22px", borderRadius: 16, background: K.accent, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: "#1A1306", whiteSpace: "nowrap" }}>BƯỚC {n}</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 50, color: K.text, whiteSpace: "nowrap" }}>{title}</div>
    </div>
  );
};

/* ═════════════ 2 · Bước 1: cài đặt ═════════════ */
export const F2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const cc = q("Claude Code"), cx = q("Codex,");
  const rg = q("rồi gõ", 0, -3), cs = q("ContentSkills"), bl = q("Blotato.");
  const nt = q("Nó tự", 0, -3), mp = q("miễn phí,"), mn = q("mã nguồn"), mt = q("máy tính");
  const INST: [string, number][] = [["Tải ContentSkills", nt + 4], ["Kiểm tra Node.js · FFmpeg · uv", nt + 12], ["Cài thư viện & giọng đọc", nt + 20], ["Khởi động localhost:3000", nt + 28]];
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <StepHead at={2} n={1} title="Mở trợ lý code" />
            <In at={cc - 4} x={150} y={470} s={0.5}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}><ClaudeTile size={220} glow={f >= cc} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>Claude Code</span></div></In>
            <div style={{ position: "absolute", left: 510, top: 560, fontFamily: FONT, fontWeight: 800, fontSize: 44, color: K.muted, opacity: f >= cx - 6 ? 1 : 0 }}>hoặc</div>
            <In at={cx - 4} x={690} y={470} s={0.5}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}><ImgTile src="lg_openai.png" size={220} /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.text }}>Codex</span></div></In>
          </>
        ),
      },
      {
        a: rg, t: "zoom", el: (
          <>
            <StepHead at={rg} n={1} title="Gõ lệnh cài" />
            <div style={{ position: "absolute", left: 70, top: 420, width: 940, height: 470, borderRadius: 26, overflow: "hidden", background: "#121010", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 30px 70px rgba(0,0,0,0.55)", ...enter(f, rg + 1, { s: 0.92, y: 30 }) }}>
              <div style={{ ...row, gap: 10, padding: "14px 20px", background: "#1A1715" }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 12, fontFamily: MONO, fontSize: 22, color: "#B5ADA3" }}>Claude Code</span></div>
              <div style={{ padding: 28, fontFamily: MONO, fontSize: 32, lineHeight: 1.6, color: K.text }}>
                <div style={{ color: K.muted }}>{"> Nói với trợ lý:"}</div>
                <div><span style={{ color: K.accentHi }}>❯ </span><Typed at={rg + 4} text={"setup https://github.com/blotato/contentskills"} cps={2.2} /></div>
                {f >= bl && <div style={{ marginTop: 16, ...row, gap: 12, color: "#7FE0A8", ...enter(f, bl, { y: 10 }) }}><ClaudeTile size={40} />Đang cài ContentSkills của Blotato…</div>}
              </div>
            </div>
            <CPill at={cs} y={950} tone="accent" size={38}><span style={{ ...row, gap: 10 }}><ImgTile src="icon.png" size={40} />ContentSkills · Blotato</span></CPill>
          </>
        ),
      },
      {
        a: nt, t: "zoom", el: (
          <>
            <StepHead at={nt} n={1} title="Tự cài mọi thứ" />
            <Glass at={nt + 2} x={90} y={420} w={900} h={430} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {INST.map(([t, at]) => (
                <div key={t} style={{ ...row, gap: 16, opacity: f >= at - 4 ? 1 : 0.25 }}>
                  {f >= at + 6 ? <Tick at={at + 6} size={44} color={K.ok} /> : <span style={{ display: "inline-block", width: 44, height: 44, borderRadius: 99, border: "5px solid rgba(255,255,255,0.15)", borderTopColor: K.accentHi, rotate: `${f * 14}deg`, boxSizing: "border-box" }} />}
                  <span style={{ fontWeight: 700, fontSize: 34 }}>{t}</span>
                </div>
              ))}
              <div style={{ height: 18, borderRadius: 9, background: "rgba(255,255,255,0.08)", overflow: "hidden", marginTop: 6 }}><div style={{ width: `${lerp(f, nt + 4, nt + 40, 0, 100)}%`, height: "100%", background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 900, width: 1080, ...row, justifyContent: "center", gap: 14 }}>
              {([["coin", "Miễn phí", mp], ["git", "Mã nguồn mở", mn], ["monitor", "Chạy trên máy bạn", mt]] as [string, string, number][]).map(([ic, t, at]) => f >= at - 2 ? (
                <div key={t} style={{ ...row, gap: 10, padding: "14px 20px", borderRadius: 20, background: "rgba(212,168,67,0.16)", border: `2px solid ${K.accent}`, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: K.text, ...enter(f, at - 2, { s: 0.5, y: 20 }) }}><Ico name={ic} size={34} color={K.accentHi} />{t}</div>
              ) : null)}
            </div>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Bước 2: nguyên liệu + học phong cách ═════════════ */
export const F3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const cl = q("clip quay"), lk = q("link");
  const ns = q("Nó sẽ", 0, -3), pc = q("phong cách");
  const gm = q("gồm", 0, -3), mph = q("màu phim,"), pch = q("phông chữ,"), kp = q("kiểu phụ"), nd = q("nhịp dựng.");
  const fly = (at: number) => spr(f, at + 14, 13, 100);
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <StepHead at={2} n={2} title="Đưa nguyên liệu" />
            {f >= cl - 4 && <div style={{ position: "absolute", left: 90 + 230 * fly(cl), top: 470 + 240 * fly(cl), scale: String(1 - 0.5 * fly(cl)), ...enter(f, cl - 4, { s: 0.5, y: 30 }) }}>
              <Glass at={cl - 4} x={0} y={0} w={400} h={220} style={{ ...row, gap: 18 }}><IcoTile name="rec" size={100} on /><div><div style={{ fontWeight: 800, fontSize: 32 }}>Clip quay thô</div><div style={{ fontFamily: MONO, fontSize: 22, color: K.muted }}>take1.mov</div></div></Glass>
            </div>}
            {f >= lk - 4 && <div style={{ position: "absolute", left: 590 - 230 * fly(lk), top: 470 + 240 * fly(lk), scale: String(1 - 0.5 * fly(lk)), ...enter(f, lk - 4, { s: 0.5, y: 30 }) }}>
              <Glass at={lk - 4} x={0} y={0} w={400} h={220} style={{ ...row, gap: 18 }}><div style={{ width: 100, height: 100, borderRadius: 26, background: "#E1306C", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo n="instagram" size={60} color="#FFF" /></div><div><div style={{ fontWeight: 800, fontSize: 32 }}>Link reel mẫu</div><div style={{ fontFamily: MONO, fontSize: 20, color: K.muted }}>instagram.com/reel/…</div></div></Glass>
            </div>}
            <In at={cl} x={430} y={760} s={0.5}><ClaudeTile size={220} glow={f >= lk + 14} /></In>
          </>
        ),
      },
      {
        a: ns, t: "zoom", el: (
          <>
            <StepHead at={ns} n={2} title="Học phong cách reel mẫu" />
            <div style={{ position: "absolute", left: 330, top: 420, ...enter(f, ns + 1, { s: 0.8, y: 30 }) }}>
              <Phone w={420} glow={f >= pc}>
                <Img src={staticFile(M("style-scan.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.85)" }} />
              </Phone>
            </div>
            <div style={{ position: "absolute", left: 0, top: 1170, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 20, color: K.muted }}>Ảnh demo từ repo ContentSkills</div>
          </>
        ),
      },
      {
        a: gm, t: "zoom", el: (
          <>
            <StepHead at={gm} n={2} title="Sao chép phong cách" />
            <Glass at={mph - 4} x={70} y={420} w={455} h={300} on={mph} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 32 }}><Ico name="palette" size={38} color={K.accentHi} />Màu phim</div>
              <div style={{ ...row, gap: 10 }}>{["#3B2A1E", "#B07D4F", "#E8D2B0", "#6F8A7A"].map((c, i) => <div key={c} style={{ width: 80, height: 120, borderRadius: 14, background: c, ...(f >= mph + i * 2 ? enter(f, mph + i * 2, { s: 0.4, y: 10 }) : { opacity: 0 }) }} />)}</div>
            </Glass>
            <Glass at={pch - 4} x={555} y={420} w={455} h={300} on={pch} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 32 }}><Ico name="edit" size={38} color={K.accentHi} />Phông chữ</div>
              <div style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 110, lineHeight: 1, color: K.accentHi }}>Aa</div>
            </Glass>
            <Glass at={kp - 4} x={70} y={750} w={455} h={300} on={kp} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 32 }}><Ico name="chat" size={38} color={K.accentHi} />Kiểu phụ đề</div>
              <div style={{ alignSelf: "center", padding: "10px 18px", borderRadius: 10, background: "#FFF", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#111", rotate: "-3deg", scale: String(f >= kp ? 1 + Math.max(0, 1 - (f - kp) / 8) * 0.3 : 1) }}>MỘT TỪ</div>
            </Glass>
            <Glass at={nd - 4} x={555} y={750} w={455} h={300} on={nd} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ ...row, gap: 10, fontWeight: 800, fontSize: 32 }}><Ico name="split" size={38} color={K.accentHi} />Nhịp dựng</div>
              <div style={{ position: "relative", height: 80, borderRadius: 10, background: "rgba(255,255,255,0.06)" }}>
                {[0.12, 0.27, 0.36, 0.55, 0.68, 0.84].map((x, i) => <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: 0, width: 6, height: 80, borderRadius: 3, background: K.accentHi, opacity: f >= nd + i * 2 ? 1 : 0 }} />)}
                <div style={{ position: "absolute", left: `${((f - nd) * 2) % 100}%`, top: -8, width: 4, height: 96, background: "#FFF", opacity: f >= nd ? 0.8 : 0 }} />
              </div>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Bước 3: duyệt storyboard ═════════════ */
export const F4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const bp = q("bảng phân");
  const md = q("Muốn đổi", 0, -3), gy = q("gõ yêu");
  const sk = q("Sẽ không", 0, -3), xr = q("xuất ra"), bn = q("bấm nút"), tv = q("tạo video.");
  const changed = f >= gy + 16;
  const FR = ["Hook", "Vấn đề", "Mẹo 1", "Mẹo 2", "Mẹo 3", "Kêu gọi"];
  const Frames = ({ at, gold }: { at: number; gold: boolean }) => (
    <div style={{ position: "absolute", left: 70, top: 420, width: 940, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
      {FR.map((t, i) => (
        <div key={t} style={{ height: 300, borderRadius: 18, background: `linear-gradient(160deg, ${["#3B2A1E", "#2A3540", "#3A2F24", "#2E2A3E", "#24382F", "#3E2A2A"][i]}, #121212)`, border: `2px solid ${K.line}`, position: "relative", overflow: "hidden", ...enter(f, at + i * 2, { s: 0.7, y: 30 }) }}>
          <div style={{ position: "absolute", left: 12, top: 10, fontFamily: MONO, fontSize: 20, color: K.muted }}>{String(i + 1).padStart(2, "0")}</div>
          <div style={{ position: "absolute", left: "50%", top: 70, translate: "-50% 0", width: 90, height: 90, borderRadius: 99, background: "rgba(255,255,255,0.18)" }} />
          <div style={{ position: "absolute", left: 14, right: 14, bottom: 18, padding: "8px 0", borderRadius: 8, textAlign: "center", background: gold ? K.accent : "#FFF", fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "#111" }}>{t}</div>
        </div>
      ))}
    </div>
  );
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <StepHead at={2} n={3} title="Xem bảng phân cảnh" />
            <Frames at={bp - 6} gold={false} />
            <CPill at={bp + 4} y={1080} tone="glass" size={36}>📋 Xem trước khi dựng</CPill>
          </>
        ),
      },
      {
        a: md, t: "zoom", el: (
          <>
            <StepHead at={md} n={3} title="Muốn đổi? Gõ yêu cầu" />
            <Frames at={md - 10} gold={changed} />
            <Glass at={gy - 6} x={90} y={1080} w={900} h={120} on={gy} style={{ ...row, gap: 16 }}>
              <Ico name="chat" size={44} color={K.accentHi} /><span style={{ fontSize: 32, fontWeight: 700 }}><Typed at={gy - 4} text="Đổi phụ đề sang màu vàng" cps={2} /></span>
            </Glass>
          </>
        ),
      },
      {
        a: sk, t: "zoom", el: (
          <>
            <StepHead at={sk} n={3} title="Chỉ xuất khi bạn duyệt" />
            <Glass at={sk + 2} x={190} y={430} w={700} h={360} on={tv} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
              <div style={{ width: 130, height: 130, borderRadius: 99, background: f >= tv ? "rgba(212,168,67,0.2)" : "rgba(255,77,77,0.14)", border: `4px solid ${f >= tv ? K.accentHi : K.warn}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name={f >= tv ? "play" : "lock"} size={70} color={f >= tv ? K.accentHi : "#FFB3B3"} /></div>
              <div style={{ fontWeight: 800, fontSize: 40 }}>{f >= tv ? "Đang tạo video…" : "Chưa xuất gì cả"}</div>
            </Glass>
            <Glass at={xr - 4} x={240} y={850} w={600} h={130} tone={f >= tv ? "accent" : "glass"} on={bn} style={{ ...row, justifyContent: "center", gap: 14 }}>
              <Ico name="star" size={44} color={f >= tv ? "#1A1306" : K.accentHi} /><span style={{ fontWeight: 800, fontSize: 36 }}>Duyệt &amp; tạo video</span>
            </Glass>
            <Cursor at={xr} click={tv} from={[900, 1200]} to={[620, 920]} />
            {f >= tv && <Burst at={tv} x={540} y={915} r={300} n={16} />}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Bước 4: dựng & kiểm tra ═════════════ */
export const F5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const dt = q("dựng toàn"), kt = q("kiểm tra"), tk = q("từng khung");
  const vd = q("ví dụ", 0, -3), ch = q("chữ không"), km = q("khuôn mặt");
  const moved = spr(f, km - 6, 13, 100);
  const bad = f < km - 6;
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <StepHead at={2} n={4} title="Claude dựng video" />
            <Glass at={dt - 6} x={90} y={420} w={900} h={170} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ ...row, gap: 12, fontWeight: 800, fontSize: 32 }}><ClaudeTile size={50} glow />Đang dựng… <span style={{ fontFamily: MONO, color: K.accentHi }}>{Math.round(lerp(f, dt, kt + 6, 0, 100))}%</span></div>
              <div style={{ height: 20, borderRadius: 10, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ width: `${lerp(f, dt, kt + 6, 0, 100)}%`, height: "100%", background: `linear-gradient(90deg, ${K.accent}, ${K.accentHi})` }} /></div>
            </Glass>
            <div style={{ position: "absolute", left: 70, top: 640, width: 940, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
              {Array.from({ length: 12 }).map((_, i) => {
                const at = tk - 6 + i * 2;
                return (
                  <div key={i} style={{ position: "relative", height: 230, borderRadius: 14, background: `linear-gradient(160deg, ${["#3B2A1E", "#2A3540", "#3A2F24"][i % 3]}, #121212)`, border: `2px solid ${f >= at ? K.ok : K.line}`, ...enter(f, kt - 8 + i, { s: 0.7, y: 20 }) }}>
                    <div style={{ position: "absolute", left: 10, top: 8, fontFamily: MONO, fontSize: 18, color: K.muted }}>#{String(i + 1).padStart(3, "0")}</div>
                    {f >= at && <div style={{ position: "absolute", right: 8, bottom: 8 }}><Tick at={at} size={34} color={K.ok} /></div>}
                  </div>
                );
              })}
            </div>
            <CPill at={tk} y={1150} tone="accent" size={38}>Kiểm tra từng khung hình</CPill>
          </>
        ),
      },
      {
        a: vd, t: "zoom", el: (
          <>
            <StepHead at={vd} n={4} title="Chữ không che mặt" />
            <div style={{ position: "absolute", left: 300, top: 410, ...enter(f, vd + 1, { s: 0.85, y: 30 }) }}>
              <Phone w={480}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #4A3A2E, #1C1612)" }} />
                {/* người (minh hoạ) */}
                <div style={{ position: "absolute", left: "50%", top: 190, translate: "-50% 0", width: 190, height: 230, borderRadius: "50% 50% 46% 46%", background: "#C9A27E" }} />
                <div style={{ position: "absolute", left: "50%", top: 400, translate: "-50% 0", width: 340, height: 400, borderRadius: "170px 170px 0 0", background: "#6B4F3A" }} />
                {/* khung nhận diện khuôn mặt */}
                <div style={{ position: "absolute", left: "50%", top: 170, translate: "-50% 0", width: 240, height: 280, borderRadius: 18, border: `5px solid ${bad && f >= ch ? K.warn : K.ok}`, opacity: f >= ch - 6 ? 1 : 0 }} />
                {/* phụ đề */}
                <div style={{ position: "absolute", left: 30, right: 30, top: 250 + moved * 420, padding: "12px 0", borderRadius: 12, textAlign: "center", background: K.accent, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#1A1306" }}>3 MẸO DỰNG</div>
              </Phone>
            </div>
            <CPill at={ch} y={1110} tone={bad ? "warn" : "ok"} size={38}>{bad ? "⚠ Chữ đang che khuôn mặt" : "✓ Đã dời chữ khỏi khuôn mặt"}</CPill>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Xong ═════════════ */
export const F6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  const ss = q("sẵn sàng."), tb = q("toàn bộ");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            {f < tb + 8 && (
              <div style={{ position: "absolute", inset: 0, opacity: 1 - lerp(f, tb - 6, tb + 6, 0, 1) }}>
                <div style={{ position: "absolute", left: 300, top: 160, ...enter(f, 2, { s: 0.8, y: 40 }) }}>
                  <Phone w={480} glow>
                    <Img src={staticFile(M("raw_vs_edit.jpg"))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.9)" }} />
                  </Phone>
                </div>
                <Stamp at={ss - 4} x={540} y={1060} text="REEL SẴN SÀNG" size={80} rot={-5} tone="accent" />
                <Burst at={ss} x={540} y={1060} r={420} n={22} />
              </div>
            )}
            {f >= tb - 6 && (
              <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1400, opacity: lerp(f, tb - 6, tb + 6, 0, 1) }}>
                <div style={{ position: "absolute", left: 0, top: 70, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 52, color: K.accentHi }}>Toàn bộ quy trình</div>
                <div style={{ position: "absolute", left: 0, top: 50, width: 1080, height: 1400, translate: "0px 30px" }}>
                  <BigRoad draw={[0, 1]} nodesAt={[0, 0, 0, 0, 0, 0]} marker={lerp(f, tb - 2, tb + 26, 0, 5)} allDone={tb + 24} />
                </div>
              </div>
            )}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const F7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const bl = q("Bình luận"), nh = q("nhé.");
  const fo = q("Follow", 0, -3), cd = q("cách dùng");
  const cs = q("và chia", 0, -3), nd = q("nội dung.");
  return (
    <Beats end={end} list={[
      {
        a: 0, t: "zoom", el: (
          <>
            <PunchText at={2} y={150} text="Bạn muốn thử không?" size={84} gold />
            <div style={{ position: "absolute", left: 140, top: 330, width: 800, display: "flex", flexDirection: "column", gap: 16 }}>
              {STEPS.map((s, i) => (
                <div key={s.label} style={{ ...row, gap: 18, padding: "14px 22px", borderRadius: 22, background: "rgba(255,255,255,0.06)", border: `2px solid ${K.line}`, ...enter(f, 4 + i * 3, { x: -50, y: 0 }) }}>
                  <div style={{ width: 56, height: 56, borderRadius: 99, background: K.accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#1A1306" }}>{i + 1}</div>
                  <IcoTile name={s.ic} size={64} on /><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: K.text }}>{s.label}</span>
                </div>
              ))}
            </div>
            <Glass at={bl - 4} x={190} y={900} w={700} h={140} on={nh} style={{ ...row, justifyContent: "center", gap: 18 }}><Ico name="chat" size={56} color={K.accentHi} /><span style={{ fontWeight: 800, fontSize: 44 }}>Bình luận: <span style={{ color: K.accentHi }}>{f >= nh ? "“Thử ngay!”" : "…"}</span></span></Glass>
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
            <CPill at={cd - 2} y={760} tone="glass" size={36}>🎬 Cách dùng AI làm video</CPill>
          </>
        ),
      },
      {
        a: cs, t: "zoom", el: (
          <>
            <PunchText at={cs + 2} y={170} text="Chia sẻ" size={120} gold />
            <In at={cs + 4} x={190} y={440} s={0.5}><IcoTile name="share" size={200} on /></In>
            <Wire at={cs + 10} d="M400 540 C 520 540, 600 560, 680 560" dur={10} dots={3} />
            <In at={cs + 14} x={690} y={440} s={0.5}><div style={{ width: 200, height: 200, borderRadius: 999, background: "#1C1813", border: `3px solid ${K.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico name="user" size={110} color={K.accentHi} /></div></In>
            <CPill at={cs + 20} y={760} tone="ok" size={36}>Cho người bạn đang làm nội dung</CPill>
            <In at={nd - 6} x={0} y={880} w={1080}><div style={{ ...row, justifyContent: "center", gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.muted }}><ImgTile src="icon.png" size={50} />github.com/blotato/contentskills</div></In>
          </>
        ),
      },
    ]} />
  );
};

export const FLOW0_SCENES = [F0, F1, F2, F3, F4, F5, F6, F7];
export const stepFrames = () => [phraseFrame(2, "Bước 1,"), phraseFrame(3, "Bước 2,"), phraseFrame(4, "Bước 3,"), phraseFrame(5, "Bước 4,")];
