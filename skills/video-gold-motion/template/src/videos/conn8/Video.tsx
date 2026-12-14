import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K, setCalm } from "../../components/motion/kit";
import { CONN8_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "8 connector cho creator". Giọng: public/conn8/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const C8_WORDS = wordsJson as Word[];
const C8_LOUD = loudJson as number[];
const TAIL = 45;
export const C8_DURATION = Math.round((C8_WORDS[C8_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Có 8"],
  ["AI của", "Mình đi"],
  ["Nó cho", "phân tích", "trên YouTube,", "Giống như"],
  ["Nó lấy", "nên AI", "Kết hợp", "phát triển"],
  ["Dựng video", "AI sẽ"],
  ["Nổi tiếng", "nó còn", "giúp Claude"],
  ["Một video", "Bạn chỉ", "rồi vào"],
  ["Nó cho", "quản lý", "Cách lên", "Lại còn"],
  ["cho phép", "Nó kết", "tự động", "Làm sáng"],
  ["Nó tự", "Hay nhất", "Vì AI", "nó làm"],
  ["Follow", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.3, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.25 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.15 }))),
    { at: 2, src: SFX.ding, vol: 0.2 },
    c(0, "đừng chỉ", SFX.switch, 0.35), c(0, "plugin,", SFX.ding, 0.25),
    c(1, "menu bên", SFX.click, 0.45, 14), c(1, "phân tích video,"), c(1, "dựng nội"), c(1, "đăng bài"), c(1, "chăm sóc"),
    c(2, "xu hướng,", SFX.ding, 0.25), c(2, "con mắt", SFX.switch, 0.3),
    c(3, "bản chép", SFX.click), c(3, "hiệu quả,", SFX.ding, 0.25), c(3, "phong cách", SFX.ding, 0.2),
    c(4, "rất dễ", SFX.ding, 0.25), c(4, "chỉnh sửa", SFX.switch, 0.3), c(4, "tinh chỉnh", SFX.click, 0.4, 2),
    c(5, "giọng đọc", SFX.ding, 0.25), c(5, "nhạc,"), c(5, "hiệu ứng"), c(5, "B-roll"), c(5, "hình ảnh,"),
    c(6, "tạo carousel", SFX.click), c(6, "màu sắc", SFX.switch, 0.3), c(6, "đăng.", SFX.ding, 0.3),
    c(7, "lên lịch", SFX.click), c(7, "đổ nội", SFX.click), c(7, "miễn phí", SFX.switch, 0.35),
    c(8, "10.000", SFX.ding, 0.3), c(8, "bản tin,", SFX.click), c(8, "chuỗi email", SFX.click), c(8, "thu thập", SFX.ding, 0.2),
    c(9, "bình luận", SFX.click), c(9, "không cần", SFX.switch, 0.3, 4), c(9, "vài giây", SFX.ding, 0.3, 6),
    c(10, "Bình luận"), c(10, "nhé.", SFX.ding, 0.25), c(10, "Follow", SFX.click, 0.5, 11), c(10, "Follow", SFX.ding, 0.3, 13), c(10, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const Conn8Video: React.FC = () => {
  setTimeline(C8_WORDS, C8_LOUD);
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
      <Audio src={staticFile("conn8/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
