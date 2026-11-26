import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { GOLD_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "9 dự án mã nguồn mở thay phần mềm thuê bao". Giọng: public/gold-github/voice.mp3 (đã căn chữ bằng Whisper).
export const GG_WORDS = wordsJson as Word[];
const GG_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const GG_DURATION = Math.round((GG_WORDS[GG_WORDS.length - 1].e / 1000) * 30) + TAIL;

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
  ["giúp bạn bớt", "Từ tạo video,", "nhiều nhu cầu", "Thử xem"],
  ["Video gọi nó", "còn repo", "Bạn cài ứng dụng", "Với dịch vụ", "đừng nhầm"],
  ["Công cụ chạy", "Cách bắt đầu", "Tốc độ phụ thuộc", "và kiểm tra giấy phép"],
  ["nghiên cứu", "Repo đối chiếu", "Phần mềm miễn phí", "Công cụ giúp bạn"],
  ["Nếu bạn cần", "đây là lựa chọn", "Hãy bắt đầu", "nếu cần tự host", "đọc hướng dẫn"],
  ["để nói", "Tuy nhiên", "Vì vậy", "có bản dùng", "Kiểm tra đúng"],
  ["Công cụ tập trung", "phân công nhiệm vụ,", "Bản Community", "bản Enterprise", "Nó không tự chuyển"],
  ["Bạn kết nối lịch", "Hiện có gói", "Lưu ý repo", "đừng coi đó"],
  ["Công cụ gom", "giúp đội ngũ", "Bạn có thể tự triển khai", "nhưng vẫn cần"],
  ["dành cho quay màn hình", "tương tự nhóm", "Bạn tải ứng dụng", "Lưu trữ đám mây", "mã nguồn mở không"],
  ["thử công cụ", "rồi so", "Nếu tiết kiệm"],
  ["Bình luận", "Theo dõi kênh"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    c(0, "bớt một phần", SFX.switch, 0.35, 4), c(0, "lựa chọn khác.", SFX.ding, 0.22),
    c(1, "khóa API"), c(1, "trả phí"), c(1, "với mô hình", SFX.switch, 0.35, 2),
    c(2, "của bạn", SFX.click, 0.45), c(2, "tải mô hình", SFX.ding, 0.2, 40), c(2, "có quyền,", SFX.ding, 0.2),
    c(3, "theo dõi thứ hạng,"), c(3, "phân tích backlink"), c(3, "kiểm tra website."), c(3, "tính tiền", SFX.switch, 0.35), c(3, "lên đầu", SFX.switch, 0.35),
    c(4, "chủ động dữ liệu", SFX.ding, 0.22), c(4, "kiểm tra cấu hình,"), c(4, "chi phí tương ứng."),
    c(5, "trùng tên,", SFX.switch, 0.35), c(5, "qua API.", SFX.click), c(5, "tác giả,"), c(5, "nơi xử lý"), c(5, "phí dịch vụ"),
    c(6, "phân công"), c(6, "người vận hành", SFX.ding, 0.2), c(6, "sang", SFX.switch, 0.35),
    c(7, "gửi đường dẫn"), c(7, "chọn giờ.", SFX.click, 0.5), c(7, "Cal.diy,", SFX.ding, 0.22), c(7, "là toàn bộ", SFX.switch, 0.35),
    c(8, "hộp thư chung", SFX.ding, 0.22), c(8, "phân công"), c(8, "chi phí máy chủ"),
    c(9, "chỉnh sửa"), c(9, "Loom.", SFX.ding, 0.22), c(9, "xuất file"), c(9, "kiểm tra riêng;", SFX.switch, 0.35),
    c(10, "trả tiền", SFX.click, 0.5), c(10, "tổng chi phí."), c(10, "chưa chắc", SFX.switch, 0.35),
    c(11, "Bình luận"), c(11, "Chia sẻ"), c(11, "Theo dõi kênh", SFX.click, 0.5, 10), c(11, "Theo dõi kênh", SFX.ding, 0.3, 13),
  ];
};

export const GoldGithubVideo: React.FC = () => {
  setTimeline(GG_WORDS, GG_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("gold-github/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
