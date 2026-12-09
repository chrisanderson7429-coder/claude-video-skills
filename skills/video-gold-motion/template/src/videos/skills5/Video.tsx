import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { SKILLS5_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "5 skill Claude miễn phí đáng cài nhất". Giọng: public/skills5/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const S5_WORDS = wordsJson as Word[];
const S5_LOUD = loudJson as number[];
const TAIL = 45;
export const S5_DURATION = Math.round((S5_WORDS[S5_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["nhưng", "Mình chọn"],
  ["Nó giúp", "thay vì"],
  ["Bộ skill", "giao diện", "Nhớ lưu"],
  ["Nó dựa", "rồi chỉnh"],
  ["với 99", "Bạn có", "tạo video"],
  ["Corey", "Từ viết"],
  [],
  ["Đừng quên", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "hàng nghìn", SFX.switch, 0.35), c(0, "cần cái", SFX.click, 0.45), c(0, "5 skill", SFX.ding, 0.25), c(0, "miễn phí.", SFX.switch, 0.45),
    c(1, "quy trình", SFX.click, 0.3), c(1, "kỹ sư", SFX.ding, 0.25), c(1, "sửa lỗi", SFX.switch, 0.4),
    c(2, "bài nói", SFX.click, 0.3), c(2, "mượt mà", SFX.switch, 0.3), c(2, "tự nhiên", SFX.click, 0.4, 10), c(2, "lưu video", SFX.click, 0.5, 4), c(2, "lưu video", SFX.ding, 0.3, 6),
    c(3, "Wikipedia,", SFX.ding, 0.25), c(3, "ChatGPT,", SFX.switch, 0.3), c(3, "đọc lên", SFX.ding, 0.3),
    c(4, "99", SFX.switch, 0.35), c(4, "Claude", SFX.click, 0.3), c(4, "chủ đề", SFX.click, 0.3), c(4, "bằng code.", SFX.ding, 0.25),
    c(5, "Corey", SFX.switch, 0.3), c(5, "quảng cáo,"), c(5, "ads"), c(5, "email"), c(5, "có sẵn.", SFX.ding, 0.3),
    c(6, "5 skill", SFX.click, 0.3), c(6, "Claude", SFX.switch, 0.3), c(6, "khác hẳn", SFX.ding, 0.35),
    c(7, "Bình luận"), c(7, "số thứ", SFX.ding, 0.25), c(7, "follow", SFX.click, 0.5, 10), c(7, "follow", SFX.ding, 0.3, 12), c(7, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const SkillsFiveVideo: React.FC = () => {
  setTimeline(S5_WORDS, S5_LOUD);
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
      <Audio src={staticFile("skills5/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
