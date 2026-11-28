// Khối dựng dùng chung cho các video vàng gold: dòng bước, nút sơ đồ, số gradient, logo thật, khung ảnh chuyển, nhãn, sóng âm.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { K, FONT, MONO, Big, Glass, GithubMark, Ico, IcoTile, Mono, Tick, enter, lerp } from "./kit";

export const row: React.CSSProperties = { display: "flex", alignItems: "center", gap: 22 };
export const col: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" };

/* ───────────── Thành phần dùng chung ───────────── */

/** Dòng bước: ô icon + nhãn, sáng viền khi tới lượt, tick khi xong. */
export const StepRow: React.FC<{ at: number; on: number; y: number; icon: string; label: string; sub?: string; x?: number; w?: number; h?: number; done?: number; warn?: boolean }> = ({ at, on, y, icon, label, sub, x = 90, w = 900, h = 150, done, warn }) => {
  const f = useCurrentFrame();
  const lit = f >= on;
  return (
    <Glass at={at} x={x} y={y} w={w} h={h} pad={24} r={26} on={on} tone={warn && lit ? "warn" : "glass"} style={{ ...row }}>
      <IcoTile name={icon} size={h - 50} on={lit} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.26, color: lit ? K.text : "#D8D1C7" }}>{label}</div>
        {sub && <Mono size={26}>{sub}</Mono>}
      </div>
      {done !== undefined && <Tick at={done} size={50} />}
    </Glass>
  );
};

/** Nút tròn phát sáng (nút sơ đồ). */
export const Node: React.FC<{ at: number; x: number; y: number; icon: string; label: string; on?: number; r?: number; warn?: boolean }> = ({ at, x, y, icon, label, on, r = 88, warn }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const lit = on === undefined || f >= on;
  const a = on === undefined ? 1 : lerp(f, on, on + 8, 0, 1);
  const c = warn ? K.warn : K.accent;
  return (
    <div style={{ position: "absolute", left: x - 170, top: y - r, width: 340, ...col, ...enter(f, at, { y: 30, s: 0.4, damping: 11 }) }}>
      <div style={{ width: r * 2, height: r * 2, borderRadius: 999, ...col, background: lit ? (warn ? `rgba(255,77,77,${0.14 * a})` : `radial-gradient(circle at 35% 30%, rgba(240,206,128,${0.35 * a}), rgba(212,168,67,${0.12 * a}) 60%, rgba(255,255,255,0.04))`) : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? c : K.line}`, boxShadow: lit ? `0 0 ${50 * a}px ${warn ? "rgba(255,77,77,0.45)" : K.accentGlow}` : "none" }}>
        <Ico name={icon} size={r * 0.9} color={lit ? (warn ? K.warn : K.accentHi) : K.muted} />
      </div>
      <div style={{ marginTop: 16, fontFamily: FONT, fontWeight: 700, fontSize: 34, lineHeight: 1.26, color: lit ? K.text : K.muted }}>{label}</div>
    </div>
  );
};

/** Số / chữ lớn tô gradient vàng. */
export const GradNum: React.FC<{ children: React.ReactNode; size: number; style?: React.CSSProperties }> = ({ children, size, style }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.1, background: "linear-gradient(180deg, #FFF1CC 0%, #E6BE63 40%, #D4A843 65%, #7E5C17 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 40px rgba(212,168,67,0.5))", ...style }}>{children}</div>
);

/** Thẻ repo kiểu GitHub: chủ repo / tên repo, vài file, vùng sáng. */
export const RepoCard: React.FC<{ at: number; owner: string; name: string; y?: number; files?: string[] }> = ({ at, owner, name, y = 420, files = ["README.md", "src/", "docker-compose.yml"] }) => {
  const f = useCurrentFrame();
  return (
    <Glass at={at} x={70} y={y} w={940} pad={0} r={30} on={at + 10}>
      <div style={{ ...row, gap: 16, padding: "30px 34px", borderBottom: `1.5px solid ${K.line}` }}>
        <GithubMark size={50} color={K.text} />
        <div style={{ fontFamily: FONT, fontSize: owner.length + name.length > 28 ? 36 : 44, lineHeight: 1.26 }}>
          <span style={{ color: K.muted, fontWeight: 600 }}>{owner} / </span>
          <span style={{ color: K.text, fontWeight: 800 }}>{name}</span>
        </div>
      </div>
      <div style={{ padding: "14px 34px 26px" }}>
        {files.map((fl, k) => (
          <div key={fl} style={{ ...row, gap: 16, height: 70, borderBottom: k < files.length - 1 ? `1px solid ${K.line}` : "none", ...enter(f, at + 8 + k * 4, { y: 14, blur: 6 }) }}>
            <Ico name={fl.endsWith("/") ? "folder" : "file"} size={34} color={k === 0 ? K.accentHi : K.muted} />
            <Mono size={32} color={k === 0 ? K.text : "#B5ADA3"}>{fl}</Mono>
          </div>
        ))}
      </div>
    </Glass>
  );
};

/** Hai thẻ cạnh nhau để so sánh. */
export const Pair: React.FC<{ at: number; y: number; h?: number; left: [string, string, React.ReactNode]; right: [string, string, React.ReactNode]; atR?: number; rightTone?: "glass" | "accent" | "warn" }> = ({ at, y, h = 520, left, right, atR, rightTone = "glass" }) => (
  <>
    <Glass at={at} x={60} y={y} w={465} h={h} pad={34} on={at + 6} style={{ ...col }}>
      <IcoTile name={left[0]} size={130} on />
      <Big size={46} style={{ marginTop: 30 }}>{left[1]}</Big>
      <div style={{ marginTop: 20 }}>{left[2]}</div>
    </Glass>
    <Glass at={atR ?? at + 6} x={555} y={y} w={465} h={h} pad={34} tone={rightTone} on={(atR ?? at + 6) + 6} style={{ ...col }}>
      <IcoTile name={right[0]} size={130} on color={rightTone === "accent" ? "#1A1306" : undefined} />
      <Big size={46} color={rightTone === "accent" ? "#1A1306" : K.text} style={{ marginTop: 30 }}>{right[1]}</Big>
      <div style={{ marginTop: 20 }}>{right[2]}</div>
    </Glass>
  </>
);

/** Nhãn nhỏ dạng viên thuốc nằm trong luồng (không định vị tuyệt đối). */
export const Pill: React.FC<{ tone: "ok" | "warn" | "accent" | "glass"; children: React.ReactNode; size?: number }> = ({ tone, children, size = 30 }) => {
  const st: Record<string, React.CSSProperties> = {
    accent: { background: K.accent, color: "#1A1306" },
    warn: { background: "rgba(255,77,77,0.14)", color: "#FFB3B3", border: `2px solid ${K.warn}` },
    ok: { background: "rgba(61,220,132,0.14)", color: "#B9F5D2", border: `2px solid ${K.ok}` },
    glass: { background: "rgba(255,255,255,0.07)", color: K.text, border: `2px solid ${K.line}` },
  };
  return <div style={{ display: "inline-block", padding: `${size * 0.32}px ${size * 0.7}px`, borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.3, ...st[tone] }}>{children}</div>;
};

/** Sóng âm động (cột vàng nhảy). */
export const Waveform: React.FC<{ x: number; y: number; w: number; h: number; n?: number; at: number; color?: string }> = ({ x, y, w, h, n = 28, at, color = K.accent }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const grow = lerp(f, at, at + 12, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      {Array.from({ length: n }).map((_, k) => {
        const v = 0.25 + 0.75 * Math.abs(Math.sin(f / 4 + k * 0.7) * Math.sin(f / 9 + k * 0.3));
        return <div key={k} style={{ width: (w / n) * 0.55, height: h * v * grow, borderRadius: 99, background: color, boxShadow: `0 0 16px ${K.accentGlow}` }} />;
      })}
    </div>
  );
};

/** Logo thật: đường SVG simple-icons (`name`) hoặc ảnh trong public (`img`), đặt trong ô bo góc. */
export const BrandTile: React.FC<{ path?: string; img?: string; size?: number; bg?: string; color?: string; pad?: number }> = ({ path, img, size = 120, bg = "#FFFFFF", color = "#111", pad }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.55)", overflow: "hidden", flexShrink: 0 }}>
    {path ? (
      <svg width={size - (pad ?? size * 0.4)} height={size - (pad ?? size * 0.4)} viewBox="0 0 24 24"><path d={path} fill={color} /></svg>
    ) : (
      <Img src={staticFile(img!)} style={{ width: size - (pad ?? 0), height: size - (pad ?? 0), objectFit: "contain" }} />
    )}
  </div>
);

/** Khung trình duyệt chứa nhiều ảnh thật, chuyển mờ dần từ ảnh này sang ảnh kia tại các mốc `at`. */
export const ShotSwap: React.FC<{ at: number; x: number; y: number; w: number; h: number; url: string; list: { at: number; src: string; ar: number; fx?: number; fy?: number; z?: number; url?: string }[] }> = ({ at, x, y, w, h, url, list }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const BAR = 54, vw = w - 4, vh = h - BAR - 4;
  const cur = [...list].reverse().find((s) => f >= s.at) ?? list[0];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", background: "#121010", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 90px rgba(0,0,0,0.6), 0 0 60px rgba(212,168,67,0.18)", ...enter(f, at, { y: 60, s: 0.88, blur: 18 }) }}>
      <div style={{ height: BAR, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", background: "#1A1715", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.85 }} />)}
        <div style={{ marginLeft: 12, flex: 1, height: 32, borderRadius: 10, background: "#26221F", display: "flex", alignItems: "center", padding: "0 14px", fontFamily: MONO, fontSize: 20, color: "#B5ADA3", whiteSpace: "nowrap", overflow: "hidden" }}>{cur.url ?? url}</div>
      </div>
      <div style={{ position: "relative", width: vw, height: vh, overflow: "hidden" }}>
        {list.map((s, k) => {
          const next = list[k + 1];
          const o = lerp(f, s.at, s.at + 8, k === 0 ? 1 : 0, 1) * (next ? 1 - lerp(f, next.at, next.at + 8, 0, 1) : 1);
          if (o <= 0) return null;
          const z = (s.z ?? 1) * (1 + 0.04 * lerp(f, s.at, s.at + 120, 0, 1));
          const iw = vw * z, ih = iw * s.ar;
          const left = Math.min(0, Math.max(vw - iw, vw / 2 - (s.fx ?? 0.5) * iw));
          const top = Math.min(0, Math.max(vh - ih, vh / 2 - (s.fy ?? 0) * ih));
          return <Img key={s.src} src={staticFile(s.src)} style={{ position: "absolute", left, top, width: iw, height: ih, opacity: o }} />;
        })}
      </div>
    </div>
  );
};

