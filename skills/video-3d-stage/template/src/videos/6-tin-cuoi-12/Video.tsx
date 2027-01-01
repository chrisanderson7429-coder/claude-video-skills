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
  const focus = [at(1, "Đầu tiên,"), at(2, "Thứ 2"), at(3, "Thứ 3"), at(4, "Thứ 4"), at(5, "Thứ 5"), at(6, "Cuối cùng,")].map((t) => t - 5);
  const fly = [at(1, "ZONOS3-Small,") + 14, at(2, "NOCA,") + 10, at(3, "Cinetic") + 20, at(4, "Claude Opus") + 24, at(5, "Reverse") + 30, at(6, "GLM-5.4,") + 12];
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: focus[i], fly: fly[i], from: [540, 800] }));
  const l1 = at(3, "Skill thì") - 7, d1 = focus[3] - 2, l2 = at(5, "rồi viết") - 7, d2 = at(5, "Chỉ nên") - 8, l3 = at(7, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 780, cy: 700 }, { mode: "dark", from: d2 }, { mode: "light", from: l3, cy: 1250 }];
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Hooray key="1" />], [at(0, "hí hửng") - 5, 0, <Sc.Crush key="2" />], [at(0, "hoặc vẫn") - 5, 0, <Sc.Bill key="3" />], [at(0, "Tin AI") - 6, 0, <Sc.Flood key="4" />], [at(0, "Nên đây") - 6, 0, <Sc.SixGifts key="5" />],
    [focus[0], 0, <Sc.Zonos key="6" />], [at(1, "một mô") - 5, 0, <Sc.ThreeJobs key="7" />], [at(1, "Có điều") - 5, 0, <Sc.NeedGpu key="8" />],
    [focus[1], 0, <Sc.Noca key="9" />], [at(2, "một agent") - 5, 0, <Sc.Hands key="10" />], [at(2, "chạy trong") - 5, 0, <Sc.Sandbox key="11" />], [at(2, "Đây là") - 5, 0, <Sc.LabOnly key="12" />],
    [focus[2], 0, <Sc.Cinema key="13" />], [at(3, "giúp") - 3, 0, <Sc.Shoot key="14" />], [l1, 1, <Sc.TaxiMeter key="15" />],
    [d1, 2, <Sc.Opus key="16" />], [at(4, "đứng đầu") - 5, 2, <Sc.Summit key="17" />], [at(4, "Cái này") - 5, 2, <Sc.PayGate key="18" />],
    [focus[4], 2, <Sc.OpenUp key="19" />], [at(5, "đọc các") - 5, 2, <Sc.Listen key="20" />], [l2, 3, <Sc.WriteCode key="21" />], [d2, 4, <Sc.Permit key="22" />],
    [focus[5], 4, <Sc.OpenVault key="23" />], [at(6, "mô hình 754") - 5, 4, <Sc.Params key="24" />], [at(6, "cho một") - 5, 4, <Sc.Loop key="25" />], [at(6, "Tải về") - 5, 4, <Sc.Heavy key="26" />],
    [l3, 5, <KeysCTA key="27" hits={Sc.keyHits()} title="Tin AI cuối tháng 12" icon={<div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />} toasts={["Đã lưu video", "Đang theo dõi", "Bạn muốn thử cái tên nào?", "Đã gửi cho bạn bè"]} />],
  ];
  return { slots, acts, shots, intro: at(0, "phải biết") + 2, outro: l3 - 9, recap: l3 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from)), many = (t: number[], n: string, v: number) => t.map((x): Sfx => [x, n, v]), seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d);
  return [
    [1, "whoosh", 0.35], [Sc.openAt(), "pop", 0.7], [Sc.openAt() + 2, "sparkle", 0.5], ...many(seq(Sc.loadAt(), 5, 5), "tick", 0.35), [Sc.crushAt(), "thud", 1], [Sc.crushAt() + 3, "powerdown", 0.45], [at(0, "không chạy"), "alert", 0.35],
    [Sc.billAt(), "snap", 0.8], [Sc.billAt() + 3, "ding", 0.4], ...many(seq(at(0, "Tin AI"), 13, 8), "pop", 0.28), [Sc.buryAt() + 4, "thud", 0.5], ...many(Sc.sixHits(), "pop", 0.5), [Sc.sixHits()[5] + 10, "sparkle", 0.35], ...many(Sc.tagHits(), "snap", 0.35), ...many(seq(intro, 6, 5), "tick", 0.3),
    [Sc.boxAt(), "thud", 0.75], [at(1, "ZONOS3-Small,") - 2, "ding", 0.4], ...many(Sc.jobHits(), "pop", 0.6), [Sc.jobHits()[2] + 16, "ding", 0.35], [Sc.heavyAt(), "thud", 0.75], [at(1, "máy cá") - 2, "whoosh", 0.35], [Sc.miniAt(), "sparkle", 0.5],
    [Sc.nocaAt(), "ignite", 0.5], ...many(Sc.clickHits(), "snap", 0.7), [Sc.cageAt(), "thud", 0.8], [Sc.cageAt() + 2, "chain", 0.4], [at(2, "thử nghiệm") - 2, "pop", 0.45], [Sc.idAt(), "alert", 0.5], [Sc.idAt(), "thud", 0.5],
    [Sc.curtainAt(), "whoosh", 0.5], [Sc.curtainAt() + 12, "sparkle", 0.45], [at(3, "skill miễn") - 1, "ding", 0.4], ...many(Sc.plugAt(), "snap", 0.6), [Sc.actionAt(), "ignite", 0.45], [at(3, "thì miễn") + 4, "pop", 0.55], [at(3, "còn Claude") - 2, "thud", 0.6], [Sc.meterAt(), "alert", 0.35], ...many(seq(Sc.meterAt() + 8, 4, 8), "ding", 0.35),
    ...many(seq(at(4, "Anthropic") - 4, 7, 5), "tick", 0.35), [Sc.buildAt(), "thud", 0.7], [Sc.buildAt() + 2, "sparkle", 0.55], [Sc.peakAt(), "thud", 0.65], [Sc.peakAt() + 3, "ding", 0.5], [at(4, "Artificial") - 2, "pop", 0.4], [Sc.payAt(), "ding", 0.5], [Sc.payAt() + 4, "chain", 0.4],
    [Sc.swingAt(), "whoosh", 0.45], [Sc.swingAt() + 14, "ignite", 0.4], ...many(Sc.reqHits(), "snap", 0.5), ...many(seq(Sc.codeAt(), 11, 4), "tick", 0.3), [Sc.doneAt(), "ding", 0.45], [Sc.allowAt(), "ding", 0.5], ...many([0, 5, 10].map((d) => Sc.banAt() + d), "thud", 0.55), [Sc.banAt() + 2, "alert", 0.35],
    [Sc.vaultAt(), "chain", 0.55], [Sc.vaultAt() + 14, "sparkle", 0.45], [at(6, "GLM-5.4,") - 2, "pop", 0.55], ...many(seq(at(6, "mô hình 754") + 2, 6, 4), "tick", 0.35), [Sc.bigAt() + 8, "thud", 0.6], ...many(Sc.loopHits(), "pop", 0.6), [at(6, "về miễn") + 4, "ding", 0.4], [Sc.liftAt(), "whoosh", 0.4], [at(6, "hàng trăm") + 12, "thud", 0.95], [at(6, "máy chủ.") - 3, "thud", 0.7],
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
            {i === 4 && <PixelRing at={Sc.banAt() + 1} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />6 tin AI nửa cuối tháng 12</HookLabel>}
            {cur[2]}
            {i === end ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="tin" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const TinCuoi12: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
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
      <Audio src={staticFile("6-tin-cuoi-12/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
