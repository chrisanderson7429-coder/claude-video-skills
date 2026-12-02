import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { APINEX_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "Thử nhiều mô hình AI qua một khóa API: APInex". Giọng: public/apinex/voice.mp3 (đã căn chữ bằng Whisper).
export const AX_WORDS = wordsJson as Word[];
const AX_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const AX_DURATION = Math.round((AX_WORDS[AX_WORDS.length - 1].e / 1000) * 30) + TAIL;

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
  ["Nhưng", "Điều kiện"],
  ["gom", "Dịch vụ", "Đây không phải"],
  ["APInex hiện ghi", "Tài khoản còn", "Vì vậy,"],
  ["Dịch vụ áp dụng", "Với hệ số", "Khi thử,"],
  ["Khi nối", "APInex có", "nhưng không"],
  ["rồi kiểm tra", "Chưa xác minh", "Giữ kín"],
  ["không phải", "Bình luận", "chia sẻ", "theo dõi"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    c(0, "một khóa API", SFX.ding, 0.3), c(0, "thay vì"), c(0, "miễn phí"), c(0, "không có nghĩa", SFX.switch, 0.3), c(0, "không trả tiền.", SFX.switch, 0.35), c(0, "xem trước.", SFX.ding, 0.2),
    c(1, "APInex", SFX.ding, 0.25), c(1, "bên thứ ba,"), c(1, "miễn phí"), c(1, "tính tiền"), c(1, "chính chủ", SFX.switch, 0.35),
    c(2, "tích hợp."), c(2, "7", SFX.ding, 0.3), c(2, "mở", SFX.click, 0.5), c(2, "điểm danh"), c(2, "gói thuê bao", SFX.ding, 0.2), c(2, "đồng nào.", SFX.switch, 0.35),
    c(3, "không nhất thiết", SFX.switch, 0.3), c(3, "tùy mô hình."), c(3, "ba,", SFX.ding, 0.25), c(3, "trừ", SFX.switch, 0.3), c(3, "nhìn", SFX.click, 0.5),
    c(4, "danh mục,"), c(4, "điều kiện"), c(4, "số dư"), c(4, "tạo khóa.", SFX.click, 0.5), c(4, "Claude"), c(4, "Codex,"), c(4, "là chạy.", SFX.switch, 0.35),
    c(5, "không chứa"), c(5, "kết quả,"), c(5, "tốc độ"), c(5, "lượng hạn mức"), c(5, "đừng gửi", SFX.switch, 0.35), c(5, "khóa API", SFX.click, 0.4, 12), c(5, "nạp tiền.", SFX.ding, 0.2),
    c(6, "dự án nhỏ,", SFX.ding, 0.2), c(6, "bảo đảm", SFX.switch, 0.3), c(6, "miễn phí vĩnh viễn.", SFX.switch, 0.3), c(6, "kết nối,"), c(6, "theo dõi", SFX.click, 0.5, 15), c(6, "theo dõi", SFX.ding, 0.3, 18),
  ];
};

export const ApinexVideo: React.FC = () => {
  setTimeline(AX_WORDS, AX_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("apinex/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
