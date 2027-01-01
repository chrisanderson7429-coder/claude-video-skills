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
  const focus = [at(1, "Đầu tiên"), at(2, "Thứ 2"), at(3, "Thứ 3"), at(4, "Cuối cùng")].map((t) => t - 5);
  const fly = [at(1, "Prompt") + 20, at(2, "Stop") + 14, at(3, "Calendar,") + 16, at(4, "Last30Days.") + 16];
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: focus[i], fly: fly[i], from: [540, 800] }));
  const l1 = at(1, "rồi mới") - 7, d1 = focus[1] - 2, l2 = at(5, "Về cách") - 8, d2 = at(5, "Last30Days thì") - 7, l3 = at(7, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 780, cy: 700 }, { mode: "dark", from: d2 }, { mode: "light", from: l3, cy: 1250 }];
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Typing key="1" />], [at(0, "nhận về") - 5, 0, <Sc.Scroll key="2" />], [at(0, "đọc phát") - 5, 0, <Sc.Alarm key="3" />], [at(0, "thế là") - 5, 0, <Sc.Rub key="4" />], [at(0, "rồi tự") - 5, 0, <Sc.Chill key="5" />], [at(0, "Nhiều khi") - 5, 0, <Sc.Bare key="6" />], [at(0, "Có 3") - 5, 0, <Sc.Bare key="7" full />],
    [focus[0], 0, <Sc.Master key="8" />], [at(1, "Bạn nhờ") - 5, 0, <Sc.HalfShop key="9" />], [at(1, "Thiếu thông") - 5, 0, <Sc.Ask3 key="10" />], [l1, 1, <Sc.FullPrompt key="11" />],
    [d1, 2, <Sc.Barber key="12" />], [at(2, "chuyên soát") - 5, 2, <Sc.Cutting key="13" />], [at(2, "Có điều") - 5, 2, <Sc.OwnList key="14" />],
    [focus[2], 2, <Sc.Connect key="15" />], [at(3, "Nó đọc") - 5, 2, <Sc.Organize key="16" />], [at(3, "rồi soạn") - 4, 2, <Sc.Invite key="17" />], [at(3, "Mặc định") - 5, 2, <Sc.AskSend key="18" />], [at(3, "và phần") - 5, 2, <Sc.AutoOff key="19" />],
    [focus[3], 2, <Sc.Thirty key="20" />], [at(4, "nó lục") - 5, 2, <Sc.Dig key="21" />], [at(4, "Thêm X") - 5, 2, <Sc.Setup key="22" />],
    [l2, 3, <Sc.Install key="23" />], [d2, 4, <Sc.IntoCode key="24" />], [at(6, "Skill là") - 5, 4, <Sc.ReadIt key="25" />],
    [l3, 5, <KeysCTA key="26" hits={Sc.keyHits()} title="3 skill, 1 kết nối" icon={<div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />} toasts={["Đã lưu video", "Đang theo dõi", "Bạn muốn Claude làm hộ việc gì?", "Đã gửi cho bạn bè"]} />],
  ];
  return { slots, acts, shots, intro: at(0, "vào Claude.") + 2, outro: l3 - 9, recap: l3 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from)), many = (t: number[], n: string, v: number) => t.map((x): Sfx => [x, n, v]), seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d);
  return [
    ...many(Sc.stepHits(), "snap", 0.55), ...many(seq(at(0, "nhận về"), 9, 6), "tick", 0.35), ...many(seq(at(0, "chung chung,") - 2, 3, 5), "pop", 0.4), [Sc.alarmAt(), "alert", 0.6], [Sc.alarmAt(), "thud", 0.5], ...many(seq(at(0, "thế là"), 7, 8), "tick", 0.3), [at(0, "người ta") + 4, "pop", 0.4], [at(0, "chưa trang") - 2, "powerdown", 0.45], ...many(Sc.snapHits(), "snap", 0.75), [Sc.snapHits()[3] + 3, "sparkle", 0.4], ...many(seq(intro, 4, 5), "tick", 0.35),
    [at(1, "Đầu tiên") + 4, "thud", 0.6], [Sc.chefAt(), "pop", 0.6], [Sc.chefAt() + 3, "sparkle", 0.35], ...many(seq(at(1, "Bạn nhờ"), 8, 7), "tick", 0.3), [Sc.shopAt(), "sparkle", 0.55], [Sc.shopAt(), "thud", 0.5], ...many(Sc.askHits(), "pop", 0.55), ...many(Sc.askHits().map((x) => x + 11), "ding", 0.3), ...many(Sc.rowHits(), "tick", 0.45), [Sc.toolAt(), "snap", 0.6], [Sc.toolAt() + 10, "ding", 0.4],
    [at(2, "Thứ 2") + 4, "thud", 0.6], [Sc.slopAt(), "snap", 0.7], ...many(Sc.cutHits(), "snap", 0.8), [Sc.cutHits()[3] + 5, "ding", 0.45], [Sc.enAt(), "thud", 0.7], [at(2, "viết tiếng Việt") - 4, "whoosh", 0.35], ...many(seq(Sc.addAt() + 6, 3, 8), "tick", 0.5),
    ...many(Sc.plugHits(), "snap", 0.8), ...many(Sc.plugHits().map((x) => x + 2), "ignite", 0.3), [at(3, "có sẵn") - 2, "ding", 0.45], [Sc.mailHits()[0], "pop", 0.5], [Sc.mailHits()[1] - 4, "whoosh", 0.35], [Sc.mailHits()[2], "sparkle", 0.5], ...many(seq(at(3, "rồi soạn"), 4, 6), "tick", 0.35), [Sc.sealAt(), "thud", 0.6], [at(3, "trước khi") + 2, "thud", 0.45], [Sc.askSendAt(), "pop", 0.6], [at(3, "hỏi bạn,") + 8, "ding", 0.45], [at(3, "và phần") - 1, "snap", 0.45], [at(3, "đừng bật") - 1, "snap", 0.8], [Sc.offAt(), "alert", 0.35],
    ...many(seq(at(4, "Cuối cùng"), 14, 6), "tick", 0.32), [at(4, "Last30Days.") - 2, "ding", 0.4], ...many(seq(at(4, "người ta") - 2, 4, 7), "pop", 0.35), ...many(Sc.drawHits(), "thud", 0.5), [Sc.sumAt(), "sparkle", 0.5], ...many(seq(at(4, "kèm nguồn.") - 1, 2, 5), "pop", 0.4), [Sc.unlockAt(), "chain", 0.55], [Sc.unlockAt() + 5, "ding", 0.35], [Sc.mostEnAt(), "pop", 0.6],
    ...many(Sc.stepUI(), "snap", 0.55), [Sc.stepUI()[4] + 3, "ding", 0.45], [Sc.slotAt(), "thud", 0.75], [Sc.slotAt() + 2, "ignite", 0.4], [Sc.readAt() - 6, "whoosh", 0.4], ...many(seq(Sc.readAt() + 4, 3, 14), "tick", 0.4), [Sc.okAt(), "ding", 0.55],
    ...H.flatMap((h): Sfx[] => [[h, "snap", 0.7], [h + 3, "ding", 0.3]]),
    ...slots.flatMap((s): Sfx[] => [[s.fly, "pop", 0.35], [s.fly + FLY, "snap", 0.45], [s.fly + FLY + 4, "ding", 0.3]]),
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
            {i === 4 && <PixelRing at={Sc.okAt() + 1} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />3 skill và 1 kết nối cho Claude</HookLabel>}
            {cur[2]}
            {i === end ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="món" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const BaSkill: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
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
      <Audio src={staticFile("3-skill/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
