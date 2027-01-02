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
  const heads = [at(1, "Đầu tiên"), at(2, "Thứ 2"), at(3, "Thứ 3"), at(4, "Thứ 4"), at(5, "Thứ 5"), at(6, "Cuối cùng")].map((t) => t - 5);
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: heads[i], fly: Sc.nameAt(i) + 7, from: [540, 800] }));
  const l1 = at(6, "chạy cùng") - 7, d1 = at(6, "Nhớ đưa") - 7, l2 = at(7, "Về cài") - 9, d2 = at(7, "Trong repo") - 7, l3 = at(9, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 780, cy: 700 }, { mode: "dark", from: d2 }, { mode: "light", from: l3, cy: 1250 }];
  const T = (i: number): [number, number, React.ReactNode] => [heads[i], 0, <Sc.Clap key={`t${i}`} i={i} />];
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Knot key="1" />], [at(0, "quay thì") - 5, 0, <Sc.LostCam key="2" />], [at(0, "thuê dựng") - 5, 0, <Sc.Pay key="3" />], [at(0, "tự mở") - 5, 0, <Sc.Editor key="4" />], [at(0, "Có một") - 5, 0, <Sc.Kit key="5" />], [at(0, "bạn gõ") - 5, 0, <Sc.Type key="6" />], [at(0, "Đây là") - 5, 0, <Sc.Six key="7" />],
    T(0), [at(1, "ví dụ") - 5, 0, <Sc.Earth key="8" />],
    T(1), [at(2, "có kịch") - 5, 0, <Sc.Stick key="9" />], [at(2, "Hai kiểu") - 5, 0, <Sc.Pottery key="10" />],
    T(2), [at(3, "các bậc") - 5, 0, <Sc.Mono key="11" />],
    T(3), [at(4, "đường đi") - 5, 0, <Sc.Map3D key="12" />], [at(4, "Thành phố") - 5, 0, <Sc.Model key="13" />],
    T(4), [at(5, "một chiếc") - 5, 0, <Sc.Explode key="14" />], [at(5, "Hiện mẫu") - 5, 0, <Sc.OnlyPhone key="15" />],
    T(5), [l1, 1, <Sc.Chart key="16" />], [d1, 2, <Sc.RealData key="17" />],
    [l2, 3, <Sc.Setup key="18" />], [d2, 4, <Sc.Berg key="19" />],
    [at(8, "Nhớ 3") - 6, 4, <Sc.Three key="20" />], [at(8, "4 kiểu") - 5, 4, <Sc.Mute key="21" />], [at(8, "Giọng đọc") - 5, 4, <Sc.English key="22" />], [at(8, "làm tiếng") - 5, 4, <Sc.Vietnam key="23" />], [at(8, "Và bộ") - 5, 4, <Sc.Cost key="24" />],
    [l3, 5, <KeysCTA key="25" hits={Sc.keyHits()} title="6 kiểu hoạt hình" icon={<div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />} toasts={["Đã lưu video", "Đang theo dõi", "Bạn thích kiểu nào nhất?", "Đã gửi cho bạn bè"]} />],
  ];
  return { slots, acts, shots, intro: at(0, "đáng thử.") + 4, outro: l3 - 9, recap: l3 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from)), many = (t: number[], n: string, v: number) => t.map((x): Sfx => [x, n, v]), seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d), six = [0, 1, 2, 3, 4, 5];
  return [
    ...many(seq(3, 8, 9), "tick", 0.28), [at(0, "một ý") - 2, "pop", 0.5], [Sc.jamAt(), "thud", 0.7], [Sc.jamAt() + 1, "alert", 0.35], ...many(seq(at(0, "quay thì"), 4, 6), "pop", 0.35), ...many(Sc.coinHits(), "ding", 0.25), [at(0, "tốn tiền,") - 2, "thud", 0.6], ...many(seq(at(0, "nhìn cái"), 6, 6), "tick", 0.3), [Sc.offAt(), "powerdown", 0.7], [at(0, "Có một") + 7, "thud", 0.7], [at(0, "mã nguồn") - 2, "pop", 0.45], [Sc.boxAt(), "sparkle", 0.6], ...many(seq(Sc.boxAt() + 4, 6, 4), "pop", 0.35), ...many(seq(at(0, "bạn gõ"), 9, 4), "tick", 0.38), [Sc.riseAt(), "whoosh", 0.5], [at(0, "video dọc") + 11, "ding", 0.5], [Sc.sixAt(), "pop", 0.6], [Sc.sixAt() + 2, "sparkle", 0.4], ...many(seq(intro, 6, 5), "tick", 0.3),
    ...many(six.map(Sc.clapAt), "snap", 1), ...many(six.map(Sc.clapAt), "thud", 0.35), ...many(six.map(Sc.nameAt), "pop", 0.5),
    [Sc.stopAt(), "thud", 0.9], [Sc.stopAt() + 2, "whoosh", 0.6], [Sc.stopAt(), "powerdown", 0.35],
    ...many(Sc.stickHits().slice(0, 3), "pop", 0.55), [Sc.stickHits()[3], "thud", 0.9], [Sc.stickHits()[3], "ignite", 0.45], ...many(Sc.lapHits(), "snap", 0.5), [Sc.lapHits()[2] + 8, "sparkle", 0.5],
    ...many(seq(at(3, "các bậc") + 2, 5, 5), "tick", 0.35), ...many(Sc.hopHits(), "ding", 0.38),
    ...many(seq(at(4, "đường đi"), 7, 6), "tick", 0.3), [Sc.pinAt(), "thud", 0.75], [Sc.pinAt() + 3, "ding", 0.45], [Sc.fakeAt(), "pop", 0.5], [Sc.notAt(), "alert", 0.45],
    [Sc.burstAt(), "ignite", 0.55], ...many(Sc.partHits(), "snap", 0.4), [Sc.onlyAt(), "pop", 0.5], ...many([Sc.onlyAt() + 5, Sc.onlyAt() + 9], "chain", 0.4),
    ...many(seq(at(6, "chạy cùng"), 13, 6), "tick", 0.32), [at(6, "tăng dần.") + 7, "sparkle", 0.6], [Sc.realAt(), "thud", 0.85], [Sc.realAt() + 8, "ding", 0.5],
    ...many(Sc.setHits(), "snap", 0.5), ...many(seq(Sc.setHits()[4] + 3, 5, 4), "tick", 0.3), [Sc.setHits()[5] + 17, "ding", 0.45], ...many(Sc.moreHits(), "pop", 0.45),
    ...many(Sc.threeHits(), "thud", 0.75), [Sc.muteAt(), "powerdown", 0.75], [Sc.muteAt() + 1, "alert", 0.4], [Sc.enAt(), "pop", 0.6], [Sc.tapeAt(), "snap", 0.8], [Sc.fixAt(), "ding", 0.55], [at(8, "miễn phí, nhưng") - 1, "pop", 0.5], [Sc.planAt(), "ding", 0.5], ...many(seq(at(8, "nhưng Claude"), 6, 6), "tick", 0.35),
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
            {i === 4 && <PixelRing at={Sc.threeHits()[2]} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />6 kiểu hoạt hình với Claude</HookLabel>}
            {cur[2]}
            {i === end ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="kiểu" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const SauHoatHinh: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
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
      <Audio src={staticFile("6-hoat-hinh/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
