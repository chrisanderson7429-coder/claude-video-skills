import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { AIAGENTS_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "6 AI agent mã nguồn mở chạy trên máy". Giọng: public/aiagents/voice.mp3 (giữ tốc độ gốc, đã căn chữ bằng Whisper).
export const AA_WORDS = wordsJson as Word[];
const AA_LOUD = loudJson as number[];
const TAIL = 45;
export const AA_DURATION = Math.round((AA_WORDS[AA_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["trên web", "Vậy thì"],
  ["Một trợ", "Cộng đồng", "Cài xong"],
  ["Điểm", "Dùng càng"],
  ["Hợp với", "Chỉ cần", "có trưởng"],
  ["hãy thử", "ZeroClaw", "Còn NanoClaw", "xóa nhầm"],
  ["Goose", "Hoặc"],
  ["Vì năm", "Muốn miễn", "mô hình"],
  ["mô hình nhẹ", "Nhưng", "thì cách"],
  ["Follow kênh", "và chia sẻ"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "vài lượt", SFX.click, 0.5, 4), c(0, "hết?", SFX.switch, 0.4), c(0, "sáu công cụ", SFX.ding, 0.25), c(0, "chạy thẳng", SFX.ding, 0.2),
    c(1, "Telegram,"), c(1, "Discord"), c(1, "WhatsApp."), c(1, "đông nhất,", SFX.switch, 0.35), c(1, "nhắn việc", SFX.click, 0.3, -4), c(1, "nhân viên.", SFX.ding, 0.2, -4),
    c(2, "làm xong"), c(2, "rút kinh"), c(2, "viết thêm", SFX.ding, 0.2), c(2, "quen tay.", SFX.ding, 0.2),
    c(3, "dòng lệnh.", SFX.switch, 0.35), c(3, "một nhóm", SFX.ding, 0.2), c(3, "phân việc,"), c(3, "tự làm", SFX.ding, 0.2),
    c(4, "quá nặng,", SFX.switch, 0.4), c(4, "siêu nhẹ.", SFX.ding, 0.25), c(4, "Rust,"), c(4, "RAM.", SFX.ding, 0.25), c(4, "hộp cách", SFX.click, 0.4), c(4, "xóa nhầm", SFX.switch, 0.35, 8),
    c(5, "Block,"), c(5, "MCP.", SFX.ding, 0.2), c(5, "plugin,", SFX.click, 0.4), c(5, "hẹn giờ", SFX.ding, 0.2),
    c(6, "cắm API"), c(6, "tốn tiền", SFX.switch, 0.35), c(6, "cắm Ollama", SFX.ding, 0.25, 4), c(6, "Qwen,"), c(6, "DeepSeek"), c(6, "Llama"),
    c(7, "khỏe,", SFX.click, 0.35), c(7, "kém bản", SFX.switch, 0.3), c(7, "ăn đứt", SFX.ding, 0.25), c(7, "nhử mồi.", SFX.switch, 0.35),
    c(8, "Bình luận"), c(8, "Follow kênh", SFX.click, 0.5, 15), c(8, "Follow kênh", SFX.ding, 0.3, 17), c(8, "chia sẻ", SFX.switch, 0.3, 8),
  ];
};

export const AiAgentsVideo: React.FC = () => {
  setTimeline(AA_WORDS, AA_LOUD);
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
      <Audio src={staticFile("aiagents/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
