import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { RIVAL3_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "Để Claude tự soi đối thủ mỗi sáng". Giọng: public/rival3/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const RV_WORDS = wordsJson as Word[];
const RV_LOUD = loudJson as number[];
const TAIL = 45;
export const RV_DURATION = Math.round((RV_WORDS[RV_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Bạn có"],
  ["Đây là"],
  ["danh sách"],
  ["hẹn giờ", "Nội dung", "Tìm những", "Ghi lại", "Cuối cùng"],
  ["bạn chỉ"],
  ["gom lại", "để biết"],
  ["Bạn đang", "Follow", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.25 },
    c(0, "lướt Facebook?", SFX.switch, 0.35, -8), c(0, "Claude,", SFX.ding, 0.25), c(0, "3 bước.", SFX.switch, 0.4),
    c(1, "tự mở", SFX.click, 0.4), c(1, "trình duyệt", SFX.click, 0.25), c(1, "thay cho", SFX.ding, 0.25),
    c(2, "20", SFX.ding, 0.3),
    c(3, "7 giờ", SFX.ding, 0.3), c(3, "mỗi ngày.", SFX.click, 0.3), c(3, "mở từng", SFX.click, 0.3), c(3, "gấp 3", SFX.switch, 0.45),
    c(3, "câu hook", SFX.click, 0.3), c(3, "hút người", SFX.click, 0.3), c(3, "bản tóm", SFX.ding, 0.3),
    c(4, "xong.", SFX.ding, 0.35), c(4, "đi từng", SFX.click, 0.25), c(4, "bạn chỉ", SFX.ding, 0.25, 4),
    c(5, "Mỗi tuần,", SFX.click, 0.3), c(5, "video thắng,", SFX.ding, 0.25), c(5, "đang lên,", SFX.switch, 0.3), c(5, "kịp làm.", SFX.switch, 0.4, -4),
    c(6, "lưu video", SFX.click, 0.5, 4), c(6, "lưu video", SFX.ding, 0.3, 6), c(6, "mình biết.", SFX.ding, 0.25),
    c(6, "Follow", SFX.click, 0.5, 11), c(6, "Follow", SFX.ding, 0.3, 13), c(6, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const Rival3Video: React.FC = () => {
  setTimeline(RV_WORDS, RV_LOUD);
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
      <Audio src={staticFile("rival3/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
