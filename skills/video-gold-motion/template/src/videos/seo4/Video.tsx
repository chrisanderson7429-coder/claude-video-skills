import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K, setCalm } from "../../components/motion/kit";
import { SEO4_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "4 công cụ SEO cho Claude". Giọng: public/seo4/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const SE_WORDS = wordsJson as Word[];
const SE_LOUD = loudJson as number[];
const TAIL = 45;
export const SE_DURATION = Math.round((SE_WORDS[SE_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["kết quả", "Lý do", "chấm điểm"],
  ["Và các"],
  ["Nó chấm", "xem", "rồi tạo"],
  ["một lựa", "Bạn có", "phân tích"],
  ["Nó kết", "để tìm", "và những"],
  ["Chỉ một", "rồi đưa"],
  ["Follow", "và chia"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.25 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.16 }))),
    { at: 2, src: SFX.ding, vol: 0.2 },
    c(0, "chung chung,", SFX.click, 0.3, -4), c(0, "dữ liệu thật,", SFX.click, 0.3, -4), c(0, "sửa gì", SFX.switch, 0.35, 6),
    c(0, "chuyên dụng", SFX.switch, 0.3), c(0, "từ khóa", SFX.click, 0.25, 4), c(0, "số liệu", SFX.click, 0.25, 4),
    c(1, "rất dở,", SFX.switch, 0.4), c(1, "4 công", SFX.ding, 0.3), c(1, "tiết kiệm", SFX.ding, 0.3),
    c(2, "100,", SFX.ding, 0.3), c(2, "ChatGPT,", SFX.click, 0.25), c(2, "Perplexity", SFX.click, 0.25), c(2, "Google AI", SFX.click, 0.25), c(2, "bản sửa", SFX.ding, 0.25),
    c(3, "mã nguồn", SFX.ding, 0.25), c(3, "từ khóa,", SFX.click, 0.25), c(3, "thứ hạng,", SFX.click, 0.25), c(3, "backlink", SFX.click, 0.25), c(3, "đối thủ", SFX.click, 0.25), c(3, "doanh nghiệp.", SFX.switch, 0.35, -6),
    c(4, "dữ liệu thật", SFX.ding, 0.25), c(4, "lưu lượng", SFX.click, 0.25), c(4, "kẹt", SFX.switch, 0.3),
    c(5, "kỹ thuật,", SFX.click, 0.25), c(5, "nội dung,", SFX.click, 0.25), c(5, "schema", SFX.click, 0.25), c(5, "tìm kiếm", SFX.click, 0.25), c(5, "sửa trước.", SFX.ding, 0.3),
    c(6, "Bình luận"), c(6, "nhé.", SFX.ding, 0.25), c(6, "Follow", SFX.click, 0.5, 11), c(6, "Follow", SFX.ding, 0.3, 13), c(6, "và chia", SFX.switch, 0.3, 8),
  ];
};

export const Seo4Video: React.FC = () => {
  setTimeline(SE_WORDS, SE_LOUD);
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
      <Audio src={staticFile("seo4/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
