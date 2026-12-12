import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K, setCalm } from "../../components/motion/kit";
import { MOTION5_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "5 repo GitHub biến Claude thành motion designer". Giọng: public/motion5/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const MR_WORDS = wordsJson as Word[];
const MR_LOUD = loudJson as number[];
const TAIL = 45;
export const MR_DURATION = Math.round((MR_WORDS[MR_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["biến Claude"],
  ["Nó giúp", "viết hoàn"],
  ["Bạn thấy", "rồi liên"],
  ["Vì vậy", "Nó chỉnh", "để kết"],
  ["Công cụ", "mỗi cú"],
  ["Nó tạo"],
  [],
  ["Follow", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.25 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.16 }))),
    { at: 2, src: SFX.ding, vol: 0.25 },
    c(0, "5 repo", SFX.click, 0.3, 4), c(0, "miễn phí", SFX.ding, 0.2), c(0, "motion designer", SFX.switch, 0.3),
    c(1, "trailer,", SFX.ding, 0.25), c(1, "nhiều phong", SFX.click, 0.3),
    c(2, "từng khung", SFX.click, 0.3), c(2, "giống hệt", SFX.switch, 0.35, 2),
    c(3, "cứng và", SFX.switch, 0.35), c(3, "nhịp chuyển", SFX.click, 0.3), c(3, "designer thật", SFX.ding, 0.25),
    c(4, "từng nhịp,", SFX.ding, 0.25), c(4, "khớp hoàn", SFX.ding, 0.25),
    c(5, "phần nghìn", SFX.click, 0.3), c(5, "đúng lúc.", SFX.ding, 0.25),
    c(6, "Claude", SFX.click, 0.3), c(6, "hoàn chỉnh", SFX.ding, 0.3),
    c(7, "Bình luận"), c(7, "nhé.", SFX.ding, 0.25), c(7, "Follow", SFX.click, 0.5, 11), c(7, "Follow", SFX.ding, 0.3, 13), c(7, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const MotionReposVideo: React.FC = () => {
  setTimeline(MR_WORDS, MR_LOUD);
  setCalm(true); // chống nhấp nháy: không chớp sáng ở chuyển cảnh, rung mượt, không glitch
  const sfx = useMemo(buildSfx, []);
  return (
    <AbsoluteFill style={{ backgroundColor: K.bg }}>
      <DarkBg />
      {SCENES.map((Scene, p) => {
        const from = sceneStart(p);
        const to = p + 1 < SCENES.length ? sceneStart(p + 1) : paraEnd(p) + TAIL;
        return (
          <Sequence key={p} from={from} durationInFrames={to - from + OVERLAP} name={`Đoạn ${p + 1}`}>
            <Scene end={to - from} />
          </Sequence>
        );
      })}
      <DarkCaptions />
      <BgMusic />
      <Audio src={staticFile("motion5/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
