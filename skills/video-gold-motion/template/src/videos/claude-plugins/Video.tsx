import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { CLAUDE_PLUGINS_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "5 công cụ cho Claude Code khi chạm hạn mức". Giọng: public/claude-plugins/voice.mp3 (đã căn chữ bằng Whisper).
export const CP_WORDS = wordsJson as Word[];
const CP_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const CP_DURATION = Math.round((CP_WORDS[CP_WORDS.length - 1].e / 1000) * 30) + TAIL;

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
  ["trả lời dài", "5 công cụ", "chứ không biến"],
  ["Khi một tuyến", "Đây không phải", "vẫn chịu giới hạn", "Đổi model"],
  ["làm rõ yêu cầu,", "Các agent", "nhưng bạn vẫn cần", "không phải thay trọn"],
  ["bỏ lời xã giao", "giữ nguyên mã,", "Mục tiêu", "không bảo đảm", "Nội dung khó"],
  ["Nó đọc dự án", "Điểm dễ hiểu nhầm", "không tự sửa file"],
  ["kiểm chứng", "Plugin đang beta,", "cần gói trả phí", "Quét có thể"],
  ["Tìm đúng nguồn", "riêng OmniRoute"],
  ["Chia sẻ", "Theo dõi kênh"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    c(0, "chạm hạn mức,", SFX.switch, 0.4), c(0, "vẫn rối.", SFX.switch, 0.3), c(0, "đổi model,"), c(0, "tổ chức quy trình"), c(0, "rà lỗi bảo mật"),
    c(1, "hết hạn mức,", SFX.switch, 0.3), c(1, "chuyển sang model", SFX.ding, 0.2), c(1, "mở khóa", SFX.switch, 0.35), c(1, "giới hạn"), c(1, "phí từng"), c(1, "đổi chất lượng.", SFX.switch, 0.3),
    c(2, "làm rõ yêu cầu,"), c(2, "chốt thiết kế,"), c(2, "lập kế hoạch,"), c(2, "viết kiểm thử"), c(2, "triển khai"), c(2, "rà lại.", SFX.ding, 0.2), c(2, "duyệt thiết kế,"), c(2, "chạy thử"), c(2, "kiểm mã;"),
    c(3, "câu thừa", SFX.switch, 0.3), c(3, "ngắn hơn,", SFX.ding, 0.2), c(3, "lệnh"), c(3, "tỷ lệ cố định.", SFX.switch, 0.35),
    c(4, "hooks,"), c(4, "skills,"), c(4, "subagents"), c(4, "MCP servers"), c(4, "khuyến nghị,", SFX.ding, 0.2), c(4, "không tự sửa file", SFX.switch, 0.35),
    c(5, "kiểm chứng"), c(5, "đề xuất bản vá"), c(5, "xét duyệt.", SFX.ding, 0.2), c(5, "Plugin đang beta,", SFX.switch, 0.3), c(5, "không thay kiểm thử", SFX.switch, 0.3),
    c(6, "nguồn chính thức,"), c(6, "đọc quyền truy cập"), c(6, "không phải plugin", SFX.switch, 0.35),
    c(7, "PLUGINS", SFX.ding, 0.25), c(7, "Chia sẻ"), c(7, "Theo dõi kênh", SFX.click, 0.5, 10), c(7, "Theo dõi kênh", SFX.ding, 0.3, 13),
  ];
};

export const ClaudePluginsVideo: React.FC = () => {
  setTimeline(CP_WORDS, CP_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("claude-plugins/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
