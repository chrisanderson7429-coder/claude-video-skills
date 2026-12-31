import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useDelayRender } from "remotion";
import { Audio } from "@remotion/media";
import { fontsReady, Mode, P, PaletteId, setPalette, setSkin, Skin, T } from "../../theme";
import { at, paraEnd, setTimeline, Word } from "../../lib";
import { Backdrop } from "../../components/Backdrop";
import { Headline } from "../../components/Headline";
import { KeysCTA } from "../../components/KeysCTA";
import { FLY, HookLabel, SlotDef, Slots } from "../../components/Slots";
import { PixelRing, PixelWipe, WIPE } from "../../components/Pixel";
import { BREAKS, HERO, KEEP } from "./script";
import * as Sc from "./Scenes";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

const TAIL = 70;
const load = () => setTimeline(wordsJson as Word[], loudJson as number[]);
load();
export const DURATION = paraEnd(7) + TAIL;
const OPTS = { keep: KEEP, breaks: BREAKS, hero: HERO };

const plan = () => {
  const focus = [at(1, "Đầu tiên"), at(2, "Thứ 2"), at(3, "Thứ 3"), at(4, "Thứ 4"), at(5, "Cuối cùng")].map((t) => t - 5);
  const fly = [at(1, "Roadmap.") + 8, at(2, "Learning,") + 6, at(3, "University,") + 6, at(4, "Primer,") + 6, at(5, "Simplify,") + 6];
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: focus[i], fly: fly[i], from: [540, 800] }));
  const l1 = at(2, "rồi gắn") - 9, d1 = focus[2] - 2, l2 = at(5, "nên nếu") - 9, d2 = at(6, "Không repo") - 8, l3 = at(7, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 780, cy: 700 }, { mode: "dark", from: d2 }, { mode: "light", from: l3, cy: 1250 }];
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Shaky key="1" />], [at(0, "hồ sơ") - 5, 0, <Sc.EmptyCV key="2" />], [at(0, "phỏng vấn thì") - 5, 0, <Sc.Freeze key="3" />], [at(0, "gửi CV") - 5, 0, <Sc.Silence key="4" />], [at(0, "Nhiều khi") - 5, 0, <Sc.Scatter key="5" />], [at(0, "không biết") - 5, 0, <Sc.Lost key="6" />], [at(0, "Có 5") - 5, 0, <Sc.Path key="7" />],
    [focus[0], 0, <Sc.MapDrop key="8" />], [at(1, "Bạn chọn") - 5, 0, <Sc.Choose key="9" />], [at(1, "rồi nhìn") - 5, 0, <Sc.Walk key="10" />],
    [focus[1], 0, <Sc.Hat key="11" />], [at(2, "tổng hợp") - 5, 0, <Sc.BuildApp key="12" />], [at(2, "Chỉ cần") - 5, 0, <Sc.Projects key="13" />], [l1, 1, <Sc.CVLink key="14" />],
    [d1, 2, <Sc.Cap key="15" />], [at(3, "lộ trình ôn") - 5, 2, <Sc.Tree key="16" />], [at(3, "và thuật toán") - 4, 2, <Sc.Sort key="17" />], [at(3, "có cả") - 5, 2, <Sc.Viet key="18" />], [at(3, "Đừng thấy") - 5, 2, <Sc.LongList key="19" />],
    [focus[3], 2, <Sc.City key="20" />], [at(4, "giải thích") - 5, 2, <Sc.Cache key="21" />], [at(4, "việc gì") - 5, 2, <Sc.Queue key="22" />], [at(4, "hệ thống") - 5, 2, <Sc.Crowd key="23" />], [at(4, "Người mới") - 5, 2, <Sc.Thaw key="24" />],
    [focus[4], 2, <Sc.Jobs key="25" part={0} />], [at(5, "cập nhật") - 6, 2, <Sc.Jobs key="26" part={1} />], [at(5, "Phần lớn") - 5, 2, <Sc.Jobs key="27" part={2} />], [l2, 3, <Sc.Skills key="28" />],
    [d2, 4, <Sc.NoPromise key="29" />], [at(6, "nhưng làm") - 5, 4, <Sc.Daily key="30" />],
    [l3, 5, <KeysCTA key="31" hits={Sc.keyHits()} title="Lộ trình 5 repo" icon={<div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />} toasts={["Đã lưu lộ trình", "Đang theo dõi", "Bạn đang kẹt ở bước nào?", "Đã gửi cho bạn bè"]} />],
  ];
  return { slots, acts, shots, intro: at(0, "miễn phí") - 1, outro: l3 - 9, recap: l3 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from)), many = (t: number[], n: string, v: number) => t.map((x): Sfx => [x, n, v]);
  return [
    ...many([1, 6, 12, 18, 24], "pop", 0.45), [Sc.doorAt(), "thud", 0.7], [at(0, "vẫn run") + 6, "chain", 0.3], [at(0, "hồ sơ") + 3, "thud", 0.6],
    [Sc.freezeAt() - 4, "whoosh", 0.4], [Sc.freezeAt(), "snap", 0.8], [Sc.freezeAt() + 2, "sparkle", 0.4], ...many([0, 8, 16].map((k) => at(0, "gửi CV") + k), "whoosh", 0.3), [at(0, "chẳng ai") + 3, "thud", 0.6], [at(0, "chẳng ai") + 10, "powerdown", 0.35],
    [Sc.badHit(), "thud", 0.6], [Sc.badHit() + 5, "pop", 0.6], ...many([0, 1, 2, 3, 4, 5].map((k) => at(0, "mà là học") + 6 + k * 10), "tick", 0.45), [at(0, "tiếp theo") - 4, "alert", 0.3],
    ...many(Sc.pathDrops(), "thud", 0.4), ...many([0, 3, 6, 9, 12].map((k) => at(0, "đi đúng") + 13 + k), "snap", 0.4), [at(0, "thì thành"), "sparkle", 0.35], [at(0, "nộp đơn") + 2, "ding", 0.45],
    ...many([0, 1, 2, 3, 4].map((k) => intro + k * 5), "tick", 0.4),
    [Sc.mapHit(), "thud", 0.7], [Sc.mapHit() + 4, "whoosh", 0.4], ...many(Sc.jobHits(), "snap", 0.6), ...many(Sc.roadHits(), "pop", 0.5), [Sc.roadHits()[5] + 2, "ding", 0.35],
    [Sc.hatHit(), "thud", 0.8], ...many([19, 28, 38].map((k) => Sc.hatHit() + k), "snap", 0.35), ...many(Sc.partHits(), "snap", 0.45), ...many(Sc.langHits(), "pop", 0.4), ...many(Sc.projHits(), "ding", 0.35), [at(2, "chạy được"), "ignite", 0.35],
    ...many([0, 9, 18].map((k) => at(2, "gắn link") + k), "snap", 0.5), [Sc.capHit(), "thud", 0.75], ...many([0, 1, 2, 3, 4, 5, 6].map((k) => at(3, "cấu trúc") - 8 + k * 4), "tick", 0.4), ...many([0, 1, 2, 3, 4, 5, 6, 7].map((k) => Math.round(Sc.sortAt() + 8 + k * 2.6)), "tick", 0.4), [Sc.sortAt() + 31, "ding", 0.4],
    [Sc.flipAt(), "whoosh", 0.4], [Sc.flipAt() + 11, "sparkle", 0.45], [at(3, "Đừng thấy"), "whoosh", 0.4], [Sc.cutAt(), "snap", 0.85], [Sc.cutAt() + 6, "whoosh", 0.35],
    ...many(Sc.cityHits(), "thud", 0.45), [at(4, "dùng cache,") - 2, "thud", 0.55], [at(4, "dùng cache,") + 6, "ding", 0.3], ...many([0, 1, 2, 3].map((k) => at(4, "việc gì") + k * 5), "pop", 0.4), [at(4, "hệ thống") + 17, "alert", 0.35], [Sc.scaleAt(), "thud", 0.6], [Sc.scaleAt() + 6, "thud", 0.45], [Sc.scaleAt() + 12, "ding", 0.35],
    [Sc.thawAt(), "snap", 0.9], [Sc.thawAt() + 1, "sparkle", 0.6], [Sc.boardHit(), "thud", 0.8], ...many(Sc.flips(), "chain", 0.28), ...many([0, 2, 4, 6, 8, 10].map((k) => at(5, "Phần lớn") + k), "tick", 0.4), ...many(Sc.skillHits(), "pop", 0.45),
    [Sc.breakAt(), "snap", 0.8], [Sc.breakAt() + 1, "thud", 0.6], ...many(Array.from({ length: 9 }, (_, k) => at(6, "nhưng làm") + k * 6), "tick", 0.3), [at(6, "thì khác") + 14, "ding", 0.35],
    ...H.flatMap((h): Sfx[] => [[h, "snap", 0.7], [h + 3, "ding", 0.3]]),
    ...slots.flatMap((s): Sfx[] => [[s.fly, "pop", 0.4], [s.fly + FLY, "snap", 0.45], [s.fly + FLY + 4, "ding", 0.3]]),
    ...acts.slice(1).map((a): Sfx => [a.from - 1, "pixel", 0.45]),
    ...shots.slice(1).filter((s) => !cut.has(s[0])).map((s): Sfx => [s[0] - 3, "whoosh", 0.2]),
  ];
};

const Visual: React.FC = () => {
  const f = useCurrentFrame();
  const p = useMemo(plan, []);
  const last = p.acts.reduce((n, a, i) => (f >= a.from ? i : n), 0), end = p.acts.length - 1;
  return (
    <>
      {p.acts.map((a, i) => {
        if (i > last || (i < last && f > p.acts[i + 1].from + WIPE + 1)) return null;
        const mine = p.shots.filter((s) => s[1] === i), cur = mine.filter((s) => f >= s[0]).slice(-1)[0] ?? mine[0];
        const body = (
          <>
            <Backdrop mode={a.mode} />
            {i === 2 && <PixelRing at={Sc.thawAt() + 1} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />5 repo để đi xin việc code</HookLabel>}
            {cur[2]}
            {i === end ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="repo" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const NamRepo: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
  setPalette(palette);
  setSkin(skin);
  load();
  const [ready, setReady] = useState(false);
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Nạp font"));
  useEffect(() => { fontsReady().then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(handle); }, [ready, handle, continueRender]);
  const sfx = useMemo(() => buildSfx(plan()), []);
  return (
    <AbsoluteFill style={{ backgroundColor: T.dark.bg }}>
      {ready && <Visual />}
      <Audio src={staticFile("5-repo/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
