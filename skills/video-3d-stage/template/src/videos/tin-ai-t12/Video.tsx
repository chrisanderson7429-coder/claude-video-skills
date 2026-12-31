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

const TAIL = 70;
const load = () => setTimeline(wordsJson as Word[], loudJson as number[]);
load();
export const DURATION = paraEnd(7) + TAIL;
const OPTS = { keep: KEEP, breaks: BREAKS, hero: HERO };

const plan = () => {
  const focus = [at(1, "Đầu tiên,"), at(2, "Thứ 2,"), at(3, "Thứ 3,"), at(4, "Thứ 4,"), at(5, "Thứ 5,"), at(6, "Cuối cùng,")].map((t) => t - 5);
  const fly = [at(1, "2.5,") + 4, at(2, "3,") + 4, at(3, "góp máy") + 6, at(4, "Pillowfort,") + 2, at(5, "Sculta,") + 6, at(6, "Qwen4-35B-A3B,") + 22];
  const slots: SlotDef[] = Sc.ITEMS.map((it, i) => ({ icon: it.icon, focus: focus[i], fly: fly[i], from: [540, 800] }));
  const l1 = at(1, "Cần tiếng") - 8, d1 = focus[1] - 2, l2 = at(4, "bạn tả") - 8, d2 = at(4, "AI dựng") - 7, l3 = at(5, "Nó chỉ") - 8, d3 = focus[5] - 2, l4 = at(7, "Lưu video") - 12;
  const acts: { mode: Mode; from: number; cy?: number; cx?: number }[] = [{ mode: "dark", from: 0 }, { mode: "light", from: l1 }, { mode: "dark", from: d1 }, { mode: "light", from: l2, cx: 300, cy: 1200 }, { mode: "dark", from: d2, cx: 780, cy: 700 }, { mode: "light", from: l3 }, { mode: "dark", from: d3 }, { mode: "light", from: l4, cy: 1250 }];
  const home0 = at(0, "và có cái") - 4, home2 = at(2, "Bản nhỏ") - 6, home6 = at(6, "máy đủ") - 5;
  const shots: [number, number, React.ReactNode][] = [
    [0, 0, <Sc.Hook key="1" />], [at(0, "Bận đi") - 4, 0, <Sc.Busy key="2" />], [at(0, "rồi cứ sợ") - 5, 0, <Sc.Behind key="3" />], [at(0, "Nên mình") - 5, 0, <Sc.Filter key="4" />], [at(0, "phần lớn") - 4, 0, <Sc.Free key="5" />],
    [home0, 0, <Sc.Home key="6" from={home0} plug={at(0, "ngay trên")} title="Máy tính ở nhà" rows={["AI", "chạy ngay tại nhà"]} />],
    [focus[0], 0, <Sc.MicDrop key="7" />], [at(1, "chuyển giọng") - 5, 0, <Sc.SoundToText key="8" />], [l1, 1, <Sc.TryIt key="9" />],
    [d1, 2, <Sc.Visor key="10" />], [at(2, "AI nhìn") - 5, 2, <Sc.Room key="11" />],
    [home2, 2, <Sc.Home key="12" i={1} from={home2} plug={at(2, "chạy trên") - 2} title="Molmo 3 trên máy cá nhân" rows={["Molmo 3", "bản nhỏ 4B"]} toast="Nên có card đồ hoạ 16 GB" />],
    [focus[2], 2, <Sc.Crowd key="13" />], [at(3, "Ý tưởng") - 5, 2, <Sc.Small key="14" />], [focus[3], 2, <Sc.Fort key="15" />],
    [l2, 3, <Sc.Sketch key="16" />], [d2, 4, <Sc.Game key="17" />], [at(4, "Đang miễn") - 5, 4, <Sc.Limits key="18" />],
    [focus[4], 4, <Sc.Rename key="19" />], [at(5, "công cụ") - 5, 4, <Sc.Light key="20" />], [at(5, "tự tạo") - 5, 4, <Sc.Build key="21" />], [l3, 5, <Sc.NotBlender key="22" />],
    [d3, 6, <Sc.Unbox key="23" />], [at(6, "mô hình mã") - 5, 6, <Sc.Reads key="24" />], [at(6, "ngữ cảnh") - 5, 6, <Sc.Million key="25" />],
    [home6, 6, <Sc.Home key="26" i={5} from={home6} plug={at(6, "tự chạy")} title="Qwen4 trên máy của bạn" rows={["Qwen4", "tự chạy, không cần thuê"]} />], [at(6, "khỏi trả") - 5, 6, <Sc.NoMeter key="27" />],
    [l4, 7, <Sc.CTA key="28" />],
  ];
  return { slots, acts, shots, intro: at(0, "6 thứ") - 1, outro: l4 - 9, recap: l4 + 16 };
};

type Sfx = [number, string, number];
const buildSfx = ({ slots, acts, shots, intro }: ReturnType<typeof plan>): Sfx[] => {
  const D = Sc.DROPS(), H = Sc.keyHits(), cut = new Set(acts.map((a) => a.from));
  return [
    ...D.map((d, i): Sfx => [d, i === 5 ? "thud" : "pop", i === 5 ? 0.9 : 0.55]), [D[5] - 6, "whoosh", 0.45],
    [at(0, "chẳng ai") - 6, "whoosh", 0.5], [at(0, "tụt lại"), "powerdown", 0.45],
    ...Array.from({ length: 6 }, (_, i): Sfx => [intro + i * 5, "tick", 0.5]),
    [at(0, "phần lớn") + 4, "chain", 0.3], [at(0, "mã nguồn"), "snap", 0.5], [at(0, "ngay trên"), "thud", 0.6], [at(0, "ngay trên") + 3, "sparkle", 0.3],
    [Sc.micLand(), "thud", 0.85], [at(1, "65 ngôn"), "ding", 0.35], [at(1, "thử trước") + 2, "tick", 0.5], [at(1, "thử trước") + 14, "tick", 0.5], [at(1, "thử trước") + 24, "tick", 0.5],
    [Sc.visorLand(), "snap", 0.75], [at(2, "hiểu được"), "sparkle", 0.35], ...[0, 7, 14].map((k): Sfx => [at(2, "như vật") - 3 + k, "pop", 0.45]), ...[0, 6, 12].map((k): Sfx => [at(2, "cách bao") - 4 + k, "tick", 0.5]), [at(2, "chạy trên") - 2, "thud", 0.6],
    ...Array.from({ length: 9 }, (_, i): Sfx => [at(3, "cả cộng") + i * 5, "tick", 0.35]), [at(3, "huấn luyện"), "ignite", 0.35], [at(3, "nhưng mô") + 14, "thud", 0.7],
    ...Array.from({ length: 8 }, (_, i): Sfx => [at(4, "Thứ 4,") - 2 + i * 5, "pop", 0.4]), ...Array.from({ length: 8 }, (_, i): Sfx => [at(4, "bạn tả") + i * 5, "tick", 0.28]),
    [at(4, "AI dựng") + 20, "whoosh", 0.3], [at(4, "3D chơi"), "whoosh", 0.4], [at(4, "AI dựng") + 59, "ding", 0.4], [Sc.gateHit(), "thud", 0.7], [Sc.gateHit() + 5, "alert", 0.35],
    ...Array.from({ length: 6 }, (_, i): Sfx => [at(5, "đổi tên") + 8 + i * 3, "snap", 0.3]), [at(5, "rất nhẹ"), "thud", 0.7], ...Array.from({ length: 4 }, (_, i): Sfx => [at(5, "tự tạo") + 14 + i * 9, "pop", 0.4]), [at(5, "tự tạo") + 50, "sparkle", 0.35],
    [at(5, "phần dựng") + 4, "ding", 0.35], [at(6, "Cuối cùng,") + 8, "thud", 0.7], [Sc.openAt(), "ignite", 0.5], [Sc.openAt() + 3, "sparkle", 0.4],
    ...["chữ,", "ảnh và", "video,"].map((w): Sfx => [at(6, w) - 2, "pop", 0.45]), [at(6, "triệu") + 6, "ding", 0.45], [at(6, "tự chạy"), "thud", 0.6], [Sc.meterHit(), "thud", 0.8], [Sc.meterHit() + 3, "ding", 0.4],
    ...H.flatMap((h): Sfx[] => [[h, "snap", 0.7], [h + 3, "ding", 0.3]]),
    ...slots.flatMap((s): Sfx[] => [[s.fly, "pop", 0.4], [s.fly + FLY, "snap", 0.45], [s.fly + FLY + 4, "ding", 0.3]]),
    ...acts.slice(1).map((a): Sfx => [a.from - 1, "pixel", 0.45]),
    ...shots.slice(1).filter((s) => !cut.has(s[0])).map((s): Sfx => [s[0] - 3, "whoosh", 0.22]),
  ];
};

const Visual: React.FC = () => {
  const f = useCurrentFrame();
  const p = useMemo(plan, []);
  const last = p.acts.reduce((n, a, i) => (f >= a.from ? i : n), 0);
  return (
    <>
      {p.acts.map((a, i) => {
        if (i > last || (i < last && f > p.acts[i + 1].from + WIPE + 1)) return null;
        const mine = p.shots.filter((s) => s[1] === i), cur = mine.filter((s) => f >= s[0]).slice(-1)[0] ?? mine[0];
        const body = (
          <>
            <Backdrop mode={a.mode} />
            {i === 6 && <PixelRing at={Sc.meterHit() + 1} color={P.hero} />}
            {i === 0 && <HookLabel mode="dark" until={p.intro - 4}><div style={{ width: 46, height: 46, borderRadius: 14, background: P.hero }} />6 tin AI đầu tháng 12</HookLabel>}
            {cur[2]}
            {i === 7 ? <Sc.Recap from={p.recap} /> : <Slots mode={a.mode} slots={p.slots} intro={p.intro} outro={p.outro} unit="món" />}
            <Headline mode={a.mode} opts={OPTS} />
          </>
        );
        return i === 0 ? <AbsoluteFill key={i}>{body}</AbsoluteFill> : <PixelWipe key={i} at={a.from} cx={a.cx} cy={a.cy}>{body}</PixelWipe>;
      })}
    </>
  );
};

export const TinAiT12: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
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
      <Audio src={staticFile("tin-ai-t12/voice.mp3")} />
      {sfx.map(([t, name, v], k) => (
        <Sequence key={k} from={Math.max(0, Math.round(t))} durationInFrames={60} name={`sfx ${name}`}><Audio src={staticFile(`sfx/${name}.mp3`)} volume={v * 0.5} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
