import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { YOUTUBER_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "youtuber-skills: 5 kỹ năng AI cho từng khâu làm YouTube". Giọng: public/youtuber/voice.mp3 (đã căn chữ bằng Whisper).
export const YT_WORDS = wordsJson as Word[];
const YT_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const YT_DURATION = Math.round((YT_WORDS[YT_WORDS.length - 1].e / 1000) * 30) + TAIL;

// Tiếng hiệu ứng tự tạo bằng ffmpeg, nằm trong public/sfx (không cần mạng khi render).
const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx, để đặt tiếng "vút" lúc chuyển cảnh. */
export const CUTS: string[][] = [
  ["Tìm chủ đề,", "Bộ", "không phải"],
  ["Bạn đưa", "so lượt xem", "Sau đó", "Học"],
  ["tạo", "Các nhận xét", "Muốn biết"],
  ["biến", "tạo căng thẳng", "Ví dụ,", "Đừng để"],
  ["dùng", "Bạn phải", "Một điểm tụt"],
  ["nhóm câu hỏi", "đề xuất", "Chẳng hạn,", "Bình luận khen"],
  ["dùng giấy phép", "Có thể thêm", "việc dùng", "Bình luận khâu", "chia sẻ", "theo dõi"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "chủ đề,"), c(0, "tiêu đề"), c(0, "giữ chân"), c(0, "bình luận"), c(0, "mắc kẹt.", SFX.switch, 0.35), c(0, "năm kỹ năng", SFX.ding, 0.25), c(0, "nút bấm", SFX.click, 0.5), c(0, "xu hướng.", SFX.switch, 0.35),
    c(1, "ngách"), c(1, "các kênh"), c(1, "vượt mức", SFX.ding, 0.3), c(1, "tách cấu trúc", SFX.switch, 0.25), c(1, "không sao chép", SFX.switch, 0.3),
    c(2, "năm cặp", SFX.ding, 0.25), c(2, "đáng thử,"), c(2, "tỷ lệ nhấp.", SFX.switch, 0.3), c(2, "thử nghiệm thật"), c(2, "tự chấm.", SFX.switch, 0.3),
    c(3, "mở đầu"), c(3, "đã hứa.", SFX.ding, 0.25), c(3, "nêu lỗi,"), c(3, "xử lý"), c(3, "bằng chứng.", SFX.ding, 0.2), c(3, "chưa làm.", SFX.switch, 0.35),
    c(4, "mốc"), c(4, "YouTube Studio"), c(4, "kết nối kênh"), c(4, "nguyên nhân;", SFX.switch, 0.3),
    c(5, "đếm"), c(5, "trích dẫn"), c(5, "ít RAM", SFX.ding, 0.25), c(5, "bài tiếp theo.", SFX.ding, 0.2), c(5, "không phải", SFX.switch, 0.3),
    c(6, "MIT.", SFX.switch, 0.35), c(6, "README;"), c(6, "chi phí riêng.", SFX.ding, 0.2), c(6, "theo dõi", SFX.click, 0.5, 15), c(6, "theo dõi", SFX.ding, 0.3, 18),
  ];
};

export const YoutuberVideo: React.FC = () => {
  setTimeline(YT_WORDS, YT_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("youtuber/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
