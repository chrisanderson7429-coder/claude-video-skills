import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { blend, inkOn, L, Mode, SANS, SK, T, W } from "../theme";
import { go, mix, msToF, norm, Word, WORDS } from "../lib";

export type HeadlineOpts = {
  /** Cụm giữ trắng đậm (không mờ đi) sau khi đọc xong. */
  keep?: string[];
  /** Cụm bắt buộc mở trang chữ mới. */
  breaks?: string[];
  /** Trang mở đầu bằng cụm này sẽ phóng to và nằm giữa khung cửa sổ. */
  hero?: string[];
};
type Unit = { words: Word[]; key: boolean; sel: boolean; w: number; line: number };
type Page = { units: Unit[]; from: number; to: number; lines: number; hero: boolean };

const SIZE = 70, LINE = 92, WIDE = 890, GAP = 17, TRACK = "-2.6px";
/** Frame một từ bắt đầu hiện. Từ đầu tiên của video hiện ngay từ frame 0 để ảnh bìa không bị trống. */
const start = (w: Word) => (w.i === 0 ? -5 : msToF(w.s) - 2);
const measure = (t: string) => measureText({ text: t, fontFamily: SANS, fontSize: SIZE, fontWeight: "600", letterSpacing: TRACK }).width;
const mark = (phrases: string[]) => {
  const hit = new Map<number, string>();
  for (const ph of phrases) {
    const parts = ph.split(/\s+/).map(norm);
    for (let i = 0; i + parts.length <= WORDS.length; i++)
      if (parts.every((x, k) => norm(WORDS[i + k].t) === x)) parts.forEach((_, k) => hit.set(WORDS[i + k].i, `${ph}@${i}`));
  }
  return hit;
};

/** Chia lời đọc thành các "trang chữ" ngắn (1–2 dòng), ngắt theo dấu câu. */
const paginate = ({ keep = [], breaks = [], hero = [] }: HeadlineOpts): Page[] => {
  const K = mark(keep), B = mark(breaks), HR = mark(hero);
  const starts = (m: Map<number, string>, i: number) => m.has(i) && m.get(i) !== m.get(i - 1);
  const groups: Word[][] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) groups.push(cur); cur = []; };
  for (const w of WORDS) {
    const len = cur.map((x) => x.t).join(" ").length;
    const prev = cur[cur.length - 1];
    if (prev && (prev.p !== w.p || starts(B, w.i) || starts(HR, w.i) || /[.?!:]["”]?$/.test(prev.t) || (/[,;]$/.test(prev.t) && len >= 20) || len + w.t.length > 46)) flush();
    cur.push(w);
  }
  flush();
  return groups.map((ws, gi) => {
    const units: Unit[] = [];
    for (const w of ws) {
      const u = units[units.length - 1];
      if (w.em && u?.sel && u.words[u.words.length - 1].i === w.i - 1 && !/[,.;:]$/.test(u.words[u.words.length - 1].t)) u.words.push(w);
      else units.push({ words: [w], key: K.has(w.i), sel: w.em, w: 0, line: 0 });
    }
    // mỗi trang chỉ một khung chọn: giữ cụm cuối, các cụm trước chuyển thành chữ trắng đậm
    units.filter((u) => u.sel).slice(0, -1).forEach((u) => { u.sel = false; u.key = true; });
    units.forEach((u) => (u.w = measure(u.words.map((x) => x.t).join(" ")) + (u.sel ? 28 : 0)));
    const big = starts(HR, ws[0].i), MAX = big ? 600 : WIDE; // chữ phóng to phải chừa mép khung
    const total = units.reduce((a, u) => a + u.w + GAP, -GAP);
    // cân hai dòng cho đều thay vì nhồi đầy dòng đầu
    const target = total <= MAX ? MAX : Math.max(total / Math.ceil(total / MAX) + 70, 0);
    let line = 0, x = 0;
    for (const u of units) {
      if (x > 0 && (x + u.w > MAX || x + u.w * 0.5 > target)) { line++; x = 0; }
      u.line = line; x += u.w + GAP;
    }
    const next = groups[gi + 1];
    const end = msToF(ws[ws.length - 1].e);
    return {
      units, lines: line + 1, hero: big, from: gi === 0 ? 0 : msToF(ws[0].s) - 2,
      to: next ? Math.max(msToF(next[0].s) - 5, end - 2) : end + 9999,
    };
  });
};

/**
 * Chữ dẫn (thay cho phụ đề): từng từ nhòe → nét đúng lúc giọng đọc tới, khối chữ luôn tự căn giữa
 * theo phần đã hiện, từ cũ mờ thành xám, cụm nhấn nằm trong khung chọn kiểu Figma.
 */
export const Headline: React.FC<{ mode: Mode; opts?: HeadlineOpts }> = ({ mode, opts = {} }) => {
  const f = useCurrentFrame();
  const c = T[mode];
  const pages = useMemo(() => paginate(opts), [opts]);
  const pg = pages.find((x) => f >= x.from && f < x.to + 4);
  // trang mới đè lên trang cũ khi hai trang giao nhau
  const cur = pages.filter((x) => f >= x.from && f < x.to + 4).slice(-1)[0] ?? pg;
  if (!cur) return null;
  const out = go(f, cur.to - 2, 6);
  const scale = cur.hero ? 1.34 : 1;
  const lineIn = Array.from({ length: cur.lines }, (_, l) => go(f, start(cur.units.find((u) => u.line === l)!.words[0]) - 1, 7));
  const height = lineIn.reduce((a, v) => a + v * LINE, 0);
  const cy = cur.hero ? L.win.y + L.win.h / 2 : L.headY;

  return (
    <div style={{ position: "absolute", left: 0, top: cy, width: W, height: 0, scale: String(scale), opacity: 1 - out, filter: out > 0 ? `blur(${out * 12}px)` : undefined, fontFamily: SANS, fontWeight: 600, fontSize: SIZE, letterSpacing: TRACK, lineHeight: `${LINE}px`, whiteSpace: "nowrap" }}>
      {Array.from({ length: cur.lines }, (_, l) => {
        const us = cur.units.filter((u) => u.line === l);
        const inn = us.map((u) => go(f, start(u.words[0]), 7));
        const width = us.reduce((a, u, k) => a + inn[k] * (u.w + (k ? GAP : 0)), 0);
        let x = W / 2 - width / 2;
        return us.map((u, k) => {
          if (k) x += GAP * inn[k];
          const left = x;
          x += u.w * inn[k];
          const seen = f - msToF(u.words[u.words.length - 1].e);
          const dim = u.key || u.sel ? 0 : go(seen, 4, 8);
          const box = go(f, start(u.words[0]), 5);
          return (
            <div key={`${l}-${k}`} style={{ position: "absolute", left: left + (1 - inn[k]) * 16, top: -height / 2 + l * LINE, width: u.w, textAlign: "center", opacity: Math.min(1, inn[k] * 1.1), filter: inn[k] < 0.98 ? `blur(${mix(14, 0, inn[k])}px)` : undefined, color: u.sel ? (SK.mark === "fill" ? inkOn(c.selLine) : SK.mark === "bracket" ? c.selLine : c.selInk) : c.ink }}>
              {u.sel && SK.mark === "fill" && <div style={{ position: "absolute", inset: "0px -4px 2px -4px", background: c.selLine, borderRadius: 16, rotate: "-1.2deg", clipPath: `inset(0 ${(1 - box) * 100}% 0 0 round 16px)` }} />}
              {u.sel && SK.mark === "bracket" && (
                <svg style={{ position: "absolute", left: -6, top: 4, overflow: "visible", opacity: box }} width={u.w + 12} height={LINE - 6} fill="none" stroke={c.selLine} strokeWidth={5} strokeLinecap="round"><path d={`M20 2H2V${LINE - 8}H20M${u.w - 8} 2h18V${LINE - 8}h-18`} /></svg>
              )}
              {u.sel && SK.mark === "select" && (
                <div style={{ position: "absolute", inset: "7px 0 5px 0", background: c.selBg, border: `3px solid ${c.selLine}`, borderRadius: 4, opacity: box }}>
                  {[{ left: -10, top: -10 }, { right: -10, bottom: -10 }].map((s, i) => (
                    <div key={i} style={{ position: "absolute", ...s, width: 17, height: 17, boxSizing: "border-box", borderRadius: 9, background: c.selLine, border: `2px solid ${blend(c.selLine, mode === "dark" ? "#FFFFFF" : "#000000", mode === "dark" ? 0.6 : 0.2)}` }} />
                  ))}
                </div>
              )}
              <span style={{ position: "relative", opacity: 1 - dim * 0.46 }}>{u.words.map((w) => w.t).join(" ")}</span>
            </div>
          );
        });
      })}
    </div>
  );
};
