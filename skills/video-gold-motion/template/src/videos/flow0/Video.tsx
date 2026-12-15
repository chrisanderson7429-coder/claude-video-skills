import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K, setCalm } from "../../components/motion/kit";
import { FLOW0_SCENES as SCENES, Stepper, stepFrames } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "Quy trình dựng video 0 đồng với Claude (roadmap)". Giọng: public/flow0/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const F0_WORDS = wordsJson as Word[];
const F0_LOUD = loudJson as number[];
const TAIL = 45;
export const F0_DURATION = Math.round((F0_WORDS[F0_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Bạn có", "mà không"],
  [],
  ["rồi gõ", "Nó tự"],
  ["Nó sẽ", "gồm"],
  ["Muốn đổi", "Sẽ không"],
  ["ví dụ"],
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
    c(0, "từng bước", SFX.switch, 0.3), c(0, "footage"), c(0, "reel mẫu"), c(0, "phần mềm", SFX.switch, 0.3, 4), c(0, "đồng nào.", SFX.ding, 0.25),
    c(1, "hướng dẫn", SFX.click), c(1, "0 đồng.", SFX.ding, 0.3),
    c(2, "Bước 1,", SFX.ding, 0.25), c(2, "Claude Code"), c(2, "Codex,"), c(2, "Blotato.", SFX.ding, 0.2), c(2, "miễn phí,"), c(2, "mã nguồn"), c(2, "máy tính"),
    c(3, "Bước 2,", SFX.ding, 0.25), c(3, "clip quay"), c(3, "link"), c(3, "màu phim,"), c(3, "phông chữ,"), c(3, "kiểu phụ"), c(3, "nhịp dựng."),
    c(4, "Bước 3,", SFX.ding, 0.25), c(4, "gõ yêu", SFX.click, 0.3, 14), c(4, "tạo video.", SFX.switch, 0.4),
    c(5, "Bước 4,", SFX.ding, 0.25), c(5, "từng khung", SFX.click), c(5, "khuôn mặt", SFX.switch, 0.3, -4),
    c(6, "sẵn sàng.", SFX.ding, 0.35), c(6, "toàn bộ", SFX.switch, 0.25),
    c(7, "Bình luận"), c(7, "nhé.", SFX.ding, 0.25), c(7, "Follow", SFX.click, 0.5, 11), c(7, "Follow", SFX.ding, 0.3, 13), c(7, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const Flow0Video: React.FC = () => {
  setTimeline(F0_WORDS, F0_LOUD);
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
      {/* Thanh lộ trình chạy liên tục qua bước 1 → 4 */}
      <Stepper stepAt={stepFrames()} doneAt={phraseFrame(6, "Vậy là")} fadeOut={phraseFrame(6, "toàn bộ") - 10} />
      <DarkCaptions />
      <BgMusic />
      <Audio src={staticFile("flow0/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
