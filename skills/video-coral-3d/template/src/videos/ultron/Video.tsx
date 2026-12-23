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

/** Đặt true sau khi đã có public/ultron/voice.mp3 (nap-giong.ps1 -Video ultron tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "think" }, { at: P(0, "nói một câu"), pose: "point" },
  { at: S(1), pose: "happy" }, { at: P(1, "bảo mở"), pose: "point" }, { at: P(1, "miễn phí"), pose: "thumbs" },
  { at: S(2), pose: "point" }, { at: P(2, "OpenJarvis,"), pose: "palm" },
  { at: S(3), pose: "palm" }, { at: P(3, "thời tiết,"), pose: "point" }, { at: P(3, "nhờ nhắc"), pose: "happy" }, { at: P(3, "hay hỏi"), pose: "point" },
  { at: S(4), pose: "palm" }, { at: P(4, "nhưng không"), pose: "warn" },
  { at: S(5), pose: "happy" }, { at: P(5, "nói việc"), pose: "point" }, { at: P(5, "tự bấm,"), pose: "surprised" },
  { at: S(6), pose: "think" }, { at: P(6, "nó sẽ hỏi"), pose: "thumbs" }, { at: P(6, "Muốn dừng"), pose: "warn" },
  { at: S(7), pose: "palm" }, { at: P(7, "ngay trên"), pose: "thumbs" },
  { at: S(8), pose: "point" }, { at: P(8, "chậm hơn"), pose: "shrug" },
  { at: S(9), pose: "happy" }, { at: P(9, "lúc đó"), pose: "warn" },
  { at: S(10), pose: "point" }, { at: P(10, "rồi tải"), pose: "thumbs" },
  { at: S(11), pose: "shrug" }, { at: P(11, "Claude Code"), pose: "happy" }, { at: P(11, "lưu ý"), pose: "warn" },
  { at: S(12), pose: "point" }, { at: S(13), pose: "warn" }, { at: P(13, "nên hãy"), pose: "point" },
  { at: S(14), pose: "palm" }, { at: P(14, "follow"), pose: "thumbs" }, { at: P(14, "bình luận"), pose: "point" }, { at: P(14, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "TRỢ LÝ", title: "TRÊN MÁY BẠN", steps: [{ label: "TRẢ LỜI", icon: "mic", at: P(1, "trả lời") }, { label: "MỞ APP", icon: "laptop", at: P(1, "là nó mở,") }, { label: "0 ĐỒNG", icon: "gift", at: P(1, "miễn phí") }] },
  { at: S(2), tag: "TÊN GỌI", title: "OPEN ULTRON", steps: [{ label: "OPENJARVIS", icon: "layers", at: P(2, "OpenJarvis,") }, { label: "STANFORD", icon: "search", at: P(2, "Stanford") }] },
  { at: S(3), tag: "CÁCH DÙNG", title: "NÓI ULTRON", steps: [{ label: "TRỜI", at: P(3, "thời tiết,") }, { label: "LỊCH", at: P(3, "hỏi cuộc họp") }, { label: "NHẮC", at: P(3, "nhờ nhắc") }, { label: "MÀN", at: P(3, "hay hỏi") }] },
  { at: S(4), tag: "THƯ + LỊCH", title: "GOOGLE", steps: [{ label: "ĐỌC", icon: "mail", at: P(4, "đọc được") }, { label: "NHÁP", icon: "chat", at: P(4, "soạn nháp") }, { label: "CHỜ BẠN", icon: "lock", at: P(4, "nhưng không") }] },
  { at: S(5), tag: "PILOT", title: "TỰ ĐIỀU KHIỂN", steps: [{ label: "BẤM", at: P(5, "tự bấm,") }, { label: "CUỘN", at: P(5, "cuộn") }, { label: "GÕ", at: P(5, "gõ") }] },
  { at: S(6), tag: "PILOT", title: "BẠN QUYẾT", steps: [{ label: "HỎI LẠI", icon: "chat", at: P(6, "nó sẽ hỏi") }, { label: "DỪNG", icon: "warn", at: P(6, "Esc") }] },
  { at: S(7), tag: "RIÊNG TƯ", title: "TRÊN MÁY", steps: [{ label: "TỪ GỌI", icon: "mic", at: P(7, "từ gọi") }, { label: "GIỌNG → CHỮ", at: P(7, "chuyển giọng") }] },
  { at: S(8), tag: "CÁCH 1", title: "KHÔNG MẠNG", steps: [{ label: "OLLAMA", icon: "cube", at: P(8, "Ollama,") }, { label: "CHẬM HƠN", icon: "battery", at: P(8, "chậm hơn") }] },
  { at: S(9), tag: "CÁCH 2", title: "NHANH HƠN", steps: [{ label: "KEY FREE", icon: "key", at: P(9, "key miễn phí") }, { label: "GỬI ĐI", icon: "cloud", at: P(9, "gửi lên") }] },
  { at: S(10), tag: "CÀI ĐẶT", title: "WINDOWS", steps: [{ label: "CHUẨN BỊ", icon: "check", at: P(10, "micro,") }, { label: "TẢI VỀ", icon: "download", at: P(10, "rồi tải") }] },
  { at: S(11), tag: "CÀI ĐẶT", title: "NHỜ AI", steps: [{ label: "CLAUDE CODE", icon: "terminal", at: P(11, "Claude Code") }, { label: "TRẢ PHÍ", icon: "warn", at: P(11, "trả phí.") }] },
  { at: S(12), tag: "THÊM", title: "ĐIỆN THOẠI", steps: [{ label: "THỬ NGHIỆM", icon: "search", at: P(12, "thử nghiệm") }, { label: "ANDROID", icon: "phone", at: P(12, "Android.") }] },
  { at: S(13), tag: "LƯU Ý", title: "BẢO MẬT", steps: [{ label: "ĐỌC KỸ", icon: "shield", at: P(13, "đọc kỹ") }, { label: "CẤP QUYỀN", icon: "key", at: P(13, "cấp quyền.") }] },
  { at: S(14), tag: "CỘNG ĐỒNG", title: "GIAO VIỆC GÌ?", steps: [{ label: "FOLLOW", icon: "user", at: P(14, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(14, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(14, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.28 }))),
  { at: P(1, "là nó mở,"), src: SFX.ding, vol: 0.3 }, { at: P(4, "nhưng không"), src: SFX.switch, vol: 0.4 }, { at: P(5, "bật lên,"), src: SFX.switch, vol: 0.45 },
  { at: P(6, "Esc"), src: SFX.click, vol: 0.5 }, { at: P(6, "hai lần"), src: SFX.click, vol: 0.5 }, { at: P(7, "ngay trên"), src: SFX.ding, vol: 0.3 },
  { at: P(13, "phần bảo mật"), src: SFX.ding, vol: 0.3 }, { at: P(14, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "ultron/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "ultron/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
