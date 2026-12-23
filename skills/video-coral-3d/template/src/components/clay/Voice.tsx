import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn, rnd } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { CHARGE, LOW } from "./Devices";
import { Icon, IconName } from "./Icon";

/* Trợ lý giọng nói: quả cầu, câu lệnh nói, thẻ trả lời, thư nháp, hộp hỏi lại, công tắc, đoạn quay màn hình dạng chuỗi ảnh. */
const row: React.CSSProperties = { display: "flex", alignItems: "center" };

/** Quả cầu trợ lý (ảnh thật) trong đĩa tối, phập phồng + vòng sóng. `talk` 0..1 = đang nói. */
export const VoiceOrb: React.FC<{ src: string; size?: number; talk?: number }> = ({ src, size = 420, talk = 1 }) => {
  const f = useCurrentFrame();
  const beat = 1 + (0.02 + 0.05 * talk) * Math.abs(Math.sin(f / 3.1) * Math.sin(f / 7.3));
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      {[0, 1, 2].map((k) => { const t = ((f + k * 14) % 42) / 42; return <div key={k} style={{ position: "absolute", inset: -size * 0.24 * t, borderRadius: "50%", border: `4px solid ${C.accent}`, opacity: (1 - t) * 0.6 * talk }} />; })}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "radial-gradient(circle, #2A0608 0%, #0C0203 75%)", boxShadow: "0 30px 60px rgba(0,0,0,0.45), inset 0 3px 0 rgba(255,255,255,0.12)" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", scale: String(beat * 1.02), rotate: `${Math.sin(f / 40) * 8}deg` }} />
      </div>
      <div style={{ position: "absolute", inset: size * 0.03, borderRadius: "50%", border: `3px dashed rgba(224,122,95,0.45)`, rotate: `${f * 0.5}deg` }} />
    </div>
  );
};

/** Câu nói với trợ lý: micro + sóng âm + chữ. `at` = lúc bắt đầu gõ chữ. */
export const SayBubble: React.FC<{ text: string; at: number; w?: number }> = ({ text, at, w }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ ...clay(C.accent, 40), ...row, gap: 20, padding: "22px 32px", width: w }}>
      <div style={{ width: 74, height: 74, flexShrink: 0, borderRadius: 37, background: "rgba(255,255,255,0.22)", ...row, justifyContent: "center" }}><Icon name="mic" size={44} color="#fff" /></div>
      <div style={{ ...row, gap: 5, height: 50, flexShrink: 0 }}>{[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ width: 7, borderRadius: 4, background: "#fff", height: 10 + 36 * Math.abs(Math.sin(f / 3 + k * 1.3)) }} />)}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 42, letterSpacing: "-0.02em", color: "#fff", whiteSpace: "nowrap" }}>{text.slice(0, Math.max(0, Math.floor((f - at) * 1.6)))}</div>
    </div>
  );
};

/** Thẻ trả lời: icon, tiêu đề nhỏ, nội dung lớn. Kích thước 470×200. */
export const AnswerCard: React.FC<{ icon: IconName; title: string; value: string }> = ({ icon, title, value }) => (
  <div style={{ width: 470, height: 200, ...cream(36), ...row, gap: 24, padding: "0 28px" }}>
    <div style={{ width: 112, height: 112, flexShrink: 0, ...metal(32), ...row, justifyContent: "center" }}><Icon name={icon} size={66} color={C.accent} /></div>
    <div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.accentDeep, letterSpacing: "0.06em" }}>{title}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 42, lineHeight: 1.25, letterSpacing: "-0.03em", color: "#1A1614", whiteSpace: "nowrap" }}>{value}</div>
    </div>
  </div>
);

/** Thư: đọc (`read`), soạn nháp gõ dần (`draft`), nút gửi bị khoá (`lock`). Kích thước 900×600. */
export const MailCard: React.FC<{ read: number; draft: number; lock: number }> = ({ read, draft, lock }) => {
  const f = useCurrentFrame();
  const L = popIn(f, lock, 10);
  const body = "Chào anh, em đã nhận được lịch họp. Hẹn gặp anh lúc 9 giờ sáng mai.";
  return (
    <div style={{ width: 900, height: 600, ...cream(42), padding: 40, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ ...row, gap: 22, padding: 22, borderRadius: 26, background: f >= read ? "#FBE3DA" : "#EFE8E1" }}>
        <div style={{ width: 84, height: 84, ...clay(C.accent, 26), boxShadow: "none", ...row, justifyContent: "center" }}><Icon name="mail" size={50} color="#fff" /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 38, color: "#1A1614" }}>Sếp: Lịch họp ngày mai</div>
          <div style={{ width: "70%", height: 14, borderRadius: 7, background: "#CDBFB4", marginTop: 12 }} />
        </div>
        {f >= read && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.accentDeep }}>ĐÃ ĐỌC</div>}
      </div>
      <div style={{ flex: 1, borderRadius: 26, border: "3px dashed #CDBFB4", padding: 26, opacity: between(f, draft - 4, draft + 4, 0.35, 1) }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#9A8F87" }}>BẢN NHÁP</div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.4, color: "#2A211D", marginTop: 8 }}>{body.slice(0, Math.max(0, Math.floor((f - draft) * 2.4)))}</div>
      </div>
      <div style={{ ...row, gap: 22 }}>
        <div style={{ padding: "20px 46px", borderRadius: 26, background: f >= lock ? "#D5CBC3" : C.accent, fontFamily: SANS, fontWeight: 900, fontSize: 40, color: "#fff" }}>Gửi</div>
        {f >= lock - 1 && <div style={{ ...row, gap: 14, scale: String(L), transformOrigin: "0 50%", fontFamily: SANS, fontWeight: 900, fontSize: 38, color: LOW }}><Icon name="lock" size={52} color={LOW} stroke={3} />Chờ bạn bấm</div>}
      </div>
    </div>
  );
};

/** Hộp hỏi lại trước việc quan trọng. `yes` = frame người dùng bấm Có. Kích thước 860×420. */
export const AskDialog: React.FC<{ title: string; yes?: number }> = ({ title, yes = 9e9 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 860, height: 420, ...cream(44), padding: 44, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ ...row, gap: 24 }}>
        <div style={{ width: 100, height: 100, ...clay(C.accent, 32), ...row, justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 70, color: "#fff" }}>?</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 56, letterSpacing: "-0.03em", color: "#1A1614" }}>{title}</div>
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        {["Có", "Không"].map((t, k) => { const on = k === 0 && f >= yes; return <div key={t} style={{ width: 340, height: 130, ...(on ? clay(CHARGE, 36) : metal(36)), ...row, justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 56, color: "#fff", scale: String(on ? 1 - 0.08 * Math.sin(Math.min(1, (f - yes) / 8) * Math.PI) : 1) }}>{t}</div>; })}
      </div>
    </div>
  );
};

/** Hàng công tắc quyền / chế độ, bật tại `on`. Rộng 860, cao 150. */
export const ToggleRow: React.FC<{ icon: IconName; text: string; on: number; tone?: "dark" | "light" }> = ({ icon, text, on, tone = "dark" }) => {
  const f = useCurrentFrame();
  const g = popIn(f, on, 13), lit = f >= on;
  return (
    <div style={{ width: 860, height: 150, ...(tone === "dark" ? metal(40) : cream(40)), ...row, gap: 28, padding: "0 36px" }}>
      <div style={{ width: 92, height: 92, ...clay(C.accent, 28), boxShadow: "none", ...row, justifyContent: "center" }}><Icon name={icon} size={54} color="#fff" /></div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 52, letterSpacing: "-0.03em", color: tone === "dark" ? "#fff" : "#1A1614" }}>{text}</div>
      <div style={{ marginLeft: "auto", width: 150, height: 84, borderRadius: 42, background: lit ? C.accent : "#5A4C44", boxShadow: lit ? `0 0 34px ${C.accentGlow}` : "inset 0 4px 8px rgba(0,0,0,0.4)", position: "relative" }}>
        <div style={{ position: "absolute", top: 9, left: 9 + 66 * g, width: 66, height: 66, borderRadius: 33, background: "#fff", boxShadow: "0 6px 12px rgba(0,0,0,0.35)" }} />
      </div>
    </div>
  );
};

/** Phát chuỗi ảnh đã tách từ GIF/WebP quay thật: dir/00.jpg… `ms` = thời lượng từng khung (mặc định đều nhau). */
export const FrameClip: React.FC<{ dir: string; n: number; from: number; speed?: number; ms?: number[]; start?: number; w: number; h: number; r?: number }> = ({ dir, n, from, speed = 1, ms, start = 0, w, h, r = 28 }) => {
  const f = useCurrentFrame();
  let t = Math.max(0, ((f - from) / 30) * 1000 * speed), i = start;
  while (i < n - 1 && t >= (ms?.[i] ?? 100)) { t -= ms?.[i] ?? 100; i++; }
  return <Img src={staticFile(`${dir}/${String(i).padStart(2, "0")}.jpg`)} style={{ display: "block", width: w, height: h, borderRadius: r, objectFit: "cover" }} />;
};

/** Khung "Máy của bạn" có ổ khoá đóng tại `lock`. Nội dung đặt bên trong. */
export const LocalBox: React.FC<{ w?: number; h?: number; lock: number; children: React.ReactNode }> = ({ w = 940, h = 640, lock, children }) => {
  const f = useCurrentFrame();
  const g = popIn(f, lock, 9), on = f >= lock;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 54, border: `7px ${on ? "solid" : "dashed"} ${on ? CHARGE : C.accent}`, background: "rgba(30,22,19,0.75)", boxShadow: on ? "0 0 60px rgba(76,195,138,0.35)" : undefined }}>
      <div style={{ position: "absolute", left: 40, top: 28, ...row, gap: 16, fontFamily: MONO, fontWeight: 700, fontSize: 32, color: "#fff" }}><Icon name="laptop" size={46} color={C.accentSoft} />MÁY CỦA BẠN</div>
      {children}
      {on && <div style={{ position: "absolute", right: -26, top: -40, width: 140, height: 140, ...clay(CHARGE, 44), ...row, justifyContent: "center", scale: String(g) }}><Icon name="lock" size={84} color="#fff" stroke={2.8} /></div>}
    </div>
  );
};

/** Khung phim có lỗ hai bên, nội dung ở giữa. Kích thước 940×560. */
export const FilmFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 940, height: 560, ...metal(30), overflow: "hidden" }}>
      {[0, 1].map((side) => Array.from({ length: 10 }, (_, k) => <div key={`${side}${k}`} style={{ position: "absolute", left: side ? 884 : 20, top: ((k * 66 + f * 1.4) % 660) - 60, width: 36, height: 40, borderRadius: 9, background: "#EFE4DB" }} />))}
      <div style={{ position: "absolute", left: 76, top: 18, width: 788, height: 524, borderRadius: 18, overflow: "hidden", background: "radial-gradient(ellipse at 72% 50%, #4A1512 0%, #1A0908 60%, #0C0505 100%)" }}>
        {children}
        <div style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${0.02 + 0.03 * rnd(Math.floor(f / 2))})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44, background: "#000" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 44, background: "#000" }} />
      </div>
    </div>
  );
};

/** Tấm thẻ khoá API. Kích thước 560×300. */
export const KeyCard: React.FC<{ brand: string; note: string }> = ({ brand, note }) => (
  <div style={{ width: 560, height: 300, borderRadius: 40, background: `linear-gradient(135deg, ${shade(C.accent, 0.2)}, ${C.accentDeep})`, boxShadow: "inset 0 3px 0 rgba(255,255,255,0.35), 0 30px 60px rgba(0,0,0,0.45)", padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div style={{ ...row, justifyContent: "space-between" }}><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: "-0.02em", color: "#fff" }}>{brand}</div><Icon name="key" size={84} color="#fff" /></div>
    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: "#FFE9E1" }}>nvapi-••••••••</div>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 42, color: "#fff" }}>{note}</div>
  </div>
);
