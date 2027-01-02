import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../../theme";
import { popIn, rnd } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Cursor } from "./App";
import { Art, GROUPS, Head, Logo, PhoGame } from "./Gallery";
import { abs, Bar, big, BLUE, clamp01, col, Eg, GOLD, Ico, INK, mid, mono, OFF, pop, row, typed, X } from "./Music";

/*
 * Kho câu lệnh: loay hoay viết lệnh, tờ câu lệnh thật, tường sản phẩm, cổng lượt xem, chồng câu lệnh, so cùng một đề, lọc và chép, 2 điều nhắc.
 * Câu lệnh, lượt xem trên thẻ, kết quả so sánh đều tự bịa để minh hoạ; không có bên nào được cho thắng.
 */
/** Ô trống trong câu lệnh, chữ nhảy vào rồi bật ra. 940×760. */
export const PromptPuzzle: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), R = ["Vẽ cho ai?", "Cảnh gì?", "Ánh sáng?"], W = ["đẹp", "xịn", "chất", "ngầu", "pro", "lạ"];
  return (
    <div style={{ position: "relative", width: 940, height: 760 }}>
      <div style={{ ...abs(0, 0, 940, 590), ...metal(54) }} />
      {R.map((t, k) => { const u = ((f - at + k * 5) % 15) / 15, w = W[(Math.floor((f - at + k * 5) / 15) * 3 + k + 6) % 6], hit = u > 0.45, v = hit ? (u - 0.45) / 0.55 : 0, x = hit ? 560 + v * 330 : 1050 - (u / 0.45) * 490, y = hit ? -Math.sin(v * 3.14) * 120 + v * 90 : 0; return <div key={t} style={{ ...abs(34, 34 + k * 180, 872, 160), ...cream(38) }}><div style={{ ...abs(36, 0, 420, 160), ...row, ...big(66) }}>{t}</div><div style={{ ...abs(480, 26, 360, 108), borderRadius: 28, border: `8px dashed ${hit && v < 0.5 ? LOW : "#B8ABA1"}`, boxSizing: "border-box", ...mid, ...big(70, "#CDBFB5") }}>?</div><div style={{ ...abs(x - 34, 34 + y, 220, 92), ...clay([C.accent, BLUE, GOLD][k], 30), ...mid, ...big(56, "#fff"), rotate: `${v * 50}deg`, opacity: 1 - v * v }}>{w}</div></div>; })}
      <Bar x={0} y={615} w={940} h={145} f={f} at={at + 3} size={76}>CÂU LỆNH VIẾT SAO?</Bar>
    </div>
  );
};
const LINES = ["Cảnh 3D một phòng trà gỗ,", "nắng chiều xiên qua cửa,", "máy quay lượn chậm,", "hơi nước bay lên."];
/** Tờ câu lệnh (tự bịa), gõ dần từng dòng. */
export const PromptSheet: React.FC<{ w: number; h: number; at: number; lines?: string[]; size?: number; speed?: number }> = ({ w, h, at, lines = LINES, size = 40, speed = 2 }) => {
  const f = useCurrentFrame(); let n = Math.max(0, (f - at) * speed);
  return <div style={{ width: w, height: h, background: "#1B1513", position: "relative" }}><div style={{ ...abs(0, 0, w, 64), background: "#3A302B", ...row, gap: 14, paddingLeft: 24 }}>{[LOW, GOLD, CHARGE].map((c) => <div key={c} style={{ width: 24, height: 24, borderRadius: 12, background: c }} />)}<Ico i="terminal" s={44} c="#CDBFB5" /></div>{lines.map((t, k) => { const s = typed(t, n), act = n > 0 && n <= t.length + 1; n -= t.length; return <div key={k} style={{ ...abs(28, 84 + k * ((h - 96) / lines.length), w - 40, (h - 96) / lines.length), ...row, ...mono(size, k % 2 ? "#F4D9A8" : "#fff") }}>{s}{act && f % 8 < 5 ? <span style={{ color: C.accent }}>▌</span> : null}</div>; })}</div>;
};

// ───────────── kho sản phẩm ─────────────
/** Tường sản phẩm trôi, con số, rồi ai làm và bằng gì. 960×800. */
export const WorkWall: React.FC<{ total: number; num: string; who: number; x: string; tool: number; toolName: string }> = ({ total, num, who, x, tool, toolName }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 470), borderRadius: 50, overflow: "hidden", background: "#1B1513" }}>{Array.from({ length: 28 }, (_, k) => { const r = Math.floor(k / 7), p = (((k % 7) * 206 + (r % 2 ? 1 : -1) * f * (5 + r)) % 1442 + 1442) % 1442 - 206; return <div key={k} style={{ ...abs(p, 12 + r * 114, 196, 106), borderRadius: 16, overflow: "hidden" }}><Art i={k * 5 + r} w={196} h={106} /></div>; })}
        {f >= total && <div style={{ ...abs(90, 100, 780, 270), ...clay(C.accent, 70), ...col, scale: String(popIn(f, total, 9)) }}><div style={{ ...row, gap: 24, ...big(80, "#fff") }}>hơn <span style={{ ...big(160, "#fff"), lineHeight: 1 }}>{num}</span></div><div style={big(58, "#fff")}>sản phẩm</div></div>}</div>
      <Bar y={492} h={140} f={f} at={who} size={66} c="#F1E8E1" ink={INK}><Logo src={x} s={76} />NGƯỜI DÙNG X LÀM</Bar><Bar y={652} h={140} f={f} at={tool} size={66} c={CHARGE}><Ico i="spark" s={84} />{toolName}</Bar>
    </div>
  );
};
/** Băng chuyền qua cổng lượt xem: dưới mốc thì rơi; rồi cập nhật hằng ngày. 960×800. */
export const ViewGate: React.FC<{ min: number; daily: number }> = ({ min, daily }) => {
  const f = useCurrentFrame(), D = f >= daily, V = ["812", "9.400", "1.300", "27.000", "6.100", "2.050", "15.800", "430"];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(-60, 0, 1080, 470), overflow: "hidden" }}><div style={{ ...abs(0, 330, 1080, 44), background: "#3A302B" }} />{Array.from({ length: 12 }, (_, k) => <div key={k} style={{ ...abs(((k * 100 + f * 9) % 1200) - 60, 338, 28, 28), borderRadius: 14, background: "#6D615A" }} />)}
        {V.map((v, k) => { const x = ((k * 250 + f * 9) % 2000) - 260, ok = Number(v.replace(".", "")) >= 5000, past = x > 400, u = past && !ok ? clamp01((x - 400) / 160) : 0; return <div key={k} style={{ ...abs(x, 110 + u * u * 420, 230, 220), ...(past ? (ok ? clay(CHARGE, 30) : clay(LOW, 30)) : cream(30)), rotate: `${u * 60}deg`, zIndex: 1 }}><div style={{ ...abs(14, 14, 202, 126), borderRadius: 18, overflow: "hidden" }}><Art i={k * 3 + 1} w={202} h={126} dull={past && !ok} /></div><div style={{ ...abs(0, 144, 230, 70), ...mid, gap: 10, ...big(46, past ? "#fff" : INK) }}><Ico i="eye" s={48} c={past ? "#fff" : C.accentDeep} w={2.800} />{v}</div></div>; })}
        <div style={{ ...abs(470, 20, 190, 440), borderRadius: 40, border: `18px solid ${GOLD}`, boxSizing: "border-box", zIndex: 3 }}><div style={{ ...abs(0, 150 + Math.sin(f / 4) * 130, 154, 12), background: GOLD, boxShadow: `0 0 30px ${GOLD}` }} /></div></div>
      <Bar y={492} h={140} f={f} at={min} size={68} c={GOLD} ink={INK}><Ico i="eye" s={88} c={INK} w={2.800} />TỪ 5.000 LƯỢT XEM</Bar>
      <Bar y={652} h={140} f={f} at={daily} size={66} c={C.accent}><svg width={88} height={88} viewBox="0 0 24 24" style={{ rotate: `${D ? (f - daily) * 9 : 0}deg` }}><path d="M20 12a8 8 0 11-2.600-5.900M20 3v4.600h-4.600" fill="none" stroke="#fff" strokeWidth={2.800} strokeLinecap="round" strokeLinejoin="round" /></svg>CẬP NHẬT HẰNG NGÀY</Bar><Eg x={-10} y={10} />
    </div>
  );
};

// ───────────── hai chỗ đáng xem ─────────────
/** Hai cánh cửa bật mở. 960×800. */
export const TwoSpots: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {([["terminal", "Câu lệnh", "thật", C.accent], ["layers", "So cùng", "một đề", BLUE]] as const).map(([i, a, b, c], k) => <div key={k} style={{ ...abs(k * 490, 20, 470, 560), ...clay(c, 56), ...col, gap: 22, scale: String(pop(f, 6 + k * 9, 10)), rotate: `${Math.sin(f / 6 + k * 2) * 2}deg` }}><div style={{ width: 130, height: 130, borderRadius: 65, background: "#fff", ...mid, ...big(100, c) }}>{k + 1}</div><Ico i={i} s={150} /><div style={{ ...big(74, "#fff"), textAlign: "center", lineHeight: 1.1 }}>{a}<br />{b}</div></div>)}
      <Bar y={625} h={160} f={f} at={at} size={86} c={INK}><Ico i="star" s={104} c={GOLD} fill={GOLD} />2 CHỖ ĐÁNG XEM</Bar>
    </div>
  );
};
/** Các bài bay về thành chồng câu lệnh; rồi chia phần đầy đủ. 960×800. */
export const PromptPile: React.FC<{ total: number; num: string; by: number; full: number; fullNum: string; part: number }> = ({ total, num, by, full, fullNum, part }) => {
  const f = useCurrentFrame(), F = f >= full, w = F ? 960 * part * popIn(f, full, 15) : 0;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 560, 430), borderRadius: 40, overflow: "hidden", background: "#1B1513", boxShadow: "0 24px 50px rgba(0,0,0,0.35)" }}><PromptSheet w={560} h={330} at={4} size={34} speed={1.3} /></div>
      {f >= by && <div style={{ ...abs(40, 332, 480, 84), ...cream(40), ...mid, gap: 14, ...big(46), scale: String(popIn(f, by, 8)) }}><Ico i="user" s={62} c={C.accentDeep} w={2.800} />Chính người làm</div>}
      {Array.from({ length: 9 }, (_, k) => { const s = total - 6 + k * 4, u = clamp01((f - s) / 9); return f < s ? null : <div key={k} style={{ ...abs(620 + (1 - u) * 420 + rnd(k) * 24, 330 - k * 30 - Math.sin(u * 3.14) * 90, 300, 90), ...(k % 3 ? cream(24) : clay(C.accent, 24)), ...row, gap: 16, paddingLeft: 24, boxSizing: "border-box", rotate: `${(rnd(k + 7) - 0.5) * 12 + (1 - u) * 50}deg`, translate: `0 ${Math.sin(f / 5 + k / 2) * 3}px` }}><Ico i="terminal" s={54} c={k % 3 ? C.accentDeep : "#fff"} /><div style={{ width: 150, height: 20, borderRadius: 10, background: k % 3 ? "#CDBFB5" : "rgba(255,255,255,0.6)" }} /></div>; })}
      <Bar y={462} h={150} f={f} at={total} size={72} c={C.accentDeep}>Hơn <span style={big(116, "#fff")}>{num}</span> bài có câu lệnh</Bar>
      <div style={{ ...abs(0, 640, 960, 150), borderRadius: 50, background: F ? "#CDBFB5" : "transparent", overflow: "hidden", opacity: F ? 1 : 0 }}><div style={{ ...abs(0, 0, w, 150), ...clay(CHARGE, 50) }} /><div style={{ ...abs(0, 0, 960, 150), ...row, gap: 20, paddingLeft: 34, ...big(50, INK) }}><span style={{ ...big(44, "#fff"), width: 960 * part - 34, ...row, gap: 12 }}>gần <span style={big(94, "#fff")}>{fullNum}</span></span>cái có lệnh đầy đủ</div></div>
      <Eg x={400} y={-22} />
    </div>
  );
};

// ───────────── so cùng một đề ─────────────
const TAKE = (k: number, f: number) => { // cùng đề "quả bóng nảy qua đồi": bốn cách vẽ khác nhau
  const y = Math.abs(Math.sin(f / (4.5 + k * 0.7))) * [110, 80, 140, 60][k], B = [["#2B3F75", "#3E8F60", GOLD], ["#F7C98B", "#B5582F", C.accent], ["#CDE9F7", "#5FA36B", BLUE], ["#241A3D", "#6B55A0", "#F3A6C8"]][k];
  return <svg width={222} height={270} viewBox="0 0 222 270"><rect width={222} height={270} fill={B[0]} />{k === 0 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={rnd(i) * 222} cy={rnd(i + 20) * 130} r={4} fill="#fff" />)}{k === 1 && <circle cx={166} cy={56} r={30} fill="#fff" opacity={0.8} />}{k === 2 && <rect x={((f * 2) % 300) - 80} y={40} width={80} height={26} rx={13} fill="#fff" />}{k === 3 && <path d={`M0 ${60 + Math.sin(f / 5) * 8}Q110 20 222 70`} stroke="#F3A6C8" strokeWidth={6} fill="none" />}{k === 1 || k === 3 ? <path d="M0 220L60 180L120 224L180 176L222 214V270H0Z" fill={B[1]} /> : <path d="M0 214Q56 170 111 214T222 214V270H0Z" fill={B[1]} />}{k === 1 || k === 3 ? <rect x={80} y={136 - y} width={62} height={62} rx={14} fill={B[2]} transform={`rotate(${f * 5} 111 ${167 - y})`} /> : <circle cx={111} cy={168 - y} r={33} fill={B[2]} />}</svg>;
};
/** Một đề rơi vào nhiều ô, mỗi bên vẽ một kiểu; kính soi qua lại, không kết luận bên nào thắng. 960×800. */
export const SameBrief: React.FC<{ total: number; num: string; brief: number; items: { at: number; src?: string; name: string }[]; look: number; verdict: number }> = ({ total, num, brief, items, look, verdict }) => {
  const f = useCurrentFrame(), Lk = f >= look, c = Math.floor(Math.max(0, f - look) / 9) % 4;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      {f < brief ? <Bar y={0} h={150} f={f} at={total} size={74} c={C.accent}>Hơn <span style={big(116, "#fff")}>{num}</span> bài so sánh</Bar> : <div style={{ ...abs(0, 0, 960, 150), ...clay(INK, 50), ...mid, gap: 22, ...big(62, "#fff"), scale: String(0.85 + 0.15 * popIn(f, brief, 8)) }}><Ico i="file" s={84} c={GOLD} />Cùng đề: bóng nảy qua đồi</div>}
      {items.map(({ at, src, name }, k) => { const on = f >= at, hot = Lk && c === k, x = k * 245; return <div key={name} style={{ ...abs(x, 185, 225, 430), ...(on ? cream(34) : { borderRadius: 34, border: "7px dashed #6D615A", boxSizing: "border-box" }), scale: String(on ? (0.85 + 0.15 * popIn(f, at, 8)) * (hot ? 1.05 : 1) : 0.96), boxShadow: hot ? `0 0 0 11px ${C.accent}` : undefined, zIndex: hot ? 2 : 1 }}>{on ? <><div style={{ ...abs(12, 12, 201, 258), borderRadius: 24, overflow: "hidden" }}><div style={{ marginLeft: -10 }}>{TAKE(k, f - at)}</div></div><div style={{ ...abs(0, 276, 225, 148), ...col, gap: 8, ...big(name.length > 8 ? 36 : 46) }}>{src ? <Logo src={src} s={70} /> : <Ico i="spark" s={70} c={C.accentDeep} />}{name}</div></> : f >= brief ? <div style={{ ...abs(50, 20 + ((f * 9 + k * 40) % 260), 110, 74), ...clay(INK, 20), ...mid }}><Ico i="file" s={50} c={GOLD} /></div> : <div style={{ ...abs(0, 0, 211, 416), ...mid, ...big(140, "#6D615A") }}>?</div>}</div>; })}
      {Lk && <div style={{ ...abs(c * 245 + 60 + Math.sin(f / 2.5) * 26, 260 + Math.cos(f / 2.5) * 20, 150, 150), zIndex: 5 }}><Ico i="search" s={150} c="#fff" w={3} /></div>}
      <Bar y={640} h={150} f={f} at={verdict} size={57} c={BLUE}><Ico i="eye" s={80} />MỖI BÊN MẠNH YẾU RA SAO?</Bar><Eg x={800} y={164} />
    </div>
  );
};

// ───────────── cách dùng ─────────────
/** Trang web đi kèm: bấm đúng nhóm, lưới lọc lại, chọn mẫu có câu lệnh đầy đủ. 960×800. */
export const WebFilter: React.FC<{ filter: number; choose: number; full: number }> = ({ filter, choose, full }) => {
  const f = useCurrentFrame(), L = f >= filter + 8, H = f >= choose, g = [0, 1, 2, 6], cx = H ? 520 : f >= filter ? 330 : 700 - Math.min(30, f) * 6, cy = H ? 560 : f >= filter ? 210 : 640 - Math.min(30, f) * 8;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 640), ...cream(44), overflow: "hidden" }}><div style={{ ...abs(0, 0, 960, 92), background: "#E2D8D0", ...row, gap: 16, paddingLeft: 30 }}>{[LOW, GOLD, CHARGE].map((c) => <div key={c} style={{ width: 30, height: 30, borderRadius: 15, background: c }} />)}<div style={{ width: 680, height: 60, borderRadius: 30, background: "#fff", ...mid, ...big(40, OFF) }}>Trang web đi kèm</div></div>
        {g.map((n, k) => { const on = L && k === 1; return <div key={n} style={{ ...abs(20 + k * 232, 112, 220, 92), ...(on ? clay(GROUPS[n][2], 34) : { borderRadius: 34, background: "#E2D8D0" }), ...mid, ...big(GROUPS[n][0].length > 8 ? 36 : 42, on ? "#fff" : INK), scale: on ? String(0.85 + 0.15 * popIn(f, filter + 8, 7)) : "1" }}>{GROUPS[n][0]}</div>; })}
        {Array.from({ length: 6 }, (_, k) => { const hit = H && k === 4, s = filter + 8 + k * 2, u = L ? popIn(f, s, 9) * (f >= s ? 1 : 0) : popIn(f, 2 + k * 2, 11), i = L ? 4 : [3, 1, 6, 5, 2, 7][k]; return <div key={k} style={{ ...abs(20 + (k % 3) * 309, 226 + Math.floor(k / 3) * 204, 296, 190), borderRadius: 28, overflow: "hidden", scale: String(Math.max(0.3, u) * (hit ? 1.06 : 1)), opacity: H && !hit ? 0.35 : 1, boxShadow: hit ? `0 0 0 11px ${CHARGE}` : undefined, zIndex: hit ? 3 : 1 }}><div style={{ filter: L ? `hue-rotate(${k * 50}deg)` : undefined }}><Art i={i + (L ? k * 8 : 0)} w={296} h={190} /></div></div>; })}</div>
      {f >= full && <div style={{ ...abs(300, 372, 400, 84), ...clay(CHARGE, 40), ...mid, gap: 12, ...big(42, "#fff"), scale: String(popIn(f, full, 8)), zIndex: 4 }}><Ico i="check" s={54} w={4} />Câu lệnh đầy đủ</div>}
      <div style={{ position: "absolute", left: cx + Math.sin(f / 3) * 8, top: cy, zIndex: 6 }}><Cursor size={120} /></div>
      {f < choose ? <Bar y={660} h={135} f={f} at={filter} size={58} c={C.accent}><Ico i="search" s={76} w={2.800} />LỌC ĐÚNG NHÓM MÌNH CẦN</Bar> : <Bar y={660} h={135} f={f} at={choose} size={68} c={INK}><Ico i="terminal" s={84} c={GOLD} />CHỌN MẪU CÓ CÂU LỆNH</Bar>}<Eg x={800} y={-22} />
    </div>
  );
};
/** Chép câu lệnh về, đổi chữ trong ô, kết quả bên dưới đổi theo. 960×800. */
export const CopySwap: React.FC<{ copy: number; swap: number; stamp: number }> = ({ copy, swap, stamp }) => {
  const f = useCurrentFrame(), C1 = f >= copy, S = f >= swap, r = S ? (1 - popIn(f, swap, 12)) * 62 : 0;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <div style={{ ...abs(0, 0, 960, 220), ...metal(44) }}><div style={{ ...abs(36, 20, 890, 180), ...mono(46, "#fff"), lineHeight: 1.9 }}>Làm game chạy nhảy trong<br /><span style={{ ...clay(S ? CHARGE : "#6D615A", 22), display: "inline-block", padding: "0 26px", lineHeight: 1.5, scale: String(S ? 0.85 + 0.15 * popIn(f, swap, 7) : 1) }}>{S ? typed("quán phở của bạn", (f - swap) * 1.6 + 2) : "thành phố đêm"}</span></div></div>
      {C1 && !S && <div style={{ ...abs(620, 110, 300, 100), ...clay(C.accent, 40), ...mid, gap: 14, ...big(50, "#fff"), scale: String(popIn(f, copy, 8)) }}><Ico i="copy" s={62} />Đã chép</div>}
      <div style={{ ...abs(0, 242, 960, 400), borderRadius: 46, overflow: "hidden", transform: `perspective(1600px) rotateX(${r}deg)`, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}>{S ? <div style={{ marginTop: -100 }}><PhoGameTall /></div> : <Art i={4} w={960} h={400} />}</div>
      <Bar y={660} h={135} f={f} at={stamp} size={62} c={C.accent}><Ico i="spark" s={80} w={2.800} />ĐỔI THÀNH ĐỀ TÀI CỦA BẠN</Bar><Eg x={800} y={-22} />
    </div>
  );
};
const PhoGameTall: React.FC = () => <div style={{ translate: "0 60px", scale: "1 0.84", transformOrigin: "50% 20%" }}><PhoGame /></div>;

// ───────────── nhớ 3 điều ─────────────
/** Thẻ bài đăng tự ghi "làm bằng…"; kho không tự chạy lại. 960×800. */
export const TheirWord: React.FC<{ say: number; no: number }> = ({ say, no }) => {
  const f = useCurrentFrame(), Y = f >= say, N = f >= no, M = ["Astra", "Claude", "Gemini"];
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Head n={1} t="Model do họ tự ghi" c="#fff" />
      <div style={{ ...abs(0, 145, 560, 325), ...cream(44) }}><div style={{ ...abs(26, 22, 300, 84), ...row, gap: 18, ...big(46) }}><div style={{ width: 84, height: 84, flexShrink: 0, borderRadius: 42, background: BLUE, ...mid }}><Ico i="user" s={54} /></div>Người đăng</div><div style={{ ...abs(26, 126, 508, 172), ...clay(INK, 34), ...col, gap: 6, ...big(48, "#fff") }}>“Làm bằng<span style={{ ...big(72, GOLD), translate: `0 ${Y ? 0 : Math.sin(f / 2) * 4}px` }}>{Y ? "model này”" : `${M[Math.floor(f / 6) % 3]}?”`}</span></div></div>
      <div style={{ ...abs(600, 145, 360, 325), ...metal(44), ...col, gap: 18, translate: N ? `${Math.sin(f * 1.8) * 9 * Math.exp(-(f - no) / 9)}px 0` : undefined }}><div style={{ width: 170, height: 170, borderRadius: 85, background: N ? LOW : "#4A3E38", ...mid, scale: N ? String(popIn(f, no, 8)) : String(1 + 0.05 * Math.sin(f / 3)) }}>{N ? <X s={110} /> : <svg width={90} height={90} viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill="#CDBFB5" /></svg>}</div><div style={big(52, "#fff")}>Chạy lại</div></div>
      <Bar y={490} h={140} f={f} at={say} size={64} c={GOLD} ink={INK}><Ico i="chat" s={86} c={INK} w={2.800} />THEO LỜI NGƯỜI ĐĂNG</Bar><Bar y={650} h={145} f={f} at={no} size={62}><Ico i="warn" s={86} w={2.800} />KHO KHÔNG TỰ CHẠY LẠI</Bar>
    </div>
  );
};
/** Lưới bài: đa số không có câu lệnh, vài bài có. 960×800. */
export const FewPrompts: React.FC<{ no: number }> = ({ no }) => {
  const f = useCurrentFrame(), N = f >= no;
  return (
    <div style={{ position: "relative", width: 960, height: 800 }}>
      <Head n={2} t="Ít bài có câu lệnh" c="#fff" />
      {Array.from({ length: 21 }, (_, k) => { const has = k === 4 || k === 9 || k === 19, s = 1 + k * 0.9, d = has ? 0 : N ? clamp01((f - no - (k % 7)) / 6) : 0; return <div key={k} style={{ ...abs((k % 7) * 138, 142 + Math.floor(k / 7) * 158, 128, 146), ...(has && N ? clay(CHARGE, 24) : cream(24)), scale: String(pop(f, s, 9) * (has && N ? 1.06 + 0.03 * Math.sin(f / 3) : 1 - d * 0.08)), opacity: 1 - d * 0.55, overflow: "hidden" }}><div style={{ ...abs(9, 9, 110, 72), borderRadius: 14, overflow: "hidden" }}><Art i={k * 3} w={110} h={72} dull={d > 0.5} /></div><div style={{ ...abs(0, 84, 128, 58), ...mid }}>{has ? <Ico i="terminal" s={52} c={N ? "#fff" : C.accentDeep} w={2.800} /> : N ? <div style={{ width: 46, height: 46, borderRadius: 23, background: LOW, ...mid }}><X s={30} /></div> : <div style={{ width: 80, height: 16, borderRadius: 8, background: "#CDBFB5" }} />}</div></div>; })}
      <Bar y={640} h={150} f={f} at={no} size={51}><Ico i="warn" s={74} w={2.800} />PHẦN LỚN KHÔNG KÈM CÂU LỆNH</Bar>
    </div>
  );
};
