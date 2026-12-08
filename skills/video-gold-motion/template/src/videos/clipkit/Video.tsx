import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { CLIPKIT_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "3 repo làm kênh clip video ngắn". Giọng: public/clipkit/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const CK_WORDS = wordsJson as Word[];
const CK_LOUD = loudJson as number[];
const TAIL = 45;
export const CK_DURATION = Math.round((CK_WORDS[CK_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Khoan"],
  ["Nó tải", "Đây là"],
  ["Nó tìm", "đổi khung"],
  ["lên lịch", "tất cả"],
  ["Bỏ cả", "nhắn cho", "hãy nối", "và ClipsAI", "Xong,"],
  ["Dùng video"],
  ["Follow kênh", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "ngắn?", SFX.click, 0.35), c(0, "Khoan", SFX.switch, 0.45), c(0, "ba kho", SFX.ding, 0.25), c(0, "GitHub.", SFX.ding, 0.2),
    c(1, "YouTube,"), c(1, "Twitch"), c(1, "hàng nghìn", SFX.switch, 0.3), c(1, "vài giây.", SFX.ding, 0.25), c(1, "nguyên liệu", SFX.ding, 0.2),
    c(2, "đáng chú", SFX.switch, 0.3), c(2, "cắt ra,", SFX.click, 0.5), c(2, "chiều dọc", SFX.ding, 0.25),
    c(3, "TikTok,"), c(3, "YouTube Shorts,"), c(3, "Reels"), c(3, "X,"), c(3, "duy nhất.", SFX.ding, 0.25),
    c(4, "thư mục,", SFX.click, 0.4), c(4, "Claude Code"), c(4, "để yt-dlp", SFX.switch, 0.3), c(4, "đưa clip", SFX.switch, 0.3), c(4, "tự động.", SFX.ding, 0.25),
    c(5, "chính bạn,", SFX.ding, 0.2), c(5, "cho phép.", SFX.ding, 0.2), c(5, "xin phép", SFX.switch, 0.35), c(5, "vi phạm", SFX.switch, 0.35), c(5, "bị gỡ.", SFX.switch, 0.4),
    c(6, "Bình luận"), c(6, "Follow kênh", SFX.click, 0.5, 13), c(6, "Follow kênh", SFX.ding, 0.3, 15), c(6, "chia sẻ", SFX.switch, 0.3, 8),
  ];
};

export const ClipKitVideo: React.FC = () => {
  setTimeline(CK_WORDS, CK_LOUD);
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
      <Audio src={staticFile("clipkit/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
