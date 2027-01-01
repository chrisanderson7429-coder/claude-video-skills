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
  const heads = [at(1, "Đầu tiên"), at(2, "Thứ 2"), at(3, "Thứ 3"), at(4, "Thứ 4"), at(5, "Thứ 5"), at(6, "Thứ 6"), at(7, "Cuối cùng")].map((t) => t - 5);
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: heads[i], fly: Sc.nameAt(i) + 9, from: [540, 800] }));
  const l1 = at(2, "Tạo một") - 7, d1 = at(2, "Ai dùng") - 7, l2 = at(5, "như bảng") - 7, d2 = at(5, "nhưng nhớ") - 6, l3 = at(9, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 780, cy: 700 }, { mode: "dark", from: d2 }, { mode: "light", from: l3, cy: 1250 }];
  const T = (i: number, act: number): [number, number, React.ReactNode] => [heads[i], act, <Sc.Turn key={`t${i}`} i={i} />];
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Fish key="1" />], [at(0, "mình làm") - 5, 0, <Sc.Fish key="2" near />], [at(0, "rồi chép") - 5, 0, <Sc.Haul key="3" />], [at(0, "Trong khi") - 5, 0, <Sc.Cafe key="4" />], [at(0, "Chênh nhau") - 5, 0, <Sc.Race key="5" />], [at(0, "Có 7") - 5, 0, <Sc.WhereAmI key="6" />],
    T(0, 0), [at(1, "Có gì") - 5, 0, <Sc.Ask key="7" />],
    T(1, 0), [l1, 1, <Sc.ProjectUI key="8" />], [d1, 2, <Sc.Slab key="9" />],
    T(2, 2), [at(3, "Thêm skill") - 5, 2, <Sc.Train key="10" />], [at(3, "để Claude") - 5, 2, <Sc.Darts key="11" />],
    T(3, 2), [at(4, "Ví dụ") - 5, 2, <Sc.Monday key="12" />], [at(4, "tóm tắt") - 4, 2, <Sc.Digest key="13" />], [at(4, "Phần này") - 5, 2, <Sc.PayGate key="14" />], [at(4, "và chỉ") - 5, 2, <Sc.Draft key="15" />],
    T(4, 2), [l2, 3, <Sc.Orders key="16" />], [d2, 4, <Sc.Crash key="17" />],
    T(5, 4), [at(6, "một đứa") - 5, 4, <Sc.Trio key="18" />], [at(6, "Nhanh hơn,") - 5, 4, <Sc.Drain key="19" />],
    T(6, 4), [at(7, "Đưa cho") - 5, 4, <Sc.Pack key="20" />], [at(7, "lần sau") - 5, 4, <Sc.Chain key="21" />],
    [at(8, "Không cần") - 5, 4, <Sc.Climb key="22" />],
    [l3, 5, <KeysCTA key="23" hits={Sc.keyHits()} title="7 nấc dùng Claude" icon={<div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />} toasts={["Đã lưu lộ trình", "Đang theo dõi", "Bạn đang ở nấc mấy?", "Đã gửi cho bạn bè"]} />],
  ];
  return { slots, acts, shots, intro: at(0, "đứng ở") + 4, outro: l3 - 9, recap: l3 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from)), many = (t: number[], n: string, v: number) => t.map((x): Sfx => [x, n, v]), seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d), seven = [0, 1, 2, 3, 4, 5, 6];
  return [
    ...many(seq(2, 9, 8), "tick", 0.32), [at(0, "kể lại") - 2, "pop", 0.5], ...many(Sc.tellHits(), "pop", 0.55), ...many(Sc.tellHits().map((x) => x + 5), "powerdown", 0.22), ...many(seq(at(0, "rồi chép"), 7, 8), "tick", 0.3), [at(0, "sửa cả") - 2, "thud", 0.5], [Sc.sipAt(), "ding", 0.4], [at(0, "giỏi hơn,") - 25, "pop", 0.4], [Sc.kartAt(), "thud", 0.65], [Sc.kartAt() + 5, "ignite", 0.45], ...many(Sc.sweepHits(), "snap", 0.5), [Sc.sweepHits()[6] + 2, "sparkle", 0.4], [at(0, "mình đang") - 3, "pop", 0.45], ...many(seq(intro, 7, 5), "tick", 0.3),
    ...many(seven.map(Sc.turnAt), "snap", 0.85), ...many(seven.map(Sc.nameAt), "pop", 0.55),
    ...many(seq(at(1, "Có gì") + 1, 4, 9), "pop", 0.35), [Sc.ballAt(), "powerdown", 0.5], [Sc.ballAt() + 5, "pop", 0.4],
    [at(2, "Project") + 2, "snap", 0.5], ...many(Sc.briefHits(), "snap", 0.5), ...many(Sc.briefHits().map((x) => x + 16), "ding", 0.28), [at(2, "Claude Code") - 2, "tick", 0.5], [Sc.slabAt(), "thud", 0.85], ...many(seq(Sc.slabAt() + 8, 4, 6), "tick", 0.45),
    ...many(Sc.wagHits(), "chain", 0.6), ...many(Sc.wagHits(), "thud", 0.35), [Sc.bullAt(), "thud", 0.7], [Sc.bullAt() + 2, "sparkle", 0.45], [Sc.dropAt(), "powerdown", 0.35],
    ...many(seq(Sc.ringAt(), 5, 5), "ding", 0.34), ...many(seq(at(4, "tóm tắt"), 6, 5), "tick", 0.3), ...many(Sc.sumHits().slice(1), "snap", 0.5), [Sc.payAt(), "ding", 0.55], [Sc.payAt() + 10, "chain", 0.4], [at(4, "soạn nháp,") - 2, "pop", 0.5], [Sc.lockAt(), "thud", 0.65], [Sc.lockAt() + 2, "alert", 0.4],
    ...many(Sc.ordHits(), "pop", 0.4), [at(5, "trên trình") - 2, "snap", 0.5], [at(5, "Không cần") - 2, "ding", 0.4], [Sc.crashAt(), "thud", 0.95], [Sc.crashAt() + 1, "alert", 0.3], [at(5, "rồi mới") + 1, "ding", 0.45], [Sc.realAt(), "pop", 0.5], [Sc.realAt() + 8, "ignite", 0.45],
    ...many(Sc.jobHits(), "pop", 0.55), [Sc.jobHits()[2] + 7, "thud", 0.5], [at(6, "Nhanh hơn,") - 1, "sparkle", 0.35], [Sc.drainAt(), "powerdown", 0.55],
    ...many(Sc.feedHits(), "thud", 0.5), ...many(seq(at(7, "nhờ nó"), 4, 6), "tick", 0.4), [Sc.boxAt(), "sparkle", 0.6], [Sc.boxAt(), "pop", 0.5], [Sc.pushAt(), "snap", 0.85], ...many(Sc.domHits().map((x) => x + 5), "tick", 0.65), [Sc.domHits()[4] + 8, "ding", 0.55],
    [at(8, "một phát") - 2, "whoosh", 0.45], [Sc.slipAt() + 13, "thud", 0.75], [at(8, "Đang ở") + 8, "snap", 0.55], [Sc.stepAt() + 6, "ding", 0.5], [Sc.stepAt() + 6, "snap", 0.6],
    ...H.flatMap((h): Sfx[] => [[h, "snap", 0.7], [h + 3, "ding", 0.3]]),
    ...slots.flatMap((s): Sfx[] => [[s.fly + FLY, "snap", 0.4], [s.fly + FLY + 4, "ding", 0.25]]),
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
            {i === 4 && <PixelRing at={Sc.stepAt() + 6} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />7 nấc dùng Claude</HookLabel>}
            {cur[2]}
            {i === end ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="nấc" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const BayNac: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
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
      <Audio src={staticFile("7-nac/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
