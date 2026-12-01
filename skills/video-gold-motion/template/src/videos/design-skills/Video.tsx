import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { DESIGN_SKILLS_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "3 skill thiết kế cho Claude Code". Giọng: public/design-skills/voice.mp3 (đã căn chữ bằng Whisper).
export const DS_WORDS = wordsJson as Word[];
const DS_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const DS_DURATION = Math.round((DS_WORDS[DS_WORDS.length - 1].e / 1000) * 30) + TAIL;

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
  ["logo", "thay vì chỉ tạo", "Mỗi skill"],
  ["Nó rà", "ánh sáng thừa,", "Sau đó,"],
  ["chẳng hạn", "Hãy mô tả", "rồi duyệt", "Đừng đổi"],
  ["Skill này đi từ", "dựng bản SVG", "Bạn chọn hướng"],
  ["không phải kho", "Kết quả vẫn cần", "Kiểm tra bằng skill"],
  ["phù hợp khi", "Bạn có thể chọn", "đổi bảng màu,", "Hiệu ứng mới"],
  ["Mã nguồn mở", "Claude và dịch vụ"],
  ["chia sẻ", "theo dõi"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    c(0, "giao diện,"), c(0, "logo"), c(0, "hiệu ứng pixel"), c(0, "bản mẫu.", SFX.switch, 0.3),
    c(1, "màu chuyển sắc", SFX.switch, 0.3), c(1, "ánh sáng thừa,"), c(1, "chữ thiếu phân cấp"), c(1, "khoảng cách lệch."), c(1, "trước khi sửa", SFX.ding, 0.22),
    c(2, "quá rối.", SFX.switch, 0.3), c(2, "người dùng"), c(2, "mục tiêu sản phẩm,"), c(2, "duyệt hướng đi", SFX.click, 0.5, 4), c(2, "Đừng đổi", SFX.switch, 0.3),
    c(3, "thông tin thương hiệu"), c(3, "phương án logo,"), c(3, "kích thước nhỏ"), c(3, "một màu."), c(3, "bộ nhận diện.", SFX.ding, 0.22),
    c(4, "học cách xây dựng"), c(4, "tránh giống nhau,"), c(4, "không phải kho", SFX.switch, 0.35), c(4, "quyền nhãn hiệu."), c(4, "không thay thế", SFX.switch, 0.3),
    c(5, "lửa,"), c(5, "sét"), c(5, "vụ nổ,"), c(5, "đổi bảng màu,", SFX.ding, 0.2), c(5, "các khung hình"), c(5, "Claude viết thêm."),
    c(6, "kho chính thức.", SFX.ding, 0.2), c(6, "không có nghĩa", SFX.switch, 0.35), c(6, "dịch vụ tạo ảnh"),
    c(7, "Bình luận", SFX.ding, 0.22), c(7, "chia sẻ"), c(7, "theo dõi", SFX.click, 0.5, 10), c(7, "theo dõi", SFX.ding, 0.3, 13),
  ];
};

export const DesignSkillsVideo: React.FC = () => {
  setTimeline(DS_WORDS, DS_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("design-skills/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
