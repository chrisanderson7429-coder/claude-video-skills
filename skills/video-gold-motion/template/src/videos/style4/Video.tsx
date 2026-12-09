import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { STYLE4_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "4 cách để video làm bằng Claude có chất riêng". Giọng: public/style4/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const S4W_WORDS = wordsJson as Word[];
const S4W_LOUD = loudJson as number[];
const TAIL = 45;
export const ST4_DURATION = Math.round((S4W_WORDS[S4W_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Đây là"],
  ["Video thực", "nên Claude", "Rough.js", "P5.Brush", "còn Matter.js", "Bạn chỉ"],
  ["Bản nhạc", "Hãy nói"],
  ["Gồm", "Đính kèm"],
  ["với hơn", "Hãy học"],
  ["Follow", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "na ná", SFX.switch, 0.45), c(0, "4 cách", SFX.ding, 0.25), c(0, "chất riêng.", SFX.switch, 0.4),
    c(1, "chỉ là", SFX.ding, 0.25), c(1, "mọi thư", SFX.ding, 0.2), c(1, "vẽ tay,", SFX.click, 0.3), c(1, "màu nước,", SFX.click, 0.3), c(1, "vật lý", SFX.click, 0.3),
    c(1, "link GitHub", SFX.click, 0.35), c(1, "bảo nó", SFX.click, 0.3), c(1, "đổi gì.", SFX.ding, 0.3),
    c(2, "nhịp và", SFX.click, 0.3), c(2, "cảm xúc", SFX.click, 0.3), c(2, "nhiều hơn", SFX.switch, 0.3), c(2, "rơi đúng", SFX.switch, 0.4, 4), c(2, "nhịp nào.", SFX.ding, 0.25),
    c(3, "màu sắc,"), c(3, "phông chữ"), c(3, "chuyển động.", SFX.switch, 0.3), c(3, "tham chiếu", SFX.ding, 0.3),
    c(4, "400", SFX.switch, 0.35), c(4, "câu lệnh", SFX.click, 0.3), c(4, "dựng cấu", SFX.ding, 0.25), c(4, "đừng sao", SFX.switch, 0.4),
    c(5, "Bình luận"), c(5, "nhé.", SFX.ding, 0.25), c(5, "Follow", SFX.click, 0.5, 11), c(5, "Follow", SFX.ding, 0.3, 13), c(5, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const Style4Video: React.FC = () => {
  setTimeline(S4W_WORDS, S4W_LOUD);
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
      <Audio src={staticFile("style4/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
