import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/* Tìm khách & thư chào hàng: lật website, tìm chủ, đoán email, gõ thư, gửi, bản đồ ghim, dấu hiệu, cổng duyệt, bàn trả lời, bảng luật… Tên người và doanh nghiệp đều là giả. */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const mid: React.CSSProperties = { ...row, justifyContent: "center" };
const INK = "#2A211D", NAVY = "#244B62";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
const mono = (size: number, color = INK): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: "pre" });
const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
const push = (f: number, at: number) => (f >= at && f < at + 6 ? 0.93 : 1);
const SKIN = ["#F0C9A8", "#D9A47C", "#F4D7BE", "#C98F68", "#EBC09A", "#DDB08C"], SHIRT = ["#5B8DB8", "#E07A5F", "#6BBF8A", "#B78BC9", "#E0B04C", "#7D8FA8"];

export const Envelope: React.FC<{ w?: number; color?: string; children?: React.ReactNode }> = ({ w = 200, color = "#FBF8F4", children }) => (
  <div style={{ position: "relative", width: w, height: w * 0.66, borderRadius: w * 0.09, background: color, boxShadow: "inset 0 -6px 12px rgba(120,90,70,0.2), 0 16px 26px rgba(0,0,0,0.3)", overflow: "hidden" }}>
    <svg width={w} height={w * 0.66} viewBox="0 0 100 66" style={{ position: "absolute", inset: 0 }}><path d="M2 4 L50 40 L98 4" fill="none" stroke={shade(color, -0.22)} strokeWidth={4} strokeLinejoin="round" /></svg>{children}
  </div>
);
export const Face: React.FC<{ k: number; size?: number }> = ({ k, size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ borderRadius: "50%", background: "#EFE7E0" }}><path d="M12 104 C12 74 30 64 50 64 C70 64 88 74 88 104Z" fill={SHIRT[k % 6]} /><circle cx={50} cy={42} r={21} fill={SKIN[k % 6]} /><path d={k % 2 ? "M27 44 C25 16 75 16 73 44 C68 30 58 28 50 30 C42 28 32 30 27 44Z" : "M28 40 C28 18 72 16 72 40 L68 32 C56 34 42 32 34 28Z"} fill="#3A2C26" /></svg>
);

/** Hộp sản phẩm rơi xuống, 5 sao nảy ra. 620×560. */
export const ProductPop: React.FC<{ at: number; star: number }> = ({ at, star }) => {
  const f = useCurrentFrame(), y = between(f, at, at + 9, -500, 0), sq = f >= at + 7 ? 1 - 0.2 * Math.exp(-(f - at - 7) / 3) : 1;
  return (
    <div style={{ position: "relative", width: 620, height: 560 }}>
      <div style={{ ...abs(130, 180 + y, 360, 360), ...clay(C.accent, 44), transformOrigin: "50% 100%", scale: `${2 - sq} ${sq}`, ...mid }}><div style={{ ...abs(150, 0, 60, 360), background: shade(C.accent, 0.4) }} /><div style={{ width: 170, height: 170, borderRadius: 85, background: "#FBF8F4", ...mid, zIndex: 1 }}><Icon name="check" size={120} color={CHARGE} stroke={3.4} /></div></div>
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ ...abs(20 + k * 120, 20 + Math.abs(k - 2) * 26, 110, 110), scale: String(f >= star + k * 2 ? popIn(f, star + k * 2, 8) : 0), rotate: `${(k - 2) * 9}deg` }}><Icon name="star" size={110} color="#F2C14E" stroke={3} /></div>)}
    </div>
  );
};

/** Khách khen: bong bóng chat nhảy vào từng cái, tim bay. 800×520. */
export const HappyChat: React.FC<{ at: number; items: string[] }> = ({ at, items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 800, height: 520 }}>
      {items.map((t, k) => { const a = at + k * 6, p = popIn(f, a, 11); return f >= a ? <div key={t} style={{ ...abs(k % 2 ? 180 : 0, k * 170, 620, 140), ...row, gap: 22, flexDirection: k % 2 ? "row-reverse" : "row", scale: String(p), transformOrigin: k % 2 ? "100% 50%" : "0 50%" }}><Face k={k + 1} size={130} /><div style={{ ...(k % 2 ? clay(C.accent, 44) : cream(44)), padding: "26px 40px", ...big(48, k % 2 ? "#fff" : INK) }}>{t}</div></div> : null; })}
      {Array.from({ length: 9 }, (_, k) => { const t = ((f - at) / 26 + k / 9) % 1; return f > at + 5 ? <svg key={k} width={64} height={64} viewBox="0 0 24 24" style={{ ...abs(80 + rnd(k) * 640, 470 - t * 480, 64, 64), opacity: Math.sin(t * 3.14), scale: String(0.6 + rnd(k + 4) * 0.6) }}><path d="M12 21C5 15 2 11 2 7.500A5 5 0 0 1 12 6A5 5 0 0 1 22 7.500C22 11 19 15 12 21Z" fill={LOW} /></svg> : null; })}
    </div>
  );
};

const SITES: [string, string, IconName][] = [["Nha khoa Mây", "#5B8DB8", "user"], ["Spa Lá Xanh", "#6BBF8A", "sun"], ["Gara Phát", "#7D8FA8", "gamepad"], ["Tiệm bánh Mật", "#E0B04C", "gift"], ["Gym Đỉnh", "#C2553C", "bolt"], ["Studio Nắng", "#B78BC9", "film"], ["Quán Cà Phê", "#8A6A52", "cart"]];
const Site: React.FC<{ k: number; w: number; h: number }> = ({ k, w, h }) => {
  const [n, c, i] = SITES[((k % 7) + 7) % 7], alt = k % 2;
  return (
    <div style={{ width: w, height: h, background: "#FBF8F4", position: "relative", overflow: "hidden" }}>
      <div style={{ ...abs(0, 0, w, h * 0.42), background: `linear-gradient(135deg, ${c}, ${shade(c, -0.25)})`, ...row, justifyContent: alt ? "flex-end" : "flex-start", gap: 24, padding: "0 40px", boxSizing: "border-box", ...big(62, "#fff") }}><Icon name={i} size={96} color="#fff" />{n}</div>
      {[0, 1, 2].map((j) => <div key={j} style={{ ...abs(30 + j * ((w - 60) / 3), h * 0.49, (w - 60) / 3 - 20, h * 0.25), borderRadius: 20, background: shade(c, 0.6 + j * 0.08) }} />)}
      {[0, 1].map((j) => <div key={j} style={{ ...abs(30, h * (0.81 + j * 0.09), w * (alt ? 0.8 - j * 0.3 : 0.5 + j * 0.3), 22), borderRadius: 11, background: "#DDD2C8" }} />)}
    </div>
  );
};
/** Lật hết website này tới website khác, kính lúp soi, bộ đếm chạy. 900×640. */
export const SiteFlip: React.FC<{ at: number; every?: number; count?: number }> = ({ at, every = 9, count = 37 }) => {
  const f = useCurrentFrame(), u = Math.max(0, (f - at) / every), k = Math.floor(u), t = Math.min(1, (u - k) * 2.2), e = 1 - (1 - t) ** 3, a = f / 6;
  return (
    <div style={{ position: "relative", width: 900, height: 640 }}>
      <div style={{ ...abs(0, 0, 900, 640), ...metal(36), overflow: "hidden" }}>
        <div style={{ ...abs(0, 0, 900, 84), ...row, gap: 12, padding: "0 28px" }}>{[LOW, "#F2C14E", CHARGE].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}<div style={{ marginLeft: 16, width: 540, height: 54, borderRadius: 27, background: "#fff", ...row, paddingLeft: 24, ...mono(28) }}>website-{count + k}.example</div></div>
        <div style={{ ...abs(16, 84, 868, 540), overflow: "hidden", borderRadius: 24 }}>
          {k > 0 && <div style={abs(0, -540 * e, 868, 540)}><Site k={k - 1} w={868} h={540} /></div>}
          <div style={abs(0, k > 0 ? 540 * (1 - e) : 0, 868, 540)}><Site k={k} w={868} h={540} /></div>
        </div>
      </div>
      <div style={{ ...abs(640, -44, 290, 100), ...clay(LOW, 34), ...mid, ...big(46, "#fff"), scale: String(1 + 0.14 * (1 - t)), rotate: "4deg" }}>Trang {count + k}</div>
      <div style={{ ...abs(330 + Math.cos(a) * 250, 230 + Math.sin(a * 1.3) * 130, 230, 230), borderRadius: 115, border: `20px solid ${C.accent}`, boxSizing: "border-box", background: "rgba(255,255,255,0.25)", boxShadow: "0 24px 40px rgba(0,0,0,0.4)" }}><div style={{ ...abs(168, 176, 110, 34), borderRadius: 17, background: C.accentDeep, rotate: "45deg", transformOrigin: "0 50%" }} /></div>
    </div>
  );
};

/** Lưới người, từng thẻ lật ra chức danh, một người là đích. 880×600. */
export const OwnerHunt: React.FC<{ at: number; roles: string[]; target: number; every?: number; found: string }> = ({ at, roles, target, every = 3, found }) => {
  const f = useCurrentFrame(), order = [...roles.keys()].filter((k) => k !== target).concat(target), done = at + (roles.length - 1) * every + 6;
  return (
    <div style={{ position: "relative", width: 880, height: 600 }}>
      {roles.map((r, k) => { const a = at + order.indexOf(k) * every, t = Math.min(1, Math.max(0, (f - a) / 7)), open = t > 0.5, hit = k === target && f >= done, z = hit ? popIn(f, done, 9) : 0, dim = f >= done && !hit; return (
        <div key={k} style={{ ...abs((k % 3) * 300, Math.floor(k / 3) * 306, 280, 290), zIndex: hit ? 5 : 1, scale: String(1 + 0.2 * z), opacity: dim ? 0.45 : 1 }}>
          <div style={{ width: 280, height: 290, ...(open ? cream(36) : metal(36)), scale: `${Math.max(0.04, Math.abs(Math.cos(t * Math.PI)))} 1`, border: hit ? `8px solid ${CHARGE}` : undefined, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
            {open ? <><Face k={k} size={150} /><div style={big(40, hit ? CHARGE : INK)}>{hit ? found : r}</div></> : <div style={big(150, C.accent)}>?</div>}
          </div>
        </div>); })}
    </div>
  );
};

/** Thử từng địa chỉ email: gõ, sai, gõ, sai, đúng. 880×(n·150). */
export const EmailGuess: React.FC<{ at: number; rows: [string, boolean][]; every?: number; okText?: string }> = ({ at, rows, every = 9, okText = "Đúng" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 880, display: "flex", flexDirection: "column", gap: 26 }}>
      {rows.map(([t, ok], k) => { const a = at + k * every, v = a + every - 3, on = f >= v, col = ok ? CHARGE : LOW; return (
        <div key={t} style={{ height: 136, ...cream(40), border: on ? `7px solid ${col}` : "7px solid transparent", boxSizing: "border-box", ...row, gap: 24, padding: "0 30px", opacity: f >= a - 2 ? 1 : 0, translate: `${on && !ok ? Math.sin((f - v) * 2.4) * 16 * Math.exp(-(f - v) / 4) : 0}px 0` }}>
          <Icon name="mail" size={68} color={on ? col : C.accentDeep} /><div style={mono(43)}>{typed(t, (f - a) * 4)}</div>
          {on && <div style={{ marginLeft: "auto", height: 76, padding: "0 24px", borderRadius: 24, background: col, ...mid, ...big(38, "#fff"), scale: String(popIn(f, v, 8)) }}>{ok ? okText : "Sai"}</div>}
        </div>); })}
    </div>
  );
};

/** Gõ hết thư này tới thư khác, thư xong bay vào chồng. 860×660. */
export const LetterType: React.FC<{ at: number; every?: number; first?: number }> = ({ at, every = 9, first = 58 }) => {
  const f = useCurrentFrame(), u = Math.max(0, (f - at) / every), k = Math.floor(u), t = u - k;
  const Paper: React.FC<{ n: number }> = ({ n }) => <div style={{ width: 460, height: 440, ...cream(26), padding: 34, boxSizing: "border-box" }}><div style={big(40)}>Chào anh/chị…</div>{Array.from({ length: 6 }, (_, j) => <div key={j} style={{ height: 22, marginTop: 24, borderRadius: 11, background: j % 3 === 1 ? C.accentSoft : "#DDD2C8", width: `${Math.min(1, Math.max(0, n * 6 - j)) * (j === 5 ? 50 : 100)}%` }} />)}</div>;
  return (
    <div style={{ position: "relative", width: 860, height: 660 }}>
      {Array.from({ length: Math.min(8, k + 3) }, (_, j) => <div key={j} style={{ ...abs(630 + (rnd(j) - 0.5) * 24, 370 - j * 26, 220, 40), borderRadius: 12, background: j % 2 ? "#F4EEE8" : "#E2D6CB", boxShadow: "0 8px 12px rgba(0,0,0,0.25)", rotate: `${(rnd(j + 3) - 0.5) * 8}deg` }} />)}
      {k > 0 && t < 0.6 && <div style={{ ...abs(60 + (t / 0.6) * 460, 0 + (t / 0.6) * 90, 460, 440), scale: String(1 - (t / 0.6) * 0.6), rotate: `${t * 30}deg`, opacity: 1 - t }}><Paper n={1} /></div>}
      <div style={abs(60, 0, 460, 440)}><Paper n={t * 1.15} /></div>
      <div style={{ ...abs(0, 470, 860, 190), ...metal(36) }}>{Array.from({ length: 24 }, (_, j) => { const hot = Math.floor(rnd(j * 3 + Math.floor(f / 2) * 7) * 6) === 0; return <div key={j} style={{ ...abs(26 + (j % 12) * 68, 24 + Math.floor(j / 12) * 74 + (hot ? 6 : 0), 58, 62), borderRadius: 14, background: hot ? C.accent : "#F4EEE8", boxShadow: hot ? "none" : "0 7px 0 #A89A90" }} />; })}</div>
      <div style={{ ...abs(560, 30, 290, 110), ...clay(C.accent, 34), ...mid, ...big(48, "#fff"), scale: String(1 + 0.12 * (1 - Math.min(1, t * 2))) }}>Thư số {first + k}</div>
    </div>
  );
};

/** Thư bay đi hàng loạt; hộp thư đến trống trơn, cỏ lăn. 900×660. */
export const SendVoid: React.FC<{ at: number; empty: number; sent?: number }> = ({ at, empty, sent = 120 }) => {
  const f = useCurrentFrame(), g = Math.max(0, f - empty), n = Math.round(between(f, at, empty + 6, 0, sent));
  return (
    <div style={{ position: "relative", width: 900, height: 660 }}>
      <Win title="Hộp thư đến" w={900} h={660}>
        <div style={{ ...abs(36, 34, 396, 170), borderRadius: 34, background: C.accentSoft, ...mid, flexDirection: "column" }}><div style={big(88)}>{n}</div><div style={big(34, "#7D5A4C")}>Đã gửi</div></div>
        <div style={{ ...abs(468, 34, 396, 170), borderRadius: 34, background: g > 0 ? LOW : "#EFE7E0", ...mid, flexDirection: "column", scale: String(g > 0 ? 0.9 + 0.1 * popIn(f, empty, 7) : 1) }}><div style={big(88, g > 0 ? "#fff" : INK)}>{f >= empty + 14 ? 1 : 0}</div><div style={big(34, g > 0 ? "#fff" : "#7D5A4C")}>Trả lời</div></div>
        <div style={{ ...abs(36, 236, 828, 330), borderRadius: 34, border: "6px dashed #D9CEC5", boxSizing: "border-box", overflow: "hidden" }}>
          <div style={{ ...abs(0, 70, 816, 80), ...mid, ...big(50, "#A89A90"), opacity: Math.min(1, g / 5) }}>Không có gì mới</div>
          {g > 0 && <svg width={150} height={150} viewBox="-50 -50 100 100" style={{ ...abs(-160 + g * 21, 160 - Math.abs(Math.sin(g / 5)) * 60, 150, 150), rotate: `${g * 14}deg` }}>{Array.from({ length: 9 }, (_, k) => <ellipse key={k} rx={42} ry={14 + k * 3} fill="none" stroke="#B08D5B" strokeWidth={4} transform={`rotate(${k * 40})`} />)}</svg>}
        </div>
      </Win>
      {Array.from({ length: 12 }, (_, k) => { const t = (f - at - k * 1.8) / 15; return t > 0 && t < 1 ? <div key={k} style={{ ...abs(250 + (rnd(k) - 0.5) * 260 + t * t * 900 * (k % 2 ? 1 : -1), 400 - Math.sin(t * 2.6) * 260 + rnd(k + 5) * 120, 160, 106), rotate: `${t * 50 * (k % 2 ? 1 : -1)}deg`, scale: String(1 - t * 0.35), zIndex: 5 }}><Envelope w={160} color={k % 3 ? "#FBF8F4" : C.accentSoft} /></div> : null; })}
    </div>
  );
};

/** Một ngày 12 ô: việc tìm khách nuốt dần các ô, việc chính bị đẩy văng; kim đồng hồ quay. 900×640. */
export const DayEaten: React.FC<{ at: number; full: number; labels: [string, string] }> = ({ at, full, labels }) => {
  const f = useCurrentFrame(), n = Math.round(track(f, [[at, 2], [full, 12]]));
  return (
    <div style={{ position: "relative", width: 900, height: 640 }}>
      <div style={{ ...abs(0, 0, 320, 320), borderRadius: 160, ...cream(160), border: `20px solid ${C.accent}`, boxSizing: "border-box" }}>
        {Array.from({ length: 12 }, (_, k) => <div key={k} style={{ ...abs(135, 12, 10, 26), borderRadius: 5, background: INK, transformOrigin: "5px 128px", rotate: `${k * 30}deg` }} />)}
        {[[88, 14, 2.4], [112, 9, 28]].map(([l, w, s]) => <div key={s} style={{ ...abs(140 - w / 2, 140 - l, w, l), borderRadius: w, background: s > 5 ? LOW : INK, transformOrigin: `${w / 2}px ${l}px`, rotate: `${f * s}deg` }} />)}
      </div>
      <div style={{ ...abs(360, 24, 540, 120), ...clay(LOW, 36), ...mid, ...big(54, "#fff"), gap: 20 }}><Icon name="search" size={70} color="#fff" />{labels[0]} {n}h</div>
      <div style={{ ...abs(360, 176, 540, 120), ...clay(CHARGE, 36), ...mid, ...big(54, "#fff"), gap: 20, scale: String(0.55 + 0.45 * (1 - (n - 2) / 10)), opacity: 1 - (n - 2) / 14, transformOrigin: "0 50%" }}><Icon name="star" size={70} color="#fff" />{labels[1]} {12 - n}h</div>
      {Array.from({ length: 12 }, (_, k) => { const red = k < n, t = red && k >= 2 ? Math.min(1, (f - at - ((k - 1.5) / 10) * (full - at)) / 14) : 0; return <React.Fragment key={k}>
        <div style={{ ...abs((k % 6) * 152, 350 + Math.floor(k / 6) * 150, 138, 136), ...clay(red ? LOW : CHARGE, 32), boxShadow: "0 12px 20px rgba(0,0,0,0.2)", ...mid }}><Icon name={red ? "search" : "star"} size={72} color="#fff" /></div>
        {t > 0 && t < 1 && <div style={{ ...abs((k % 6) * 152 + (k - 6) * 60 * t, 350 + Math.floor(k / 6) * 150 - Math.sin(t * 3) * 190, 138, 136), ...clay(CHARGE, 32), ...mid, rotate: `${t * 200}deg`, scale: String(1 - t * 0.5), opacity: 1 - t ** 2, zIndex: 4 }}><Icon name="star" size={72} color="#fff" /></div>}
      </React.Fragment>; })}
    </div>
  );
};

/** Logo chim một màu, vỗ cánh. */
export const Bird: React.FC<{ src: string; w?: number; color?: string }> = ({ src, w = 300, color = "#fff" }) => {
  const f = useCurrentFrame(), m = `url(${staticFile(src)}) center / contain no-repeat`;
  return <div style={{ width: w, height: w * 0.62, background: color, mask: m, WebkitMask: m, scale: `1 ${0.74 + 0.26 * Math.cos(f * 1.1)}` }} />;
};

/** Chim Sellbird bay vòng vào rồi đậu lên thẻ tên. 760×420. */
export const BirdLand: React.FC<{ mark: string; word: string; at: number; land: number }> = ({ mark, word, at, land }) => {
  const f = useCurrentFrame(), t = Math.min(1, Math.max(0, (f - at) / (land - at))), e = 1 - (1 - t) ** 2, p = f >= land - 3 ? popIn(f, land - 3, 10) : 0;
  return (
    <div style={{ position: "relative", width: 760, height: 420 }}>
      <div style={{ ...abs(40, 180, 680, 220), ...cream(50), ...mid, scale: String(p) }}><Img src={staticFile(word)} style={{ width: 540 }} /></div>
      {t < 1 && <div style={{ ...abs(-620 + e * 850, 40 - Math.sin(e * 6.2) * 210, 420, 260), rotate: `${Math.cos(e * 6.2) * -24}deg`, zIndex: 3 }}><Bird src={mark} w={420} /></div>}
    </div>
  );
};

/** Chuỗi việc: từng ô bị nuốt vào băng chuyền và có dấu tích. 940×(n·112). */
export const TaskChain: React.FC<{ at: number; every?: number; items: { icon: IconName; text: string }[] }> = ({ at, every = 7, items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 820, display: "flex", flexDirection: "column", gap: 18 }}>
      {items.map((m, k) => { const a = at + k * every, p = popIn(f, a - 6, 13), on = f >= a + 3; return <div key={m.text} style={{ height: 104, ...(on ? clay(C.accent, 32) : cream(32)), boxShadow: "0 12px 20px rgba(0,0,0,0.25)", ...row, gap: 24, padding: "0 28px", boxSizing: "border-box", translate: `${(1 - p) * (k % 2 ? 900 : -900)}px 0`, ...big(44, on ? "#fff" : INK) }}><Icon name={m.icon} size={62} color={on ? "#fff" : C.accentDeep} />{m.text}{on && <div style={{ marginLeft: "auto", width: 66, height: 66, borderRadius: 33, background: CHARGE, ...mid, scale: String(popIn(f, a + 3, 8)) }}><Icon name="check" size={46} color="#fff" stroke={3.6} /></div>}</div>; })}
    </div>
  );
};

/** Form khai báo: từng ô tự gõ. 900×(n·200). */
export const BriefForm: React.FC<{ rows: { q: string; a: string; at: number; icon: IconName }[] }> = ({ rows }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 900, display: "flex", flexDirection: "column", gap: 26 }}>
      {rows.map((r) => { const on = f >= r.at; return <div key={r.q} style={{ height: 220, ...cream(44), border: `7px solid ${on ? C.accent : "transparent"}`, boxSizing: "border-box", padding: "26px 34px", scale: String(on ? 0.96 + 0.04 * popIn(f, r.at, 8) : 0.96) }}><div style={{ ...row, gap: 18, ...big(42, C.accentDeep) }}><Icon name={r.icon} size={60} color={C.accentDeep} />{r.q}</div><div style={{ marginTop: 18, height: 88, borderRadius: 26, background: "#EFE7E0", ...row, paddingLeft: 26, ...big(44) }}>{typed(r.a, (f - r.at) * 1.5)}{on && f % 14 < 8 ? "▌" : ""}</div></div>; })}
    </div>
  );
};

/** Quét website: tia chạy xuống, câu quan trọng tách ra bay thành thẻ bên dưới. 900×640. */
export const SiteScan: React.FC<{ at: number; dur: number; url: string; facts: string[] }> = ({ at, dur, url, facts }) => {
  const f = useCurrentFrame(), t = Math.min(1, Math.max(0, (f - at) / dur));
  return (
    <div style={{ position: "relative", width: 900, height: 640 }}>
      <Win title={url} w={900} h={430}>
        <div style={{ ...abs(0, 0, 900, 150), background: `linear-gradient(135deg, ${NAVY}, ${shade(NAVY, -0.3)})`, ...mid, ...big(56, "#fff") }}>Đặt lịch 24/7</div>
        {facts.map((_, k) => <div key={k} style={{ ...abs(36 + k * 282, 176, 262, 160), borderRadius: 26, background: t > (k + 1) / (facts.length + 0.5) ? C.accentSoft : "#EFE7E0" }}>{[0, 1, 2].map((j) => <div key={j} style={{ ...abs(24, 28 + j * 40, 200 - j * 50, 20), borderRadius: 10, background: "#CDBFB4" }} />)}</div>)}
        {t > 0 && t < 1 && <div style={{ ...abs(0, 0, 900, 370), background: `linear-gradient(90deg, transparent ${t * 100 - 18}%, rgba(224,122,95,0.45) ${t * 100}%, transparent ${t * 100 + 1}%)` }} />}
      </Win>
      {facts.map((x, k) => { const a = at + ((k + 1) / (facts.length + 0.5)) * dur, p = popIn(f, a, 12); return f >= a ? <div key={x} style={{ ...abs(18 + k * 294, 470 - (1 - p) * 230, 276, 150), ...clay(C.accent, 32), ...mid, flexDirection: "column", gap: 6, ...big(36, "#fff"), rotate: `${(1 - p) * 30}deg`, zIndex: 3 }}><Icon name="check" size={52} color="#fff" stroke={3.4} />{x}</div> : null; })}
    </div>
  );
};

/** Bảng dấu hiệu: con trỏ đi xuống bật từng công tắc. 900×(n·130). */
export const SignalPick: React.FC<{ items: { icon: IconName; text: string; at: number }[] }> = ({ items }) => {
  const f = useCurrentFrame(), H = 138;
  return (
    <div style={{ position: "relative", width: 900, height: items.length * H }}>
      {items.map((m, k) => { const on = f >= m.at, p = on ? popIn(f, m.at, 12) : 0; return <div key={m.text} style={{ ...abs(0, k * H, 900, 120), ...cream(38), ...row, gap: 24, padding: "0 30px", boxSizing: "border-box", ...big(44) }}><Icon name={m.icon} size={64} color={on ? C.accentDeep : "#A89A90"} />{m.text}<div style={{ marginLeft: "auto", width: 128, height: 72, borderRadius: 36, background: on ? CHARGE : "#CDBFB4", position: "relative" }}><div style={{ ...abs(6 + p * 56, 6, 60, 60), borderRadius: 30, background: "#fff", boxShadow: "0 6px 10px rgba(0,0,0,0.25)" }} /></div></div>; })}
      <div style={{ ...abs(track(f, [[items[0].at - 12, 560], [items[0].at - 2, 800]]), track(f, [[items[0].at - 12, items.length * H], ...items.map((m, k) => [m.at - 1, k * H + 56] as [number, number])]), 90, 90), scale: String(Math.min(...items.map((m) => push(f, m.at)))) }}><Cursor size={90} /></div>
    </div>
  );
};

/** Trang web thiếu nút đặt lịch: khách bấm mãi không được, ô trống nhấp nháy. 440×560. */
export const NoBooking: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), b = Math.floor(Math.max(0, f - at) / 6) % 2;
  return (
    <div style={{ position: "relative", width: 440, height: 560, ...cream(40), overflow: "hidden" }}>
      <div style={{ ...abs(0, 0, 440, 170), background: "linear-gradient(135deg,#5B8DB8,#3D6C94)", ...mid, ...big(46, "#fff") }}>Nha khoa Mây</div>
      <div style={{ ...abs(30, 200, 380, 90), borderRadius: 26, background: "#EFE7E0", ...mid, gap: 14, ...big(36) }}><Icon name="phone" size={50} color={C.accentDeep} />Chỉ gọi điện</div>
      <div style={{ ...abs(30, 320, 380, 120), borderRadius: 30, border: `7px dashed ${f >= at && b ? LOW : "#CDBFB4"}`, boxSizing: "border-box", ...mid, ...big(40, f >= at && b ? LOW : "#A89A90") }}>Đặt lịch?</div>
      <div style={{ ...abs(30, 460, 380, 76), borderRadius: 26, background: LOW, ...mid, ...big(36, "#fff"), scale: String(f >= at ? popIn(f, at, 8) : 0) }}>Chưa có online</div>
      <div style={{ ...abs(230 + Math.sin(f / 4) * 40, 370, 80, 80), scale: String(b ? 0.9 : 1) }}><Cursor size={84} /></div>
    </div>
  );
};
/** Biển TUYỂN NGƯỜI treo dây rơi xuống đung đưa. 440×560. */
export const HiringSign: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), g = Math.max(0, f - at), sw = Math.sin(g / 4) * 20 * Math.exp(-g / 22) + Math.sin(f / 14) * 2, y = between(f, at, at + 7, -300, 0);
  return (
    <div style={{ position: "relative", width: 440, height: 560, transformOrigin: "50% 0", rotate: `${sw}deg`, translate: `0 ${y}px` }}>
      {[110, 316].map((l) => <div key={l} style={{ ...abs(l, 0, 14, 150), background: "#8A6A52" }} />)}
      <div style={{ ...abs(0, 130, 440, 400), ...clay(C.accent, 44), ...mid, flexDirection: "column", gap: 22 }}><div style={big(104, "#fff")}>TUYỂN</div><div style={big(104, "#fff")}>NGƯỜI</div><div style={{ ...row }}>{[0, 1, 2].map((k) => <div key={k} style={{ marginLeft: k ? -22 : 0, scale: String(f >= at + 6 + k * 4 ? popIn(f, at + 6 + k * 4, 9) : 0) }}><Face k={k} size={96} /></div>)}</div></div>
    </div>
  );
};

/** Bản đồ vẽ riêng: radar quét, ghim rơi xuống; sau đó từng ghim được chấm hợp / không hợp. 940×660. */
export const PinMap: React.FC<{ drop: number; judge: number; label: string }> = ({ drop, judge, label }) => {
  const f = useCurrentFrame();
  const P: [number, number, boolean][] = [[150, 170, true], [360, 110, false], [560, 220, true], [780, 130, false], [250, 380, false], [470, 420, true], [700, 400, true], [840, 300, false], [120, 520, false]];
  const a = (f * 7) % 360;
  return (
    <div style={{ position: "relative", width: 940, height: 660 }}>
      <div style={{ ...abs(0, 0, 940, 660), borderRadius: 44, overflow: "hidden", background: "#E8EFE2", boxShadow: "inset 0 4px 0 #fff, 0 26px 44px rgba(0,0,0,0.28)" }}>
        <svg width={940} height={660} viewBox="0 0 940 660">
          <path d="M-20 470 C160 400 260 560 430 520 S720 560 960 440 L960 700 L-20 700Z" fill="#B9D8E6" />
          {[[40, 40, 150, 110], [420, 30, 120, 70], [620, 260, 170, 90], [300, 240, 120, 100], [60, 270, 130, 90], [810, 180, 120, 80]].map(([x, y, w, h], k) => <rect key={k} x={x} y={y} width={w} height={h} rx={20} fill={k % 3 ? "#D9CFC4" : "#BFD9AE"} />)}
          {["M-20 200 L960 250", "M230 -20 L200 480", "M600 -20 L570 520", "M-20 420 L960 350", "M800 -20 L820 420"].map((d) => <g key={d}><path d={d} stroke="#CFC4B8" strokeWidth={36} /><path d={d} stroke="#fff" strokeWidth={26} /></g>)}
        </svg>
        {f < judge && <div style={{ ...abs(-130, -270, 1200, 1200), borderRadius: 600, background: `conic-gradient(from ${a}deg, rgba(224,122,95,0.5), transparent 70deg)` }} />}
      </div>
      {P.map(([x, y, ok], k) => { const d = drop + k * 3, j = judge + k * 4, on = f >= j, t = between(f, d, d + 6, -320, 0), col = on ? (ok ? CHARGE : "#A89A90") : C.accent; return f >= d ? <div key={k} style={{ ...abs(x - 48, y - 120 + t, 96, 124), scale: String(on ? (ok ? 0.9 + 0.35 * popIn(f, j, 8) : 0.8) : 1), transformOrigin: "50% 100%", opacity: on && !ok ? 0.7 : 1 }}>
        <svg width={96} height={124} viewBox="0 0 48 62" style={{ filter: "drop-shadow(0 8px 8px rgba(0,0,0,0.3))" }}><path d="M24 61 C10 42 3 34 3 23 A21 21 0 0 1 45 23 C45 34 38 42 24 61Z" fill={col} stroke="#fff" strokeWidth={3} /></svg>
        <div style={{ ...abs(20, 18, 56, 56), ...mid }}>{on && !ok ? <div style={big(50, "#fff")}>×</div> : <Icon name={on ? "check" : "user"} size={50} color="#fff" stroke={3.4} />}</div>
      </div> : null; })}
      <div style={{ ...abs(28, 566, 380, 70), borderRadius: 35, background: "rgba(42,33,29,0.92)", ...mid, ...big(38, "#fff") }}>{label}</div>
    </div>
  );
};

/** Trang web trái → thư phải: chi tiết đọc được bay sang đúng chỗ trong thư. 940×660. */
export const LetterWeave: React.FC<{ write: number; link: number; name: string; fact: string; lines: string[] }> = ({ write, link, name, fact, lines }) => {
  const f = useCurrentFrame(), t = Math.min(1, Math.max(0, (f - link) / 12)), e = t * t * (3 - 2 * t), done = f >= link + 11;
  return (
    <div style={{ position: "relative", width: 940, height: 660 }}>
      {[2, 1].map((k) => <div key={k} style={{ ...abs(330 + k * 18 + (1 - popIn(f, write + 4 + k * 5, 14)) * 700, 20 - k * 14, 570, 620), ...cream(40), rotate: `${k * 3}deg` }} />)}
      <div style={{ ...abs(330, 30, 570, 620), ...cream(40), padding: "38px 40px", boxSizing: "border-box" }}>
        <div style={{ ...row, gap: 18, ...big(46) }}><Face k={1} size={84} />Chào {typed(name, (f - write) * 1.2)}</div>
        {lines.map((l, k) => <div key={k} style={{ marginTop: 26, fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: "#5A4C44" }}>{typed(l, (f - write - 6 - k * 10) * 3)}</div>)}
        <div style={{ marginTop: 24, height: 90, borderRadius: 24, background: done ? C.accent : "#EFE7E0", ...mid, ...big(36, done ? "#fff" : "#CDBFB4"), scale: String(done ? 0.92 + 0.08 * popIn(f, link + 11, 7) : 1) }}>{done ? fact : "…"}</div>
        {["Mình gửi anh một bản", "gợi ý miễn phí nhé?"].map((l, k) => <div key={l} style={{ marginTop: k ? 6 : 24, fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: "#5A4C44" }}>{typed(l, (f - link - 16 - k * 8) * 2.6)}</div>)}
      </div>
      <div style={{ ...abs(0, 150, 300, 380), ...metal(36), padding: 16, boxSizing: "border-box" }}><div style={{ width: 268, height: 348, borderRadius: 22, background: "#FBF8F4", overflow: "hidden", position: "relative" }}><div style={{ height: 110, background: "linear-gradient(135deg,#5B8DB8,#3D6C94)", ...mid, ...big(30, "#fff") }}>Nha khoa Mây</div>{[0, 1, 2, 3].map((j) => <div key={j} style={{ ...abs(20, 136 + j * 50, j === 1 ? 228 : 190 - j * 20, j === 1 ? 34 : 20), borderRadius: 10, background: j === 1 ? C.accent : "#DDD2C8" }} />)}</div></div>
      {t > 0 && t < 1 && <div style={{ ...abs(20 + e * 380, 300 + e * 28 - Math.sin(e * 3.14) * 170, 440, 84), ...clay(C.accent, 26), ...mid, ...big(36, "#fff"), rotate: `${(1 - e) * -10}deg`, zIndex: 6 }}>{fact}</div>}
    </div>
  );
};

/** Băng chuyền thư dừng trước thanh chắn, chỉ mở khi bạn bấm duyệt. 940×560. */
export const ApprovalGate: React.FC<{ at: number; approve: number }> = ({ at, approve }) => {
  const f = useCurrentFrame(), open = f >= approve, p = open ? popIn(f, approve, 13) : 0;
  return (
    <div style={{ position: "relative", width: 940, height: 560 }}>
      <div style={{ ...abs(0, 380, 940, 90), ...metal(45), overflow: "hidden" }}>{Array.from({ length: 16 }, (_, k) => <div key={k} style={{ ...abs(((k * 70 + (f < at + 30 || open ? f * 9 : (at + 30) * 9)) % 1120) - 90, 22, 34, 46), borderRadius: 12, background: "#4A3E38" }} />)}</div>
      {[0, 1, 2, 3].map((k) => { const stop = 430 - k * 140, x = open ? stop + Math.max(0, f - approve - k * 3) * 34 : between(f, at + k * 4, at + 16 + k * 4, -240, stop); return x < 1000 ? <div key={k} style={{ ...abs(x, 256, 190, 126), rotate: `${!open && f > at + 16 + k * 4 ? Math.sin(f / 3 + k) * 2 : 0}deg` }}><Envelope w={190} color={k % 2 ? C.accentSoft : "#FBF8F4"} /></div> : null; })}
      <div style={{ ...abs(656, 60, 70, 350), ...metal(24) }}><div style={{ ...abs(9, 16, 52, 52), borderRadius: 26, background: open ? CHARGE : LOW, boxShadow: `0 0 ${24 + Math.sin(f / 3) * 12}px ${open ? CHARGE : LOW}` }} /></div>
      <div style={{ ...abs(646, 150, 34, 240), borderRadius: 17, background: `repeating-linear-gradient(180deg, ${LOW} 0 40px, #fff 40px 80px)`, transformOrigin: "50% 0", rotate: `${p * 100}deg`, boxShadow: "0 12px 20px rgba(0,0,0,0.35)" }} />
      <div style={{ ...abs(40, 40, 560, 140), ...clay(open ? CHARGE : C.accent, 44), ...mid, gap: 22, ...big(58, "#fff"), scale: String(push(f, approve)) }}><Icon name={open ? "check" : "lock"} size={80} color="#fff" stroke={3} />{open ? "Bạn đã duyệt" : "Chờ bạn duyệt"}</div>
      <div style={{ ...abs(track(f, [[at + 20, 700], [approve - 2, 440]]), track(f, [[at + 20, 480], [approve - 2, 120]]), 100, 100), scale: String(push(f, approve)) }}><Cursor size={100} /></div>
    </div>
  );
};

/** Bàn trả lời: 3 thư khách tới, mỗi thư được xử lý khác nhau. 920×660. */
export const ReplyDesk: React.FC<{ arrive: number; draft: number; filter: number; stop: number }> = ({ arrive, draft, filter, stop }) => {
  const f = useCurrentFrame(), sl = Math.min(1, Math.max(0, (f - filter) / 12)), st = f >= stop + 8;
  const card = (k: number): React.CSSProperties => ({ ...abs(0, k * 220, 920, 200), ...cream(40), padding: "24px 30px", boxSizing: "border-box", translate: `${(1 - popIn(f, arrive + k * 4, 13)) * 1000}px 0` });
  const head = (k: number, t: string) => <div style={{ ...row, gap: 22, ...big(42) }}><Face k={k} size={80} />{t}</div>;
  return (
    <div style={{ position: "relative", width: 920, height: 660 }}>
      <div style={{ ...card(0), border: f >= draft ? `7px solid ${CHARGE}` : "7px solid transparent" }}>{head(1, "“Cho mình xem thử nhé?”")}<div style={{ marginTop: 12, height: 72, borderRadius: 22, background: "#E4F3EA", ...row, paddingLeft: 24, ...big(36, "#2F7D55") }}>{typed("Dạ đây là bản xem thử ạ…", (f - draft) * 1.1)}{f >= draft && f % 12 < 7 ? "▌" : ""}</div></div>
      <div style={{ ...abs(660, 220, 260, 200), borderRadius: 40, border: "7px dashed #A89A90", boxSizing: "border-box", ...mid, flexDirection: "column", gap: 4, ...big(32, "#7D7069") }}><Icon name="mail" size={70} color="#7D7069" />Thư tự động</div>
      {f >= filter + 12 && <div style={{ ...abs(20, 270, 600, 100), ...mid, gap: 18, ...big(44, "#7D7069"), scale: String(popIn(f, filter + 12, 10)) }}><Icon name="check" size={60} color={CHARGE} stroke={3.4} />Đã lọc giúp bạn</div>}
      <div style={{ ...card(1), scale: String(1 - sl * 0.75), translate: `${(1 - popIn(f, arrive + 4, 13)) * 1000 + sl * 330}px ${-Math.sin(sl * 3.14) * 90}px`, opacity: 1 - sl ** 4, zIndex: 3 }}>{head(3, "“Tôi đang nghỉ phép…”")}<div style={{ marginTop: 18, ...big(34, "#A89A90") }}>Trả lời tự động</div></div>
      <div style={{ ...card(2), border: st ? `7px solid ${LOW}` : "7px solid transparent", background: st ? "#F6DEDC" : undefined }}>{head(5, "“Không, cảm ơn.”")}<div style={{ marginTop: 18, ...big(34, st ? LOW : "#A89A90") }}>{st ? "Không gửi thêm thư nào" : "Đang đọc…"}</div>
        {st && <div style={{ ...abs(650, 16, 220, 150), borderRadius: 34, border: `10px solid ${LOW}`, boxSizing: "border-box", ...mid, ...big(56, LOW), rotate: "-10deg", scale: String(2.2 - 1.2 * popIn(f, stop + 8, 10)) }}>DỪNG</div>}
      </div>
    </div>
  );
};

/** Giá: 0đ lật thành danh sách thứ cần có. Mỗi món rơi xuống đúng lúc nhắc tới. 920×(…). */
export const NeedList: React.FC<{ items: { at: number; logo?: string; icon?: IconName; text: string; sub: string; or?: boolean }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  const pick = f >= items[1].at + 8 && f < items[2].at ? Math.floor((f - items[1].at) / 13) % 2 : -1;
  return (
    <div style={{ position: "relative", width: 920, height: 680 }}>
      {items.map((m, k) => f < m.at + 6 && f >= items[0].at - 6 ? <div key={k} style={{ ...abs((k % 2) * 470, k < 2 ? 0 : 350, 450, 320), borderRadius: 48, border: "7px dashed #6B5A51", boxSizing: "border-box", ...mid, ...big(130, "#6B5A51"), scale: String(1 + Math.sin(f / 5 + k) * 0.015) }}>{k + 1 > 2 ? k : 1}</div> : null)}
      {items.map((m, k) => { const top = k < 2, x = (k % 2) * 470, y = top ? 0 : 350, p = popIn(f, m.at, 10); return f >= m.at ? <div key={m.text} style={{ ...abs(x + (1 - p) * (k % 2 ? 760 : -760), y, 450, 320), ...cream(48), ...mid, flexDirection: "column", gap: 12, rotate: `${(1 - p) * (k % 2 ? 24 : -24)}deg`, outline: pick === k ? `12px solid ${C.accent}` : undefined, scale: pick === k ? "1.03" : "1" }}>
        <div style={{ width: 132, height: 132, borderRadius: 40, background: m.logo ? "#F4EEE8" : C.accent, ...mid }}>{m.logo ? <Img src={staticFile(m.logo)} style={{ width: 88, height: 88 }} /> : <Icon name={m.icon!} size={88} color="#fff" />}</div>
        <div style={big(46)}>{m.text}</div><div style={big(32, C.accentDeep)}>{m.sub}</div>
      </div> : null; })}
      {f >= items[1].at + 3 && <div style={{ ...abs(400, 100, 120, 120), ...clay(NAVY, 60), ...mid, ...big(38, "#fff"), scale: String(popIn(f, items[1].at + 3, 8)), zIndex: 4 }}>HOẶC</div>}
    </div>
  );
};

/** Cửa sổ lệnh lớn, gõ từng dòng, chữ to dễ đọc. 940×560. */
export const BigTerm: React.FC<{ title: string; lines: { at: number; text: string; color?: string; speed?: number }[]; bar?: [number, number] }> = ({ title, lines, bar }) => {
  const f = useCurrentFrame();
  return (
    <Win title={title} w={940} h={560} dark>
      {lines.map((l, k) => f >= l.at ? <div key={k} style={{ ...abs(38, 26 + k * 66, 880, 66), ...mono(37, l.color ?? "#EDE4DD"), lineHeight: "66px" }}>{typed(l.text, (f - l.at) * (l.speed ?? 2))}{k === lines.length - 1 || f < lines[k + 1].at ? (f % 12 < 7 ? "▌" : "") : ""}</div> : null)}
      {bar && f >= bar[0] && <div style={{ ...abs(38, 420, 864, 44), borderRadius: 22, background: "#0F0B0A", overflow: "hidden" }}><div style={{ width: `${between(f, bar[0], bar[1], 0, 100)}%`, height: "100%", borderRadius: 22, background: f >= bar[1] - 4 ? CHARGE : C.accent }} /></div>}
    </Win>
  );
};

/** Bảng luật: chữ lớn hiện theo lời đọc, dấu đóng xuống. 940×720. */
export const LawBoard: React.FC<{ head: string; at: number; lines: { at: number; text: string; hot?: boolean }[]; stamp: number; stampText: string }> = ({ head, at, lines, stamp, stampText }) => {
  const f = useCurrentFrame(), h = f >= stamp ? Math.sin((f - stamp) * 2.2) * 14 * Math.exp(-(f - stamp) / 5) : 0;
  return (
    <div style={{ position: "relative", width: 940, height: 720, translate: `${h}px 0` }}>
      <div style={{ ...abs(0, 0, 940, 720), ...cream(48) }} />
      <div style={{ ...abs(0, 0, 940, 170), ...clay(LOW, 48), ...mid, gap: 26, ...big(82, "#fff"), scale: String(0.8 + 0.2 * popIn(f, at, 9)) }}><Icon name="shield" size={104} color="#fff" />{head}</div>
      {f < lines[0].at + 6 && <div style={{ ...abs(230, 250, 480, 380), translate: `${Math.max(0, f - lines[0].at + 3) ** 2 * 14}px 0`, scale: String(popIn(f, at + 2, 10)) }}><div style={{ ...abs(0, 0, 18, 380), borderRadius: 9, background: "#8A6A52" }} /><svg width={450} height={300} viewBox="0 0 90 60" style={abs(18, 10, 450, 300)}><path d={`M0 2 ${Array.from({ length: 10 }, (_, k) => `L${(k + 1) * 9} ${2 + Math.sin(f / 4 - k * 0.8) * (k + 1) * 0.35}`).join(" ")} ${Array.from({ length: 11 }, (_, k) => `L${90 - k * 9} ${54 + Math.sin(f / 4 - (9 - k) * 0.8) * (10 - k) * 0.35}`).join(" ")}Z`} fill="#DA251D" /><path transform={`translate(45 ${28 + Math.sin(f / 4 - 4) * 1.6}) scale(1.35)`} d="M0 -10 L2.35 -3.1 L9.5 -3.1 L3.8 1.2 L5.9 8.1 L0 3.9 L-5.900 8.1 L-3.800 1.2 L-9.500 -3.1 L-2.350 -3.1Z" fill="#FFDE00" /></svg></div>}
      {lines.map((l, k) => { const p = popIn(f, l.at, 13); return f >= l.at ? <div key={k} style={{ ...abs(40, 200 + k * 116, 860, 104), borderRadius: 30, background: l.hot ? C.accentSoft : "transparent", ...mid, ...big(58, l.hot ? "#8E2F22" : INK), translate: `${(1 - p) * (k % 2 ? 600 : -600)}px 0`, opacity: Math.min(1, (f - l.at + 1) / 4) }}>{l.text}</div> : null; })}
      {f >= stamp && <div style={{ ...abs(170, 556, 600, 140), ...clay(LOW, 40), ...mid, gap: 20, ...big(84, "#fff"), rotate: "-3deg", scale: String(1.5 - 0.5 * popIn(f, stamp, 12)) }}><Icon name="trash" size={92} color="#fff" />{stampText}</div>}
    </div>
  );
};

/** Ba bước nối nhau, sáng lên theo lời đọc; thư chỉ đi khi đã có đồng ý. 940×420. */
export const ConsentFlow: React.FC<{ steps: { icon: IconName; text: string; at: number }[] }> = ({ steps }) => {
  const f = useCurrentFrame(), n = steps.length, W = 940 / n;
  const pos = track(f, steps.map((s, k) => [s.at + (k ? 6 : 0), k] as [number, number]));
  return (
    <div style={{ position: "relative", width: 940, height: 440 }}>
      <div style={{ ...abs(W / 2, 206, 940 - W, 28), borderRadius: 14, background: "#D9CEC5" }}><div style={{ width: `${(pos / (n - 1)) * 100}%`, height: "100%", borderRadius: 14, background: C.accent }} /></div>
      {steps.map((s, k) => { const on = f >= s.at, p = on ? popIn(f, s.at, 9) : 0; return <div key={s.text} style={{ ...abs(k * W + 14, 80, W - 28, 330), display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><div style={{ width: 220, height: 220, ...(on ? clay(k === n - 1 ? CHARGE : C.accent, 64) : cream(64)), ...mid, scale: String(0.84 + 0.2 * p) }}><Icon name={s.icon} size={130} color={on ? "#fff" : "#A89A90"} /></div><div style={big(44, on ? INK : "#A89A90")}>{s.text}</div></div>; })}
      <div style={{ ...abs(W / 2 + pos * W - 60, Math.sin((pos % 1) * 3.14) * -40 - 6, 120, 80) }}><Envelope w={120} color={C.accentSoft} /></div>
    </div>
  );
};

/** Quả cầu quay, máy bay giấy bay quanh, thẻ luật từng nước bật lên. 800×560. */
export const LawGlobe: React.FC<{ at: number; tags: string[]; tagAt: number }> = ({ at, tags, tagAt }) => {
  const f = useCurrentFrame(), a = (f - at) / 9, back = Math.sin(a) < 0;
  const Fly = <div style={{ ...abs(400 + Math.cos(a) * 330 - 65, 270 + Math.sin(a) * 90 - 43, 130, 86), scale: String(0.85 + Math.sin(a) * 0.25), rotate: `${Math.cos(a) * 12}deg` }}><Envelope w={130} color={C.accentSoft} /></div>;
  return (
    <div style={{ position: "relative", width: 800, height: 560 }}>
      {back && Fly}
      <svg width={440} height={440} viewBox="-110 -110 220 220" style={{ ...abs(180, 50, 440, 440), filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.3))" }}>
        <defs><radialGradient id="sea" cx="35%" cy="30%"><stop offset="0" stopColor="#A9D3E8" /><stop offset="1" stopColor="#3D7CA0" /></radialGradient><clipPath id="gl"><circle r={104} /></clipPath></defs>
        <circle r={104} fill="url(#sea)" /><g clipPath="url(#gl)">{[0, 1, 2, 3, 4].map((k) => { const x = (((k * 110 + f * 2.2) % 460) - 230); return <path key={k} transform={`translate(${x} ${[-30, 30, -5, 50, -55][k]}) scale(${[1, 0.8, 1.2, 0.7, 0.9][k]})`} d="M-40 -10 C-30 -40 10 -40 30 -20 C50 0 20 10 25 30 C10 50 -15 40 -20 20 C-45 20 -50 5 -40 -10Z" fill="#7FBF8A" />; })}</g>
      </svg>
      {!back && Fly}
      {tags.map((t, k) => f >= tagAt + k * 5 ? <div key={t} style={{ ...abs([0, 530, 225][k], [20, 60, 450][k], k === 2 ? 350 : 270, 96), ...clay(C.accent, 34), ...mid, gap: 14, ...big(38, "#fff"), scale: String(popIn(f, tagAt + k * 5, 8)), zIndex: 5 }}><Icon name="shield" size={54} color="#fff" />{t}</div> : null)}
    </div>
  );
};
