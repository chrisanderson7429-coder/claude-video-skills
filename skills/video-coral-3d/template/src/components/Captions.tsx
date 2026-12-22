import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { C, SANS, ink, rgba } from "../theme";
import { WORDS, Word, msToF, between, findPhrase, popIn } from "../lib";
import { themeAt } from "../scenes/common";
import { Icon, IconName } from "./clay/Icon";

type Chunk = { words: Word[]; from: number; to: number; big: boolean };

/**
 * Gom từ thành cụm phụ đề (tối đa 2 dòng):
 * - ngắt ở dấu câu và khoảng lặng > 0,45s;
 * - đoạn dài quá 28 ký tự thì chia đôi cân bằng, không cắt giữa cụm EMPHASIS (từ tô màu đi liền nhau);
 * - cụm trong BIG luôn đứng riêng một màn.
 */
const LIMIT = 28;
export const buildChunks = (BIG: string[]): Chunk[] => {
  const bigIdx = new Set<number>();
  const bigStart = new Set<number>();
  for (const ph of BIG) {
    const { hits, len } = findPhrase(ph);
    for (const h of hits) { bigStart.add(h); for (let k = 0; k < len; k++) bigIdx.add(h + k); }
  }
  // 1) đoạn thô theo dấu câu / khoảng lặng / ranh giới BIG
  const segs: { idx: number[]; big: boolean }[] = [];
  let cur: number[] = [];
  const flush = () => { if (cur.length) segs.push({ idx: cur, big: bigIdx.has(cur[0]) }); cur = []; };
  WORDS.forEach((w, k) => {
    if (cur.length && (WORDS[cur[0]].p !== w.p || bigStart.has(k) || bigIdx.has(cur[0]) !== bigIdx.has(k))) flush();
    cur.push(k);
    const next = WORDS[k + 1];
    if (/[,.;:?!]["”]?$/.test(w.t) || (next ? next.s - w.e : 9999) > 450) flush();
  });
  flush();
  // 2) chia đoạn dài thành các cụm cân bằng
  const len = (ids: number[]) => ids.reduce((n, i) => n + WORDS[i].t.length + 1, 0);
  const split = (ids: number[]): number[][] => {
    if (len(ids) <= LIMIT || ids.length < 3) return [ids];
    let best = -1, bestScore = 1e9;
    for (let c = 1; c < ids.length; c++) {
      const insideEm = WORDS[ids[c - 1]].em && WORDS[ids[c]].em;
      const score = Math.abs(len(ids.slice(0, c)) - len(ids.slice(c))) + (insideEm ? 100 : 0);
      if (score < bestScore) { bestScore = score; best = c; }
    }
    return [...split(ids.slice(0, best)), ...split(ids.slice(best))];
  };
  const chunks: Chunk[] = [];
  for (const sg of segs) for (const ids of sg.big ? [sg.idx] : split(sg.idx)) {
    const words = ids.map((i) => WORDS[i]);
    chunks.push({ words, from: msToF(words[0].s), to: 0, big: sg.big });
  }
  chunks.forEach((c, k) => {
    const n = chunks[k + 1];
    const lastEnd = msToF(c.words[c.words.length - 1].e);
    c.to = n && n.from - lastEnd < 40 ? n.from : lastEnd + 20;
  });
  return chunks;
};

/** Phụ đề karaoke: từ đang nói hiện rõ, từ kế tiếp hiện trước dạng xám nhoè, từ nhấn tô màu, từ đinh tách màn cỡ lớn. */
export const Captions: React.FC<{ big: string[]; icons: { before: string; icon: IconName }[] }> = ({ big, icons }) => {
  const f = useCurrentFrame();
  const chunks = useMemo(() => buildChunks(big), [big, WORDS]);
  const iconAt = useMemo(() => {
    const m = new Map<number, IconName>();
    for (const it of icons) for (const h of findPhrase(it.before).hits) m.set(WORDS[h].i, it.icon);
    return m;
  }, [icons, WORDS]);
  const c = chunks.find((x) => f >= x.from - 3 && f < x.to);
  if (!c) return null;
  const mode = themeAt(f).ui;
  const out = between(f, c.to - 4, c.to, 0, 1);
  // từ đinh luôn nằm gọn một dòng: cụm càng dài chữ càng nhỏ
  const bigChars = c.words.reduce((n, w) => n + w.t.length + 0.6, 0);
  const size = c.big ? Math.min(190, 930 / (bigChars * 0.56)) : 108;
  return (
    <div
      style={{
        position: "absolute", left: 50, top: c.big ? 225 : 250, width: 980, display: "flex", flexWrap: "wrap", justifyContent: "center",
        alignItems: "center", columnGap: c.big ? 30 : 26, rowGap: 0, fontFamily: SANS, fontWeight: 900, fontSize: size,
        lineHeight: 1.22, letterSpacing: "-0.045em", opacity: 1 - out, filter: out > 0 ? `blur(${out * 12}px)` : undefined,
        translate: `0px ${-out * 24}px`,
      }}
    >
      {c.words.map((w, k) => {
        const st = msToF(w.s);
        const ghostAt = k === 0 ? st - 2 : msToF(c.words[k - 1].s);
        const g = between(f, ghostAt, ghostAt + 4, 0, 1); // hiện dạng bóng mờ
        const on = between(f, st - 1, st + 3, 0, 1); // được đọc tới
        const pop = popIn(f, st - 1, 11);
        const col = w.em || c.big ? C.accent : ink(mode);
        const ghostCol = mode === "dark" ? "rgba(255,255,255,0.32)" : "rgba(26,22,20,0.22)";
        const ic = iconAt.get(w.i);
        return (
          <React.Fragment key={w.i}>
            {ic && (
              <span
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center", width: 92, height: 92, borderRadius: 24,
                  background: mode === "dark" ? "linear-gradient(180deg,#3A302B,#241C19)" : "linear-gradient(180deg,#FFFFFF,#E9E1DA)",
                  boxShadow: mode === "dark" ? "0 10px 24px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.1)" : "0 10px 24px rgba(120,80,60,0.2), inset 0 2px 0 #fff",
                  opacity: on, scale: String(0.4 + 0.6 * pop), rotate: `${(1 - pop) * -20}deg`, marginRight: -6,
                }}
              >
                <Icon name={ic} size={54} color={C.accent} stroke={2.6} />
              </span>
            )}
            <span
              style={{
                display: "inline-block", whiteSpace: "nowrap",
                color: on > 0.5 ? col : ghostCol,
                opacity: Math.max(g * (1 - on) * 0.9, on),
                filter: on < 1 ? `blur(${(1 - on) * 7}px)` : undefined,
                translate: `0px ${(1 - on) * 12}px`,
                scale: c.big ? String(0.7 + 0.3 * pop) : undefined,
                background: c.big ? `linear-gradient(180deg, ${C.accentSoft} 0%, ${C.accent} 45%, ${C.accentDeep} 100%)` : undefined,
                WebkitBackgroundClip: c.big ? "text" : undefined,
                WebkitTextFillColor: c.big && on > 0.5 ? "transparent" : undefined,
                textShadow: c.big ? undefined : mode === "dark" ? "0 6px 30px rgba(0,0,0,0.45)" : undefined,
              }}
            >
              {w.t}
            </span>
          </React.Fragment>
        );
      })}
      {c.big && <div style={{ position: "absolute", inset: -40, zIndex: -1, background: `radial-gradient(ellipse 50% 45% at 50% 50%, ${rgba(C.accent, 0.18)}, transparent 70%)` }} />}
    </div>
  );
};
