import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO, SANS, shade } from "../../theme";
import { between, popIn } from "../../lib";
import { clay, cream, metal } from "./Clay";
import { Icon, IconName } from "./Icon";

/* Trang web và giao diện: ảnh kết quả thật trong khung trình duyệt, trang "AI làm vội", thẻ giá, ô màu/phông/bố cục. */
const abs = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h });

/** Ảnh chụp trang web thật trong khung cửa sổ. `tag` = nhãn góc dưới. `ratio` = cao/rộng của ảnh. */
export const WebShot: React.FC<{ src: string; w?: number; ratio?: number; tag?: string; good?: boolean }> = ({ src, w = 900, ratio = 0.625, tag, good }) => (
  <div style={{ position: "relative", width: w, ...cream(w * 0.03), padding: w * 0.012 }}>
    <div style={{ height: w * 0.04, display: "flex", alignItems: "center", gap: w * 0.009, padding: `0 ${w * 0.012}px` }}>
      {["#E5484D", "#F2C14E", "#4CC38A"].map((c) => <div key={c} style={{ width: w * 0.015, height: w * 0.015, borderRadius: "50%", background: c }} />)}
    </div>
    <Img src={staticFile(src)} style={{ display: "block", width: w * 0.976, height: w * 0.976 * ratio, borderRadius: w * 0.018, objectFit: "cover" }} />
    {tag && <div style={{ position: "absolute", left: "50%", bottom: -24, translate: "-50% 0", ...(good ? clay("#4CC38A", 20) : clay(C.accent, 20)), padding: "8px 22px", fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#fff", whiteSpace: "nowrap" }}>{tag}</div>}
  </div>
);

/** Trang web "AI làm vội": nền tím, chữ chuyển màu, 3 thẻ đều tăm tắp. bg/text/cards 0..1 = hiện dần. Kích thước 760×520. */
export const SlopPage: React.FC<{ bg?: number; text?: number; cards?: number }> = ({ bg = 1, text = 1, cards = 1 }) => (
  <div style={{ position: "relative", width: 760, height: 520, borderRadius: 26, overflow: "hidden", background: "#ECE7E3", boxShadow: "0 26px 50px rgba(0,0,0,0.35)" }}>
    <div style={{ ...abs(0, 0, 760, 520), background: "linear-gradient(135deg,#6D28D9,#4338CA 55%,#A21CAF)", opacity: bg }} />
    <div style={{ ...abs(0, 0, 760, 44), background: "rgba(0,0,0,0.28)", display: "flex", alignItems: "center", gap: 9, paddingLeft: 18 }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 13, height: 13, borderRadius: 7, background: "rgba(255,255,255,0.6)" }} />)}</div>
    <div style={{ ...abs(0, 84, 760, 84), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 58, letterSpacing: "-0.03em", color: bg > 0.5 ? "#fff" : "#2A211D", opacity: 1 - text }}>Chào mừng bạn</div>
    <div style={{ ...abs(0, 84, 760, 84), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 58, letterSpacing: "-0.03em", background: "linear-gradient(90deg,#F9A8D4,#93C5FD,#C4B5FD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", opacity: text }}>Chào mừng bạn</div>
    <div style={{ ...abs(290, 178, 180, 50), borderRadius: 25, background: "linear-gradient(90deg,#EC4899,#8B5CF6)", opacity: 0.4 + 0.6 * bg }} />
    {[0, 1, 2].map((k) => {
      const o = Math.max(0, Math.min(1, cards * 3 - k));
      return (
        <div key={k} style={{ ...abs(38 + k * 234, 268, 216, 212), borderRadius: 22, background: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.35)", opacity: o, scale: String(0.7 + 0.3 * o), padding: 20 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: "linear-gradient(135deg,#F472B6,#818CF8)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="spark" size={32} color="#fff" /></div>
          {[90, 100, 64].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 12, borderRadius: 6, marginTop: 16, background: "rgba(255,255,255,0.55)" }} />)}
        </div>
      );
    })}
  </div>
);

/** Ô quyết định thiết kế: bảng màu / cặp phông chữ / bố cục. Kích thước 300×330. */
export const DesignTile: React.FC<{ kind: "color" | "type" | "layout"; label: string }> = ({ kind, label }) => (
  <div style={{ width: 300, height: 330, ...cream(34), padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
    <div style={{ width: "100%", height: 210, borderRadius: 22, overflow: "hidden", display: "flex", background: "#EFE8E1" }}>
      {kind === "color" && ["#3B2417", "#8A4B2A", "#D59A63", "#F1E2CC"].map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
      {kind === "type" && <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, color: "#2A211D" }}><span style={{ fontFamily: "Georgia, serif", fontSize: 120 }}>A</span><span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 104 }}>a</span></div>}
      {kind === "layout" && <div style={{ flex: 1, padding: 18, display: "grid", gridTemplateColumns: "2fr 1fr", gridTemplateRows: "1.4fr 1fr", gap: 12 }}><div style={{ gridRow: "span 2", borderRadius: 12, background: C.accent }} /><div style={{ borderRadius: 12, background: C.accentSoft }} /><div style={{ borderRadius: 12, background: "#CDBFB4" }} /></div>}
    </div>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#1A1614" }}>{label}</div>
  </div>
);

/** Ba thẻ bảng giá; `bold` 0..1: thẻ giữa nổi bật dần. Kích thước 860×420. */
export const PricingCards: React.FC<{ bold?: number }> = ({ bold = 0 }) => (
  <div style={{ width: 860, height: 420, display: "flex", gap: 24, alignItems: "center" }}>
    {["Cơ bản", "Chuyên nghiệp", "Đội nhóm"].map((n, k) => {
      const hot = k === 1 ? bold : 0;
      return (
        <div key={n} style={{ position: "relative", flex: 1 + hot * 0.28, height: 330 + hot * 90 - (k !== 1 ? bold * 26 : 0), ...cream(28), padding: 26, display: "flex", flexDirection: "column", gap: 16, overflow: "hidden", opacity: k !== 1 ? 1 - bold * 0.25 : 1 }}>
          {k === 1 && <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${shade(C.accent, 0.12)}, ${C.accentDeep})`, opacity: hot }} />}
          <div style={{ position: "relative", fontFamily: SANS, fontWeight: 800, fontSize: 28 + hot * 6, color: hot > 0.5 ? "#fff" : "#5A4C44", whiteSpace: "nowrap" }}>{n}</div>
          <div style={{ position: "relative", fontFamily: SANS, fontWeight: 900, fontSize: 60 + hot * 34, lineHeight: 1.1, letterSpacing: "-0.04em", color: hot > 0.5 ? "#fff" : "#1A1614" }}>{["99K", "199K", "399K"][k]}</div>
          {[92, 74, 84].map((w, i) => <div key={i} style={{ position: "relative", width: `${w}%`, height: 14, borderRadius: 7, background: hot > 0.5 ? "rgba(255,255,255,0.55)" : "#DDD3CB" }} />)}
          <div style={{ position: "relative", marginTop: "auto", height: 56, borderRadius: 18, background: hot > 0.5 ? "#fff" : "#D5CBC3" }} />
        </div>
      );
    })}
  </div>
);

/** Danh sách việc cần sửa xếp theo ưu tiên, hiện lần lượt từ `at`. Rộng 480. */
export const RankList: React.FC<{ items: string[]; at: number }> = ({ items, at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 480, display: "flex", flexDirection: "column", gap: 16 }}>
      {items.map((x, k) => {
        const p = popIn(f, at + k * 7, 12);
        return (
          <div key={x} style={{ ...cream(24), height: 98, padding: "0 20px", display: "flex", alignItems: "center", gap: 18, scale: String(0.7 + 0.3 * p), opacity: Math.min(1, p) }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, background: k === 0 ? C.accentDeep : k === 1 ? C.accent : "#D9957F", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 36, color: "#fff" }}>{k + 1}</div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#1A1614", whiteSpace: "nowrap" }}>{x}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Nút chỉ có biểu tượng: thiếu nhãn (viền đỏ, dấu ?), từ `ok` hiện nhãn. Kích thước 380×200. */
export const IconButton: React.FC<{ icon: IconName; label: string; ok: number }> = ({ icon, label, ok }) => {
  const f = useCurrentFrame();
  const g = between(f, ok, ok + 8, 0, 1);
  return (
    <div style={{ width: 380, height: 200, ...metal(34), border: `4px dashed ${g > 0.5 ? "#4CC38A" : "#E5484D"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
      <div style={{ width: 96, height: 96, ...clay(C.accent, 28), display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={58} color="#fff" /></div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: g > 0.5 ? "#4CC38A" : "#E5484D" }}>{g > 0.5 ? `nhãn: "${label}"` : "nhãn: ???"}</div>
    </div>
  );
};

/** Hàng giai đoạn: nhãn bên trái, các skill hiện lần lượt bên phải. Rộng 940, cao 190. */
export const StageRow: React.FC<{ stage: string; icon: IconName; skills: { name: string; at: number }[]; on: number }> = ({ stage, icon, skills, on }) => {
  const f = useCurrentFrame();
  const g = between(f, on, on + 8, 0, 1);
  return (
    <div style={{ width: 940, height: 190, ...cream(36), padding: "0 26px", display: "flex", alignItems: "center", gap: 22 }}>
      <div style={{ width: 250, height: 134, flexShrink: 0, borderRadius: 26, background: g > 0.5 ? `linear-gradient(180deg, ${shade(C.accent, 0.15)}, ${C.accentDeep})` : "#E5DCD4", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, scale: String(0.94 + 0.06 * g) }}>
        <Icon name={icon} size={46} color={g > 0.5 ? "#fff" : "#A39890"} />
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: stage.length > 10 ? 29 : 34, color: g > 0.5 ? "#fff" : "#A39890", whiteSpace: "nowrap" }}>{stage}</div>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {skills.map((s) => {
          const p = popIn(f, s.at, 11);
          return <div key={s.name} style={{ ...metal(24), padding: "26px 28px", fontFamily: SANS, fontWeight: 800, fontSize: 38, color: "#fff", whiteSpace: "nowrap", opacity: Math.min(1, p), scale: String(0.6 + 0.4 * p) }}>{s.name}</div>;
        })}
      </div>
    </div>
  );
};
