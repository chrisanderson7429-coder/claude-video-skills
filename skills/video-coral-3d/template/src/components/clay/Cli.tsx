import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS } from "../../theme";
import { popIn, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/*
 * AI điều khiển phần mềm bằng dòng lệnh: nhờ cắt video / chỉnh ảnh, hướng dẫn tràn màn hình, bấm nút, kéo thanh, bạn vẫn phải làm,
 * cây cầu, cài plugin, kho công cụ, chạy ngầm, đọc mã nguồn → viết công cụ → kiểm tra, giới hạn, bản sao / bản gốc.
 * Khung chat và phần mềm đều vẽ minh hoạ, có nhãn "VÍ DỤ". Mốc thời gian là frame tương đối trong cảnh.
 */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const mid: React.CSSProperties = { ...row, justifyContent: "center" };
const col: React.CSSProperties = { ...mid, flexDirection: "column" };
const INK = "#2A211D";
const BLUE = "#5B8DB8";
const GOLD = "#E0A33F";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
const mono = (size: number, color = "#F4E9E2"): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: "pre" });
const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
const shake = (f: number, at: number, a = 16) => (f >= at ? Math.sin((f - at) * 2.3) * a * Math.exp(-(f - at) / 6) : 0);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const Ico: React.FC<{ i: IconName; s: number; c?: string; w?: number }> = ({ i, s, c = "#fff", w = 2.4 }) => <div style={{ width: s, height: s, flexShrink: 0 }}><Icon name={i} size={s} color={c} stroke={w} /></div>;
const X: React.FC<{ s: number }> = ({ s }) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" /></svg>;
const Eg: React.FC<{ x: number; y: number }> = ({ x, y }) => <div style={{ ...abs(x, y, 150, 52), borderRadius: 26, background: "#F2C14E", ...mid, ...big(32, "#2A1C08"), letterSpacing: "0" }}>VÍ DỤ</div>;
const Logo: React.FC<{ src: string; s: number }> = ({ src, s }) => <Img src={staticFile(src)} style={{ width: s, height: s, objectFit: "contain" }} />;
const Tile: React.FC<{ src: string; s: number }> = ({ src, s }) => <div style={{ width: s, height: s, ...cream(s * 0.26), ...mid }}><Logo src={src} s={s * 0.66} /></div>;
/** Cảnh phim nhỏ: hoàng hôn, xe chạy; `lum` độ sáng. */
const Scene: React.FC<{ w: number; h: number; lum?: number; t?: number }> = ({ w, h, lum = 1, t = 0 }) => (
  <div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "linear-gradient(180deg,#5C78B8,#F0A673 76%,#7A4A38)", filter: `brightness(${lum})` }}>
    <div style={{ ...abs(w * 0.66, h * 0.16, h * 0.26, h * 0.26), borderRadius: h, background: "#FFE9B0" }} />
    {[0, 1, 2, 3, 4].map((k) => { const x = ((k * w * 0.32 - t * w * 0.008) % (w * 1.6) + w * 1.6) % (w * 1.6) - w * 0.3; return <div key={k} style={{ ...abs(x, h * (0.45 - (k % 3) * 0.08), w * 0.3, h * 0.6), background: "#3A2C48", clipPath: "polygon(50% 0,100% 100%,0 100%)" }} />; })}
    <div style={{ ...abs(w * 0.36, h * 0.7 + Math.sin(t) * 2, w * 0.2, h * 0.15), borderRadius: h * 0.05, background: C.accent }}><div style={{ ...abs(w * 0.03, h * 0.11, h * 0.08, h * 0.08), borderRadius: h, background: INK }} /><div style={{ ...abs(w * 0.13, h * 0.11, h * 0.08, h * 0.08), borderRadius: h, background: INK }} /></div>
  </div>
);
const Ask: React.FC<{ text: string; f: number; at: number; w?: number }> = ({ text, f, at, w = 860 }) => (
  <div style={{ width: w, height: 130, ...clay(C.accent, 52), ...mid, gap: 20, ...big(62, "#fff"), scale: String(f < at ? 0 : popIn(f, at, 10)) }}><Ico i="chat" s={70} />{text}</div>
);

// ───────────── demo mở đầu ─────────────
/** Nhờ cắt video: bong bóng lời nhờ + dải phim, kéo chạy dọc rồi tách đôi. 940×760. */
export const AskCut: React.FC<{ at: number; cut: number; text: string }> = ({ at, cut, text }) => {
  const f = useCurrentFrame(), c = f >= cut, g = c ? popIn(f, cut, 12) : 0, sx = track(f, [[at + 2, 900], [cut, 560]]);
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={abs(40, 0, 860, 130)}><Ask text={text} f={f} at={at} /></div>
      <div style={{ ...abs(170, 160, 600, 330), ...metal(44), ...mid }}><div style={{ borderRadius: 28, overflow: "hidden" }}><Scene w={560} h={290} t={f} /></div></div>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => { const r = k >= 4; return <div key={k} style={{ ...abs(20 + k * 130, 530, 124, 170), background: INK, borderRadius: 18, padding: "22px 6px", boxSizing: "border-box", translate: r ? `${g * 60}px ${c ? Math.min(400, (f - cut) ** 2 * 1.2) : 0}px` : `${-g * 6}px 0`, rotate: r ? `${g * (k - 2) * 4}deg` : undefined }}><Scene w={112} h={126} t={k * 14 + f} /></div>; })}
      <div style={{ ...abs(sx - 60, 560, 120, 120), borderRadius: 60, background: "#fff", ...mid, rotate: `${180 + Math.sin(f * 1.4) * 14}deg`, boxShadow: "0 14px 26px rgba(0,0,0,0.4)" }}><Ico i="scissors" s={84} c={LOW} w={2.8} /></div>
    </div>
  );
};
/** Nhờ chỉnh ảnh: ảnh tối, khung chọn, thanh sáng quét qua. 940×760. */
export const AskPhoto: React.FC<{ at: number; fix: number; text: string }> = ({ at, fix, text }) => {
  const f = useCurrentFrame(), g = clamp01((f - fix) / 14);
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={abs(40, 0, 860, 130)}><Ask text={text} f={f} at={at} /></div>
      <div style={{ ...abs(90, 170, 760, 560), ...cream(24), rotate: `${-3 + Math.sin(f / 4) * 1.4}deg` }}>
        <div style={abs(30, 30, 700, 440)}><Scene w={700} h={440} lum={0.42} /><div style={{ ...abs(0, 0, 700 * g, 440), overflow: "hidden" }}><Scene w={700} h={440} lum={1.12} /></div>{g > 0 && <div style={{ ...abs(700 * g - 8, -14, 16, 468), borderRadius: 8, background: "#fff" }} />}</div>
        <div style={{ ...abs(0, 478, 760, 76), ...mid, ...big(56, "#7D6A60") }}>anh_du_lich.jpg</div>
      </div>
    </div>
  );
};
/** Claude tuôn hướng dẫn: danh sách bước dài vô tận trôi lên, số bước tăng. 940×780. */
export const GuideFlood: React.FC<{ logo: string; at: number; items: string[] }> = ({ logo, at, items }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - at), sc = t * 15, n = Math.floor(sc / 124);
  return (
    <div style={{ position: "relative", width: 940, height: 780 }}>
      <Win title="Claude" w={940} h={780} dark>
        <Eg x={24} y={430} />
        {Array.from({ length: 8 }, (_, k) => { const i = n + k - 1; return i < 0 ? null : <div key={i} style={{ ...abs(200, 90 + k * 124 - (sc % 124), 700, 108), borderRadius: 34, background: i % 2 ? "#3A302B" : C.accentSoft, ...row, gap: 22, paddingLeft: 28, boxSizing: "border-box", ...big(50, i % 2 ? "#fff" : INK) }}><span style={{ color: i % 2 ? C.accent : C.accentDeep }}>{i + 1}.</span>{items[i % items.length]}</div>; })}
        <div style={{ ...abs(24, 40, 150, 150), scale: String(1 + Math.sin(f * 1.2) * 0.05) }}><Tile src={logo} s={150} /></div>
        <div style={{ ...abs(14, 230, 170, 170), borderRadius: 85, background: C.accent, ...col, ...big(74, "#fff"), lineHeight: 1 }}>{n + 5}<span style={big(36, "#fff")}>bước</span></div>
      </Win>
    </div>
  );
};
/** Bảng nút: con trỏ nhảy bấm từng nút, nút bấm sáng lên. 940×760. */
export const ButtonMash: React.FC<{ at: number; every?: number; label?: string }> = ({ at, every = 5, label }) => {
  const f = useCurrentFrame(), I: IconName[] = ["scissors", "image", "layers", "music", "sun", "film", "wrench", "copy", "disk", "eye", "link", "trash", "bolt", "spark", "clock", "star"], O = [5, 2, 15, 8, 1, 11, 4, 14, 7, 0, 10, 3, 12, 6, 13, 9];
  const n = Math.max(0, Math.floor((f - at) / every)), cur = O[n % 16], P = (k: number): [number, number] => [28 + (k % 4) * 223, 24 + Math.floor(k / 4) * 164], [px, py] = P(O[(n + 15) % 16]), [cx, cy] = P(cur), u = clamp01(((f - at) % every) / (every * 0.55));
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <Win title="Phần mềm dựng phim" w={940} h={760} dark>
        {I.map((i, k) => { const [x, y] = P(k), on = k === cur && u >= 1 && f >= at; return <div key={k} style={{ ...abs(x, y, 210, 150), ...(on ? clay(C.accent, 40) : { background: "#3A302B", borderRadius: 40 }), ...mid, scale: on ? "0.92" : "1" }}><Ico i={i} s={86} c={on ? "#fff" : "#A89A90"} /></div>; })}
      </Win>
      <div style={{ position: "absolute", left: px + (cx - px) * u + 110, top: py + (cy - py) * u + 130 }}><Cursor size={130} /></div>
      {label && <div style={{ ...abs(520, 640, 420, 120), ...clay(LOW, 48), ...mid, ...big(58, "#fff"), rotate: "-4deg", scale: String(f < at + 3 ? 0 : popIn(f, at + 3, 8)) }}>{label}</div>}
    </div>
  );
};
/** Bốn thanh trượt bị kéo qua lại liên tục. 940×740. */
export const SliderDrag: React.FC<{ at: number; every?: number }> = ({ at, every = 7 }) => {
  const f = useCurrentFrame(), N = ["Độ sáng", "Tương phản", "Âm lượng", "Tốc độ"], n = Math.min(3, Math.max(0, Math.floor((f - at) / every)));
  const V = (k: number) => { const t = f - at - k * every; return t < 0 ? 0.18 + k * 0.12 : 0.5 + 0.38 * Math.sin(Math.min(t, every + 5) * 0.75 + k); };
  return (
    <div style={{ position: "relative", width: 940, height: 740 }}>
      <Win title="Phần mềm dựng phim" w={940} h={740}>
        {N.map((t, k) => { const v = V(k), on = k === n; return <div key={t} style={{ ...abs(28, 20 + k * 164, 884, 148), borderRadius: 40, background: on ? C.accentSoft : "#F1E8E1" }}><div style={{ ...abs(34, 10, 400, 64), ...row, ...big(50) }}>{t}</div><div style={{ ...abs(640, 10, 210, 64), ...row, justifyContent: "flex-end", ...big(50, C.accentDeep) }}>{Math.round(v * 100)}</div><div style={{ ...abs(34, 94, 816, 24), borderRadius: 12, background: "#D9CEC6" }}><div style={{ width: `${v * 100}%`, height: 24, borderRadius: 12, background: C.accent }} /></div><div style={{ ...abs(34 + v * 816 - 32, 74, 64, 64), borderRadius: 32, background: "#fff", border: `10px solid ${C.accentDeep}`, boxSizing: "border-box" }} /></div>; })}
      </Win>
      <div style={{ position: "absolute", left: 34 + 28 + V(n) * 816, top: 190 + n * 164 }}><Cursor size={120} /></div>
    </div>
  );
};
/** Kết cục: bạn ngồi máy bấm liên tục, Claude đứng cổ vũ, dấu "NGƯỜI LÀM: BẠN". 960×800. */
export const StillYou: React.FC<{ logo: string; at: number; stamp: number }> = ({ logo, at, stamp }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor((f - at) * 3.7));
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(20, 60, 600, 420), ...metal(48) }}><div style={{ ...abs(22, 22, 556, 376), borderRadius: 30, background: "#F4ECE5", overflow: "hidden" }}>{Array.from({ length: 20 }, (_, k) => { const on = k === (Math.floor(f / 2) * 7) % 20; return <div key={k} style={{ ...abs(16 + (k % 5) * 106, 16 + Math.floor(k / 5) * 88, 98, 78), borderRadius: 20, background: on ? C.accent : "#DDD1C8" }} />; })}<div style={{ ...abs(((Math.floor(f / 2) * 7) % 5) * 106 + 50, Math.floor(((Math.floor(f / 2) * 7) % 20) / 5) * 88 + 40, 90, 90) }}><Cursor size={90} /></div></div></div>
      <div style={{ ...abs(230, 480, 180, 44), background: "#3A302B" }} />
      <div style={{ ...abs(200, 420 + Math.sin(f * 1.7) * 6, 240, 250), ...col }}><div style={{ width: 170, height: 170, borderRadius: 85, background: C.accent, ...mid, boxShadow: "0 16px 30px rgba(0,0,0,0.45)" }}><Ico i="user" s={116} /></div></div>
      {[0, 1, 2].map((k) => { const t = (f + k * 6) % 18; return <div key={k} style={{ ...abs(180 + k * 120, 440 - t * 5, 24, 34), borderRadius: "50% 50% 50% 50% / 65% 65% 40% 40%", background: "#8FC4EA", opacity: 1 - t / 18 }} />; })}
      <div style={{ ...abs(660, 60, 280, 280), rotate: `${Math.sin(f / 4) * 5}deg` }}><Tile src={logo} s={250} /></div>
      <div style={{ ...abs(640, 340, 310, 100), ...cream(44), ...mid, ...big(56), scale: String(f < at + 8 ? 0 : popIn(f, at + 8, 9)) }}>Cố lên bạn!</div>
      <div style={{ ...abs(640, 470, 310, 130), borderRadius: 44, background: "#0F0B0A", ...col, ...big(66, C.accent), lineHeight: 1 }}>{n}<span style={big(38, "#B7A79C")}>lần bấm</span></div>
      <div style={{ ...abs(60, 640, 840, 150), ...clay(LOW, 56), ...mid, ...big(88, "#fff"), scale: String(f < stamp ? 0 : popIn(f, stamp, 8)), rotate: "-2deg" }}>NGƯỜI LÀM: BẠN</div>
    </div>
  );
};

// ───────────── vì sao, cây cầu ─────────────
/** AI đâm vào bảng nút bị bật ra, rồi mở cửa sổ lệnh thì chạy vèo. 940×800. */
export const AiNeedsCmd: React.FC<{ logo: string; bump: number; term: number; cmd: string }> = ({ logo, bump, term, cmd }) => {
  const f = useCurrentFrame(), T = f >= term, b = Math.max(0, f - bump), x = f < bump ? track(f, [[bump - 9, -40], [bump, 330]]) : Math.max(0, 330 - b * 26 + b * b * 0.5);
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      <div style={{ ...abs(500, 20, 420, 330), ...metal(48), translate: `${shake(f, bump, 20)}px 0`, opacity: T ? 0.4 : 1 }}>{Array.from({ length: 9 }, (_, k) => <div key={k} style={{ ...abs(26 + (k % 3) * 126, 26 + Math.floor(k / 3) * 96, 114, 84), borderRadius: 24, background: "#5A4E47" }} />)}</div>
      <div style={{ ...abs(T ? 0 : x, T ? 80 : 70, 220, 220), rotate: `${T ? 0 : -b * 2}deg` }}><Tile src={logo} s={220} /></div>
      {f >= bump && !T && <div style={{ ...abs(400, 90, 170, 170), borderRadius: 85, background: LOW, ...mid, scale: String(popIn(f, bump, 7)) }}><X s={110} /></div>}
      <div style={{ ...abs(0, 390, 940, 400), scale: String(T ? popIn(f, term, 11) : 0), transformOrigin: "10% 0" }}>
        <Win title="Dòng lệnh" w={940} h={400} dark>
          <div style={{ ...abs(34, 26, 860, 80), ...row, ...mono(58) }}><span style={{ color: CHARGE }}>{"> "}</span>{typed(cmd, (f - term - 4) * 1.7)}{f % 10 < 6 ? "▌" : ""}</div>
          {[0, 1, 2].map((k) => { const g = clamp01((f - term - 14 - k * 3) / 7); return <div key={k} style={{ ...abs(34, 124 + k * 64, 860 * g * (0.94 - k * 0.2), 40), borderRadius: 20, background: [CHARGE, C.accent, BLUE][k] }} />; })}
        </Win>
      </div>
    </div>
  );
};
/** Cây cầu: hai bờ Phần mềm và Claude Code, ván rơi xuống ghép lại, lệnh chạy qua. 960×760. */
export const BridgeUp: React.FC<{ logo: string; at: number; done: number }> = ({ logo, at, done }) => {
  const f = useCurrentFrame(), n = 7;
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      {([[0, "Phần mềm"], [690, "Claude"]] as [number, string][]).map(([x, t], k) => <React.Fragment key={t}><div style={{ ...abs(x, 420, 270, 320), ...clay(k ? C.accentDeep : "#5A4E47", 40) }}><div style={{ ...abs(0, 40, 270, 80), ...mid, ...big(50, "#fff") }}>{t}</div></div><div style={{ ...abs(x + 35, 200 + Math.sin(f / 4 + k * 2) * 6, 200, 200) }}>{k ? <Tile src={logo} s={200} /> : <div style={{ width: 200, height: 200, ...metal(52), ...mid }}><Ico i="mouse" s={130} c={C.accent} /></div>}</div></React.Fragment>)}
      {Array.from({ length: n }, (_, k) => { const a = at + (k * (done - at - 8)) / n, p = popIn(f, a, 9); return f < a ? null : <div key={k} style={{ ...abs(258 + k * 64, 424 - Math.sin(((k + 0.5) / n) * Math.PI) * 46 - (1 - p) * 420, 60, 46), ...clay(GOLD, 14), rotate: `${(k - 3) * 5 + (1 - p) * 60}deg` }} />; })}
      <svg width={960} height={400} style={{ position: "absolute", left: 0, top: 60 }}><path d="M250 330C420 180 540 180 710 330" fill="none" stroke={GOLD} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01((f - at) / Math.max(1, done - at))} 1`} /></svg>
      {f >= done && [0, 1, 2, 3].map((k) => { const u = (((f - done) * 1.6 + k * 8) % 32) / 32; return <div key={k} style={{ ...abs(690 - u * 440, 340 - Math.sin(u * Math.PI) * 60, 76, 52), borderRadius: 16, background: "#0F0B0A", ...mid, ...mono(38, CHARGE) }}>{">_"}</div>; })}
    </div>
  );
};
/** Phần mềm gập lại thành cửa sổ lệnh, rồi Claude gửi lệnh, sản phẩm tự đổi. 940×800. */
export const FoldToCli: React.FC<{ logo: string; fold: number; run: number; cmds: string[] }> = ({ logo, fold, run, cmds }) => {
  const f = useCurrentFrame(), t = clamp01((f - fold) / 12), back = t > 0.5, sx = Math.max(0.04, Math.abs(Math.cos(t * Math.PI))), R = f >= run, u = f - run;
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      <div style={{ position: "absolute", left: 0, top: 0, scale: `${sx} 1` }}>
        {!back ? <Win title="Phần mềm" w={940} h={440}>{Array.from({ length: 15 }, (_, k) => <div key={k} style={{ ...abs(28 + (k % 5) * 178, 24 + Math.floor(k / 5) * 116, 164, 102), borderRadius: 28, background: (Math.floor(f / 3) * 4) % 15 === k ? C.accent : "#E5DAD1" }} />)}</Win>
          : <Win title="Công cụ dòng lệnh" w={940} h={440} dark>{cmds.map((c, k) => { const a = run + k * 9; return <div key={c} style={{ ...abs(28, 18 + k * 112, 884, 98), borderRadius: 30, background: f >= a ? "#0F0B0A" : "#3A302B", ...row, gap: 18, paddingLeft: 28, boxSizing: "border-box", ...mono(46, f >= a ? "#F4E9E2" : "#8C7F77") }}><span style={{ color: CHARGE }}>{">"}</span>{R ? typed(c, (f - a) * 2.2) : c}<div style={{ flex: 1 }} />{f >= a + 10 && <div style={{ marginRight: 28, scale: String(popIn(f, a + 10, 7)) }}><Ico i="check" s={62} c={CHARGE} w={4} /></div>}</div>; })}</Win>}
      </div>
      <div style={{ ...abs(20, 510, 250, 250), scale: R ? String(1 + 0.05 * Math.sin(f / 2)) : "1" }}><Tile src={logo} s={240} /></div>
      {R && [0, 1, 2].map((k) => { const p = ((u * 1.3 + k * 7) % 21) / 21; return <div key={k} style={{ ...abs(280 + p * 150, 620 - Math.sin(p * 3.14) * 40, 40, 40), borderRadius: 12, background: C.accent, opacity: Math.sin(p * 3.14) }} />; })}
      <Eg x={285} y={735} />
      <div style={{ ...abs(460, 490, 470, 300), ...metal(44), ...mid }}><div style={{ borderRadius: 28, overflow: "hidden", position: "relative" }}><Scene w={430} h={260} t={f} lum={R ? 0.45 + 0.65 * clamp01((u - 8) / 16) : 0.45} />{R && u > 26 && <div style={{ ...abs(300, 130, 110, 110), borderRadius: 55, background: CHARGE, ...mid, scale: String(popIn(f, run + 26, 8)) }}><Ico i="check" s={74} w={4} /></div>}</div></div>
    </div>
  );
};

// ───────────── cài đặt ─────────────
/** Terminal Claude Code gõ 2 lệnh; phía dưới kho rồi plugin cắm vào khe. 940×800. */
export const PluginInstall: React.FC<{ logo: string; app: string; c1: [number, number]; drop: number; c2: [number, number]; plug: number; two: number }> = ({ logo, app, c1, drop, c2, plug, two }) => {
  const f = useCurrentFrame(), T = (s: string, [a, b]: [number, number]) => typed(s, ((f - a) * s.length) / Math.max(1, b - a)), L1 = "/plugin marketplace add\n  HKUDS/CLI-Anything", L2 = "/plugin install\n  cli-anything", on1 = f >= c1[0], on2 = f >= c2[0];
  const p1 = popIn(f, drop, 12), p2 = popIn(f, plug, 10);
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      <Win title="Claude Code" w={940} h={470} dark>
        {([[L1, c1, on1, drop], [L2, c2, on2, plug]] as [string, [number, number], boolean, number][]).map(([s, c, on, ok], k) => <div key={k} style={{ ...abs(28, 18 + k * 196, 884, 182), borderRadius: 38, background: "#0F0B0A", border: `5px solid ${f >= ok ? CHARGE : on ? C.accent : "#3A302B"}`, boxSizing: "border-box" }}><div style={{ ...abs(24, 40, 92, 92), borderRadius: 46, background: f >= ok ? CHARGE : on ? C.accent : "#3A302B", ...mid, ...big(56, "#fff") }}>{f >= ok ? <Ico i="check" s={62} w={4} /> : k + 1}</div><div style={{ ...abs(142, 16, 720, 150), ...mono(47), lineHeight: "70px" }}>{on ? T(s, c) : ""}{on && f < ok && f % 10 < 6 ? "▌" : ""}{!on && <span style={{ color: "#6D615A" }}>{k ? "Lệnh 2" : "Lệnh 1"}</span>}</div></div>)}
      </Win>
      <div style={{ ...abs(0, 500, 940, 300), ...cream(52) }}>
        <div style={{ ...abs(40, 16, 400, 60), ...row, ...big(46, "#7D6A60") }}>Phần plugin</div>
        {[0, 1].map((k) => <div key={k} style={{ ...abs(40 + k * 440, 84, 420, 190), borderRadius: 40, border: "6px dashed #CDBFB5", boxSizing: "border-box" }} />)}
        {f >= drop && <div style={{ ...abs(40, 84 - (1 - p1) * 400, 420, 190), ...clay(INK, 40), ...mid, gap: 20, ...big(52, "#fff"), rotate: `${(1 - p1) * 16}deg` }}><Ico i="folder" s={100} c={GOLD} />Kho</div>}
        {f >= plug && <div style={{ ...abs(480 + (1 - p2) * 500, 84, 420, 190), ...clay(CHARGE, 40), ...mid, gap: 20, ...big(52, "#fff") }}><div style={{ borderRadius: 26, overflow: "hidden", width: 130, height: 130 }}><Logo src={app} s={130} /></div>Plugin</div>}
        {f < plug && f >= drop && <div style={{ ...abs(480, 84, 420, 190), ...mid, opacity: 0.5 + 0.5 * Math.sin(f / 3) }}><Ico i="plug" s={110} c="#CDBFB5" /></div>}
        {f < drop && <div style={{ ...abs(40, 84, 420, 190), ...mid, opacity: 0.5 + 0.5 * Math.sin(f / 3) }}><Ico i="folder" s={110} c="#CDBFB5" /></div>}
      </div>
      {f >= two && <div style={{ ...abs(490, 474, 400, 104), ...clay(C.accent, 46), ...mid, ...big(78, "#fff"), scale: String(popIn(f, two, 8)), rotate: "-4deg" }}>2 LỆNH</div>}
      {f < c1[0] && <div style={{ ...abs(400, 600, 140, 140), scale: String(1 + 0.06 * Math.sin(f / 2)) }}><Tile src={logo} s={140} /></div>}
    </div>
  );
};

// ───────────── kho công cụ ─────────────
export type HubItem = { src?: string; icon?: IconName; name: string; at: number; hero?: boolean };
/** Công cụ rơi vào kệ từng cái, cái được nhắc phóng to, rồi tất cả bay vào hộp CLI-Hub. 960×800. */
export const HubGather: React.FC<{ items: HubItem[]; gather: number; name: number }> = ({ items, gather, name }) => {
  const f = useCurrentFrame(), g = f >= gather, act = items.reduce((a, it, k) => (it.hero && f >= it.at ? k : a), -1);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {[0, 1].map((k) => <div key={k} style={{ ...abs(0, 330 + k * 340, 960, 30), ...metal(15), opacity: g ? Math.max(0, 1 - (f - gather) / 10) : 1 }} />)}
      {items.map((it, k) => {
        if (f < it.at) return null;
        const p = popIn(f, it.at, 10), x = 10 + (k % 4) * 240, y = 100 + Math.floor(k / 4) * 340, hot = act === k && !g, a = gather + k * 2, u = clamp01((f - a) / 12), e = u * u;
        if (u >= 1) return null;
        return <div key={it.name} style={{ ...abs(x + (370 - x) * e, y - (1 - p) * 110 + (330 - y) * e - Math.sin(u * 3.14) * 90, 220, 230), scale: String(p * (hot ? 1.18 + Math.sin(f / 3) * 0.03 : 1) * (1 - e * 0.6)), rotate: `${u * (k % 2 ? 80 : -80)}deg`, zIndex: hot ? 5 : 1 }}><div style={{ width: 220, height: 230, ...(hot ? { ...cream(48), boxShadow: `0 0 0 12px ${C.accent}, 0 24px 40px rgba(0,0,0,0.4)` } : cream(48)), ...col, gap: 10 }}>{it.src ? <Logo src={it.src} s={120} /> : <Ico i={it.icon ?? "film"} s={120} c={C.accentDeep} />}<div style={big(it.name.length > 9 ? 36 : 42)}>{it.name}</div></div></div>;
      })}
      {g && <div style={{ ...abs(180, 170, 600, 480), scale: String(popIn(f, gather, 12) * (1 + (f < gather + 30 ? Math.sin(f * 1.5) * 0.02 : 0))) }}>
        <div style={{ ...abs(0, 110, 600, 370), ...clay(C.accent, 64) }} /><div style={{ ...abs(-30, 60, 660, 110), ...clay(C.accentDeep, 40), translate: `0 ${f < gather + 26 ? -50 : 0}px`, rotate: f < gather + 26 ? "-7deg" : "0deg" }} />
        <div style={{ ...abs(50, 220, 500, 200), ...col, ...big(120, "#fff"), lineHeight: 1.1 }}>{f >= name ? <span style={{ scale: String(popIn(f, name, 9)) }}>CLI-Hub</span> : <Ico i="layers" s={150} />}</div>
      </div>}
      {f >= name && <div style={{ ...abs(130, 690, 700, 100), ...cream(44), ...mid, ...big(54), scale: String(popIn(f, name + 5, 9)) }}>Một nơi, nhiều công cụ</div>}
    </div>
  );
};

// ───────────── chạy ngầm ─────────────
/** Lời nhờ: giữ 30 giây đầu, làm sáng; dải phim đánh dấu theo lời. 940×800. */
export const TrimAsk: React.FC<{ at: number; keep: number; bright: number }> = ({ at, keep, bright }) => {
  const f = useCurrentFrame(), k30 = clamp01((f - keep) / 12), b = clamp01((f - bright) / 12), W = 880;
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      <div style={{ ...abs(0, 0, 940, 190), ...clay(C.accent, 60), ...col, scale: String(f < at ? 0 : popIn(f, at, 10)) }}><div style={{ ...big(64, "#fff"), lineHeight: 1.22 }}>{typed("Giữ 30 giây đầu của video", (f - at) * 0.75)}</div><div style={{ ...big(64, "#fff"), lineHeight: 1.22 }}>{typed("và làm sáng lên", (f - bright + 10) * 0.9)}{f % 10 < 6 ? "▌" : ""}</div></div>
      {f >= at + 5 && <Eg x={780} y={-34} />}
      <div style={{ ...abs(140, 220, 660, 370), ...metal(44), ...mid }}><div style={{ borderRadius: 28, overflow: "hidden", position: "relative" }}><Scene w={620} h={330} t={f} lum={0.42 + b * 0.7} />{f >= bright && <div style={{ ...abs(470, 30, 120, 120), borderRadius: 60, background: GOLD, ...mid, scale: String(popIn(f, bright, 8)), rotate: `${f * 4}deg` }}><Ico i="sun" s={84} /></div>}</div></div>
      <div style={{ ...abs(30, 640, W, 120), borderRadius: 30, background: "#D9CEC6" }}><div style={{ width: W, height: 120, borderRadius: 30, background: "#8C7F77" }} /><div style={{ ...abs(0, 0, W * (1 - 0.6 * k30), 120), ...clay(C.accent, 30), boxShadow: "none", ...mid, ...big(56, "#fff") }}>{f >= keep ? "0 → 30 giây" : "Cả video"}</div></div>
      <div style={{ ...abs(30 + W * (1 - 0.6 * k30) - 50, 620, 100, 160), ...mid }}><div style={{ width: 16, height: 160, borderRadius: 8, background: INK }} /></div>
    </div>
  );
};
/** Claude gọi phần mềm chạy ngầm: bánh răng quay trong hộp tối, ra tệp; cửa sổ giao diện bị gạch. 960×800. */
export const SilentRun: React.FC<{ logo: string; app: string; call: number; run: number; nogui: number }> = ({ logo, app, call, run, nogui }) => {
  const f = useCurrentFrame(), R = f >= run, g = clamp01((f - run) / Math.max(1, nogui - run + 4)), N = f >= nogui;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={abs(0, 40, 230, 230)}><Tile src={logo} s={230} /></div>
      {f >= call && [0, 1, 2].map((k) => { const p = (((f - call) * 1.5 + k * 7) % 21) / 21; return <div key={k} style={{ ...abs(250 + p * 100, 130, 60, 46), borderRadius: 14, background: INK, ...mid, ...mono(32, CHARGE), opacity: Math.sin(p * 3.14) }}>{">_"}</div>; })}
      <div style={{ ...abs(380, 0, 580, 320), ...metal(56) }}>
        <div style={{ ...abs(30, 30, 200, 200), rotate: `${R ? f * 7 : 0}deg` }}><svg width={200} height={200} viewBox="-50 -50 100 100">{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-9} y={-48} width={18} height={24} rx={5} fill={C.accent} transform={`rotate(${k * 45})`} />)}<circle r={34} fill={C.accent} /><circle r={14} fill="#2A211D" /></svg></div>
        <div style={{ ...abs(250, 40, 310, 90), ...row, ...big(72, "#fff") }}>{app}</div><div style={{ ...abs(250, 126, 310, 70), ...row, gap: 12, ...big(48, R ? CHARGE : "#8C7F77") }}><Ico i="moon" s={52} c={R ? CHARGE : "#8C7F77"} />chạy ngầm</div>
        <div style={{ ...abs(30, 250, 520, 40), borderRadius: 20, background: "#0F0B0A" }}><div style={{ width: `${g * 100}%`, height: 40, borderRadius: 20, background: CHARGE }} /></div>
      </div>
      <div style={{ ...abs(0, 370, 460, 420), ...cream(48), scale: String(g >= 1 ? 1 + 0.08 * Math.exp(-(f - nogui - 4) / 6) : 1) }}><div style={{ ...abs(25, 25, 410, 270), borderRadius: 30, overflow: "hidden" }}><Scene w={410} h={270} t={f} lum={0.42 + g * 0.7} /></div><div style={{ ...abs(0, 305, 460, 100), ...mid, gap: 14, ...big(56) }}>{g >= 1 ? <><Ico i="check" s={70} c={CHARGE} w={4} />Xong, 30 giây</> : `Đang làm ${Math.round(g * 100)}%`}</div></div>
      <div style={{ ...abs(500, 370, 460, 420), scale: String(N ? popIn(f, nogui, 11) : 0) }}>
        <div style={{ opacity: 0.45 }}><Win title="Giao diện" w={460} h={300}>{Array.from({ length: 8 }, (_, k) => <div key={k} style={{ ...abs(20 + (k % 4) * 106, 20 + Math.floor(k / 4) * 104, 96, 90), borderRadius: 22, background: "#CDBFB5" }} />)}</Win></div>
        <div style={{ ...abs(140, 60, 180, 180), borderRadius: 90, background: LOW, ...mid, scale: String(f < nogui + 5 ? 0 : popIn(f, nogui + 5, 7)) }}><X s={120} /></div>
        <div style={{ ...abs(0, 316, 460, 100), ...clay(CHARGE, 40), ...mid, ...big(58, "#fff") }}>Không cần mở</div>
      </div>
    </div>
  );
};

// ───────────── tự viết công cụ ─────────────
/** Lệnh /cli-anything → thư mục mã nguồn bị quét → công cụ ghép ra → bài kiểm tra tick. 960×800. */
export const SourceToTool: React.FC<{ type: number; read: number; write: number; test: number; cmd: string }> = ({ type, read, write, test, cmd }) => {
  const f = useCurrentFrame(), code = ["ham mo_tep()", "ham cat_video()", "ham do_sang()", "ham xuat_file()", "ham them_chu()"], sy = 40 + ((f * 13) % 290);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 120), borderRadius: 44, background: "#0F0B0A", border: `5px solid ${C.accent}`, boxSizing: "border-box", ...row, paddingLeft: 34, ...mono(50) }}>{typed(cmd, (f - type) * 1.3)}{f % 10 < 6 ? "▌" : ""}</div>
      <div style={{ ...abs(0, 150, 460, 400), ...cream(44), overflow: "hidden" }}>
        <div style={{ ...abs(26, 14, 420, 70), ...row, gap: 14, ...big(50) }}><Ico i="folder" s={62} c={GOLD} />Mã nguồn</div>
        {code.map((c, k) => <div key={c} style={{ ...abs(26, 92 + k * 60, 410, 54), ...mono(36, f >= read && sy > 60 + k * 60 && sy < 170 + k * 60 ? C.accentDeep : "#7D6A60") }}>{c}</div>)}
        {f >= read && <div style={{ ...abs(0, sy, 460, 14), background: C.accent, boxShadow: `0 0 34px 10px ${C.accent}` }} />}
      </div>
      {f >= read && [0, 1, 2, 3].map((k) => { const p = (((f - read) * 1.5 + k * 5) % 20) / 20; return <div key={k} style={{ ...abs(440 + p * 90, 240 + k * 60, 34, 34), borderRadius: 10, background: [C.accent, BLUE, GOLD, CHARGE][k], opacity: Math.sin(p * 3.14), zIndex: 3 }} />; })}
      <div style={{ ...abs(500, 150, 460, 400), ...metal(44) }}>
        <div style={{ ...abs(26, 14, 420, 70), ...row, gap: 14, ...big(50, "#fff") }}><Ico i="wrench" s={62} c={f >= write ? C.accent : "#6D615A"} />Công cụ</div>
        {["cat", "do-sang", "xuat", "them-chu"].map((c, k) => { const a = write + k * 5; return <div key={c} style={{ ...abs(26, 96 + k * 74, 408, 64), borderRadius: 22, background: f >= a ? C.accent : "#3A302B", ...row, paddingLeft: 24, boxSizing: "border-box", ...mono(42, "#fff"), scale: f >= a ? String(0.7 + 0.3 * popIn(f, a, 8)) : "1" }}>{f >= a ? `> ${c}` : ""}</div>; })}
      </div>
      <div style={{ ...abs(0, 580, 960, 210), ...clay(f >= test + 18 ? CHARGE : "#5A4E47", 52) }}>
        <div style={{ ...abs(40, 16, 700, 70), ...row, ...big(56, "#fff") }}>Bài kiểm tra</div><Eg x={770} y={24} />
        {Array.from({ length: 8 }, (_, k) => { const a = test + k * 2.2; return <div key={k} style={{ ...abs(40 + k * 112, 98, 96, 90), borderRadius: 28, background: f >= a ? "#fff" : "rgba(255,255,255,0.16)", ...mid, scale: f >= a ? String(0.6 + 0.4 * popIn(f, a, 7)) : "1" }}>{f >= a && <Ico i="check" s={66} c="#2F8F62" w={4.2} />}</div>; })}
      </div>
    </div>
  );
};
/** Hai đường đua thời gian: phần mềm nhỏ về đích, phần mềm phức tạp còn chạy, rồi gọi bổ sung. 960×800. */
export const BuildRace: React.FC<{ at: number; fast: number; slow: number; more: number }> = ({ at, fast, slow, more }) => {
  const f = useCurrentFrame(), a = clamp01((f - at) / Math.max(1, fast - at)), b = f < slow ? 0 : Math.min(0.62, (f - slow) * 0.0125) + (f >= more ? 0.3 * clamp01((f - more - 4) / 16) : 0);
  const P7: [IconName, string][] = [["search", "Phân tích"], ["layers", "Thiết kế"], ["code", "Viết"], ["calendar", "Kế hoạch"], ["check", "Kiểm tra"], ["file", "Ghi chép"], ["cube", "Đóng gói"]], n7 = Math.min(6, Math.floor(((f - at) / Math.max(1, more - at)) * 7.4));
  const L = (y: number, icon: IconName, t: string, v: number, c: string, tag: string, done: boolean) => (
    <div style={{ ...abs(0, y, 960, 250), ...cream(52) }}>
      <div style={{ ...abs(36, 20, 620, 90), ...row, gap: 20, ...big(60) }}><Ico i={icon} s={78} c={c} />{t}</div>
      <div style={{ ...abs(600, 24, 330, 84), borderRadius: 42, background: done ? CHARGE : INK, ...mid, ...big(50, "#fff") }}>{tag}</div>
      <div style={{ ...abs(36, 140, 888, 76), borderRadius: 38, background: "#E2D8CF" }}><div style={{ width: 76 + v * 812, height: 76, borderRadius: 38, background: c }} /><div style={{ ...abs(v * 812 + 4, 4 + Math.sin(f * 1.4) * 3, 68, 68), borderRadius: 34, background: "#fff", ...mid }}><Ico i={done ? "check" : "wrench"} s={46} c={c} w={3.4} /></div></div>
    </div>
  );
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {L(0, "cube", "Đơn giản", a, C.accent, a >= 1 ? "10–15 phút" : `${Math.round(a * 12)} phút`, a >= 1)}
      {L(275, "layers", "Phức tạp", b, BLUE, f < slow ? "Chờ…" : "Lâu hơn", false)}
      {f < more && <div style={{ ...abs(0, 560, 960, 230), ...metal(52) }}><div style={{ ...abs(40, 16, 880, 70), ...row, ...big(52, "#fff") }}>Tự chạy đủ 7 bước</div>
        {P7.map(([i, t], k) => { const on = k <= n7, cur = k === n7; return <div key={t} style={{ ...abs(22 + k * 132, 92, 124, 124), borderRadius: 34, background: cur ? C.accent : on ? "#3E8F60" : "#3A302B", ...col, gap: 4, ...big(27, "#fff"), scale: cur ? String(1.08 + Math.sin(f / 2) * 0.03) : "1" }}><Ico i={i} s={58} />{t}</div>; })}</div>}
      <div style={{ ...abs(0, 560, 960, 230), ...metal(52), scale: String(f < more ? 0 : popIn(f, more, 10)) }}><div style={{ ...abs(40, 24, 880, 80), ...row, gap: 18, ...big(60, "#fff") }}><Ico i="chat" s={72} c={C.accent} />Bảo nó bổ sung thêm</div><div style={{ ...abs(40, 118, 880, 84), borderRadius: 30, background: "#0F0B0A", ...row, paddingLeft: 28, boxSizing: "border-box", ...mono(46, CHARGE) }}>{typed("/cli-anything:refine", (f - more - 2) * 1.5)}{f % 10 < 6 ? "▌" : ""}</div></div>
    </div>
  );
};

// ───────────── giới hạn ─────────────
/** Điều khiển từ xa bắn vào các ứng dụng: vài cái nhận, vài cái bật dội. 960×800. */
export const RemoteFail: React.FC<{ at: number; every?: number; stamp: number }> = ({ at, every = 6, stamp }) => {
  const f = useCurrentFrame(), I: [IconName, boolean][] = [["film", true], ["lock", false], ["image", true], ["gamepad", false], ["cube", true], ["shield", false]], n = Math.floor((f - at) / every);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {I.map(([i, ok], k) => { const h = n >= k, x = 330 + (k % 3) * 212, y = Math.floor(k / 3) * 250; return <React.Fragment key={i}><div style={{ ...abs(x, y + 10, 196, 220), ...clay(h ? (ok ? CHARGE : LOW) : "#5A4E47", 48), ...col, gap: 8, translate: `${h && !ok ? shake(f, at + k * every, 18) : 0}px 0` }}><Ico i={i} s={110} />{h && <div style={{ scale: String(popIn(f, at + k * every, 7)) }}>{ok ? <Ico i="check" s={62} w={4.4} /> : <X s={56} />}</div>}</div>{n === k && <div style={{ ...abs(200, 240, Math.hypot(x + 60 - 200, y + 120 - 240), 16), background: ok ? CHARGE : LOW, borderRadius: 8, transformOrigin: "0 50%", rotate: `${Math.atan2(y + 120 - 240, x + 60 - 200)}rad`, zIndex: 0 }} />}</React.Fragment>; })}
      <div style={{ ...abs(40, 90, 190, 330), ...metal(60), rotate: `${8 + Math.sin(f / 2) * 3}deg` }}><div style={{ ...abs(45, 34, 100, 100), borderRadius: 50, background: f % 6 < 3 ? C.accent : C.accentDeep }} />{[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ ...abs(34 + (k % 2) * 68, 160 + Math.floor(k / 2) * 52, 54, 38), borderRadius: 14, background: "#5A4E47" }} />)}</div>
      <div style={{ ...abs(0, 540, 960, 250), ...clay(LOW, 60), ...col, scale: String(f < stamp ? 0 : popIn(f, stamp, 9)) }}><div style={{ ...big(92, "#fff"), lineHeight: 1.18 }}>KHÔNG PHẢI</div><div style={{ ...big(92, "#fff"), lineHeight: 1.18 }}>CÁI GÌ CŨNG ĐƯỢC</div></div>
    </div>
  );
};
/** Công cụ gọi vào máy trống → báo thiếu; cài phần mềm thật vào thì chạy. 960×800. */
export const NeedRealApp: React.FC<{ call: number; put: number }> = ({ call, put }) => {
  const f = useCurrentFrame(), ok = f >= put, p = popIn(f, put, 11), miss = f >= call && !ok;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 150, 220, 220), ...clay(C.accent, 54), ...col, ...big(50, "#fff") }}><Ico i="wrench" s={110} />Công cụ</div>
      {[0, 1, 2].map((k) => { const u = (((f - 4) * 1.5 + k * 7) % 21) / 21; return <div key={k} style={{ ...abs(235 + u * 100, 238, 40, 40), borderRadius: 12, background: ok ? CHARGE : LOW, opacity: Math.sin(u * 3.14) }} />; })}
      <div style={{ ...abs(360, 0, 600, 430), ...metal(52) }}><div style={{ ...abs(24, 24, 552, 382), borderRadius: 34, background: "#F4ECE5" }}>
        <div style={{ ...abs(126, 40, 300, 300), borderRadius: 64, border: `8px dashed ${miss ? LOW : "#CDBFB5"}`, boxSizing: "border-box", ...mid, translate: `${shake(f, call, 16)}px 0`, ...big(190, miss ? LOW : "#CDBFB5") }}>{!ok && "?"}</div>
        {ok && <div style={{ ...abs(126, 40 - (1 - p) * 420, 300, 300), ...clay(BLUE, 64), ...col, ...big(50, "#fff"), rotate: `${(1 - p) * 20}deg` }}><Ico i="film" s={150} />Phần mềm</div>}
        {ok && f >= put + 8 && <div style={{ ...abs(390, 260, 130, 130), borderRadius: 65, background: CHARGE, ...mid, scale: String(popIn(f, put + 8, 8)) }}><Ico i="check" s={90} w={4} /></div>}
      </div></div>
      <div style={{ ...abs(0, 480, 960, 310), ...clay(GOLD, 60), ...col, scale: String(f < call + 6 ? 0 : popIn(f, call + 6, 10)) }}><div style={{ ...big(96, "#2A1C08"), lineHeight: 1.22 }}>PHẦN MỀM THẬT</div><div style={{ ...big(84, "#2A1C08"), lineHeight: 1.22 }}>PHẢI CÀI TRÊN MÁY</div></div>
    </div>
  );
};
/** Hai hộp: có mã nguồn (mở, thanh cao) và phần mềm đóng (khoá, thanh tụt). 960×800. */
export const OpenVsClosed: React.FC<{ open: number; closed: number; drop: number }> = ({ open, closed, drop }) => {
  const f = useCurrentFrame(), B = (x: number, on: boolean, at: number, ok: boolean) => { const v = ok ? 0.9 * clamp01((f - at) / 12) : f < drop ? 0.55 * clamp01((f - at) / 10) : 0.55 - 0.37 * clamp01((f - drop) / 10); return (
    <div style={{ ...abs(x, 0, 465, 540), ...cream(56), opacity: on ? 1 : 0.45, translate: `${ok ? 0 : shake(f, drop, 14)}px 0` }}>
      <div style={{ ...abs(132, 26, 200, 200), ...clay(ok ? CHARGE : "#5A4E47", 56), ...mid, scale: on ? String(0.7 + 0.3 * popIn(f, at, 9)) : "1" }}><Ico i={ok ? "code" : "lock"} s={130} /></div>
      <div style={{ ...abs(0, 236, 465, 90), ...mid, ...big(56) }}>{ok ? "Có mã nguồn" : "Phần mềm đóng"}</div>
      <div style={{ ...abs(36, 344, 393, 70), borderRadius: 35, background: "#E2D8CF", overflow: "hidden" }}><div style={{ width: `${v * 100}%`, height: 70, borderRadius: 35, background: ok ? CHARGE : LOW }} /></div>
      <div style={{ ...abs(0, 426, 465, 90), ...mid, ...big(56, ok ? "#2F8F62" : LOW) }}>{on ? (ok ? "Kết quả tốt" : f >= drop ? "Kém đi nhiều" : "…") : ""}</div>
    </div>); };
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {B(0, f >= open, open, true)}{B(495, f >= closed, closed, false)}
      <div style={{ ...abs(0, 570, 960, 220), ...clay(GOLD, 56), ...col, scale: String(f < open + 4 ? 0 : popIn(f, open + 4, 10)) }}><div style={{ ...big(74, "#2A1C08"), lineHeight: 1.22 }}>TẠO CÔNG CỤ MỚI</div><div style={{ ...big(88, "#2A1C08"), lineHeight: 1.2 }}>CẦN MÃ NGUỒN</div></div>
    </div>
  );
};
/** Ba điều kiện hiện lần lượt, từng thẻ bay vào và được tick. 960×780. */
export const NeedCards: React.FC<{ rows: { at: number; src?: string; icon?: IconName; text: string; sub: string; c: string }[] }> = ({ rows }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      {rows.map((r, k) => { const on = f >= r.at, p = popIn(f, r.at, 12), cur = on && (k === rows.length - 1 || f < rows[k + 1].at); return !on ? <div key={r.text} style={{ ...abs(0, k * 262, 960, 240), borderRadius: 56, border: "6px dashed #CDBFB5", boxSizing: "border-box", ...mid, ...big(90, "#CDBFB5"), opacity: 0.6 + 0.4 * Math.sin(f / 4 + k) }}>{k + 1}</div>
        : <div key={r.text} style={{ ...abs((1 - p) * (k % 2 ? 900 : -900), k * 262, 960, 240), ...(cur ? clay(r.c, 56) : cream(56)), ...row, gap: 36, padding: "0 44px", boxSizing: "border-box" }}><div style={{ width: 164, height: 164, flexShrink: 0, ...cream(46), ...mid, rotate: cur ? `${Math.sin(f / 2.5) * 6}deg` : undefined }}>{r.src ? <Logo src={r.src} s={112} /> : <Ico i={r.icon ?? "chip"} s={112} c={r.c} />}</div><div style={{ flex: 1 }}><div style={{ ...big(66, cur ? "#fff" : INK), lineHeight: 1.18 }}>{r.text}</div><div style={{ ...big(50, cur ? "#fff" : "#7D6A60"), lineHeight: 1.2 }}>{r.sub}</div></div>{f >= r.at + 9 && <div style={{ width: 100, height: 100, flexShrink: 0, borderRadius: 50, background: cur ? "#fff" : CHARGE, ...mid, scale: String(popIn(f, r.at + 9, 8)) }}><Ico i="check" s={70} c={cur ? r.c : "#fff"} w={4} /></div>}</div>; })}
    </div>
  );
};
/** Nhân bản tệp: bản sao tách ra cho AI làm, bản gốc bị khoá. 960×800. */
export const CopyFirst: React.FC<{ logo: string; copy: number; work: number; lock: number }> = ({ logo, copy, work, lock }) => {
  const f = useCurrentFrame(), g = f < copy ? 0 : popIn(f, copy, 13), W = f >= work, L = f >= lock;
  const F = (t: string, x: number, c: string, z: number, sh: number, body: React.ReactNode) => <div style={{ ...abs(x + sh, 0, 400, 480), ...cream(48), zIndex: z, border: `10px solid ${c}`, boxSizing: "border-box" }}><div style={{ ...abs(25, 25, 330, 240), borderRadius: 28, overflow: "hidden" }}>{body}</div><div style={{ ...abs(0, 280, 380, 90), ...mid, ...big(68) }}>{t}</div><div style={{ ...abs(0, 362, 380, 70), ...mid, ...mono(38, "#7D6A60") }}>{t === "Bản gốc" ? "phim.mp4" : "phim-sao.mp4"}</div></div>;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {F("Bản gốc", 280 - g * 260, L ? CHARGE : "#CDBFB5", 1, 0, <Scene w={330} h={240} t={0} lum={0.8} />)}
      {f >= copy && F("Bản sao", 280 + g * 260, C.accent, 2, 0, <><Scene w={330} h={240} t={f} lum={W ? 0.8 + 0.35 * Math.abs(Math.sin(f / 5)) : 0.8} /></>)}
      {W && <div style={{ ...abs(770 + Math.sin(f / 2) * 14, 130, 170, 170), zIndex: 4, scale: String(popIn(f, work, 9)) }}><Tile src={logo} s={160} /></div>}
      {L && <div style={{ ...abs(110, 40, 220, 220), borderRadius: 110, background: CHARGE, ...mid, zIndex: 4, scale: String(popIn(f, lock, 8)), boxShadow: "0 20px 36px rgba(0,0,0,0.35)" }}><Ico i="lock" s={140} w={2.8} /></div>}
      <div style={{ ...abs(0, 520, 960, 270), ...clay(L ? LOW : GOLD, 60), ...col, scale: String(f < copy ? 0 : L ? 0.85 + 0.15 * popIn(f, lock, 8) : popIn(f, copy, 10)) }}><div style={{ ...big(94, L ? "#fff" : "#2A1C08"), lineHeight: 1.2 }}>{L ? "ĐỪNG GIAO NGAY" : "LÀM TRÊN"}</div><div style={{ ...big(108, L ? "#fff" : "#2A1C08"), lineHeight: 1.16 }}>{L ? "BẢN GỐC" : "BẢN SAO"}</div></div>
    </div>
  );
};
/** Các ứng dụng xoay quanh rồi chập vào nhau thành logo dự án, tên bật ra dưới. 940×800. */
export const ProjectPop: React.FC<{ src: string; name: string; lock: number }> = ({ src, name, lock }) => {
  const f = useCurrentFrame(), on = f >= lock, r = 300 * (1 - clamp01((f - lock + 12) / 12) ** 2), I: IconName[] = ["film", "image", "cube", "music", "layers", "scissors"];
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      {!on && I.map((i, k) => { const a = f / 9 + (k * Math.PI) / 3; return <div key={i} style={{ ...abs(470 - 90 + Math.cos(a) * r * 1.15, 320 - 90 + Math.sin(a) * r * 0.85, 180, 180), ...(k % 2 ? cream(48) : clay(C.accent, 48)), ...mid, scale: String(popIn(f, 2 + k * 2, 10)) }}><Ico i={i} s={108} c={k % 2 ? C.accentDeep : "#fff"} /></div>; })}
      {!on && <div style={{ ...abs(390, 240, 160, 160), borderRadius: 80, background: "#0F0B0A", ...mid, ...mono(70, CHARGE), scale: String(1 + Math.sin(f / 2) * 0.06) }}>{">_"}</div>}
      {on && <div style={{ ...abs(200, 20, 540, 540), ...cream(120), ...mid, scale: String(popIn(f, lock, 10)), rotate: `${Math.sin(f / 7) * 2}deg` }}><div style={{ width: 490, height: 490, borderRadius: 100, overflow: "hidden" }}><Logo src={src} s={490} /></div></div>}
      {on && <div style={{ ...abs(60, 610, 820, 170), ...clay(C.accent, 60), ...col, scale: String(f < lock + 6 ? 0 : popIn(f, lock + 6, 9)) }}><div style={{ ...big(100, "#fff"), lineHeight: 1 }}>{name}</div><div style={{ ...big(46, "#fff"), lineHeight: 1.2 }}>mã nguồn mở</div></div>}
    </div>
  );
};
