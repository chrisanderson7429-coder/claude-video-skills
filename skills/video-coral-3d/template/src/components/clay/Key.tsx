import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";
import { Win } from "./App";

/* Key API: chìa khoá đất nung, chat hết token, chi phí từng công cụ, trang đăng ký, tạo key (key GIẢ, che ký tự), form khai báo, bộ chuyển đổi, cổng giới hạn tốc độ. */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const INK = "#2A211D";
const big = (size: number, color = INK): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });

/** Chìa khoá đất nung nằm ngang, logo ở đầu tròn. Kích thước 760×340. */
export const ClayKey: React.FC<{ logo?: string; color?: string }> = ({ logo, color = C.accent }) => {
  const g = `linear-gradient(180deg, ${shade(color, 0.22)}, ${color} 55%, ${shade(color, -0.14)})`, sh = `inset 0 6px 0 rgba(255,255,255,0.35), inset 0 -8px 0 rgba(0,0,0,0.16)`;
  return (
    <div style={{ position: "relative", width: 760, height: 340, filter: "drop-shadow(0 34px 34px rgba(0,0,0,0.4))" }}>
      {[[560, 190, 62, 96], [656, 190, 62, 74]].map(([l, t, w, h]) => <div key={l} style={{ ...abs(l, t, w, h), borderRadius: 16, background: shade(color, -0.1), boxShadow: sh }} />)}
      <div style={{ ...abs(280, 126, 470, 88), borderRadius: 44, background: g, boxShadow: sh }} />
      <div style={{ ...abs(0, 0, 340, 340), borderRadius: 170, background: g, boxShadow: sh }} />
      <div style={{ ...abs(52, 52, 236, 236), borderRadius: 118, background: "#FBF8F4", boxShadow: "inset 0 10px 18px rgba(0,0,0,0.22)", ...row, justifyContent: "center" }}>{logo ? <Img src={staticFile(logo)} style={{ width: 150, height: 150 }} /> : <Icon name="key" size={130} color={C.accentDeep} />}</div>
    </div>
  );
};

/** Cửa sổ trợ lý code: đang gõ dở thì hết token tại `stop`. Kích thước 900×520. */
export const AiChat: React.FC<{ stop: number }> = ({ stop }) => {
  const f = useCurrentFrame();
  const code = ["def tinh_tong(don_hang):", "    tong = 0", "    for mon in don_hang:", "        tong += mon."], n = Math.floor((Math.min(f, stop) + 24) * 1.05), p = popIn(f, stop, 10);
  let left = n;
  return (
    <Win title="Trợ lý AI" w={900} h={520} dark>
      <div style={{ ...abs(420, 26, 440, 76), ...clay(C.accent, 26), boxShadow: "none", ...row, justifyContent: "center", ...big(34, "#fff") }}>Viết hàm tính tổng</div>
      {code.map((c, k) => { const t = c.slice(0, Math.max(0, left)); left -= c.length; return <div key={k} style={{ ...abs(44, 130 + k * 62, 820, 62), fontFamily: MONO, fontWeight: 500, fontSize: 36, lineHeight: "62px", color: "#EDE4DD", whiteSpace: "pre" }}>{t}</div>; })}
      {f >= stop && <div style={{ ...abs(0, 0, 900, 460), background: "rgba(18,12,10,0.6)", ...row, justifyContent: "center" }}><div style={{ background: LOW, borderRadius: 34, padding: "26px 46px", ...row, gap: 22, ...big(70, "#fff"), scale: String(p), boxShadow: "0 24px 40px rgba(0,0,0,0.45)" }}><Icon name="warn" size={80} color="#fff" />HẾT TOKEN</div></div>}
    </Win>
  );
};

/** Thẻ chi phí một công cụ: tài khoản, key, tiền hiện lần lượt. Kích thước 300×560. */
export const ToolCost: React.FC<{ name: string; icon: IconName; at: [number, number, number] }> = ({ name, icon, at }) => {
  const f = useCurrentFrame();
  const R: [IconName, string][] = [["user", "Tài khoản"], ["key", "Key"], ["cart", "Tiền"]];
  return (
    <div style={{ width: 300, height: 560, ...cream(40), padding: 26, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ width: 120, height: 120, ...metal(36), ...row, justifyContent: "center" }}><Icon name={icon} size={70} color={C.accent} /></div>
      <div style={big(38)}>{name}</div>
      {R.map(([i, t], k) => { const p = popIn(f, at[k], 11), hot = k === 2; return <div key={t} style={{ width: 248, height: 84, borderRadius: 24, background: hot ? LOW : C.accentSoft, ...row, gap: 16, paddingLeft: 20, boxSizing: "border-box", scale: String(f >= at[k] ? p : 0), ...big(32, hot ? "#fff" : INK) }}><Icon name={i} size={44} color={hot ? "#fff" : C.accentDeep} />{t}</div>; })}
    </div>
  );
};

/** Trình duyệt: gõ địa chỉ rồi form tạo tài khoản (vẽ chung, không mô phỏng trang thật). Kích thước 920×600. */
export const SignupPage: React.FC<{ url: string; type: number; form: number; press: number }> = ({ url, type, form, press }) => {
  const f = useCurrentFrame();
  const p = popIn(f, form, 13), on = f >= press;
  return (
    <div style={{ position: "relative", width: 920, height: 600, ...cream(36), overflow: "hidden" }}>
      <div style={{ ...abs(0, 0, 920, 120), background: INK, ...row, gap: 14, padding: "0 28px", boxSizing: "border-box" }}>
        {[LOW, "#F2C14E", CHARGE].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}
        <div style={{ flex: 1, marginLeft: 16, height: 76, borderRadius: 38, background: "#fff", ...row, gap: 16, paddingLeft: 26, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: INK, whiteSpace: "pre" }}><Icon name="lock" size={36} color={CHARGE} />{url.slice(0, Math.max(0, Math.floor((f - type) * 0.75)))}{f % 16 < 9 && f < form ? "▌" : ""}</div>
      </div>
      {f >= form && <div style={{ ...abs(170, 158, 580, 410), scale: String(p), display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <div style={big(50)}>Tạo tài khoản</div>
        {["ban@email.com", "••••••••"].map((t) => <div key={t} style={{ width: 560, height: 82, borderRadius: 24, background: "#EFE7E0", ...row, paddingLeft: 28, boxSizing: "border-box", fontFamily: MONO, fontWeight: 500, fontSize: 34, color: "#7D7069" }}>{t}</div>)}
        <div style={{ width: 560, height: 96, ...clay(on ? CHARGE : C.accent, 28), ...row, justifyContent: "center", gap: 16, ...big(44, "#fff") }}>{on && <Icon name="check" size={52} color="#fff" stroke={3.4} />}{on ? "Xong, 0đ" : "Đăng ký miễn phí"}</div>
      </div>}
    </div>
  );
};

/** Ô tìm mô hình + danh sách, con trỏ chọn tại `pick`. Kích thước 880×600. */
export const ModelPicker: React.FC<{ items: { logo: string; name: string }[]; pick: number; chosen?: number }> = ({ items, pick, chosen = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 880, height: 600, ...cream(40), padding: 34, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ height: 92, borderRadius: 46, background: "#EFE7E0", ...row, gap: 20, paddingLeft: 32, ...big(38, "#7D7069") }}><Icon name="search" size={48} color={C.accentDeep} />Tìm mô hình…</div>
      {items.map((m, k) => { const on = f >= pick && k === chosen; return (
        <div key={m.name} style={{ height: 124, borderRadius: 32, background: on ? C.accent : "#fff", boxShadow: "0 8px 18px rgba(90,60,45,0.14)", ...row, gap: 28, padding: "0 32px", boxSizing: "border-box" }}>
          <div style={{ width: 84, height: 84, borderRadius: 24, background: "#FBF8F4", ...row, justifyContent: "center" }}><Img src={staticFile(m.logo)} style={{ width: 56, height: 56 }} /></div>
          <div style={big(48, on ? "#fff" : INK)}>{m.name}</div>
          {on && <div style={{ marginLeft: "auto", scale: String(popIn(f, pick, 10)) }}><Icon name="check" size={64} color="#fff" stroke={3.4} /></div>}
        </div>); })}
    </div>
  );
};

/** Nút tạo key bấm tại `press`, key giả đã che hiện ra, sao chép tại `copy`. Kích thước 900×440. */
export const KeyMaker: React.FC<{ press: number; copy: number; hot: number }> = ({ press, copy, hot }) => {
  const f = useCurrentFrame();
  const d = f >= press && f < press + 8 ? 10 : 0, p = popIn(f, press + 6, 12), h = f >= hot;
  return (
    <div style={{ position: "relative", width: 900, height: 440 }}>
      <div style={{ ...abs(150, d, 600, 150), ...clay(C.accent, 48), ...row, justifyContent: "center", gap: 24, ...big(62, "#fff") }}><Icon name="key" size={76} color="#fff" />Tạo API key</div>
      {f >= press + 6 && <div style={{ ...abs(0, 226, 900, 190), ...metal(44), ...row, justifyContent: "space-between", padding: "0 40px", boxSizing: "border-box", scale: String(p) }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 54, color: "#fff", whiteSpace: "nowrap" }}><span style={{ color: h ? "#fff" : C.accentSoft, background: h ? C.accent : "transparent", borderRadius: 16, padding: "6px 12px" }}>nvapi-</span>••••••••••</div>
        <div style={{ width: 210, height: 96, borderRadius: 28, background: f >= copy ? CHARGE : "#F4EEE8", ...row, justifyContent: "center", ...big(34, f >= copy ? "#fff" : INK) }}>{f >= copy ? "Đã chép" : "Sao chép"}</div>
      </div>}
    </div>
  );
};

/** Cài đặt công cụ code: địa chỉ API + key được điền dần. Kích thước 940×600. */
export const ApiSettings: React.FC<{ url: number; keyAt: number; ok: number }> = ({ url, keyAt, ok }) => {
  const f = useCurrentFrame();
  const U = "https://integrate.api.nvidia.com/v1", K = "nvapi-••••••••••";
  const F: [string, string, number, number][] = [["Địa chỉ API (chuẩn OpenAI)", U, url, 1.1], ["API key", K, keyAt, 1.2]], on = f >= ok;
  return (
    <Win title="Công cụ viết code · Cài đặt" w={940} h={600} dark>
      {F.map(([l, v, at, sp], k) => (
        <div key={l} style={abs(44, 30 + k * 178, 852, 160)}>
          <div style={{ ...big(34, C.accentSoft), marginBottom: 14 }}>{l}</div>
          <div style={{ height: 92, borderRadius: 26, background: "#171210", border: `4px solid ${f >= at ? C.accent : "#4A3E38"}`, ...row, paddingLeft: 26, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: "#fff", whiteSpace: "nowrap" }}>{v.slice(0, Math.max(0, Math.floor((f - at) * sp)))}</div>
        </div>
      ))}
      <div style={{ ...abs(44, 402, 852, 104), ...(on ? clay(CHARGE, 30) : { borderRadius: 30, background: "#4A3E38" }), ...row, justifyContent: "center", gap: 18, ...big(48, on ? "#fff" : "#8C7F77") }}>{on && <Icon name="check" size={56} color="#fff" stroke={3.4} />}{on ? "Kết nối được rồi" : "Lưu"}</div>
    </Win>
  );
};

/** Đầu nối: ô logo có chấu ra bên phải hoặc trái; `shape` khác nhau = cắm không vừa. Kích thước 330×330 + chấu. */
export const PlugTile: React.FC<{ logo: string; label: string; side: "right" | "left"; shape: "round" | "square" }> = ({ logo, label, side, shape }) => (
  <div style={{ position: "relative", width: 330, height: 330 }}>
    {[92, 186].map((t) => <div key={t} style={{ ...abs(side === "right" ? 306 : -44, t, 68, 52), borderRadius: shape === "round" ? 26 : 8, background: shape === "round" ? C.accent : "#76B900", boxShadow: "inset 0 5px 0 rgba(255,255,255,0.35)" }} />)}
    <div style={{ ...abs(0, 0, 330, 330), ...cream(56), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}><Img src={staticFile(logo)} style={{ width: 140, height: 140 }} /><div style={big(42)}>{label}</div></div>
  </div>
);

/** Hộp trung gian chuyển đổi (proxy), đèn chạy khi `on`. Kích thước 300×330. */
export const AdapterBox: React.FC<{ on?: number; label?: string }> = ({ on = 9e9, label = "PROXY" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 300, height: 330, ...clay(C.accent, 52), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
      <svg width={130} height={130} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ rotate: `${f >= on ? (f - on) * 5 : 0}deg` }}><path d="M4 12a8 8 0 0113.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 01-13.7 5.7L4 15.5M4 20v-4.5h4.5" /></svg>
      <div style={big(50, "#fff")}>{label}</div>
      <div style={{ ...row, gap: 12 }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ width: 26, height: 26, borderRadius: 13, background: f >= on && Math.floor(f / 4) % 4 === k ? "#fff" : "rgba(0,0,0,0.25)" }} />)}</div>
    </div>
  );
};

/** Cổng giới hạn tốc độ: `n` yêu cầu lấp đầy lưới từ `at`, tràn thì khoá đỏ tại `block`. Kích thước 900×600. */
export const RateGate: React.FC<{ at: number; n?: number; dur?: number; block: number; label?: string }> = ({ at, n = 40, dur = 30, block, label = "yêu cầu / phút" }) => {
  const f = useCurrentFrame();
  const v = Math.round(between(f, at, at + dur, 0, n)), red = f >= block, p = popIn(f, block, 10);
  return (
    <div style={{ position: "relative", width: 900, height: 600, ...metal(48), border: red ? `6px solid ${LOW}` : "6px solid transparent", boxSizing: "border-box" }}>
      <div style={{ ...abs(44, 26, 800, 150), ...row, gap: 26 }}><div style={{ ...big(140, "#fff"), minWidth: 190 }}>{at <= f ? `~${v}` : "0"}</div><div style={big(48, C.accentSoft)}>{label}</div></div>
      <div style={{ ...abs(44, 200, 800, 350), display: "grid", gridTemplateColumns: "repeat(10, 68px)", gap: "18px 12px" }}>{Array.from({ length: n }, (_, k) => <div key={k} style={{ height: 68, borderRadius: 18, background: k < v ? (red ? LOW : C.accent) : "#4A3E38", boxShadow: k < v ? "inset 0 4px 0 rgba(255,255,255,0.3)" : undefined }} />)}</div>
      {red && <div style={{ ...abs(0, 230, 888, 240), ...row, justifyContent: "center", scale: String(p) }}><div style={{ background: "#fff", borderRadius: 36, padding: "26px 44px", ...row, gap: 22, ...big(60, LOW), boxShadow: "0 26px 44px rgba(0,0,0,0.5)" }}><Icon name="lock" size={76} color={LOW} stroke={3} />Chặn tạm thời</div></div>}
    </div>
  );
};

/** Thẻ nên / không nên, dấu hiện tại `at`. Kích thước 440×520. */
export const VerdictCard: React.FC<{ icon: IconName; text: string; good: boolean; at: number }> = ({ icon, text, good, at }) => {
  const f = useCurrentFrame();
  const p = popIn(f, at, 10), on = f >= at, col = good ? CHARGE : LOW;
  return (
    <div style={{ position: "relative", width: 440, height: 520, ...cream(52), outline: on ? `8px solid ${col}` : undefined, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 }}>
      <div style={{ width: 210, height: 210, ...metal(60), ...row, justifyContent: "center" }}><Icon name={icon} size={124} color={C.accent} /></div>
      <div style={{ ...big(50), whiteSpace: "pre-line", textAlign: "center", lineHeight: 1.15 }}>{text}</div>
      {on && <div style={{ ...abs(330, -40, 140, 140), borderRadius: 70, background: col, ...row, justifyContent: "center", scale: String(p), boxShadow: "0 16px 30px rgba(0,0,0,0.35)" }}><svg width={84} height={84} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"><path d={good ? "M4 13l5 5L20 6" : "M5 5l14 14M19 5L5 19"} /></svg></div>}
    </div>
  );
};

/** Danh sách có thể đổi: từ `at`, một dòng bị gạch, một dòng mới chen vào, điều kiện cập nhật. Kích thước 880×600. */
export const ShiftList: React.FC<{ at: number; at2: number }> = ({ at, at2 }) => {
  const f = useCurrentFrame();
  const R: [IconName, string, string, number, string][] = [["cube", "Mô hình A", "còn", 9e9, CHARGE], ["cube", "Mô hình B", "đã gỡ", at, LOW], ["spark", "Mô hình C", "mới thêm", at + 9, C.accent], ["lock", "Điều kiện dùng", "cập nhật", at2, C.accent]];
  return (
    <div style={{ width: 880, height: 600, ...cream(44), padding: 34, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 20 }}>
      {R.map(([i, t, s, a, col], k) => { const on = f >= a, base = k === 0 || on; return (
        <div key={t} style={{ height: 118, borderRadius: 32, background: on && k === 1 ? "#F6DAD9" : "#fff", boxShadow: "0 8px 18px rgba(90,60,45,0.14)", ...row, gap: 26, padding: "0 30px", boxSizing: "border-box", opacity: k === 2 ? between(f, a - 2, a + 4, 0.25, 1) : 1 }}>
          <Icon name={i} size={62} color={on && k === 1 ? LOW : C.accentDeep} />
          <div style={{ ...big(46), textDecoration: on && k === 1 ? "line-through" : undefined, opacity: on && k === 1 ? 0.6 : 1 }}>{t}</div>
          {base && <div style={{ marginLeft: "auto", borderRadius: 24, padding: "14px 26px", background: col, ...big(34, "#fff"), scale: String(on ? popIn(f, a, 10) : 1) }}>{s}</div>}
        </div>); })}
    </div>
  );
};
