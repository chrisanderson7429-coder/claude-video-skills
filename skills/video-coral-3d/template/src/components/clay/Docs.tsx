import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn } from "../../lib";
import { clay, cream, metal, Counter } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";

/* Giấy tờ, biểu mẫu, danh sách kiểm tra. Mọi mốc `at` là frame tương đối trong cảnh. */
const label = (size: number, color: string): React.CSSProperties => ({ fontFamily: MONO, fontWeight: 700, fontSize: size, color, letterSpacing: "0.06em" });
const Lines: React.FC<{ widths: number[] }> = ({ widths }) => <>{widths.map((w, k) => <div key={k} style={{ width: `${w}%`, height: 14, borderRadius: 7, background: "#DDD3CB" }} />)}</>;

/** Hóa đơn giấy, tổng tiền chạy số từ frame `at`. `paid` = frame đóng dấu (vd "XÓA NỢ"). Kích thước 400×500. */
export const Invoice: React.FC<{ title?: string; to: number; at: number; dur?: number; suffix?: string; paid?: number; stamp?: string }> = ({ title = "HÓA ĐƠN", to, at, dur = 26, suffix = "$", paid, stamp = "XÓA NỢ" }) => {
  const f = useCurrentFrame();
  const st = paid !== undefined ? popIn(f, paid, 11) : 0;
  return (
    <div style={{ position: "relative", width: 400, height: 500, ...cream(20), padding: 34, display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Icon name="cloud" size={42} color={C.accent} /><div style={label(30, "#2A211D")}>{title}</div></div>
      <Lines widths={[92, 70, 84, 58, 76]} />
      <div style={{ borderTop: "4px dashed #CFC3BA", marginTop: "auto", paddingTop: 18 }}>
        <div style={label(22, "#7A6C63")}>TỔNG CỘNG</div>
        <Counter to={to} at={at} dur={dur} size={60} color={f >= at ? LOW : "#2A211D"} suffix={f >= at ? suffix : "$"} />
      </div>
      {paid !== undefined && f >= paid && (
        <div style={{ position: "absolute", left: 40, top: 180, width: 320, textAlign: "center", border: `8px solid ${CHARGE}`, borderRadius: 18, padding: "12px 0", ...label(46, CHARGE), background: "rgba(255,255,255,0.85)", rotate: "-12deg", scale: String(1.7 - 0.7 * st), opacity: Math.min(1, st) }}>{stamp}</div>
      )}
    </div>
  );
};

/** Đơn kiện: giấy có dấu tròn màu nhấn. Kích thước 380×480. */
export const LawPaper: React.FC<{ title?: string }> = ({ title = "ĐƠN KIỆN" }) => (
  <div style={{ position: "relative", width: 380, height: 480, ...cream(18), padding: 34, display: "flex", flexDirection: "column", gap: 20 }}>
    <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 48, color: "#1A1614" }}>{title}</div>
    <Lines widths={[100, 94, 98, 66, 90, 40]} />
    <div style={{ position: "absolute", right: 30, bottom: 30, width: 128, height: 128, ...clay(LOW, 64), display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="warn" size={70} color="#fff" /></div>
  </div>
);

/** Thẻ mở mục: số thứ tự thật to + tên mục. Kích thước 760×260. */
export const NumberTitle: React.FC<{ n: string; name: string; icon: IconName }> = ({ n, name, icon }) => (
  <div style={{ width: 760, height: 260, ...metal(40), border: `3px solid ${shade(C.accent, -0.15)}`, display: "flex", alignItems: "center", gap: 34, padding: "0 40px" }}>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 190, lineHeight: 1, letterSpacing: "-0.06em", paddingRight: 12, background: `linear-gradient(180deg, ${C.accentSoft}, ${C.accent} 50%, ${C.accentDeep})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Icon name={icon} size={64} color={C.accentSoft} />
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: Math.min(56, 800 / name.length), lineHeight: 1.2, color: "#fff", letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>{name}</div>
    </div>
  </div>
);

/** Thẻ nhỏ đánh số trong lưới. Kích thước 440×220. */
export const NumberCard: React.FC<{ n: string; name: string; icon: IconName }> = ({ n, name, icon }) => (
  <div style={{ width: 440, height: 220, ...cream(32), display: "flex", alignItems: "center", gap: 22, padding: "0 28px" }}>
    <div style={{ width: 120, height: 150, ...clay(C.accent, 28), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 96, color: "#fff" }}>{n}</div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <Icon name={icon} size={50} color={C.accentDeep} />
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 38, lineHeight: 1.22, color: "#1A1614", letterSpacing: "-0.02em" }}>{name}</div>
    </div>
  </div>
);

/** Dòng kiểm tra: icon + chữ, tick xanh khi tới `ok`. `tone` = light | dark. Kích thước 820×128. */
export const CheckRow: React.FC<{ text: string; icon: IconName; ok: number; tone?: "light" | "dark" }> = ({ text, icon, ok, tone = "light" }) => {
  const f = useCurrentFrame();
  const t = popIn(f, ok, 10);
  return (
    <div style={{ width: 820, height: 128, ...(tone === "dark" ? metal(30) : cream(30)), display: "flex", alignItems: "center", gap: 24, padding: "0 28px" }}>
      <div style={{ width: 80, height: 80, ...clay(C.accent, 22), boxShadow: "none", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={46} color="#fff" /></div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, color: tone === "dark" ? "#fff" : "#1A1614", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{text}</div>
      <div style={{ marginLeft: "auto", width: 64, height: 64, borderRadius: 32, border: `4px solid ${f >= ok ? CHARGE : "#B5AAA2"}`, background: f >= ok ? CHARGE : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ scale: String(t), display: "flex" }}><Icon name="check" size={42} color="#fff" stroke={3.6} /></div>
      </div>
    </div>
  );
};

/** Ảnh minh hoạ kèm thẻ mô tả ALT. Trước `ok` mô tả để trống (đỏ), sau đó hiện chữ (xanh). Kích thước 420×400. */
export const AltImage: React.FC<{ alt?: string; ok?: number }> = ({ alt = "", ok = 9e9 }) => {
  const f = useCurrentFrame();
  const good = f >= ok;
  return (
    <div style={{ width: 420, height: 400, ...cream(28), padding: 18, display: "flex", flexDirection: "column", gap: 16 }}>
      <svg viewBox="0 0 384 260" width={384} height={260} style={{ borderRadius: 18, background: C.accentSoft }}>
        <circle cx={300} cy={70} r={34} fill="#fff" />
        <path d="M0 260 L120 110 L210 210 L270 150 L384 260Z" fill={C.accent} /><path d="M0 260 L80 190 L170 260Z" fill={C.accentDeep} />
      </svg>
      <div style={{ flex: 1, borderRadius: 14, border: `4px ${good ? "solid" : "dashed"} ${good ? CHARGE : LOW}`, display: "flex", alignItems: "center", justifyContent: "center", ...label(25, good ? "#2A211D" : LOW), letterSpacing: 0, whiteSpace: "nowrap" }}>{good ? alt.slice(0, Math.floor((f - ok) * 1.5)) : "MÔ TẢ: (trống)"}</div>
    </div>
  );
};

/** Form đăng ký: 2 ô nhập + ô đồng ý (tick tại `ok`) + nút gửi. Kích thước 640×560. */
export const SignupForm: React.FC<{ ok: number }> = ({ ok }) => {
  const f = useCurrentFrame();
  const on = f >= ok, t = popIn(f, ok, 9);
  return (
    <div style={{ width: 640, height: 560, ...cream(36), padding: 40, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 46, color: "#1A1614" }}>Đăng ký danh sách chờ</div>
      {["Tên của bạn", "Số điện thoại"].map((x) => <div key={x} style={{ height: 80, borderRadius: 18, border: "3px solid #DDD3CB", background: "#fff", display: "flex", alignItems: "center", padding: "0 24px", fontFamily: SANS, fontWeight: 600, fontSize: 32, color: "#A39890" }}>{x}</div>)}
      <div style={{ display: "flex", alignItems: "center", gap: 20, padding: 14, margin: -14, borderRadius: 20, background: on ? "rgba(76,195,138,0.16)" : "transparent" }}>
        <div style={{ width: 66, height: 66, flexShrink: 0, borderRadius: 18, border: `5px solid ${on ? CHARGE : "#B5AAA2"}`, background: on ? CHARGE : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ scale: String(t), display: "flex" }}><Icon name="check" size={46} color="#fff" stroke={3.8} /></div></div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.3, color: "#2A211D" }}>Tôi đồng ý nhận tin nhắn quảng cáo</div>
      </div>
      <div style={{ marginTop: "auto", height: 88, ...(on ? clay(C.accent, 24) : { borderRadius: 24, background: "#D5CBC3" }), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 38, color: "#fff" }}>Đăng ký</div>
    </div>
  );
};

/** Hàm tự gọi chính nó: các khung lồng nhau sâu dần, số lần gọi tăng vọt. `stop` = frame dừng lại. Kích thước 480×480. */
export const Recursion: React.FC<{ at: number; stop?: number }> = ({ at, stop = 9e9 }) => {
  const f = useCurrentFrame();
  const t = Math.max(0, Math.min(f, stop) - at);
  const depth = Math.min(9, 1 + Math.floor(t / 5));
  const calls = Math.round(Math.pow(1.09, Math.min(t, 165)));
  return (
    <div style={{ position: "relative", width: 480, height: 480 }}>
      {Array.from({ length: depth }, (_, k) => {
        const s = 480 * Math.pow(0.8, k);
        return <div key={k} style={{ position: "absolute", left: (480 - s) / 2, top: (480 - s) / 2, width: s, height: s, borderRadius: s * 0.12, border: `${Math.max(3, 9 - k)}px solid ${k % 2 ? C.accentSoft : C.accent}`, background: "#1B1513", rotate: `${Math.sin(t / 16 + k * 0.5) * k * 2.2}deg` }}>
          {k < 3 && <div style={{ position: "absolute", left: 20, top: 8, ...label(24 - k * 4, "#fff") }}>chay()</div>}
        </div>;
      })}
      <div style={{ position: "absolute", left: 90, top: 196, width: 300, textAlign: "center", ...clay(f >= stop ? CHARGE : LOW, 22), padding: "10px 0", fontFamily: SANS, fontWeight: 900, fontSize: 46, color: "#fff", fontVariantNumeric: "tabular-nums" }}>×{calls.toLocaleString("vi-VN")}</div>
    </div>
  );
};

/** Phép nhân tiền phạt: "10.000 tin × 500$" rồi tổng chạy số từ `at`. Rộng 860. */
export const Multiply: React.FC<{ a: string; b: string; to: number; at: number }> = ({ a, b, to, at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 860, ...metal(36), border: `3px solid ${shade(C.accent, -0.15)}`, padding: "30px 36px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 54, color: "#fff" }}>{a} <span style={{ color: C.accent }}>×</span> {b}</div>
      <div style={{ width: "100%", height: 5, borderRadius: 3, background: "rgba(255,255,255,0.18)" }} />
      <div style={{ opacity: between(f, at - 2, at + 4, 0.25, 1) }}><Counter to={to} at={at} dur={22} size={128} color={f >= at ? LOW : "#fff"} suffix="$" /></div>
    </div>
  );
};

/** Hàng nút có khung focus nhảy lần lượt (dùng app bằng phím Tab). Rộng 860. */
export const FocusRow: React.FC<{ items: string[]; at: number; every?: number }> = ({ items, at, every = 12 }) => {
  const f = useCurrentFrame();
  const cur = f < at ? -1 : Math.floor((f - at) / every) % items.length;
  return (
    <div style={{ display: "flex", gap: 26 }}>
      {items.map((x, k) => <div key={x} style={{ width: 268, height: 104, ...cream(26), outline: k === cur ? `8px solid ${C.accent}` : "none", outlineOffset: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#2A211D" }}>{x}</div>)}
    </div>
  );
};
