import React from "react";
import { PoseCue } from "../../components/Character";
import { HudItem } from "../../components/Chrome";
import { SFX, Sfx, ThemeProps, VideoDef, VideoShell } from "../../components/VideoShell";
import { modeOf, sceneStart } from "../../scenes/common";
import { phraseFrame, Word } from "../../lib";
import { SCENES } from "./Scenes";
import { BIG, ICONS, THEMES } from "./script";
import wordsJson from "./words.json";
import loudJson from "./loudness.json";

/** Đặt true sau khi đã có public/clianything/voice.mp3 (nap-giong.ps1 -Video clianything tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "point" },
  { at: P(0, "hay chỉnh"), pose: "palm" },
  { at: P(0, "nó hướng"), pose: "surprised" },
  { at: P(0, "bấm nút"), pose: "point" },
  { at: P(0, "kéo thanh"), pose: "think" },
  { at: P(0, "nhưng cuối"), pose: "shrug" },
  { at: P(0, "vẫn là"), pose: "warn" },
  { at: S(1), pose: "point" },
  { at: P(1, "còn AI"), pose: "think" },
  { at: P(1, "câu lệnh"), pose: "happy" },
  { at: S(2), pose: "palm" },
  { at: P(2, "CLI-Anything"), pose: "happy" },
  { at: P(2, "bắc cây"), pose: "point" },
  { at: P(2, "để Claude"), pose: "surprised" },
  { at: S(3), pose: "point" },
  { at: P(3, "2 lệnh"), pose: "thumbs" },
  { at: S(4), pose: "happy" },
  { at: P(4, "Cộng đồng"), pose: "palm" },
  { at: P(4, "Blender"), pose: "point" },
  { at: P(4, "CLI-Hub"), pose: "thumbs" },
  { at: S(5), pose: "point" },
  { at: P(5, "Claude gọi"), pose: "happy" },
  { at: P(5, "không cần"), pose: "thumbs" },
  { at: S(6), pose: "think" },
  { at: P(6, "Bạn chỉ"), pose: "point" },
  { at: P(6, "bài kiểm"), pose: "surprised" },
  { at: S(7), pose: "thumbs" },
  { at: P(7, "phức tạp"), pose: "shrug" },
  { at: P(7, "bảo nó"), pose: "point" },
  { at: S(8), pose: "warn" },
  { at: P(8, "Muốn chạy"), pose: "point" },
  { at: S(9), pose: "point" },
  { at: P(9, "phần mềm"), pose: "warn" },
  { at: P(9, "kém đi"), pose: "shrug" },
  { at: S(10), pose: "point" },
  { at: P(10, "Và nhớ"), pose: "palm" },
  { at: P(10, "đừng giao"), pose: "warn" },
  { at: S(11), pose: "palm" },
  { at: P(11, "follow"), pose: "thumbs" },
  { at: P(11, "bình luận"), pose: "point" },
  { at: P(11, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VÌ SAO?", title: "CHUỘT VÀ LỆNH", steps: [{ label: "NGƯỜI: CHUỘT", icon: "mouse", at: P(1, "bấm chuột") }, { label: "AI: CÂU LỆNH", icon: "terminal", at: P(1, "câu lệnh") }] },
  { at: S(2), tag: "CLI-ANYTHING", title: "CÂY CẦU", steps: [{ label: "MÃ MỞ", icon: "code", at: P(2, "mã nguồn") }, { label: "DÒNG LỆNH", icon: "terminal", at: P(2, "dòng lệnh") }, { label: "TỰ LÀM", icon: "check", at: P(2, "tự thao") }] },
  { at: S(3), tag: "BƯỚC 1", title: "CÀI ĐẶT", steps: [{ label: "THÊM KHO", icon: "folder", at: P(3, "vào phần") }, { label: "CÀI PLUGIN", icon: "plug", at: P(3, "cài plugin") }] },
  { at: S(4), tag: "BƯỚC 2", title: "ĐỒ CÓ SẴN", steps: [{ label: "CÔNG CỤ", icon: "wrench", at: P(4, "công cụ") }, { label: "CLI-HUB", icon: "layers", at: P(4, "CLI-Hub") }] },
  { at: S(5), tag: "VÍ DỤ", title: "CẮT VIDEO", steps: [{ label: "30 GIÂY", icon: "scissors", at: P(5, "30 giây") }, { label: "SÁNG LÊN", icon: "sun", at: P(5, "làm sáng") }, { label: "CHẠY NGẦM", icon: "moon", at: P(5, "chạy ngầm") }] },
  { at: S(6), tag: "BƯỚC 3", title: "TỰ VIẾT CÔNG CỤ", steps: [{ label: "ĐỌC", icon: "eye", at: P(6, "nó đọc") }, { label: "VIẾT", icon: "code", at: P(6, "tự viết") }, { label: "KIỂM TRA", icon: "check", at: P(6, "bài kiểm") }] },
  { at: S(7), tag: "BƯỚC 3", title: "MẤT BAO LÂU?", steps: [{ label: "10–15 PHÚT", icon: "clock", at: P(7, "mươi mười") }, { label: "BỔ SUNG", icon: "chat", at: P(7, "bổ sung") }] },
  { at: S(8), tag: "GIỚI HẠN", title: "PHẦN MỀM THẬT", steps: [{ label: "CÓ GIỚI HẠN", icon: "warn", at: P(8, "đừng nghĩ") }, { label: "PHẢI CÀI", icon: "laptop", at: P(8, "cài trên") }] },
  { at: S(9), tag: "GIỚI HẠN", title: "MÃ NGUỒN", steps: [{ label: "CẦN MÃ NGUỒN", icon: "code", at: P(9, "cần mã") }, { label: "ĐÓNG: KÉM", icon: "lock", at: P(9, "kém đi") }] },
  { at: S(10), tag: "CẦN CÓ", title: "TRƯỚC KHI LÀM", steps: [{ label: "PYTHON", icon: "code", at: P(10, "Python") }, { label: "TRẢ PHÍ", icon: "lock", at: P(10, "trả phí") }, { label: "BẢN SAO", icon: "copy", at: P(10, "bản sao") }] },
  { at: S(11), tag: "CỘNG ĐỒNG", title: "GIAO GÌ?", steps: [{ label: "FOLLOW", icon: "user", at: P(11, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(11, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(11, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["hay chỉnh", "nó hướng", "bấm nút", "kéo thanh", "nhưng cuối"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  { at: P(0, "đoạn"), src: SFX.switch, vol: 0.42 }, ...[2, 6, 10, 14, 18].map((d) => ({ at: P(0, "bấm nút") + d, src: SFX.click, vol: 0.3 })), { at: P(0, "vẫn là"), src: SFX.switch, vol: 0.5 },
  { at: P(1, "còn AI") + 9, src: SFX.switch, vol: 0.45 }, { at: P(1, "câu lệnh") - 6, src: SFX.whoosh, vol: 0.28 },
  { at: P(2, "CLI-Anything"), src: SFX.ding, vol: 0.32 }, { at: P(2, "bắc cây") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(2, "thành công"), src: SFX.whoosh, vol: 0.28 }, ...[10, 19, 28].map((d) => ({ at: P(2, "để Claude") + d, src: SFX.click, vol: 0.28 })),
  { at: P(3, "vào phần"), src: SFX.switch, vol: 0.4 }, { at: P(3, "cli-anything", 1) + 27, src: SFX.switch, vol: 0.4 }, { at: P(3, "2 lệnh"), src: SFX.ding, vol: 0.3 },
  ...[2, 11, 20, 29, 38].map((d) => ({ at: P(4, "Cộng đồng") + d, src: SFX.click, vol: 0.22 })), ...["Blender", "GIMP", "Shotcut"].map((t) => ({ at: P(4, t) - 2, src: SFX.click, vol: 0.34 })), { at: P(4, "gom trong") + 8, src: SFX.whoosh, vol: 0.32 }, { at: P(4, "CLI-Hub"), src: SFX.ding, vol: 0.3 },
  { at: P(5, "30 giây"), src: SFX.switch, vol: 0.36 }, { at: P(5, "không cần") + 5, src: SFX.switch, vol: 0.42 },
  ...[0, 5, 10, 15].map((d) => ({ at: P(6, "tự viết") + d, src: SFX.click, vol: 0.24 })), { at: P(6, "viết luôn") + 18, src: SFX.ding, vol: 0.3 },
  { at: P(7, "phút") - 2, src: SFX.ding, vol: 0.28 }, { at: P(8, "cái gì"), src: SFX.switch, vol: 0.45 }, { at: P(8, "Muốn chạy") + 4, src: SFX.switch, vol: 0.36 }, { at: P(8, "cài trên") + 6, src: SFX.ding, vol: 0.28 },
  { at: P(9, "kém đi"), src: SFX.switch, vol: 0.42 }, { at: P(10, "làm trên") - 4, src: SFX.whoosh, vol: 0.3 }, { at: P(10, "đừng giao") + 2, src: SFX.switch, vol: 0.5 }, { at: P(11, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "clianything/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "clianything/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
