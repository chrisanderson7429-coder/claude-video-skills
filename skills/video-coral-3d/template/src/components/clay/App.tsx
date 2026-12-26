import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon } from "./Icon";

/* App máy tính: cửa sổ, mảnh giao diện (nút, bảng, form…), bảng cuộn ảo, panel kéo thả, trình soạn code, lớp chồng, vòng FPS. */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const INK = "#2A211D", LINE = "#D9CEC5";

/** Cửa sổ ứng dụng trống, thanh tiêu đề 60px; nội dung đặt tuyệt đối trong thân. */
export const Win: React.FC<{ title: string; w: number; h: number; dark?: boolean; children?: React.ReactNode }> = ({ title, w, h, dark, children }) => (
  <div style={{ position: "relative", width: w, height: h, ...(dark ? metal(32) : cream(32)), overflow: "hidden" }}>
    <div style={{ ...abs(0, 0, w, 60), ...row, gap: 12, padding: "0 24px", background: dark ? "#171210" : INK, boxSizing: "border-box" }}>
      {[LOW, "#F2C14E", CHARGE].map((c) => <div key={c} style={{ width: 17, height: 17, borderRadius: 9, background: c }} />)}
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: "#fff", marginLeft: 12, whiteSpace: "nowrap" }}>{title}</div>
    </div>
    <div style={abs(0, 60, w, h - 60)}>{children}</div>
  </div>
);

export const Cursor: React.FC<{ size?: number }> = ({ size = 70 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.4))" }}><path d="M4 2l6.5 18 2.6-7.4L20.5 10z" fill="#fff" stroke="#1A1614" strokeWidth={1.6} strokeLinejoin="round" /></svg>
);

const NoteBody: React.FC = () => (
  <>
    <div style={{ ...abs(0, 0, 200, 500), background: "#EADFD6" }} />
    {[0, 1, 2, 3].map((k) => <div key={k} style={{ ...abs(22, 24 + k * 84, 156, 66), borderRadius: 16, background: k === 0 ? C.accent : "#F7F1EB" }} />)}
    <div style={{ ...abs(236, 30, 500, 56), fontFamily: SANS, fontWeight: 900, fontSize: 42, color: INK }}>Việc hôm nay</div>
    {["Gửi báo cáo", "Mua cà phê", "Gọi khách hàng"].map((t, k) => <div key={t} style={{ ...abs(236, 112 + k * 76, 500, 60), ...row, gap: 18, fontFamily: SANS, fontWeight: 600, fontSize: 36, color: "#5A4C44" }}><div style={{ width: 36, height: 36, borderRadius: 11, border: `4px solid ${C.accent}` }} />{t}</div>)}
  </>
);

/** App ghi chú nhỏ 760×420. Từ `freeze` màn hình đơ: phủ mờ + vòng xoay. */
export const NoteApp: React.FC<{ freeze?: number }> = ({ freeze = 9e9 }) => {
  const f = useCurrentFrame();
  const z = between(f, freeze, freeze + 5, 0, 1);
  return (
    <Win title="Ghi chú" w={760} h={420}>
      <NoteBody />
      <div style={{ ...abs(0, 0, 760, 360), background: `rgba(255,255,255,${0.72 * z})`, ...row, justifyContent: "center" }}>
        {z > 0 && <svg width={150} height={150} viewBox="-50 -50 100 100" style={{ rotate: `${Math.floor((f - freeze) / 5) * 40}deg`, opacity: z }}><circle r={38} fill="none" stroke="#E2D8CF" strokeWidth={12} /><path d="M0 -38 A38 38 0 0 1 38 0" fill="none" stroke={C.accent} strokeWidth={12} strokeLinecap="round" /></svg>}
      </div>
    </Win>
  );
};

/** Vỏ app ghi chú tách đôi tại `open`, lộ trình duyệt nguyên vẹn chạy bên trong. Kích thước 900×600. */
export const AppCutaway: React.FC<{ open: number }> = ({ open }) => {
  const f = useCurrentFrame();
  const g = popIn(f, open, 16);
  return (
    <div style={{ position: "relative", width: 900, height: 600 }}>
      <div style={{ ...abs(0, 0, 900, 600), ...metal(36), overflow: "hidden" }}>
        <div style={{ ...abs(20, 18, 860, 60), ...row, gap: 10 }}>{["Tab 1", "Tab 2", "Tab 3"].map((t, k) => <div key={t} style={{ width: 190, height: 60, borderRadius: "18px 18px 0 0", background: k ? "#4A3E38" : "#F4EEE8", ...row, justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 28, color: k ? "#C9BCB3" : INK }}>{t}</div>)}</div>
        <div style={{ ...abs(0, 78, 900, 82), background: "#F4EEE8", ...row, gap: 20, padding: "0 26px", boxSizing: "border-box" }}>
          <Icon name="search" size={40} color={C.accentDeep} /><div style={{ flex: 1, height: 52, borderRadius: 26, background: "#fff", ...row, paddingLeft: 26, fontFamily: MONO, fontWeight: 500, fontSize: 28, color: "#7D7069" }}>https://…</div>
        </div>
        <div style={{ ...abs(0, 160, 900, 440), background: "#fff" }}>
          <div style={{ ...abs(0, 110, 900, 90), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 70, letterSpacing: "-0.03em", color: INK, opacity: g }}>TRÌNH DUYỆT</div>
          <div style={{ ...abs(150, 230, 600, 40), ...row, justifyContent: "center", gap: 18 }}>{[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ width: 90, height: 18, borderRadius: 9, background: Math.floor(f / 5) % 5 === k ? C.accent : LINE }} />)}</div>
        </div>
      </div>
      {[0, 1].map((k) => (
        <div key={k} style={{ position: "absolute", left: 0, top: 0, clipPath: k ? "inset(0 0 0 50%)" : "inset(0 50% 0 0)", translate: `${(k ? 1 : -1) * g * 620}px 0`, rotate: `${(k ? 1 : -1) * g * 14}deg`, opacity: 1 - between(g, 0.75, 1, 0, 1) }}>
          <Win title="Ghi chú" w={900} h={600}><NoteBody /></Win>
        </div>
      ))}
    </div>
  );
};

export type PieceKind = "button" | "table" | "editor" | "form" | "nav" | "dialog" | "chart";
/** Một mảnh giao diện 420×260 có nhãn. `wire` = bản vẽ nét đứt, chưa làm xong. `ok` = hiện dấu tick. */
export const UiPiece: React.FC<{ kind: PieceKind; label: string; wire?: boolean; ok?: number }> = ({ kind, label, wire, ok = 9e9 }) => {
  const f = useCurrentFrame();
  const hot = wire ? "transparent" : C.accent, soft = wire ? "transparent" : "#E9DFD7", bd = wire ? `4px dashed ${C.accentSoft}` : "none";
  const b = (l: number, t: number, w: number, h: number, bg: string, r = 12, k = 0) => <div key={`${l}-${t}-${k}`} style={{ ...abs(l, t, w, h), borderRadius: r, background: bg, border: bd, boxSizing: "border-box" }} />;
  const active = Math.floor(f / 14) % 3, p = popIn(f, ok, 10);
  const body: Record<PieceKind, React.ReactNode> = {
    button: b(90, 40, 240, 100, hot, 30),
    table: [0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => b(34 + c * 120, 22 + r * 38, 112, 32, r === 0 ? hot : soft, 8, r))),
    editor: [260, 180, 300, 220].map((w, k) => b(40 + (k % 2) * 34, 24 + k * 36, w, 24, k === 1 ? hot : soft, 12, k)),
    form: [b(34, 22, 352, 44, soft, 14), b(34, 76, 352, 44, soft, 14, 1), b(34, 132, 150, 38, hot, 14, 2)],
    nav: [0, 1, 2].map((k) => b(34 + k * 122, 62, 112, 62, k === active ? hot : soft, 20, k)),
    dialog: [b(60, 18, 300, 156, soft, 24), b(88, 44, 200, 22, "#fff", 11, 1), b(88, 112, 110, 42, hot, 16, 2), b(214, 112, 110, 42, "#fff", 16, 3)],
    chart: [70, 110, 84, 140, 120].map((h, k) => { const hh = h * (wire ? 1 : 0.75 + 0.25 * Math.sin(f / 9 + k)); return b(44 + k * 70, 170 - hh, 50, hh, k === 3 ? hot : wire ? "transparent" : C.accentSoft, 12, k); }),
  };
  return (
    <div style={{ position: "relative", width: 420, height: 260, ...(wire ? { borderRadius: 36, border: `4px dashed ${C.accent}`, background: "rgba(30,22,19,0.6)", boxSizing: "border-box" as const } : cream(36)) }}>
      {body[kind]}
      <div style={{ ...abs(0, 190, wire ? 412 : 420, 56), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 38, letterSpacing: "-0.02em", color: wire ? "#fff" : INK, whiteSpace: "nowrap" }}>{label}</div>
      {f >= ok && <div style={{ position: "absolute", right: -16, top: -18, width: 70, height: 70, borderRadius: 35, background: CHARGE, ...row, justifyContent: "center", scale: String(p), boxShadow: "0 10px 20px rgba(0,0,0,0.25)" }}><Icon name="check" size={44} color="#fff" stroke={3.4} /></div>}
    </div>
  );
};

/** Vòng 120 vạch = 120 khung hình, sáng dần từ `at`. Đường kính 640. */
export const FpsRing: React.FC<{ at: number; n?: number; dur?: number; label?: string }> = ({ at, n = 120, dur = 26, label = "KHUNG HÌNH / GIÂY" }) => {
  const f = useCurrentFrame();
  const v = Math.round(between(f, at, at + dur, 0, n)), run = f > at + dur ? f % n : -1;
  return (
    <div style={{ position: "relative", width: 640, height: 640, borderRadius: 320, ...metal(320) }}>
      <svg width={640} height={640} viewBox="-320 -320 640 640" style={{ position: "absolute" }}>
        {Array.from({ length: n }, (_, k) => <rect key={k} x={-4} y={-296} width={8} height={48} rx={4} transform={`rotate(${(k * 360) / n})`} fill={k === run ? "#fff" : k < v ? C.accent : "#4A3E38"} />)}
      </svg>
      <div style={{ ...abs(0, 180, 640, 210), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 200, lineHeight: "210px", letterSpacing: "-0.05em", color: "#fff" }}>{v}</div>
      <div style={{ ...abs(0, 398, 640, 50), textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.accentSoft }}>{label}</div>
    </div>
  );
};

/** Bảng cuộn ảo: cuộn từ `from`, tới `focus` thì hiện các dòng "không vẽ" nét đứt ngoài khung. Kích thước 900×780, khung bảng nằm ở y 150–630. */
export const VirtualTable: React.FC<{ from: number; dur?: number; to?: number; focus: number }> = ({ from, dur = 70, to = 312480, focus }) => {
  const f = useCurrentFrame();
  const pos = track(f, [[from, 0], [from + dur * 0.5, to * 0.55], [from + dur, to]]) + Math.max(0, f - from - dur) * 0.12;
  const top = Math.floor(pos), fr = pos - top, fast = f > from && f < from + dur - 6, g = between(f, focus, focus + 8, 0, 1);
  const COL = ["Đơn hàng", "Số tiền", "Trạng thái"];
  return (
    <div style={{ position: "relative", width: 900, height: 780 }}>
      {[4, 77, 642, 715].map((y, k) => <div key={y} style={{ ...abs(30, y, 840, 60), borderRadius: 18, border: `4px dashed ${C.accentSoft}`, boxSizing: "border-box", opacity: g * (k === 0 || k === 3 ? 0.3 : 0.65), ...row, justifyContent: "center", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.accentSoft }}>không vẽ</div>)}
      <div style={{ ...abs(0, 150, 900, 480), ...cream(32), overflow: "hidden", outline: g > 0 ? `${8 * g}px solid ${CHARGE}` : undefined }}>
        <div style={{ position: "absolute", inset: 0, top: 70, filter: fast ? "blur(2.5px)" : undefined }}>
          {Array.from({ length: 8 }, (_, k) => {
            const id = top + k + 1, r = rnd(id);
            return (
              <div key={k} style={{ ...abs(0, (k - fr) * 68, 870, 68), ...row, background: id % 2 ? "#FBF8F4" : "#EFE7E0", fontFamily: SANS, fontWeight: 700, fontSize: 32, color: INK }}>
                <div style={{ width: 210, paddingLeft: 30, boxSizing: "border-box", fontFamily: MONO, fontSize: 30, color: C.accentDeep }}>{id.toLocaleString("de-DE")}</div>
                <div style={{ width: 230 }}>ĐH-{1000 + Math.floor(r * 8999)}</div><div style={{ width: 230 }}>{(20 + Math.floor(r * 970))}.000đ</div>
                <div style={{ padding: "7px 20px", borderRadius: 18, background: r > 0.4 ? "#CFEBDC" : C.accentSoft, fontSize: 26 }}>{r > 0.4 ? "Đã giao" : "Đang gửi"}</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...abs(0, 0, 900, 70), ...row, background: INK, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: "#fff" }}><div style={{ width: 210, paddingLeft: 30, boxSizing: "border-box" }}>Dòng</div>{COL.map((c) => <div key={c} style={{ width: 230 }}>{c}</div>)}</div>
        <div style={{ ...abs(876, 76, 16, 398), borderRadius: 8, background: "#DDD2C9" }}><div style={{ ...abs(0, (Math.min(pos, to) / to) * 330, 16, 60), borderRadius: 8, background: C.accent }} /></div>
      </div>
    </div>
  );
};

/** Bố cục panel: kéo tab "Biểu đồ" sang phải (`drag`), chia đôi (`split`), kéo vách đổi cỡ (`size`). Kích thước 940×640. */
export const DockDemo: React.FC<{ drag: number; split: number; size: number }> = ({ drag, split, size }) => {
  const f = useCurrentFrame();
  const W = 940, H = 580, g = between(f, drag, split, 0, 1), s = popIn(f, split, 14);
  const div = f < split ? W : W - (W * 0.5) * s + track(f, [[size, 0], [size + 10, -150], [size + 24, 130]]) * (f >= size ? 1 : 0);
  const Tab: React.FC<{ t: string; on?: boolean }> = ({ t, on }) => <div style={{ height: 62, padding: "0 28px", ...row, borderRadius: "18px 18px 0 0", background: on ? "#FBF8F4" : "transparent", fontFamily: SANS, fontWeight: 800, fontSize: 30, color: on ? INK : "#8C7D73", whiteSpace: "nowrap" }}>{t}</div>;
  const tx = 330 + g * 330, ty = 90 + Math.sin(g * Math.PI) * -46 + g * 130;
  return (
    <div style={{ position: "relative", width: W, height: H + 60 }}>
      <Win title="Ứng dụng của bạn" w={W} h={H + 60}>
        <div style={{ ...abs(0, 0, div - (f >= split ? 7 : 0), H), overflow: "hidden", background: "#FBF8F4" }}>
          <div style={{ ...abs(0, 0, W, 70), background: "#E4D9D0", display: "flex", alignItems: "flex-end", paddingLeft: 14 }}><Tab t="Tệp" on /><Tab t="Mã" />{f < drag && <Tab t="Biểu đồ" />}</div>
          {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ ...abs(34, 104 + k * 74, 800, 52), ...row, gap: 18, fontFamily: MONO, fontWeight: 500, fontSize: 30, color: "#5A4C44", whiteSpace: "nowrap" }}><Icon name="code" size={38} color={C.accent} />{["main.rs", "app.rs", "table.rs", "theme.rs", "chart.rs", "Cargo.toml"][k]}</div>)}
        </div>
        {f >= drag && f < split && <div style={{ ...abs(W / 2, 76, W / 2 - 12, H - 90), borderRadius: 24, background: "rgba(224,122,95,0.22)", border: `5px dashed ${C.accent}`, boxSizing: "border-box", opacity: g }} />}
        {f >= split && <>
          <div style={{ ...abs(div + 7, 0, W - div, H), overflow: "hidden", background: "#FBF8F4" }}>
            <div style={{ ...abs(0, 0, W, 70), background: "#E4D9D0", display: "flex", alignItems: "flex-end", paddingLeft: 14 }}><Tab t="Biểu đồ" on /></div>
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 40, height: 380, display: "flex", alignItems: "flex-end", gap: 16 }}>{[0.45, 0.7, 0.55, 0.95, 0.8].map((h, k) => <div key={k} style={{ flex: 1, height: `${h * 100}%`, borderRadius: 16, background: k === 3 ? C.accent : C.accentSoft }} />)}</div>
          </div>
          <div style={{ ...abs(div - 7, 0, 14, H), background: f >= size ? C.accent : "#C9BCB3" }} />
        </>}
      </Win>
      {f >= drag && f < split && <div style={{ position: "absolute", left: tx, top: ty, ...clay(C.accent, 22), padding: "16px 30px", fontFamily: SANS, fontWeight: 900, fontSize: 34, color: "#fff", rotate: "-4deg", whiteSpace: "nowrap" }}>Biểu đồ</div>}
      <div style={{ position: "absolute", left: f < split ? tx + 120 : div - 8, top: f < split ? ty + 46 : 370, opacity: between(f, drag - 6, drag, 0, 1) }}><Cursor size={84} /></div>
    </div>
  );
};

/** Trình soạn code Rust: xám → tô màu (`color`), gợi ý (`hint`), báo lỗi (`err`), nhảy tới dòng 200.000 (`big`). Kích thước 940×660. */
export const CodeEditor: React.FC<{ color: number; hint: number; err: number; big: number }> = ({ color, hint, err, big }) => {
  const f = useCurrentFrame();
  const K = "#F08C6E", F = "#7CC4F8", S = "#8FD6A8", W = "#EDE4DD";
  const L: [string, string][][] = [
    [["fn ", K], ["main", F], ["() {", W]], [["  gpui_kit::", W], ["application", F], ["()", W]], [["    .", W], ["run", F], ["(", W], ["move ", K], ["|cx| {", W]],
    [["      gpui_kit::", W], ["init", F], ["(cx);", W]], [["      let ", K], ["app = ", W], ["App", S], ["::", W], [f >= hint + 16 ? "new" : "n", F], [f >= hint + 16 ? "();" : "", W]], [["      app.", W], ["open", F], ["(cxx);", W]], [["    });", W]], [["}", W]],
  ];
  const base = Math.round(between(f, big, big + 16, 0, 199992)), sweep = between(f, color, color + 14, 0, 9), e = popIn(f, err, 10), h = popIn(f, hint, 9);
  return (
    <div style={{ position: "relative" }}>
      <Win title="main.rs" w={940} h={660} dark>
        {L.map((ln, k) => (
          <div key={k} style={{ ...abs(0, 22 + k * 70, 940, 70), ...row, fontFamily: MONO, fontWeight: 500, fontSize: 35, background: k === 5 && f >= err ? "rgba(229,72,77,0.2)" : undefined, filter: f > big && f < big + 14 ? "blur(3px)" : undefined }}>
            <span style={{ width: 176, paddingRight: 26, boxSizing: "border-box", textAlign: "right", color: f >= big ? C.accentSoft : "#7D7069", fontSize: 30 }}>{(base + k + 1).toLocaleString("de-DE")}</span>
            <span style={{ whiteSpace: "pre", textDecoration: k === 5 && f >= err ? `underline wavy ${LOW} 4px` : undefined, textUnderlineOffset: 10 }}>{ln.map(([t, c], j) => <span key={j} style={{ color: sweep > k ? c : "#8C7F77" }}>{t}</span>)}</span>
          </div>
        ))}
      </Win>
      {f >= hint && f < err + 2 && <div style={{ ...abs(560, 424, 330, 176), ...cream(24), overflow: "hidden", scale: String(h), transformOrigin: "0 0" }}>{["new()", "next()", "name()"].map((t, k) => <div key={t} style={{ height: 58, ...row, gap: 16, paddingLeft: 22, background: k === 0 ? C.accentSoft : undefined, fontFamily: MONO, fontWeight: 700, fontSize: 31, color: INK }}><Icon name="cube" size={34} color={C.accentDeep} />{t}</div>)}</div>}
      {f >= err && <div style={{ position: "absolute", left: 500, top: 506, background: LOW, borderRadius: 20, padding: "16px 26px", fontFamily: SANS, fontWeight: 900, fontSize: 32, color: "#fff", scale: String(e), whiteSpace: "nowrap" }}>Lỗi: không có “cxx”</div>}
    </div>
  );
};

/** Thẻ nền tảng có logo thật (SVG). Kích thước 290×270. */
export const BrandTile: React.FC<{ src: string; label: string; w?: number }> = ({ src, label, w = 290 }) => (
  <div style={{ width: w, height: 270, ...cream(44), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
    <Img src={staticFile(src)} style={{ width: 124, height: 124 }} />
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 42, letterSpacing: "-0.03em", color: INK, whiteSpace: "nowrap" }}>{label}</div>
  </div>
);

/** Cửa sổ app giao dịch vẽ minh hoạ (nến, danh sách mã), không mô phỏng giao diện thật. Kích thước 920×560. */
export const TradeApp: React.FC<{ title: string }> = ({ title }) => {
  const f = useCurrentFrame();
  let y = 250;
  return (
    <Win title={title} w={920} h={560} dark>
      <svg width={640} height={480} style={{ position: "absolute", left: 14, top: 8 }}>
        {[80, 180, 280, 380].map((g) => <line key={g} x1={0} x2={640} y1={g} y2={g} stroke="#4A3E38" strokeWidth={2} />)}
        {Array.from({ length: 17 }, (_, k) => {
          const live = k === 16 ? Math.sin(f / 5) * 26 : 0, o = y, c = Math.max(70, Math.min(410, y - 10 + (rnd(k * 7 + 3) - 0.5) * 120 + live)); y = c;
          const up = c < o, col = up ? CHARGE : C.accent, on = f > k * 1.2;
          return on ? <g key={k}><line x1={24 + k * 37} x2={24 + k * 37} y1={Math.min(o, c) - 22} y2={Math.max(o, c) + 22} stroke={col} strokeWidth={4} /><rect x={12 + k * 37} y={Math.min(o, c)} width={24} height={Math.max(10, Math.abs(c - o))} rx={6} fill={col} /></g> : null;
        })}
      </svg>
      <div style={{ ...abs(664, 0, 256, 500), background: "#171210" }}>
        {["AAA", "BBB", "CCC", "DDD", "EEE"].map((t, k) => { const v = (rnd(k * 9 + Math.floor((f + k * 5) / 16)) - 0.35) * 4; return <div key={t} style={{ ...abs(16, 18 + k * 94, 224, 78), borderRadius: 18, background: "#2E2622", ...row, justifyContent: "space-between", padding: "0 18px", boxSizing: "border-box", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#fff" }}>{t}<span style={{ color: v > 0 ? CHARGE : C.accent }}>{v > 0 ? "+" : ""}{v.toFixed(1)}%</span></div>; })}
      </div>
    </Win>
  );
};

/** Một lớp trong chồng kiến trúc: tấm dày 820×170, tên lớn + tên gói nhỏ. */
export const Slab: React.FC<{ name: string; pkg?: string; tone: "accent" | "dark" | "light" | "own"; glow?: number }> = ({ name, pkg, tone, glow = 0 }) => {
  const bg = tone === "accent" ? C.accent : tone === "dark" ? "#3A302B" : tone === "own" ? "#5C8DF6" : "#F4EEE8", ink = tone === "light" ? INK : "#fff";
  return (
    <div style={{ width: 820, height: 170, borderRadius: 40, background: `linear-gradient(180deg, ${shade(bg, 0.14)}, ${bg})`, boxShadow: `inset 0 3px 0 rgba(255,255,255,0.35), 0 26px 0 ${shade(bg, -0.3)}, 0 56px 50px rgba(0,0,0,0.28)${glow ? `, 0 0 ${60 * glow}px ${C.accentGlow}` : ""}`, ...row, justifyContent: "space-between", padding: "0 44px", boxSizing: "border-box" }}>
      <div><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 54, letterSpacing: "-0.03em", color: ink, whiteSpace: "nowrap" }}>{name}</div>{pkg && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: ink, opacity: 0.75, marginTop: 4 }}>{pkg}</div>}</div>
      <Icon name={tone === "dark" ? "chip" : tone === "own" ? "spark" : "layers"} size={84} color={ink} />
    </div>
  );
};

/** File Cargo.toml, dòng thư viện được gõ thêm tại `at`. Kích thước 900×440. */
export const CargoFile: React.FC<{ at: number; line: string }> = ({ at, line }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - at) * 0.7)), on = f >= at;
  const ln = (t: string, y: number, c: string) => <div style={{ ...abs(50, y, 820, 70), fontFamily: MONO, fontWeight: 700, fontSize: 46, lineHeight: "70px", color: c, whiteSpace: "pre" }}>{t}</div>;
  return (
    <Win title="Cargo.toml" w={900} h={440} dark>
      {ln("[package]", 26, "#8C7F77")}{ln('name = "app-cua-toi"', 96, "#8C7F77")}{ln("[dependencies]", 192, C.accentSoft)}
      <div style={{ ...abs(26, 264, 848, 88), borderRadius: 20, background: on ? "rgba(224,122,95,0.28)" : "transparent", border: on ? `4px solid ${C.accent}` : undefined, boxSizing: "border-box" }} />
      {ln(line.slice(0, n) + (f % 16 < 9 ? "▌" : " "), 272, "#fff")}
    </Win>
  );
};
