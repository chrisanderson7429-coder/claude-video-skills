import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { FREETOOLS_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "5 công cụ mã nguồn mở thay phần mềm trả phí". Giọng: public/freetools/voice.mp3 (tăng tốc 1.1x, đã căn chữ bằng Whisper).
export const FT_WORDS = wordsJson as Word[];
const FT_LOUD = loudJson as number[];
const TAIL = 45;
export const FT_DURATION = Math.round((FT_WORDS[FT_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Hôm nay"],
  ["Bạn có", "Chỉ cần", "Không cần"],
  ["bản thay thế", "Ghi chú,", "Dữ liệu không"],
  ["lựa chọn", "mọi thiết bị:", "Gửi file"],
  ["thay thế", "Quay màn hình", "Chất lượng"],
  ["Bạn chỉ cần", "Có sẵn"],
  [],
  ["Bình luận", "chia sẻ"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "miễn phí", SFX.switch, 0.35), c(0, "y hệt?", SFX.click, 0.4), c(0, "năm công cụ", SFX.ding, 0.25), c(0, "trả phí đắt đỏ.", SFX.switch, 0.3),
    c(1, "bị mờ", SFX.switch, 0.3), c(1, "kéo ảnh", SFX.click, 0.5), c(1, "làm nét", SFX.ding, 0.25), c(1, "gói tháng,", SFX.switch, 0.3), c(1, "người lạ.", SFX.switch, 0.3),
    c(2, "miễn phí", SFX.ding, 0.25), c(2, "cơ sở"), c(2, "dự án,"), c(2, "tài liệu,"), c(2, "không mất", SFX.switch, 0.3),
    c(3, "miễn phí", SFX.ding, 0.25), c(3, "Windows,"), c(3, "Mac,"), c(3, "Linux,"), c(3, "Android"), c(3, "iOS."), c(3, "tức thì,", SFX.ding, 0.2), c(3, "internet,", SFX.switch, 0.3), c(3, "đám mây,", SFX.switch, 0.3),
    c(4, "chín mươi", SFX.switch, 0.35), c(4, "zoom"), c(4, "khung camera"), c(4, "timeline"), c(4, "chuyên nghiệp", SFX.ding, 0.25), c(4, "mỗi năm.", SFX.switch, 0.3),
    c(5, "câu lệnh,"), c(5, "tạo ra", SFX.ding, 0.25), c(5, "Reels"), c(5, "TikTok."), c(5, "giọng đọc,"), c(5, "phụ đề,"),
    c(6, "năm công cụ,", SFX.ding, 0.25), c(6, "GitHub.", SFX.switch, 0.35),
    c(7, "follow kênh", SFX.click, 0.5, 14), c(7, "follow kênh", SFX.ding, 0.3, 16), c(7, "đầu tiên,", SFX.ding, 0.25), c(7, "trả tiền", SFX.switch, 0.3, 8),
  ];
};

export const FreeToolsVideo: React.FC = () => {
  setTimeline(FT_WORDS, FT_LOUD);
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
      <Audio src={staticFile("freetools/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
