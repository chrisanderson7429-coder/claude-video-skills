import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO, SANS, ink, shade } from "../theme";
import { between, popIn } from "../lib";
import { themeAt } from "../scenes/common";
import { Icon, IconName } from "./clay/Icon";

// ───────────────────────── Linh vật pixel ─────────────────────────
// Lưới 9×8: X = thân, E = mắt, W = đốm sáng trong mắt, . = trống. Hai hàng chân đổi nhau khi nhảy.
const SPRITE = [".X.....X.", "..XXXXX..", ".XXXXXXX.", "XXWEXWEXX", "XXEEXEEXX", "XXXXXXXXX", "X.XXXXX.X"];
const FEET = ["X.X...X.X", ".X.X.X.X."];

/** Vẽ linh vật ở kích thước px (mỗi điểm ảnh là một khối vuông bo góc có khối 3D). */
export const Sprite: React.FC<{ px?: number; step?: number; blink?: boolean; color?: string }> = ({ px = 14, step = 0, blink = false, color }) => {
  const body = color ?? C.accent;
  const rows = [...SPRITE, FEET[step % 2]];
  return (
    <div style={{ position: "relative", width: px * 9, height: px * 8 }}>
      {rows.map((r, y) =>
        r.split("").map((ch, x) =>
          ch === "." ? null : (
            <div
              key={`${x}-${y}`}
              style={{
                position: "absolute", left: x * px, top: y * px, width: px + 0.5, height: px + 0.5, borderRadius: px * 0.12,
                background: blink && ch !== "X" ? body : ch === "E" ? "#2A1C17" : ch === "W" ? "#FFF4EE" : `linear-gradient(180deg, ${shade(body, 0.22)} 0%, ${body} 55%, ${shade(body, -0.12)} 100%)`,
                boxShadow: ch === "X" ? `inset 0 ${px * 0.14}px 0 rgba(255,255,255,0.28), inset 0 ${-px * 0.14}px 0 ${shade(body, -0.25)}` : undefined,
              }}
            />
          ),
        ))}
    </div>
  );
};

export type MascotKey = { at: number; x: number; y: number; s?: number };

/**
 * Linh vật nhảy giữa các điểm (toạ độ là điểm chân chạm đất, khung 1080×1920).
 * keys: [{ at: frame tới nơi, x, y, s: cỡ }]. Mỗi cú nhảy dài 12 frame, hạ cánh có nén-giãn.
 */
export const Mascot: React.FC<{ keys: MascotKey[]; px?: number }> = ({ keys, px = 14 }) => {
  const f = useCurrentFrame();
  const JUMP = 12;
  let k = 0;
  while (k + 1 < keys.length && f >= keys[k + 1].at - JUMP) k++;
  const a = keys[k], b = keys[k + 1];
  let x = a.x, y = a.y, s = a.s ?? 1, air = 0, land = f - a.at;
  if (b && f >= b.at - JUMP) {
    const t = Math.min(1, (f - (b.at - JUMP)) / JUMP);
    const e = t * t * (3 - 2 * t);
    x = a.x + (b.x - a.x) * e;
    y = a.y + (b.y - a.y) * e - Math.sin(t * Math.PI) * (90 + Math.abs(b.x - a.x) * 0.25);
    s = (a.s ?? 1) + ((b.s ?? 1) - (a.s ?? 1)) * e;
    air = Math.sin(t * Math.PI);
    land = -1;
  }
  const enterS = popIn(f, keys[0].at, 10);
  const squash = land >= 0 && land < 10 ? Math.sin((land / 10) * Math.PI) * 0.22 * (1 - land / 10) : 0;
  const idle = Math.sin(f / 7) * 3;
  const w = px * 9 * s, h = px * 8 * s;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h + idle * (1 - air), width: w, height: h, scale: `${(1 + squash - air * 0.06) * enterS} ${(1 - squash + air * 0.1) * enterS}`, transformOrigin: "50% 100%", opacity: Math.min(1, enterS * 2) }}>
      <div style={{ scale: String(s), transformOrigin: "0 0" }}>
        <Sprite px={px} step={air > 0 ? 1 : Math.floor(f / 8)} blink={f % 70 < 3} />
      </div>
      <div style={{ position: "absolute", left: w * 0.1, bottom: -10 - air * 40, width: w * 0.8, height: 16, borderRadius: "50%", background: "rgba(0,0,0,0.28)", filter: "blur(6px)", opacity: 1 - air * 0.6 }} />
    </div>
  );
};

// ───────────────────────── Huy hiệu kênh ─────────────────────────
export const Handle: React.FC<{ name: string }> = ({ name }) => {
  const f = useCurrentFrame();
  const mode = themeAt(f).ui;
  return (
    <div style={{ position: "absolute", top: 104, left: 0, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ width: 70, height: 70, borderRadius: 18, background: "linear-gradient(180deg,#3A2E29,#1E1714)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 18px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.12)" }}>
        <Sprite px={5} />
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, letterSpacing: "-0.03em", color: ink(mode) }}>{name}</div>
    </div>
  );
};

// ───────────────────────── Thẻ HUD chương ─────────────────────────
export type HudStep = { label: string; icon?: IconName; at: number };
export type HudItem = { at: number; tag: string; title: string; steps: HudStep[] };

/** Thẻ chương ở trái dưới: nhãn + tiêu đề, các nút con sáng lần lượt theo lời đọc. */
export const Hud: React.FC<{ items: HudItem[] }> = ({ items }) => {
  const f = useCurrentFrame();
  let idx = -1;
  items.forEach((it, k) => { if (f >= it.at) idx = k; });
  if (idx < 0) return null;
  const it = items[idx];
  const first = popIn(f, items[0].at, 14);
  const flip = popIn(f, it.at, 12);
  return (
    <div
      style={{
        position: "absolute", left: 36, top: 1388, width: 600, padding: "16px 16px 16px", borderRadius: 28,
        background: "linear-gradient(180deg, #FFFFFF 0%, #F3EEE9 100%)", border: "2px solid rgba(255,255,255,0.9)",
        boxShadow: "0 24px 50px rgba(0,0,0,0.28), inset 0 -3px 0 rgba(150,110,90,0.12)",
        translate: `${(1 - first) * -700}px 0px`, scale: `1 ${0.85 + 0.15 * flip}`, transformOrigin: "50% 100%",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, opacity: flip }}>
        <div style={{ width: 22, height: 34, borderRadius: 6, background: "#2A211D", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 5 }}>
          <div style={{ width: 10, height: 10, borderRadius: 3, background: C.accent }} />
        </div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#fff", background: C.accent, borderRadius: 999, padding: "5px 16px", letterSpacing: "0.08em" }}>{it.tag}</div>
        <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 25, color: "#3A2F2A", letterSpacing: "0.14em" }}>{it.title}</div>
        <div style={{ marginLeft: "auto", width: 16, height: 16, borderRadius: 8, background: C.accentSoft, boxShadow: `0 0 12px ${C.accentGlow}` }} />
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        {it.steps.map((s, k) => {
          const on = between(f, s.at, s.at + 6, 0, 1);
          const pulse = f >= s.at && f < s.at + 16 ? Math.sin(((f - s.at) / 16) * Math.PI) : 0;
          return (
            <div
              key={k}
              style={{
                flex: 1, height: 66, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: "0.06em", whiteSpace: "nowrap",
                color: on > 0.5 ? "#fff" : "#A39890",
                background: on > 0.5 ? `linear-gradient(180deg, ${shade(C.accent, 0.15)}, ${C.accentDeep})` : "linear-gradient(180deg,#F7F3EF,#ECE5DF)",
                border: on > 0.5 ? `2px solid ${shade(C.accent, 0.3)}` : "2px solid #E2DAD3",
                boxShadow: on > 0.5 ? `0 6px 16px ${C.accentGlow}, 0 0 ${pulse * 30}px ${C.accentGlow}` : "inset 0 2px 4px rgba(0,0,0,0.06)",
                scale: String(1 + pulse * 0.06),
              }}
            >
              {s.icon && <Icon name={s.icon} size={24} color={on > 0.5 ? "#fff" : "#B5AAA2"} stroke={2.6} />}
              {s.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
