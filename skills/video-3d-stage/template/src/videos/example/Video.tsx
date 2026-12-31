import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useDelayRender } from "remotion";
import { Audio } from "@remotion/media";
import { fontsReady, Mode, P, PaletteId, setPalette, setSkin, Skin, T } from "../../theme";
import { at, paraEnd, setTimeline, Word } from "../../lib";
import { Backdrop } from "../../components/Backdrop";
import { Headline } from "../../components/Headline";
import { FLY, HookLabel, SlotDef, Slots } from "../../components/Slots";
import { PixelRing, PixelWipe, WIPE } from "../../components/Pixel";
import { BREAKS, HERO, KEEP } from "./script";
import * as Sc from "./Scenes";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

/** Đặt true sau khi có public/<ten>/voice.mp3 và đã chạy nap-giong.ps1. */
export const HAS_VOICE = false;
const TAIL = 75; // giữ khung kêu gọi thêm 2,5 giây
const load = () => setTimeline(wordsJson as Word[], loudJson as number[]);
load();
export const DURATION = paraEnd(5) + TAIL;
const OPTS = { keep: KEEP, breaks: BREAKS, hero: HERO };

/** Dòng thời gian: tất cả là frame tuyệt đối, lấy theo lời đọc. */
const plan = () => {
  const c2 = at(2, "Để trả lời") - 5, c3 = at(2, "Nó đọc") - 5, c4 = at(3, "Để viết") - 5;
  const light1 = at(3, "Nó tự gõ,") - 8, dark2 = at(4, "Còn với") - 7, run = Sc.runStart(), light2 = at(5, "Bình luận") - 9;
  const slots: SlotDef[] = [
    { icon: Sc.IconBrain, focus: c2, fly: Sc.craneLand() + 8, from: [540, 760] },
    { icon: Sc.IconHand, focus: c4, fly: at(3, "Đôi Tay.") + 9, from: [640, 800] },
    { icon: Sc.IconEye, focus: run, fly: at(4, "Mắt Soi.") + 4, from: [540, 900] },
  ];
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: light1 }, { mode: "dark", from: dark2 }, { mode: "light", from: light2, cx: 260, cy: 1200 }];
  // [frame bắt đầu, màn, cảnh]
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Hook key="1" />], [c2, 0, <Sc.Install1 key="2" />], [c3, 0, <Sc.Demo1 key="3" />], [c4, 0, <Sc.Install2 key="4" />],
    [light1, 1, <Sc.Demo2 key="5" />],
    [dark2, 2, <Sc.DrawFrame key="6" from={dark2 + 14} />], [run, 2, <Sc.Funnel key="7" />],
    [light2, 3, <Sc.CTA key="8" name="Kênh của bạn" tagline="AI cho người bán hàng" word="LẮP" />],
  ];
  return { slots, acts, shots, intro: at(1, "cần lắp") - 2, outro: light2 - 8 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, intro }: ReturnType<typeof plan>): Sfx[] => [
  [Sc.hookLand - 6, "whoosh", 0.5], [Sc.hookLand, "thud", 0.9], [Sc.hookLand + 2, "ignite", 0.45],
  [at(0, "tự viết bài,"), "pop", 0.5], [at(0, "tự viết bài,") + 2, "pop", 0.4], [at(0, "và tự sửa"), "sparkle", 0.35],
  [at(1, "Bạn chỉ"), "powerdown", 0.5], [at(1, "Bạn chỉ") + 14, "thud", 0.4],
  ...[0, 1, 2].map((i): Sfx => [intro + i * 5, "tick", 0.5]),
  [at(2, "Để trả lời"), "chain", 0.3], [Sc.craneLand(), "thud", 0.9],
  [at(2, "Nó đọc") + 3, "ignite", 0.7], [at(2, "rồi đáp") - 3, "whoosh", 0.4],
  [at(3, "Đôi Tay."), "snap", 0.7], [at(3, "Đôi Tay.") + 5, "snap", 0.6],
  ...Array.from({ length: 11 }, (_, i): Sfx => [at(3, "Nó tự gõ,") + i * 2, "tick", 0.22]),
  [at(3, "tự chọn màu"), "whoosh", 0.4], [at(3, "tự chọn màu") + 6, "snap", 0.4], [at(3, "rồi lên lịch"), "sparkle", 0.3],
  [at(4, "Nó tìm") - 4, "whoosh", 0.45], [at(4, "Nó tìm") + 9, "alert", 0.4],
  [Sc.runFix(), "thud", 0.8], [Sc.runFix() + 16, "ding", 0.4],
  [at(5, "“LẮP”") + 22, "pop", 0.6], [at(5, "“LẮP”") + 44, "ding", 0.55],
  ...slots.flatMap((s): Sfx[] => [[s.fly, "pop", 0.45], [s.fly + FLY, "snap", 0.5], [s.fly + FLY + 4, "ding", 0.35]]),
  ...acts.slice(1).map((a): Sfx => [a.from - 1, "pixel", 0.5]),
];

const Visual: React.FC = () => {
  const f = useCurrentFrame();
  const p = useMemo(plan, []);
  const last = p.acts.reduce((n, a, i) => (f >= a.from ? i : n), 0);
  return (
    <>
      {p.acts.map((a, i) => {
        // chỉ vẽ màn hiện tại, và màn trước trong lúc đang chuyển
        if (i > last || (i < last && f > p.acts[i + 1].from + WIPE + 1)) return null;
        const mine = p.shots.filter((s) => s[1] === i), cur = mine.filter((s) => f >= s[0]).slice(-1)[0] ?? mine[0];
        const body = (
          <>
            <Backdrop mode={a.mode} />
            {i === 2 && <PixelRing at={Sc.runFix() + 1} color="#33C75A" />}
            {i === 0 && <HookLabel mode="dark" until={at(1, "Bạn chỉ") + 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />3 món AI cho cửa hàng</HookLabel>}
            {cur[2]}
            <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="đã lắp" />
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const ExampleVideo: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
  setPalette(palette);
  setSkin(skin);
  load(); // nhiều video chung dự án: mỗi video nạp lại mốc của mình
  // chờ font: chữ được đo và vẽ vào texture 3D nên phải có font trước
  const [ready, setReady] = useState(false);
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Nạp font"));
  useEffect(() => { fontsReady().then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(handle); }, [ready, handle, continueRender]);
  const sfx = useMemo(() => buildSfx(plan()), []);
  return (
    <AbsoluteFill style={{ backgroundColor: T.dark.bg }}>
      {ready && <Visual />}
      {HAS_VOICE && <Audio src={staticFile("example/voice.mp3")} />}
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * (HAS_VOICE ? 0.55 : 0.9)} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
