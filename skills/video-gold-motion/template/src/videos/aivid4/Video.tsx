import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K, setCalm } from "../../components/motion/kit";
import { AIVID4_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "4 repo giúp video AI không bị cứng". Giọng: public/aivid4/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const AV_WORDS = wordsJson as Word[];
const AV_LOUD = loudJson as number[];
const TAIL = 45;
export const AV_DURATION = Math.round((AV_WORDS[AV_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Slide cứng", "nhìn qua"],
  ["giúp video", "Điểm hay"],
  ["Bạn chỉ", "đầy đủ"],
  ["Repo này", "máy quay", "Thay vì"],
  ["Nó cho"],
  ["Đây là", "Nó tạo", "từ tranh"],
  [],
  ["Follow", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.3, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.25 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.15 }))),
    { at: 2, src: SFX.ding, vol: 0.2 },
    c(0, "na ná", SFX.switch, 0.4), c(0, "cứng đơ,"), c(0, "đơn điệu,"), c(0, "lướt qua", SFX.switch, 0.35),
    c(1, "4 repo", SFX.ding, 0.25), c(1, "làm ẩu.", SFX.switch, 0.3), c(1, "Claude Code,", SFX.click), c(1, "bắt đầu", SFX.ding, 0.25),
    c(2, "chủ đề,", SFX.click), c(2, "kịch bản,"), c(2, "lời đọc,"), c(2, "hoạt ảnh"), c(2, "nhạc nền."), c(2, "Rất tiện.", SFX.ding, 0.25),
    c(3, "đồ họa", SFX.click), c(3, "chữ động.", SFX.switch, 0.3), c(3, "editor", SFX.ding, 0.25),
    c(4, "từng nét", SFX.click), c(4, "họa sĩ", SFX.ding, 0.2),
    c(5, "thích nhất.", SFX.ding, 0.25), c(5, "hơn 30", SFX.switch, 0.3), c(5, "Nhật Bản.", SFX.ding, 0.2),
    c(6, "miễn phí.", SFX.switch, 0.4),
    c(7, "Bình luận"), c(7, "nhé.", SFX.ding, 0.25), c(7, "Follow", SFX.click, 0.5, 11), c(7, "Follow", SFX.ding, 0.3, 13), c(7, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const AiVid4Video: React.FC = () => {
  setTimeline(AV_WORDS, AV_LOUD);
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
      <Audio src={staticFile("aivid4/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
