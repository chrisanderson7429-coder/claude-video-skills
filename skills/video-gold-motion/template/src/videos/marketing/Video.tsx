import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { MARKETING_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "Claude làm marketing với Marketing Skills". Giọng: public/marketing/voice.mp3 (đã căn chữ bằng Whisper).
export const MK_WORDS = wordsJson as Word[];
const MK_LOUD = loudJson as number[];
export const HAS_VOICE = true;
const TAIL = 45;
export const MK_DURATION = Math.round((MK_WORDS[MK_WORDS.length - 1].e / 1000) * 30) + TAIL;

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
  ["Khi có bộ kỹ năng", "bạn có thể dùng"],
  ["bộ kỹ năng cộng đồng", "Bạn có thể dùng", "thay vì viết lại"],
  ["tiêu đề,", "Nó đề xuất", "Muốn kết luận,"],
  ["định vị", "Bạn có thể dùng kết quả", "nhưng phải kiểm nguồn,"],
  ["Hãy nêu", "thay vì chỉ bảo", "Agent hỗ trợ", "còn tài khoản"],
  ["Nó mô phỏng", "để làm rõ bất đồng.", "Đây không phải", "bạn vẫn phải chọn"],
  ["Bộ kỹ năng dùng", "nhưng Claude,"],
  ["Chia sẻ", "Theo dõi kênh"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0) => ({ at: P(p, ph) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    c(0, "nhiều hơn", SFX.switch, 0.3), c(0, "dữ liệu doanh nghiệp,", SFX.ding, 0.2), c(0, "rà trang bán hàng,"), c(0, "nghiên cứu đối thủ"), c(0, "phản biện chiến lược."),
    c(1, "Marketing Skills", SFX.ding, 0.22), c(1, "rà website,"), c(1, "nghiên cứu thị trường"), c(1, "lập kế hoạch,"), c(1, "từ đầu.", SFX.switch, 0.3),
    c(2, "tiêu đề,"), c(2, "bằng chứng"), c(2, "nút hành động"), c(2, "không tự biết chắc", SFX.switch, 0.35), c(2, "kiểm thử.", SFX.ding, 0.2),
    c(3, "mức giá", SFX.switch, 0.3), c(3, "kiểm nguồn,"), c(3, "thời điểm"), c(3, "chi phí kinh doanh"),
    c(4, "sản phẩm,"), c(4, "khách hàng,"), c(4, "mục tiêu"), c(4, "nguồn lực,"), c(4, "tăng traffic.", SFX.switch, 0.35), c(4, "chọn quy trình", SFX.ding, 0.2),
    c(5, "Alex Hormozi,", SFX.ding, 0.25), c(5, "bất đồng.", SFX.switch, 0.35), c(5, "người thật", SFX.switch, 0.3), c(5, "chọn phương án"), c(5, "thử nghiệm."),
    c(6, "giấy phép MIT,", SFX.ding, 0.2), c(6, "API"), c(6, "công cụ dữ liệu"),
    c(7, "MARKETING", SFX.ding, 0.25), c(7, "Chia sẻ"), c(7, "Theo dõi kênh", SFX.click, 0.5, 10), c(7, "Theo dõi kênh", SFX.ding, 0.3, 13),
  ];
};

export const MarketingVideo: React.FC = () => {
  setTimeline(MK_WORDS, MK_LOUD);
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
      {HAS_VOICE && <Audio src={staticFile("marketing/voice.mp3")} />}
      {HAS_VOICE && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
