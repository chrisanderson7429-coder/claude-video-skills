import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sceneStart } from "../../scenes/common";
import { phraseFrame, paraEnd, setTimeline, Word } from "../../lib";
import { DarkBg, DarkCaptions, OVERLAP, K } from "../../components/motion/kit";
import { AGENTREPOS_SCENES as SCENES } from "./Scenes";
import { BgMusic } from "../../components/BgMusic";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

// Video "7 repo GitHub cho người xây AI Agent". Giọng: public/agentrepos/voice.mp3 (tăng tốc 1.05x, đã căn chữ bằng Whisper).
export const AR_WORDS = wordsJson as Word[];
const AR_LOUD = loudJson as number[];
const TAIL = 45;
export const AR_DURATION = Math.round((AR_WORDS[AR_WORDS.length - 1].e / 1000) * 30) + TAIL;

const SFX = {
  whoosh: staticFile("sfx/whoosh.mp3"),
  click: staticFile("sfx/click.mp3"),
  ding: staticFile("sfx/ding.mp3"),
  switch: staticFile("sfx/switch.mp3"),
};
type Sfx = { at: number; src: string; vol: number };
/** Cụm từ mở đầu mỗi cảnh ngắn (trừ cảnh đầu mỗi đoạn), trùng với Scenes.tsx. */
export const CUTS: string[][] = [
  ["Đây", "Đừng"],
  ["Dự án", "Phù hợp"],
  ["Nó", "thay vì", "Đây là"],
  ["Bộ này", "Hữu ích"],
  ["skill", "từ kiến trúc"],
  ["Dù tên", "Nó bổ sung"],
  ["Đây là", "Hãy xem"],
  ["tổ chức"],
  ["Bạn vẫn", "Đặc biệt,", "cần đọc kỹ"],
  ["Bình luận", "theo dõi"],
];
const buildSfx = (): Sfx[] => {
  const P = phraseFrame;
  const c = (p: number, ph: string, src = SFX.click, vol = 0.35, off = 0, nth = 0) => ({ at: P(p, ph, nth) + off, src, vol });
  return [
    ...SCENES.map((_, p) => ({ at: sceneStart(p), src: SFX.whoosh, vol: 0.3 })),
    ...CUTS.flatMap((phs, p) => phs.map((ph) => ({ at: P(p, ph) - 7, src: SFX.whoosh, vol: 0.2 }))),
    { at: 2, src: SFX.ding, vol: 0.3 },
    c(0, "làm lại", SFX.switch, 0.35), c(0, "7 repo", SFX.ding, 0.25), c(0, "hết,", SFX.switch, 0.3), c(0, "đang thiếu.", SFX.ding, 0.25),
    c(1, "mở trang,"), c(1, "bấm nút", SFX.click, 0.5, 4), c(1, "điền"), c(1, "giới hạn quyền"), c(1, "kiểm tra trước"),
    c(2, "phiên làm việc"), c(2, "tìm"), c(2, "giải thích lại.", SFX.switch, 0.3), c(2, "lưu và"), c(2, "huấn luyện", SFX.switch, 0.3),
    c(3, "Bộ này", SFX.ding, 0.2), c(3, "quy trình"), c(3, "kiểm chứng.", SFX.switch, 0.3),
    c(4, "HTML"), c(4, "SVG,", SFX.ding, 0.2), c(4, "luồng xử lý."), c(4, "dễ hiểu.", SFX.ding, 0.2),
    c(5, "cộng đồng", SFX.switch, 0.35), c(5, "sở hữu"), c(5, "được phép"), c(5, "kiểm tra.", SFX.switch, 0.25),
    c(6, "bộ nhớ,"), c(6, "quyền truy cập,"), c(6, "kiểm chứng"), c(6, "điều phối"), c(6, "cài xong", SFX.switch, 0.3),
    c(7, "hệ thống", SFX.ding, 0.2), c(7, "đọc"),
    c(8, "miễn phí.", SFX.switch, 0.35), c(8, "mô hình,"), c(8, "máy chủ"), c(8, "giấy phép"), c(8, "AGPL", SFX.switch, 0.35),
    c(9, "bộ nhớ,"), c(9, "trình duyệt"), c(9, "điều phối?"), c(9, "theo dõi", SFX.click, 0.5, 17), c(9, "theo dõi", SFX.ding, 0.3, 20),
  ];
};

export const AgentReposVideo: React.FC = () => {
  setTimeline(AR_WORDS, AR_LOUD);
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
      <Audio src={staticFile("agentrepos/voice.mp3")} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
