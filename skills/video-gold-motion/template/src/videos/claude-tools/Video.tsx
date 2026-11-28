import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { CLAUDE_TOOLS_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "Claude không chỉ viết chữ: 4 công cụ làm video". Giọng: public/claude-tools/voice.mp3 (đã căn chữ bằng Whisper).
export const CT_WORDS = wordsJson as Word[];
const CT_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const CT_DURATION = Math.round((CT_WORDS[CT_WORDS.length - 1].e / 1000) * 30) + TAIL;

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
  ["bạn có thể làm", "Bốn dự án", "công cụ cuối"],
  ["Bạn mô tả", "CSS và JavaScript", "Hợp với", "vẫn cần kiểm"],
  ["là bộ hướng dẫn", "easing,", "Đây không phải", "nó bổ sung"],
  ["nối trợ lý AI", "để tạo vật thể,", "Bản của", "Đây là tích hợp", "cần cài addon"],
  ["Theo README,", "lập storyboard", "Kết quả", "không phải mô hình"],
  ["video chữ", "cảnh 3D dùng", "Đọc README,", "Mã miễn phí", "giấy phép"],
  ["nên lưu bản sao"],
  ["Chia sẻ", "Theo dõi kênh"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    c(0, "Ghép đúng công cụ,", SFX.switch, 0.35), c(0, "chuyển động bằng mã,"), c(0, "dựng cảnh 3D"), c(0, "xuất video"), c(0, "khớp nhạc", SFX.ding, 0.2),
    c(1, "agent viết HTML"), c(1, "MP4.", SFX.ding, 0.25), c(1, "không phải cứ", SFX.switch, 0.35),
    c(2, "easing,"), c(2, "timeline,"), c(2, "tối ưu hiệu năng.", SFX.ding, 0.2), c(2, "phần mềm dựng video", SFX.switch, 0.35),
    c(3, "với Blender", SFX.ding, 0.2), c(3, "vật liệu,"), c(3, "ánh sáng"), c(3, "camera"), c(3, "MCP for Blender.", SFX.ding, 0.2), c(3, "không phải sản phẩm", SFX.switch, 0.35),
    c(4, "chọn cách quay,"), c(4, "khớp nhịp nhạc", SFX.ding, 0.2), c(4, "sinh video", SFX.switch, 0.35),
    c(5, "chuyển động web"), c(5, "giới thiệu giao diện"), c(5, "thử đoạn ngắn"), c(5, "duyệt đầu ra."), c(5, "không đồng nghĩa", SFX.switch, 0.35),
    c(6, "chạy mã Python,", SFX.switch, 0.35), c(6, "kiểm quyền"),
    c(7, "MOTION", SFX.ding, 0.25), c(7, "Chia sẻ"), c(7, "Theo dõi kênh", SFX.click, 0.5, 10), c(7, "Theo dõi kênh", SFX.ding, 0.3, 13),
  ];
};

export const ClaudeToolsVideo: React.FC = () => {
  setTimeline(CT_WORDS, CT_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("claude-tools/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
