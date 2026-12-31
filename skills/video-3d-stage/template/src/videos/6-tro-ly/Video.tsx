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
export const DURATION = paraEnd(9) + TAIL;
const OPTS = { keep: KEEP, breaks: BREAKS, hero: HERO };

const plan = () => {
  const focus = [at(1, "Đầu tiên"), at(2, "Thứ 2"), at(3, "Thứ 3"), at(4, "Thứ 4"), at(5, "Thứ 5"), at(6, "Cuối cùng")].map((t) => t - 5);
  const fly = [at(1, "nghiên cứu,") + 14, at(2, "đối thủ,") + 10, at(3, "kịch bản.") + 8, at(4, "avatar AI.") + 14, at(5, "trợ lý dựng,") + 12, at(6, "đăng bài.") + 8];
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: focus[i], fly: fly[i], from: [540, 800] }));
  const l1 = at(1, "Có thể") - 9, d1 = focus[1] - 2, l2 = at(6, "nó mới") - 9, d2 = at(7, "Nghe thì") - 8, l3 = at(9, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 780, cy: 700 }, { mode: "dark", from: d2 }, { mode: "light", from: l3, cy: 1250 }];
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Wheel key="1" />], [at(0, "sáng nghĩ") - 5, 0, <Sc.Day key="2" />], [at(0, "Được vài") - 5, 0, <Sc.Burnout key="3" />], [at(0, "Bạn có thể") - 5, 0, <Sc.Team key="4" />], [at(0, "còn bạn") - 5, 0, <Sc.Boss key="5" />],
    [focus[0], 0, <Sc.Seek key="6" />], [at(1, "đi tìm") - 5, 0, <Sc.Topics key="7" />], [l1, 1, <Sc.Last30 key="8" />],
    [d1, 2, <Sc.Tower key="9" />], [at(2, "mỗi ngày") - 5, 2, <Sc.Wall key="10" />], [at(2, "bài nào") - 5, 2, <Sc.Outlier key="11" />], [at(2, "Chỉ lấy") - 5, 2, <Sc.Borrow key="12" />],
    [focus[2], 2, <Sc.Writer key="13" />], [at(3, "Đưa cho") - 5, 2, <Sc.Learn key="14" />], [at(3, "rồi nó") - 5, 2, <Sc.Draft key="15" />],
    [focus[3], 2, <Sc.Avatar key="16" />], [at(4, "Phần này") - 5, 2, <Sc.Service key="17" />],
    [focus[4], 2, <Sc.Editor3D key="18" />], [at(5, "ví dụ") - 5, 2, <Sc.Hyper key="19" />],
    [focus[5], 2, <Sc.Launch key="20" part={0} />], [at(6, "Bạn xem,") - 5, 2, <Sc.Launch key="21" part={1} />], [l2, 3, <Sc.Calendar key="22" />],
    [d2, 4, <Sc.Wires key="23" />], [at(7, "và chất") - 5, 4, <Sc.Quality key="24" />], [at(7, "Ngoài ra,") - 5, 4, <Sc.Label key="25" />], [at(7, "nên nhớ") - 5, 4, <Sc.OwnFace key="26" />],
    [at(8, "Đừng dựng") - 5, 4, <Sc.Juggle key="27" />], [at(8, "Kẹt khâu") - 5, 4, <Sc.Fix key="28" />],
    [l3, 5, <KeysCTA key="29" hits={Sc.keyHits()} title="Đội 6 trợ lý AI" icon={<div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />} toasts={["Đã lưu video", "Đang theo dõi", "Bạn thuê trợ lý nào đầu tiên?", "Đã gửi cho bạn bè"]} />],
  ];
  return { slots, acts, shots, intro: at(0, "mỗi trợ lý") - 1, outro: l3 - 9, recap: l3 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from)), many = (t: number[], n: string, v: number) => t.map((x): Sfx => [x, n, v]), seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d);
  return [
    ...many(seq(2, 7, 8), "tick", 0.4), ...many(Sc.dayHits(), "whoosh", 0.35), ...many([at(0, "sáng nghĩ") + 6], "ding", 0.35), ...many(seq(at(0, "đăng lên"), 3, 7), "pop", 0.45),
    [Sc.downAt() - 6, "powerdown", 0.5], [Sc.downAt() + 5, "thud", 0.7], [at(0, "bỏ kênh.") + 2, "chain", 0.4], [at(0, "chia việc") + 1, "sparkle", 0.35], ...many(Sc.teamHits(), "pop", 0.5), [Sc.coreAt() + 8, "ignite", 0.4], [Sc.stampAt(), "thud", 0.95], [Sc.stampAt() + 3, "ding", 0.35],
    ...many(seq(intro, 6, 5), "tick", 0.35),
    [at(1, "Đầu tiên") + 8, "thud", 0.6], [Sc.seekAt(), "whoosh", 0.35], ...many(seq(at(1, "đi tìm") - 3, 6, 3), "pop", 0.35), [Sc.hotAt(), "ignite", 0.45], ...many(seq(at(1, "Có thể") - 2, 7, 3), "tick", 0.25), [at(1, "Last30Days.") + 2, "ding", 0.35],
    [at(2, "Thứ 2") + 3, "thud", 0.6], [at(2, "soi đối") - 2, "snap", 0.5], ...many(Sc.wallHits(), "tick", 0.4), [Sc.overAt(), "thud", 0.6], [Sc.overAt() + 3, "ding", 0.4], [at(2, "ý tưởng") - 3, "sparkle", 0.45], [at(2, "cách làm,") + 4, "ding", 0.35], [Sc.copyAt(), "alert", 0.45], [Sc.copyAt(), "thud", 0.5],
    [at(3, "Thứ 3") + 3, "thud", 0.55], [Sc.penAt(), "thud", 0.8], ...many(Sc.feedHits().map((x) => x + 5), "snap", 0.45), [at(3, "học giọng,") - 4, "sparkle", 0.4], ...many(seq(at(3, "viết nháp") - 2, 9, 6), "tick", 0.3),
    [at(4, "Thứ 4") + 4, "thud", 0.55], [at(4, "tạo video") - 4, "thud", 0.7], [Sc.solidAt(), "sparkle", 0.55], [Sc.noAt(), "alert", 0.5], [at(4, "bạn cần") + 4, "thud", 0.7], [at(4, "avatar riêng,") + 2, "snap", 0.6], ...many(Sc.coinHits(), "ding", 0.4),
    ...many(seq(at(5, "Thứ 5"), 5, 3), "pop", 0.35), [Sc.snipAt(), "snap", 0.9], [Sc.snipAt() + 12, "whoosh", 0.3], [Sc.subAt(), "pop", 0.55], [Sc.gfxAt() + 4, "sparkle", 0.4], [Sc.flipAt() - 4, "whoosh", 0.4], [Sc.flipAt() + 7, "ding", 0.45],
    [at(6, "Cuối cùng") + 4, "thud", 0.6], [Sc.pressAt(), "snap", 0.9], [Sc.pressAt() + 3, "ignite", 0.6], ...many(Sc.calHits(), "pop", 0.4),
    [at(7, "nhưng lúc") - 3, "powerdown", 0.45], ...many(Sc.plugHits(), "snap", 0.55), ...many(Sc.checkHits(), "thud", 0.55), [Sc.checkHits()[1] + 1, "alert", 0.3], [at(7, "Ngoài ra,") + 3, "thud", 0.55], [Sc.labelAt(), "thud", 0.95], [Sc.labelAt() + 3, "ding", 0.35], [at(7, "mặt,") + 1, "alert", 0.4], [Sc.ownAt(), "ding", 0.45],
    ...many(seq(at(8, "Đừng dựng"), 4, 8), "tick", 0.35), [Sc.dropAt() + 9, "thud", 0.7], [Sc.jamAt(), "alert", 0.45], [Sc.fixAt(), "snap", 0.85], [Sc.fixAt() + 3, "sparkle", 0.45],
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
            {i === 4 && <PixelRing at={Sc.fixAt() + 1} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />6 trợ lý AI làm kênh cùng bạn</HookLabel>}
            {cur[2]}
            {i === end ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="trợ lý" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const SauTroLy: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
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
      <Audio src={staticFile("6-tro-ly/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
