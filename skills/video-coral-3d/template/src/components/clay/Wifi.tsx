import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS } from "../../theme";
import { popIn, rnd, track } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Cursor, Win } from "./App";

/*
 * Wi-Fi trong nhà: phim xoay vòng, họp đứng hình, game giật, router, ngôi nhà có thứ ngốn mạng, bốn phép kiểm tra,
 * tem đáy router, danh sách nguyên nhân, làm từng bước, ra-đa thiết bị, giới hạn.
 * Tên thiết bị, địa chỉ IP và tốc độ đều là ví dụ, có nhãn trên hình. Mốc thời gian là frame tương đối trong cảnh.
 */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const mid: React.CSSProperties = { ...row, justifyContent: "center" };
const col: React.CSSProperties = { ...mid, flexDirection: "column" };
const INK = "#2A211D";
const BLUE = "#5B8DB8";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });
const mono = (size: number, color = INK): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, whiteSpace: "pre" });
const typed = (t: string, n: number) => t.slice(0, Math.max(0, Math.floor(n)));
const push = (f: number, at: number) => (f >= at && f < at + 6 ? 0.9 : 1);
const shake = (f: number, at: number, a = 16) => (f >= at ? Math.sin((f - at) * 2.3) * a * Math.exp(-(f - at) / 6) : 0);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const Ico: React.FC<{ i: IconName; s: number; c?: string; w?: number }> = ({ i, s, c = "#fff", w = 2.4 }) => <div style={{ width: s, height: s, flexShrink: 0 }}><Icon name={i} size={s} color={c} stroke={w} /></div>;
const X: React.FC<{ s: number }> = ({ s }) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" /></svg>;
const Eg: React.FC<{ x: number; y: number }> = ({ x, y }) => <div style={{ ...abs(x, y, 150, 52), borderRadius: 26, background: "#F2C14E", ...mid, ...big(32, "#2A1C08"), letterSpacing: "0" }}>VÍ DỤ</div>;
const Spinner: React.FC<{ s: number; f: number; c?: string }> = ({ s, f, c = "#fff" }) => <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ rotate: `${f * 14}deg` }}>{Array.from({ length: 10 }, (_, k) => <circle key={k} cx={Math.cos(k * 0.628) * 36} cy={Math.sin(k * 0.628) * 36} r={3 + k * 0.75} fill={c} opacity={0.15 + k * 0.085} />)}</svg>;

/** Router đất sét: 2 râu, đèn. `lvl` 0..1 độ mạnh sóng, `bad` đèn đỏ. 420×330. */
export const Router: React.FC<{ lvl?: number; bad?: boolean; color?: string; waves?: boolean }> = ({ lvl = 1, bad, color, waves = true }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 420, height: 330 }}>
      {waves && [0, 1, 2].map((k) => { const r = 60 + k * 46, on = lvl * 3 > k; return <div key={k} style={{ ...abs(210 - r, 130 - r, r * 2, r * 2), borderRadius: "50%", border: "15px solid transparent", borderTopColor: on ? (bad ? LOW : C.accent) : "rgba(140,127,119,0.35)", boxSizing: "border-box", opacity: on ? 0.55 + 0.45 * Math.sin(f / 3 - k) : 1 }} />; })}
      {[70, 326].map((x, k) => <div key={x} style={{ ...abs(x, 70, 24, 150), borderRadius: 12, background: "#2A2420", rotate: `${k ? 10 : -10}deg`, transformOrigin: "50% 100%" }} />)}
      <div style={{ ...abs(20, 200, 380, 120), ...(color ? clay(color, 38) : metal(38)) }}>
        {[0, 1, 2, 3].map((k) => <div key={k} style={{ ...abs(40 + k * 46, 46, 26, 26), borderRadius: 13, background: bad ? (Math.floor(f / 4 + k) % 2 ? LOW : "#5A2A2A") : Math.floor(f / 3 + k * 1.7) % 3 ? CHARGE : "#2F5D48" }} />)}
        <div style={{ ...abs(250, 34, 100, 50), ...mid }}><Ico i="wifi" s={56} c="#fff" /></div>
      </div>
    </div>
  );
};

// ───────────── demo mở đầu ─────────────
/** Mở phim: bấm phát, thanh chạy một chút rồi kẹt, vòng xoay hiện ra. 940×660. */
export const StreamSpin: React.FC<{ play: number; stuck: number }> = ({ play, stuck }) => {
  const f = useCurrentFrame(), on = f >= play, bad = f >= stuck, t = Math.min(f, stuck), g = 0.08 + Math.max(0, t - play) * 0.018;
  return (
    <div style={{ position: "relative", width: 940, height: 660 }}>
      <div style={{ ...abs(0, 0, 940, 600), ...metal(44) }} /><div style={{ ...abs(320, 596, 300, 40), ...metal(16) }} />
      <div style={{ ...abs(24, 24, 892, 552), borderRadius: 28, overflow: "hidden", background: "linear-gradient(180deg,#2E3A66,#E58A5E 78%,#5A3428)", filter: bad ? "saturate(0.35) brightness(0.62)" : undefined }}>
        <div style={{ ...abs(620 - t * 2, 90, 130, 130), borderRadius: 65, background: "#FFE3A0" }} />
        {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ ...abs(((k * 210 - t * 9) % 1260) + (((k * 210 - t * 9) % 1260) < -200 ? 1260 : 0), 330 - (k % 3) * 50, 190, 260), background: "#231A2C", clipPath: "polygon(50% 0,100% 100%,0 100%)" }} />)}
        <div style={{ ...abs(280 + Math.sin(t / 2) * 12, 370, 170, 90), ...clay(C.accent, 26), boxShadow: "none" }}><div style={{ ...abs(20, 66, 44, 44), borderRadius: 22, background: INK }} /><div style={{ ...abs(106, 66, 44, 44), borderRadius: 22, background: INK }} /></div>
      </div>
      <div style={{ ...abs(60, 520, 820, 18), borderRadius: 9, background: "rgba(255,255,255,0.35)" }}><div style={{ width: `${g * 100}%`, height: 18, borderRadius: 9, background: LOW }} /></div>
      {!on && <div style={{ ...abs(370, 200, 200, 200), borderRadius: 100, background: "rgba(255,255,255,0.94)", ...mid }}><svg width={100} height={100} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill={C.accentDeep} /></svg></div>}
      {bad && <div style={{ ...abs(300, 130, 340, 340), ...mid, scale: String(popIn(f, stuck, 10)) }}><Spinner s={330} f={f} /></div>}
      {f < play + 6 && <div style={{ position: "absolute", left: track(f, [[play - 10, 760], [play - 1, 470]]), top: track(f, [[play - 10, 560], [play - 1, 310]]) }}><Cursor size={120} /></div>}
    </div>
  );
};

/** Họp online: từng ô mặt đứng hình, xám và vỡ khối. 940×680. */
export const MeetFreeze: React.FC<{ at: number; every?: number }> = ({ at, every = 5 }) => {
  const f = useCurrentFrame(), T = ["#E5A27E", "#8FB6D6", "#9CCBA8", "#C7A9DE"];
  return (
    <Win title="Họp online" w={940} h={680} dark>
      {T.map((c, k) => { const fr = f >= at + k * every, g = fr ? at + k * every : f, dx = 24 + (k % 2) * 452, dy = 20 + Math.floor(k / 2) * 296, talk = Math.abs(Math.sin(g * 0.9 + k)) * 26; return (
        <div key={k} style={{ ...abs(dx, dy, 440, 284), borderRadius: 32, overflow: "hidden", background: c, filter: fr ? "grayscale(0.9) brightness(0.7)" : undefined, translate: `${shake(f, at + k * every, 14)}px 0` }}>
          <div style={{ ...abs(130 + Math.sin(g / 4 + k) * 12, 150, 180, 200), borderRadius: 90, background: INK, opacity: 0.75 }} /><div style={{ ...abs(155 + Math.sin(g / 4 + k) * 12, 40, 130, 140), borderRadius: 65, background: "#F6D9C4" }}><div style={{ ...abs(45, 92, 40, 8 + talk), borderRadius: 20, background: "#7A3B2E" }} /><div style={{ ...abs(32, 56, 16, 16), borderRadius: 8, background: INK }} /><div style={{ ...abs(82, 56, 16, 16), borderRadius: 8, background: INK }} /></div>
          {fr && Array.from({ length: 9 }, (_, j) => <div key={j} style={{ ...abs(Math.floor(rnd(k * 9 + j) * 8) * 55, Math.floor(rnd(k * 7 + j * 3) * 5) * 57, 110, 57), background: ["#fff", INK, c][j % 3], opacity: 0.34 }} />)}
          {fr && <div style={{ ...abs(0, 0, 440, 284), ...mid }}><div style={{ width: 116, height: 116, borderRadius: 58, background: "rgba(0,0,0,0.6)", ...mid, scale: String(popIn(f, at + k * every, 9)) }}><Ico i="wifioff" s={70} /></div></div>}
        </div>); })}
    </Win>
  );
};

/** Game giật: xe chạy tới rồi bị kéo lùi, ping nhảy đỏ. 960×640. */
export const GameLag: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - at), seg = Math.floor(t / 8), u = t % 8, x = 90 + seg * 110 + (u < 6 ? u * 46 : 6 * 46 - (u - 5) * 90), lag = u >= 5, ping = lag ? 940 + seg * 13 : 42 + u;
  return (
    <div style={{ position: "relative", width: 960, height: 640, ...metal(52), overflow: "hidden" }}>
      <div style={{ ...abs(0, 150, 960, 330), background: "#4A4F57" }} />
      {Array.from({ length: 8 }, (_, k) => <div key={k} style={{ ...abs(((k * 160 - t * 20) % 1280 + 1280) % 1280 - 140, 306, 90, 16), borderRadius: 8, background: "#F4E9E2" }} />)}
      {lag && [1, 2, 3].map((k) => <div key={k} style={{ ...abs(x + k * 70, 220, 230, 130), borderRadius: 40, background: C.accent, opacity: 0.3 / k }} />)}
      <div style={{ ...abs(x, 200, 240, 150), rotate: `${lag ? -5 : 0}deg` }}><div style={{ ...abs(0, 50, 240, 84), ...clay(C.accent, 34) }} /><div style={{ ...abs(56, 4, 126, 70), borderRadius: 28, background: "#CFE4F2" }} />{[30, 158].map((l) => <div key={l} style={{ ...abs(l, 106, 58, 58), borderRadius: 29, background: INK, border: "10px solid #8C7F77", boxSizing: "border-box" }} />)}</div>
      <div style={{ ...abs(520, 24, 410, 100), borderRadius: 36, background: lag ? LOW : "#0F0B0A", ...mid, gap: 18, ...big(66, "#fff"), scale: lag ? "1.06" : "1" }}><Ico i="gamepad" s={66} />{ping} ms</div>
      <div style={{ ...abs(0, 500, 960, 130), ...mid, ...big(100, lag ? "#FF8A85" : "#5A4E47"), translate: `${lag ? Math.sin(f * 2.6) * 12 : 0}px 0` }}>GIẬT!</div>
    </div>
  );
};

/** Gọi nhà mạng: điện thoại đổ chuông → bong bóng "bình thường", router vẫn đỏ đèn. 960×740. */
export const CallIsp: React.FC<{ answer: number; text: string; slow: number }> = ({ answer, text, slow }) => {
  const f = useCurrentFrame(), a = f >= answer;
  return (
    <div style={{ position: "relative", width: 960, height: 740 }}>
      <div style={{ ...abs(20, 30, 350, 680), ...cream(64), border: `8px solid ${INK}`, boxSizing: "border-box", rotate: `${a ? 0 : Math.sin(f * 1.9) * 4}deg` }}>
        <div style={{ ...abs(0, 60, 334, 60), ...mid, ...big(48) }}>Nhà mạng</div>
        <div style={{ ...abs(77, 170, 180, 180), ...clay(a ? CHARGE : C.accent, 90), ...mid }}><Ico i={a ? "headset" : "phone"} s={110} /></div>
        {!a && [0, 1].map((k) => { const r = ((f + k * 9) % 18) / 18; return <div key={k} style={{ ...abs(167 - 90 - r * 70, 260 - 90 - r * 70, 180 + r * 140, 180 + r * 140), borderRadius: "50%", border: `7px solid ${C.accent}`, boxSizing: "border-box", opacity: 1 - r }} />; })}
        <div style={{ ...abs(0, 420, 334, 60), ...mid, ...mono(52) }}>{a ? `00:${String(Math.floor((f - answer) / 3) + 1).padStart(2, "0")}` : "Đang gọi"}</div>
        <div style={{ ...abs(107, 520, 120, 120), borderRadius: 60, background: LOW, ...mid, rotate: "135deg" }}><Ico i="phone" s={70} /></div>
      </div>
      {a && <div style={{ ...abs(400, 60, 550, 250), ...clay(CHARGE, 60), ...col, scale: String(popIn(f, answer, 9)), transformOrigin: "0 60%" }}>{text.split("|").map((l) => <div key={l} style={{ ...big(74, "#fff"), lineHeight: 1.24 }}>{l}</div>)}</div>}
      <div style={{ ...abs(465, 340, 420, 330), translate: `${a ? Math.sin(f * 2.2) * (f >= slow ? 12 : 5) : 0}px 0` }}><Router lvl={0.3} bad /></div>
      {f >= slow && <div style={{ ...abs(430, 630, 500, 110), ...clay(LOW, 44), ...mid, gap: 14, ...big(58, "#fff"), scale: String(popIn(f, slow, 8)), rotate: `${Math.sin(f * 1.6) * 2}deg` }}><Spinner s={76} f={f} />Mà vẫn chậm</div>}
    </div>
  );
};

/** Mua router mới: hộp trượt vào giỏ, quẹt thẻ, tiền bay đi. 940×700. */
export const BuyRouter: React.FC<{ at: number; pay: number }> = ({ at, pay }) => {
  const f = useCurrentFrame(), g = clamp01((f - at - 6) / 14), p = clamp01((f - pay + 8) / 12), done = f >= pay + 2;
  return (
    <div style={{ position: "relative", width: 940, height: 700 }}>
      <Win title="Cửa hàng" w={940} h={700}>
        <div style={{ ...abs(40, 30, 420, 400), borderRadius: 44, background: "#EFE7E0" }} />
        <div style={{ position: "absolute", left: 40 + g * 470, top: 50 - Math.sin(g * 3.14) * 60 + g * 40, scale: String(1 - g * 0.35) }}><Router color={C.accent} /></div>
        <div style={{ ...abs(520, 30, 380, 400), borderRadius: 44, background: INK, zIndex: -1 }} /><div style={{ ...abs(520, 300, 380, 120), ...mid }}><Ico i="cart" s={110} c={g >= 1 ? C.accent : "#8C7F77"} /></div>
        <div style={{ ...abs(40, 460, 860, 150), ...clay(done ? CHARGE : C.accent, 48), ...mid, gap: 24, ...big(80, "#fff"), scale: String(push(f, pay)) }}>{done ? <><Ico i="check" s={90} w={3.6} />Đã trả tiền</> : "Mua router mới"}</div>
      </Win>
      {!done && <div style={{ ...abs(-260 + p * 760, 420, 380, 230), ...clay(BLUE, 34), rotate: "-10deg" }}><div style={{ ...abs(0, 40, 380, 46), background: INK }} /><div style={{ ...abs(40, 130, 90, 60), borderRadius: 14, background: "#F2C14E" }} /></div>}
      {f >= pay && Array.from({ length: 9 }, (_, k) => { const t = f - pay - k * 1.5; return t < 0 || t > 22 ? null : <div key={k} style={{ ...abs(420 + (rnd(k) - 0.5) * 44 * t, 500 - t * 26 + t * t * 0.9, 150, 78), borderRadius: 14, background: "#8FCFA5", border: "5px solid #3E8F60", boxSizing: "border-box", ...mid, ...big(46, "#2F7A50"), rotate: `${t * (k % 2 ? 11 : -11)}deg` }}>$</div>; })}
    </div>
  );
};

/** Lắp router mới mà vẫn chậm: router cũ văng ra, cái mới cắm vào, vòng xoay quay lại. 960×720. */
export const SwapStill: React.FC<{ at: number; still: number }> = ({ at, still }) => {
  const f = useCurrentFrame(), t = Math.max(0, f - at), p = popIn(f, at + 6, 11), bad = f >= still;
  return (
    <div style={{ position: "relative", width: 960, height: 720 }}>
      {t < 16 && <div style={{ ...abs(20, 300, 420, 330), translate: `${-t * t * 2.4}px ${t * t}px`, rotate: `${-t * 7}deg` }}><Router lvl={0.3} bad waves={false} /></div>}
      <div style={{ ...abs(20, 300, 420, 330), translate: `0 ${(1 - p) * -700}px` }}><Router color={C.accent} lvl={1} /></div>
      <div style={{ ...abs(20, 636, 420, 74), ...mid, ...big(58, "#fff") }}>Router mới</div>
      <div style={{ ...abs(500, 90, 440, 560), ...metal(56), scale: bad ? String(1 + 0.08 * Math.exp(-(f - still) / 5)) : "1" }}><div style={{ ...abs(24, 24, 392, 512), borderRadius: 36, background: bad ? "#5A2A2A" : "#2F5D48", ...col, gap: 30, ...big(64, "#fff") }}>{bad ? <><Spinner s={240} f={f} />Vẫn xoay</> : <><Ico i="wifi" s={210} />Thử lại…</>}</div></div>
    </div>
  );
};

// ───────────── thủ phạm trong nhà ─────────────
/** Ngôi nhà 4 phòng: luồng dữ liệu bị một phòng nuốt; đèn rọi quét rồi khoanh thủ phạm. 960×800. */
export const HouseNet: React.FC<{ logo: string; eat: number; seek: number; found: number }> = ({ logo, eat, seek, found }) => {
  const f = useCurrentFrame(), R: [IconName, string, number, number][] = [["tv", "Tivi", 40, 230], ["laptop", "Laptop", 500, 230], ["phone", "Điện thoại", 40, 510], ["cloud", "Ảnh lên mây", 500, 510]];
  const bad = 3, sk = f >= seek, hit = f >= found, order = [0, 1, 2, 3], n = Math.min(3, Math.max(0, Math.floor(((f - seek) / Math.max(1, found - seek)) * 4)));
  const lx = track(f, order.map((k, i) => [seek + ((i + 0.6) * (found - seek)) / 4, R[k][2] + 210] as [number, number])), ly = track(f, order.map((k, i) => [seek + ((i + 0.6) * (found - seek)) / 4, R[k][3] + 125] as [number, number]));
  const fat = f >= eat ? 1 + 0.16 * clamp01((f - eat) / 40) + Math.sin(f / 2) * 0.02 : 1;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 230), background: C.accentDeep, clipPath: "polygon(50% 0, 100% 86%, 100% 100%, 0 100%, 0 86%)" }} />
      <div style={{ ...abs(14, 200, 932, 600), ...metal(36) }} />
      <div style={{ ...abs(405, 70, 150, 150), borderRadius: 75, ...cream(75), ...mid }}><Ico i="wifi" s={96} c={C.accentDeep} /></div>
      {R.map(([i, t, x, y], k) => { const b = k === bad && f >= eat, on = sk && !hit && k === order[n]; return <div key={t} style={{ ...abs(x, y, 420, 260), borderRadius: 34, background: hit && k === bad ? "#F8C9C6" : on ? "#FFF3C4" : "#F4ECE5", ...col, gap: 8, ...big(48, hit && k === bad ? LOW : INK), boxShadow: hit && k === bad ? `0 0 0 14px ${LOW}` : undefined, opacity: sk && !on && !(hit && k === bad) ? 0.62 : 1 }}><div style={{ scale: String(b ? fat * 1.1 : 1) }}><Ico i={i} s={130} c={b ? LOW : INK} /></div>{t}</div>; })}
      {!hit && Array.from({ length: 22 }, (_, k) => { const to = f >= eat && k % 5 !== 0 ? bad : k % 4, u = ((f * 1.1 + k * 2.4) % 26) / 26, x1 = R[to][2] + 210, y1 = R[to][3] + 90; const a = Math.min(1, u / 0.62), b = Math.max(0, (u - 0.62) / 0.38); return <div key={k} style={{ ...abs(480 + (x1 - 480) * b - 13, 215 + (y1 - 215) * a - 13, 26, 26), borderRadius: 8, background: to === bad && f >= eat ? LOW : BLUE, opacity: u > 0.9 ? 0 : 1 }} />; })}
      {sk && <div style={{ position: "absolute", left: (hit ? R[bad][2] + 210 : lx) - 126, top: (hit ? R[bad][3] + 80 : ly - 45) - 126, transformOrigin: "126px 126px", scale: String(0.76 + (hit ? 0.2 * Math.exp(-(f - found) / 6) : 0)) }}><svg width={300} height={300} viewBox="0 0 38 38" style={{ transform: "scaleY(-1)", transformOrigin: "126px 126px", filter: "drop-shadow(0 -12px 18px rgba(0,0,0,0.4))" }}><path d="M25 25l10 10" stroke={C.accent} strokeWidth={5} strokeLinecap="round" /><circle cx={16} cy={16} r={12.5} fill="rgba(255,255,255,0.25)" stroke="#fff" strokeWidth={3} /></svg><div style={{ ...abs(196, -34, 116, 116), ...cream(34), ...mid }}><Img src={staticFile(logo)} style={{ width: 78, height: 78 }} /></div></div>}
    </div>
  );
};
/** Sóng vẫn mạnh: router lớn + 4 vạch đầy. 900×700. */
export const StrongWifi: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 900, height: 700 }}>
      <div style={{ position: "absolute", left: 20, top: 150, scale: "1.15", transformOrigin: "0 0" }}><Router lvl={clamp01((f - at) / 14)} color={C.accent} /></div>
      {[0, 1, 2, 3].map((k) => { const p = popIn(f, at + k * 5, 9); return <div key={k} style={{ ...abs(550 + k * 88, 500 - k * 105, 72, (60 + k * 105) * 1), borderRadius: 24, background: f >= at + k * 5 ? CHARGE : "#D9CEC6", scale: `1 ${f >= at + k * 5 ? p : 1}`, transformOrigin: "50% 100%" }} />; })}
      <div style={{ ...abs(520, 590, 380, 90), ...mid, ...big(68) }}>Sóng vẫn mạnh</div>
    </div>
  );
};

// ───────────── Claude Code ─────────────
/** Cửa sổ Claude: bấm mục Code → gõ câu lệnh → khoá "chưa thay đổi gì". 940×790. */
export const CodeTab: React.FC<{ logo: string; click: number; type: number; end: number; lock: number; prompt: string }> = ({ logo, click, type, end, lock, prompt }) => {
  const f = useCurrentFrame(), on = f >= click, cx = track(f, [[2, 800], [click - 2, 720]]), cy = track(f, [[2, 640], [click - 2, 110]]);
  return (
    <div style={{ position: "relative", width: 940, height: 790 }}>
      <Win title="Claude" w={940} h={790} dark>
        {["Chat", "Cowork", "Code"].map((t, k) => { const a = on && k === 2; return <div key={t} style={{ ...abs(34 + k * 294, 28, 282, 112), ...(a ? clay(C.accent, 38) : { background: "#3A302B", borderRadius: 38 }), ...mid, gap: 16, ...big(60, a ? "#fff" : "#A89A90"), scale: k === 2 ? String(push(f, click)) : "1" }}>{k === 2 && <Ico i="code" s={60} c={a ? "#fff" : "#A89A90"} />}{t}</div>; })}
        {!on && <div style={{ ...abs(34, 170, 872, 530), ...col, gap: 30, ...big(64, "#8C7F77") }}><div style={{ width: 230, height: 230, ...cream(64), ...mid }}><Img src={staticFile(logo)} style={{ width: 150, height: 150 }} /></div>Chọn mục Code</div>}
        {on && <>
          <div style={{ ...abs(34, 170, 872, 300), borderRadius: 44, background: "#0F0B0A", border: `4px solid ${C.accent}`, boxSizing: "border-box", padding: "28px 36px", fontFamily: MONO, fontWeight: 700, fontSize: 47, lineHeight: "62px", color: "#F4E9E2", scale: String(0.7 + 0.3 * popIn(f, click, 12)) }}>{typed(prompt, ((f - type) * prompt.length) / Math.max(1, end - type))}{f % 10 < 6 ? "▌" : ""}</div>
          {([["eye", "Kiểm tra", CHARGE, true], ["lock", "Thay đổi", LOW, false]] as [IconName, string, string, boolean][]).map(([i, t, c, ok], k) => { const a = lock + (k ? 0 : -14), h = f >= a; return <div key={t} style={{ ...abs(34 + k * 446, 498, 426, 200), ...(h ? clay(c, 44) : { background: "#3A302B", borderRadius: 44 }), ...col, gap: 4, ...big(50, h ? "#fff" : "#8C7F77"), scale: h ? String(0.8 + 0.2 * popIn(f, a, 8)) : "1" }}><Ico i={i} s={80} c={h ? "#fff" : "#8C7F77"} />{t}: {h ? (ok ? "CÓ" : "KHÔNG") : "…"}</div>; })}
        </>}
      </Win>
      {f < click + 8 && <div style={{ position: "absolute", left: cx, top: cy }}><Cursor size={120} /></div>}
    </div>
  );
};

/** Đồng hồ đo tốc độ, kim vọt lên rồi tụt. Số là ví dụ. 860×700. */
export const SpeedTest: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const f = useCurrentFrame(), v = track(f, [[at, 0], [at + dur * 0.45, 86], [at + dur * 0.7, 22], [at + dur, 18]]) + Math.sin(f * 1.7) * 1.4, a = -120 + (Math.max(0, v) / 100) * 240;
  return (
    <div style={{ position: "relative", width: 860, height: 700, ...cream(64) }}>
      <Eg x={680} y={30} />
      <svg width={860} height={600} viewBox="-430 -330 860 600" style={{ position: "absolute", left: 0, top: 20 }}>
        {Array.from({ length: 25 }, (_, k) => { const g = ((-120 + k * 10 - 90) * Math.PI) / 180, on = k * 10 - 120 <= a; return <line key={k} x1={Math.cos(g) * 225} y1={Math.sin(g) * 225} x2={Math.cos(g) * 280} y2={Math.sin(g) * 280} stroke={on ? (k < 7 ? LOW : k < 15 ? "#E0A33F" : CHARGE) : "#E2D8CF"} strokeWidth={20} strokeLinecap="round" />; })}
        <g transform={`rotate(${a})`}><path d="M-12 0L0 -200L12 0Z" fill={INK} /></g><circle r={30} fill={C.accent} />
      </svg>
      <div style={{ ...abs(0, 520, 860, 150), ...mid, gap: 20, ...big(130) }}>{Math.round(Math.max(0, v))}<span style={big(64, "#7D6A60")}>Mb/giây</span></div>
    </div>
  );
};
/** Tìm địa chỉ router: máy tính bắn tia dò, địa chỉ khoá lại. 940×660. */
export const FindRouter: React.FC<{ at: number; lock: number; ip: string }> = ({ at, lock, ip }) => {
  const f = useCurrentFrame(), ok = f >= lock, s = ip.replace(/\d/g, (d, i) => (ok || f - at > i * 1.6 + 6 ? d : String(Math.floor(rnd(f * 3 + i) * 10))));
  return (
    <div style={{ position: "relative", width: 940, height: 660 }}>
      <div style={{ ...abs(0, 60, 260, 260), ...cream(60), ...mid }}><Ico i="laptop" s={170} c={INK} /></div>
      {[0, 1, 2, 3].map((k) => { const u = (((f - at) * 1.4 + k * 6) % 24) / 24; return <div key={k} style={{ ...abs(270 + u * 230, 175, 34, 34), borderRadius: 17, background: ok ? CHARGE : C.accent, opacity: Math.sin(u * 3.14) }} />; })}
      <div style={{ position: "absolute", left: 515, top: 10, scale: ok ? String(1 + 0.12 * Math.exp(-(f - lock) / 6)) : "1" }}><Router color={ok ? CHARGE : undefined} /></div>
      <div style={{ ...abs(0, 400, 940, 230), ...metal(56), ...col }}><div style={{ ...row, gap: 20, ...big(48, "#D9CEC6") }}>Địa chỉ router<span style={{ background: "#F2C14E", color: "#2A1C08", borderRadius: 22, padding: "2px 20px", fontSize: 32 }}>VÍ DỤ</span></div><div style={mono(104, ok ? CHARGE : "#fff")}>{s}</div></div>
    </div>
  );
};
/** Kênh Wi-Fi chen chúc: bướu sóng hàng xóm mọc chồng lên bướu của bạn. 960×720. */
export const ChannelJam: React.FC<{ at: number; every?: number }> = ({ at, every = 7 }) => {
  const f = useCurrentFrame(), N: [number, number, string][] = [[0.42, 0.72, C.accent], [0.36, 0.86, BLUE], [0.5, 0.66, "#B07AD9"], [0.45, 0.95, "#E0A33F"], [0.33, 0.6, CHARGE], [0.53, 0.8, LOW]];
  return (
    <div style={{ position: "relative", width: 960, height: 720, ...cream(56) }}>
      <div style={{ ...abs(44, 24, 700, 76), ...row, ...big(58) }}>Kênh Wi-Fi quanh nhà</div><Eg x={775} y={36} />
      <svg width={880} height={480} style={{ position: "absolute", left: 40, top: 120, overflow: "visible" }}>
        <line x1={0} x2={880} y1={470} y2={470} stroke={INK} strokeWidth={8} />
        {N.map(([c, h, col2], k) => { const t = at + k * every; if (f < t) return null; const p = popIn(f, t, 10), x = c * 880, w = 190, y = 470 - h * 420 * p; return <path key={k} d={`M${x - w} 466C${x - w * 0.5} 466 ${x - w * 0.62} ${y} ${x} ${y}S${x + w * 0.5} 466 ${x + w} 466Z`} fill={col2} fillOpacity={k ? 0.28 : 0.75} stroke={col2} strokeWidth={9} />; })}
      </svg>
      {["1", "6", "11"].map((t, k) => <div key={t} style={{ ...abs(130 + k * 290, 604, 120, 70), ...mid, ...big(58, k === 1 ? LOW : "#7D6A60") }}>{t}</div>)}
      {f >= at + 5 * every && <div style={{ ...abs(560, 150, 370, 110), ...clay(LOW, 40), ...mid, ...big(66, "#fff"), scale: String(popIn(f, at + 5 * every, 8)), rotate: "4deg" }}>Chen chúc!</div>}
    </div>
  );
};
/** Tải ngầm: laptop, mũi tên lên/xuống tuôn, danh sách ứng dụng ngầm. 960×720. */
export const HiddenLoad: React.FC<{ at: number; items: [IconName, string][] }> = ({ at, items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 720 }}>
      <Win title="Đang chạy ngầm" w={960} h={720} dark>
        {items.map(([i, t], k) => { const a = at + k * 6, p = popIn(f, a, 13), v = 0.45 + 0.5 * Math.abs(Math.sin(f / 5 + k * 2)); return f < a ? null : <div key={t} style={{ ...abs(28, 24 + k * 208, 904, 188), borderRadius: 44, background: "#3A302B", ...row, gap: 28, padding: "0 32px", boxSizing: "border-box", translate: `${(1 - p) * 900}px 0` }}><div style={{ width: 116, height: 116, flexShrink: 0, ...clay(k % 2 ? BLUE : C.accent, 36), boxShadow: "none", ...mid }}><Ico i={i} s={76} /></div><div style={{ flex: 1 }}><div style={big(56, "#fff")}>{t}</div><div style={{ height: 30, marginTop: 14, borderRadius: 15, background: "#0F0B0A" }}><div style={{ width: `${v * 100}%`, height: 30, borderRadius: 15, background: v > 0.7 ? LOW : "#E0A33F" }} /></div></div>{[-1, 1].map((d) => <svg key={d} width={64} height={90} viewBox="0 0 24 34" style={{ translate: `0 ${(((f * 1.5 + k * 5) % 14) - 7) * d}px`, rotate: d > 0 ? "180deg" : "0deg" }}><path d="M12 31V4M3 13l9-9 9 9" fill="none" stroke={d > 0 ? BLUE : LOW} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>)}</div>; })}
      </Win>
    </div>
  );
};

/** Trang quản trị khoá → lật đáy router → tem → mật khẩu bay vào ô → mở khoá. 960×800. */
export const RouterLabel: React.FC<{ flip: number; fill: number }> = ({ flip, fill }) => {
  const f = useCurrentFrame(), t = clamp01((f - flip) / 14), under = t > 0.5, ok = f >= fill + 14, g = clamp01((f - fill) / 12);
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(60, 0, 840, 330), ...cream(56) }}>
        <div style={{ ...abs(40, 26, 760, 80), ...row, gap: 20, ...big(60) }}><Ico i={ok ? "check" : "lock"} s={70} c={ok ? CHARGE : C.accentDeep} w={3} />Quản trị router</div>
        <div style={{ ...abs(40, 134, 760, 150), scale: ok ? "1" : String(1 + Math.sin(f / 2.6) * 0.022), borderRadius: 44, background: ok ? "#D5F0E1" : "#EFE7E0", border: `6px solid ${ok ? CHARGE : "#D9CEC6"}`, boxSizing: "border-box", ...mid, ...(ok ? big(72, "#2F8F62") : mono(66, "#A89A90")) }}>{ok ? "Đã mở" : f % 12 < 7 ? "Mật khẩu? ▌" : "Mật khẩu?  "}</div>
      </div>
      <div style={{ ...abs(100, 390, 760, 390), scale: `1 ${Math.max(0.04, Math.abs(Math.cos(t * Math.PI)))}` }}>
        {!under ? <><div style={{ ...abs(0, 90, 760, 300), ...metal(64) }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ ...abs(70 + k * 76, 130, 40, 40), borderRadius: 20, background: Math.floor(f / 3 + k * 1.7) % 3 ? CHARGE : "#2F5D48" }} />)}<div style={{ ...abs(520, 90, 170, 120), ...mid }}><Ico i="wifi" s={120} /></div></div>{[110, 610].map((x) => <div key={x} style={{ ...abs(x, -20, 34, 130), borderRadius: 17, background: "#2A2420" }} />)}</>
          : <div style={{ ...abs(0, 0, 760, 390), ...metal(64) }}>{[[30, 30], [690, 30], [30, 320], [690, 320]].map(([x, y], k) => <div key={k} style={{ ...abs(x, y, 40, 40), borderRadius: 20, background: "#5A4E47" }} />)}
            <div style={{ ...abs(110, 50, 540, 290), background: "#FBF8F4", borderRadius: 24, padding: "24px 34px", boxSizing: "border-box" }}><div style={big(44, "#7D6A60")}>TEM DƯỚI ĐÁY</div><div style={{ ...mono(46), lineHeight: 1.6 }}>User: admin</div><div style={{ ...mono(46), background: "#FFE9A8", borderRadius: 12, padding: "2px 10px", margin: "4px -10px" }}>Pass: ••••••••</div><div style={{ ...abs(420, 24, 90, 60), background: "repeating-linear-gradient(90deg,#2A211D 0 6px,#fff 6px 11px,#2A211D 11px 14px,#fff 14px 20px)" }} /></div></div>}
      </div>
      {g > 0 && g < 1 && <div style={{ ...abs(280 + g * 20, 640 - g * 450, 400, 90), borderRadius: 26, background: "#F2C14E", ...mid, ...mono(60) }}>••••••••</div>}
    </div>
  );
};

/** Danh sách nguyên nhân: mỗi dòng có hình minh hoạ chuyển động và thanh ảnh hưởng. 960×780. */
export const CauseList: React.FC<{ rows: { at: number; icon: IconName; text: string; v: number; c: string }[] }> = ({ rows }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <Win title="Claude Code · nguyên nhân" w={960} h={780}>
        <Eg x={780} y={14} /><div style={{ ...abs(36, 10, 700, 60), ...row, ...big(46, "#7D6A60") }}>Xếp theo mức ảnh hưởng</div>
        {rows.map((r, k) => { const p = popIn(f, r.at, 12), g = clamp01((f - r.at - 4) / 14), last = f >= r.at && (k === rows.length - 1 || f < rows[k + 1].at); return f < r.at ? <div key={r.text} style={{ ...abs(28, 84 + k * 208, 904, 190), borderRadius: 44, border: "5px dashed #D9CEC6", boxSizing: "border-box", overflow: "hidden" }}><div style={{ ...abs(32, 32, 124, 124), borderRadius: 38, background: "#E8DDD4" }} /><div style={{ ...abs(186, 44, 420 + 180 * Math.abs(Math.sin(f / 5 + k)), 40), borderRadius: 20, background: "#E8DDD4" }} /><div style={{ ...abs(186, 108, 640, 34), borderRadius: 17, background: "#EFE6DE" }} /><div style={{ ...abs(((f * 46 + k * 160) % 1300) - 300, -20, 160, 240), background: "rgba(255,255,255,0.75)", rotate: "14deg" }} /></div> : <div key={r.text} style={{ ...abs(28, 84 + k * 208, 904, 190), borderRadius: 44, background: last ? C.accentSoft : "#F3EAE3", ...row, gap: 30, padding: "0 32px", boxSizing: "border-box", translate: `${(1 - p) * (k % 2 ? 900 : -900)}px 0` }}><div style={{ width: 124, height: 124, flexShrink: 0, ...clay(r.c, 38), boxShadow: "none", ...mid, rotate: last ? `${Math.sin(f / 2.5) * 7}deg` : undefined }}><Ico i={r.icon} s={82} /></div><div style={{ flex: 1 }}><div style={big(58)}>{r.text}</div><div style={{ height: 34, marginTop: 16, borderRadius: 17, background: "#fff" }}><div style={{ width: `${r.v * g * 100}%`, height: 34, borderRadius: 17, background: r.c }} /></div></div></div>; })}
      </Win>
    </div>
  );
};

/** Nút "ĐỒNG Ý TẤT CẢ": con trỏ lao tới, bị bật ra, nút bị gạch. 940×600. */
export const NoAcceptAll: React.FC<{ reach: number; block: number }> = ({ reach, block }) => {
  const f = useCurrentFrame(), b = f >= block, t = Math.max(0, f - block), cx = b ? 620 + t * 22 : track(f, [[reach - 14, 860], [reach, 620]]), cy = b ? 300 + t * t * 1.3 - t * 20 : track(f, [[reach - 14, 560], [reach, 300]]);
  return (
    <div style={{ position: "relative", width: 940, height: 600, translate: `${shake(f, block, 16)}px 0` }}>
      <div style={{ ...abs(0, 40, 940, 480), ...cream(64) }} />
      <div style={{ ...abs(0, 70, 940, 80), ...mid, ...big(58, "#7D6A60") }}>Áp dụng mọi thay đổi?</div>
      <div style={{ ...abs(80, 190, 780, 230), ...clay(b ? "#B7A79C" : CHARGE, 64), ...mid, ...big(92, "#fff"), scale: f >= reach && !b ? "0.95" : "1" }}>ĐỒNG Ý TẤT CẢ</div>
      {b && <div style={{ ...abs(355, 190, 230, 230), borderRadius: 115, background: LOW, ...mid, scale: String(popIn(f, block, 7)), boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}><X s={150} /></div>}
      <div style={{ position: "absolute", left: cx, top: cy }}><Cursor size={130} /></div>
    </div>
  );
};
/** Lưu cấu hình cũ: tệp chui vào két, cửa két xoay khoá. 900×740. */
export const SaveOld: React.FC<{ at: number; lock: number }> = ({ at, lock }) => {
  const f = useCurrentFrame(), g = clamp01((f - at) / 14), k = f >= lock;
  return (
    <div style={{ position: "relative", width: 900, height: 740 }}>
      <div style={{ ...abs(150, 200, 600, 520), ...metal(64) }} /><div style={{ ...abs(200, 250, 500, 420), borderRadius: 40, background: k ? "#3E8F60" : "#0F0B0A" }} />
      {g < 1 && <div style={{ ...abs(290, -20 + g * g * 330, 320, 250), ...cream(40), ...col, gap: 6, ...big(50), scale: String(1 - g * 0.35) }}><Ico i="disk" s={110} c={C.accentDeep} />Cấu hình cũ</div>}
      <div style={{ ...abs(200, 250, 500, 420), ...mid, opacity: clamp01((f - lock + 6) / 6) }}><div style={{ width: 300, height: 300, borderRadius: 150, border: "34px solid #D9CEC6", boxSizing: "border-box", ...mid, rotate: `${Math.min(180, Math.max(0, f - lock + 6) * 18)}deg` }}><div style={{ width: 250, height: 34, borderRadius: 17, background: "#D9CEC6" }} /></div></div>
      {k && <div style={{ ...abs(560, 130, 170, 170), borderRadius: 85, background: CHARGE, ...mid, scale: String(popIn(f, lock, 8)) }}><Ico i="check" s={110} w={3.8} /></div>}
    </div>
  );
};
/** Làm từng bước, đo lại sau mỗi bước: cột tốc độ mọc hoặc đứng yên. 960×800. */
export const StepMeasure: React.FC<{ steps: { at: number; text: string; v: number; good: boolean }[]; meas: number }> = ({ steps, meas }) => {
  const f = useCurrentFrame(), H = 300;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 800), ...metal(56) }} /><Eg x={780} y={24} /><div style={{ ...abs(40, 20, 700, 66), ...row, ...big(52, "#fff") }}>Từng bước, rồi đo lại</div>
      {steps.map((s, k) => { const p = popIn(f, s.at, 11), m = meas + k * 7, g = clamp01((f - m) / 9), on = f >= s.at; return <React.Fragment key={s.text}>
        <div style={{ ...abs(30 + k * 306, 110, 288, 210), ...(on ? cream(44) : { background: "#3A302B", borderRadius: 44 }), ...col, gap: 6, ...big(42, on ? INK : "#6D615A"), scale: String(on ? 0.7 + 0.3 * p : 1) }}><div style={{ width: 92, height: 92, borderRadius: 46, background: on ? C.accent : "#5A4E47", ...mid, ...big(58, "#fff") }}>{k + 1}</div>{s.text}</div>
        <div style={{ ...abs(94 + k * 306, 760 - 70 - H, 160, H), borderRadius: 34, background: "#0F0B0A", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${(24 + (s.v - 24) * g)}%`, background: s.good && g > 0 ? CHARGE : "#8C7F77" }} /></div>
        {g >= 1 && <div style={{ ...abs(30 + k * 306, 700, 288, 80), ...mid, ...big(46, s.good ? CHARGE : "#B7A79C"), scale: String(popIn(f, m + 9, 9)) }}>{s.good ? "Có tác dụng" : "Không đổi"}</div>}
      </React.Fragment>; })}
    </div>
  );
};

/** Ra-đa thiết bị: tia quét, thiết bị bật ra quanh router, cái lạ nháy đỏ ở `odd`. 960×800. */
export const DeviceRadar: React.FC<{ at: number; every?: number; items: [IconName, string][]; odd: number }> = ({ at, every = 6, items, odd }) => {
  const f = useCurrentFrame(), CX = 480, CY = 400;
  const P = [[150, 130], [480, 95], [810, 130], [810, 660], [480, 700], [150, 660]];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {[390, 280, 170].map((r) => <div key={r} style={{ ...abs(CX - r, CY - r, r * 2, r * 2), borderRadius: "50%", border: "5px solid rgba(224,122,95,0.45)", boxSizing: "border-box", background: "rgba(224,122,95,0.07)" }} />)}
      <div style={{ ...abs(CX - 390, CY - 390, 780, 780), borderRadius: "50%", background: `conic-gradient(from ${f * 9}deg, rgba(224,122,95,0) 0 78%, rgba(224,122,95,0.75) 100%)` }} />
      <div style={{ ...abs(CX - 95, CY - 95, 190, 190), ...metal(95), ...mid }}><Ico i="wifi" s={120} /></div>
      <Eg x={0} y={375} />
      {items.map(([i, t], k) => { const a = at + k * every, bad = k === items.length - 1, hot = bad && f >= odd; return f < a ? null : <div key={t} style={{ ...abs(P[k][0] - 145, P[k][1] - 100, 290, 200), ...(hot ? clay(LOW, 48) : cream(48)), ...col, gap: 4, ...big(44, hot ? "#fff" : INK), scale: String(popIn(f, a, 9) * (hot ? 1.1 + Math.sin(f / 2.5) * 0.05 : 1)), zIndex: hot ? 3 : 1 }}><Ico i={hot ? "warn" : i} s={92} c={hot ? "#fff" : C.accentDeep} />{hot ? "THIẾT BỊ LẠ" : t}</div>; })}
    </div>
  );
};
/** Thẻ lạ lật ra: tivi, rồi ổ cắm / bóng đèn: "đồ của bạn". 960×760. */
export const OddFlip: React.FC<{ flips: { at: number; icon: IconName; text: string }[]; own: number; ask: number }> = ({ flips, own, ask }) => {
  const f = useCurrentFrame(), n = flips.filter((x) => f >= x.at).length, cur = n ? flips[n - 1] : null, t = cur ? clamp01((f - cur.at) / 9) : 1, sx = Math.max(0.05, Math.abs(Math.cos((1 - t) * Math.PI * 0.5)) ** 0.7 * (t < 0.15 ? 0.3 : 1));
  return (
    <div style={{ position: "relative", width: 960, height: 760 }}>
      <div style={{ ...abs(180, 0, 600, 540), ...(cur ? cream(72) : clay(LOW, 72)), ...col, gap: 20, ...big(84, cur ? INK : "#fff"), scale: `${sx * t + (1 - t) * 0.06} 1`, rotate: cur ? undefined : `${Math.sin(f * 1.3) * 3}deg` }}>{cur ? <><Ico i={cur.icon} s={270} c={C.accentDeep} />{cur.text}</> : <><div style={big(300, "#fff")}>?</div></>}</div>
      {f >= ask && !n && <div style={{ ...abs(130, 580, 700, 160), ...metal(60), ...mid, gap: 24, ...big(84, "#fff"), scale: String(popIn(f, ask, 8)) }}><Ico i="user" s={100} c={LOW} />Người ngoài?</div>}
      {f >= own && <div style={{ ...abs(130, 580, 700, 160), ...clay(CHARGE, 60), ...mid, gap: 24, ...big(84, "#fff"), scale: String(popIn(f, own, 8)) }}><Ico i="check" s={100} w={3.8} />Đồ của bạn</div>}
    </div>
  );
};
/** Người lạ → đổi mật khẩu → bị đá ra. 960×780. */
export const KickOut: React.FC<{ change: number; done: number }> = ({ change, done }) => {
  const f = useCurrentFrame(), k = Math.max(0, f - done), ok = f >= done, old = "matkhaucu", neu = "••••••••••••";
  const txt = f < change ? old : f < change + 8 ? typed(old, old.length - (f - change) * 1.4) : typed(neu, (f - change - 8) * 1.1);
  return (
    <div style={{ position: "relative", width: 960, height: 780 }}>
      <div style={{ position: "absolute", left: 30, top: 60 }}><Router color={ok ? CHARGE : undefined} /></div>
      <div style={{ ...abs(440, 240, 200, 18), background: `repeating-linear-gradient(90deg, ${LOW} 0 26px, transparent 26px 44px)`, opacity: ok ? 0 : 1, translate: `${(f * 3) % 44}px 0` }} />
      <div style={{ ...abs(650, 60, 290, 340), ...metal(64), ...col, gap: 14, ...big(56, "#fff"), translate: `${k * k * 2.2}px ${-k * 9}px`, rotate: `${k * 5}deg` }}><Ico i="user" s={180} c={LOW} />Người lạ</div>
      <div style={{ ...abs(20, 460, 920, 300), ...cream(60) }}>
        <div style={{ ...abs(40, 24, 840, 76), ...row, gap: 18, ...big(58) }}><Ico i="key" s={66} c={C.accentDeep} />{f < change ? "Mật khẩu Wi-Fi" : "Mật khẩu Wi-Fi mới"}</div>
        <div style={{ ...abs(40, 120, 840, 140), borderRadius: 42, background: ok ? "#D5F0E1" : "#EFE7E0", border: `6px solid ${ok ? CHARGE : C.accent}`, boxSizing: "border-box", ...row, justifyContent: "space-between", padding: "0 40px", ...mono(70) }}>{txt}{!ok && f % 10 < 6 ? "▌" : ""}<div style={{ flex: 1 }} />{ok && <Ico i="check" s={90} c={CHARGE} w={4} />}</div>
      </div>
    </div>
  );
};

// ───────────── giới hạn ─────────────
/** Trang router nhà mạng: từng mục bị khoá, rồi mũi tên chỉ và bạn tự bấm. 960×800. */
export const LockedPanel: React.FC<{ locks: number; guide: number; tap: number; rows: string[] }> = ({ locks, guide, tap, rows }) => {
  const f = useCurrentFrame(), g = f >= guide, ok = f >= tap;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Win title="Router của nhà mạng" w={960} h={520} dark>
        {rows.map((t, k) => { const a = locks + k * 6, l = f >= a, me = g && k === rows.length - 1; return <div key={t} style={{ ...abs(28, 20 + k * 146, 904, 130), borderRadius: 40, background: ok && me ? CHARGE : me ? C.accent : l ? "#3A2422" : "#3A302B", ...row, justifyContent: "space-between", padding: "0 40px", boxSizing: "border-box", ...big(60, l && !me ? "#A8827E" : "#fff"), translate: `${shake(f, a, 12)}px 0`, scale: me ? String(push(f, tap)) : "1" }}>{t}{ok && me ? <Ico i="check" s={78} w={3.8} /> : l ? <div style={{ scale: String(popIn(f, a, 7)) }}><Ico i="lock" s={80} c={me ? "#fff" : LOW} w={2.8} /></div> : <Ico i="link" s={64} c="#8C7F77" />}</div>; })}
      </Win>
      <div style={{ ...abs(0, 550, 960, 240), ...clay(g ? C.accent : LOW, 56), ...col, scale: String(f < locks ? 0 : popIn(f, g ? guide : locks, 10)) }}><div style={{ ...big(82, "#fff"), lineHeight: 1.2 }}>{g ? "CLAUDE CHỈ CÁCH" : "NHÀ MẠNG KHÓA"}</div><div style={{ ...big(82, "#fff"), lineHeight: 1.2 }}>{g ? "BẠN TỰ BẤM" : "BỚT QUYỀN"}</div></div>
      {g && <div style={{ position: "absolute", left: track(f, [[guide, 880], [tap, 620]]), top: track(f, [[guide, 640], [tap, 430]]) }}><Cursor size={130} /></div>}
    </div>
  );
};
/** Tốc độ chạm trần gói cước. 940×800. */
export const PlanCap: React.FC<{ at: number; hit: number }> = ({ at, hit }) => {
  const f = useCurrentFrame(), t = f - hit, h = f < hit ? track(f, [[at, 60], [hit, 452]]) : 452 - Math.abs(Math.sin(t / 5)) * 60 * Math.exp(-t / 14);
  return (
    <div style={{ position: "relative", width: 940, height: 800 }}>
      <div style={{ ...abs(250, 60, 440, 520), borderRadius: 56, background: "#0F0B0A", border: "10px solid #3A302B", boxSizing: "border-box" }} />
      <div style={{ ...abs(280, 570 - h, 380, h - 14), ...clay(C.accent, 40), ...mid }}><Ico i="bolt" s={Math.min(150, h * 0.6)} /></div>
      <div style={{ ...abs(150, 66, 640, 50), borderRadius: 25, background: LOW, translate: `0 ${shake(f, hit, 14)}px`, boxShadow: "0 14px 26px rgba(0,0,0,0.5)" }} />
      <div style={{ ...abs(0, 610, 940, 180), ...clay("#E0A33F", 56), ...col, scale: String(f < hit - 4 ? 0 : popIn(f, hit - 4, 10)) }}><div style={{ ...big(78, "#2A1C08"), lineHeight: 1.1 }}>KHÔNG VƯỢT ĐƯỢC</div><div style={{ ...big(56, "#2A1C08"), lineHeight: 1.2 }}>gói mạng bạn đăng ký</div></div>
    </div>
  );
};
/** Chỉ mạng nhà mình: nhà mình tick xanh, nhà hàng xóm bị gạch. 960×800. */
export const HomeOnly: React.FC<{ at: number; text: number }> = ({ at, text }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {([["Nhà mình", CHARGE, true], ["Nhà khác", "#5A4E47", false]] as [string, string, boolean][]).map(([t, c, ok], k) => { const p = popIn(f, at + k * 6, 10); return <div key={t} style={{ ...abs(k * 490, 0, 470, 430), ...clay(c, 64), ...col, gap: 4, ...big(68, "#fff"), scale: String(p) }}><Ico i="home" s={230} />{t}<div style={{ ...abs(350, -20, 140, 140), borderRadius: 70, background: ok ? "#fff" : LOW, ...mid, scale: String(popIn(f, at + 10 + k * 6, 8)) }}>{ok ? <Ico i="check" s={96} c={CHARGE} w={4} /> : <X s={86} />}</div></div>; })}
      <div style={{ ...abs(0, 470, 960, 320), ...clay("#E0A33F", 60), ...col, scale: String(f < text ? 0 : popIn(f, text, 10)) }}><div style={{ ...big(92, "#2A1C08"), lineHeight: 1.2 }}>CHỈ LÀM TRÊN</div><div style={{ ...big(104, "#2A1C08"), lineHeight: 1.2 }}>MẠNG NHÀ MÌNH</div></div>
    </div>
  );
};
