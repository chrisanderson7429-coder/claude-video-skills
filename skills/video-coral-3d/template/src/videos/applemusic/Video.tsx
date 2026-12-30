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

/** Đặt true sau khi đã có public/applemusic/voice.mp3 (nap-giong.ps1 -Video applemusic tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "shrug" },
  { at: P(0, "nghe trên"), pose: "happy" },
  { at: P(0, "giao diện"), pose: "point" },
  { at: P(0, "lời bài"), pose: "thumbs" },
  { at: P(0, "Vậy mà"), pose: "think" },
  { at: P(0, "còn ai"), pose: "palm" },
  { at: P(0, "không làm"), pose: "shrug" },
  { at: S(1), pose: "surprised" },
  { at: P(1, "tên là"), pose: "point" },
  { at: P(1, "để nghe"), pose: "happy" },
  { at: S(2), pose: "point" },
  { at: P(2, "bìa album"), pose: "surprised" },
  { at: P(2, "lời sáng"), pose: "happy" },
  { at: S(3), pose: "point" },
  { at: P(3, "có chế"), pose: "happy" },
  { at: P(3, "Tác giả"), pose: "think" },
  { at: P(3, "chưa thử"), pose: "warn" },
  { at: S(4), pose: "point" },
  { at: P(4, "chỉnh sped"), pose: "happy" },
  { at: P(4, "và AutoMix"), pose: "point" },
  { at: P(4, "chưa hay"), pose: "shrug" },
  { at: S(5), pose: "palm" },
  { at: P(5, "ghim"), pose: "point" },
  { at: P(5, "điện thoại"), pose: "thumbs" },
  { at: S(6), pose: "happy" },
  { at: P(6, "Tác giả"), pose: "think" },
  { at: P(6, "136"), pose: "point" },
  { at: P(6, "Đổi lại"), pose: "shrug" },
  { at: S(7), pose: "warn" },
  { at: P(7, "nó được"), pose: "point" },
  { at: P(7, "và không"), pose: "warn" },
  { at: S(8), pose: "point" },
  { at: P(8, "đừng dùng"), pose: "warn" },
  { at: S(9), pose: "palm" },
  { at: P(9, "và chỉ"), pose: "point" },
  { at: S(10), pose: "palm" },
  { at: P(10, "follow"), pose: "thumbs" },
  { at: P(10, "bình luận"), pose: "point" },
  { at: P(10, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "APP MỚI", title: "VIẾT BẰNG RUST", steps: [{ label: "RUST", icon: "code", at: P(1, "Rust") }, { label: "GÓI CỦA BẠN", icon: "music", at: P(1, "chính gói") }, { label: "MÁY TÍNH", icon: "laptop", at: P(1, "trên máy") }] },
  { at: S(2), tag: "PHẦN 1", title: "NHÌN", steps: [{ label: "ĐỔI MÀU", icon: "sun", at: P(2, "đổi màu") }, { label: "BÌA ĐỘNG", icon: "image", at: P(2, "bìa album") }, { label: "LỜI", icon: "mic", at: P(2, "lời sáng") }] },
  { at: S(3), tag: "PHẦN 2", title: "CHẤT ÂM", steps: [{ label: "LOSSLESS", icon: "music", at: P(3, "lossless") }, { label: "BIT-PERFECT", icon: "speaker", at: P(3, "Bit-perfect") }, { label: "CHƯA THỬ", icon: "warn", at: P(3, "chưa thử") }] },
  { at: S(4), tag: "PHẦN 3", title: "VỌC ÂM THANH", steps: [{ label: "EQ", icon: "music", at: P(4, "equalizer") }, { label: "TỐC ĐỘ", icon: "clock", at: P(4, "sped up") }, { label: "AUTOMIX", icon: "link", at: P(4, "AutoMix") }] },
  { at: S(5), tag: "PHẦN 4", title: "ĐỒNG BỘ", steps: [{ label: "GHIM", icon: "pin", at: P(5, "ghim") }, { label: "THẢ TIM", icon: "heart", at: P(5, "thả tim") }] },
  { at: S(6), tag: "PHẦN 5", title: "NHẸ", steps: [{ label: "ÍT RAM", icon: "ram", at: P(6, "136") }, { label: "CPU CAO", icon: "cpu", at: P(6, "ngốn CPU") }] },
  { at: S(7), tag: "CẢNH BÁO", title: "RỦI RO", steps: [{ label: "KHÔNG PHẢI APPLE", icon: "warn", at: P(7, "không phải") }, { label: "TÀI KHOẢN", icon: "user", at: P(7, "tài khoản") }] },
  { at: S(8), tag: "CẢNH BÁO", title: "ĐĂNG NHẬP", steps: [{ label: "KHÔNG MÃ HÓA", icon: "key", at: P(8, "không mã") }, { label: "MÁY CHUNG", icon: "user", at: P(8, "đừng dùng") }] },
  { at: S(9), tag: "LƯU Ý", title: "TRƯỚC KHI TẢI", steps: [{ label: "ALPHA", icon: "wrench", at: P(9, "bản alpha") }, { label: "TIẾNG VIỆT", icon: "chat", at: P(9, "chưa có") }, { label: "ĐÚNG REPO", icon: "check", at: P(9, "đúng repo") }] },
  { at: S(10), tag: "CỘNG ĐỒNG", title: "NGHE BẰNG GÌ?", steps: [{ label: "FOLLOW", icon: "user", at: P(10, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(10, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(10, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["nghe trên", "giao diện", "lời bài", "Vậy mà", "còn ai"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  { at: P(0, "trả tiền"), src: SFX.switch, vol: 0.4 }, { at: P(0, "nghe trên") + 9, src: SFX.click, vol: 0.4 }, { at: P(0, "như một"), src: SFX.whoosh, vol: 0.28 }, ...[6, 11, 16].map((d) => ({ at: P(0, "còn ai") + d, src: SFX.click, vol: 0.3 })), { at: P(0, "không làm") - 2, src: SFX.switch, vol: 0.5 },
  { at: P(1, "Rust"), src: SFX.ding, vol: 0.28 }, { at: P(1, "tên là") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(1, "để nghe"), src: SFX.whoosh, vol: 0.28 }, { at: P(1, "của bạn"), src: SFX.ding, vol: 0.28 },
  { at: P(2, "Cả cửa") - 3, src: SFX.whoosh, vol: 0.28 }, ...[0, 11, 22].map((d) => ({ at: P(2, "đổi màu") - 6 + d, src: SFX.click, vol: 0.26 })), { at: P(2, "hiệu ứng"), src: SFX.whoosh, vol: 0.28 }, { at: P(2, "bìa album"), src: SFX.whoosh, vol: 0.26 }, { at: P(2, "lời sáng"), src: SFX.ding, vol: 0.26 },
  { at: P(3, "24-bit"), src: SFX.switch, vol: 0.38 }, { at: P(3, "192"), src: SFX.switch, vol: 0.38 }, { at: P(3, "có chế") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(3, "đưa tín"), src: SFX.whoosh, vol: 0.3 }, { at: P(3, "ra DAC"), src: SFX.ding, vol: 0.28 }, { at: P(3, "Tác giả") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(3, "chưa thử"), src: SFX.switch, vol: 0.42 },
  ...["Có equalizer", "chỉnh sped", "và AutoMix"].map((t) => ({ at: P(4, t) - 3, src: SFX.whoosh, vol: 0.26 })), ...["sped up", "slowed", "reverb"].map((t) => ({ at: P(4, t), src: SFX.switch, vol: 0.34 })), { at: P(4, "chưa hay") - 6, src: SFX.switch, vol: 0.42 },
  { at: P(5, "ghim") - 5, src: SFX.whoosh, vol: 0.26 }, { at: P(5, "thì điện"), src: SFX.whoosh, vol: 0.3 }, { at: P(5, "thì điện") + 12, src: SFX.ding, vol: 0.28 },
  { at: P(6, "Tác giả") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(6, "136"), src: SFX.ding, vol: 0.28 }, { at: P(6, "214"), src: SFX.switch, vol: 0.36 }, { at: P(6, "ngốn CPU") - 2, src: SFX.switch, vol: 0.45 },
  { at: P(7, "nghe kỹ") - 3, src: SFX.ding, vol: 0.32 }, { at: P(7, "không phải"), src: SFX.switch, vol: 0.5 }, { at: P(7, "nó được"), src: SFX.whoosh, vol: 0.28 }, { at: P(7, "nên có"), src: SFX.switch, vol: 0.42 }, { at: P(7, "và không"), src: SFX.switch, vol: 0.42 },
  { at: P(8, "không mã"), src: SFX.switch, vol: 0.45 }, { at: P(8, "đừng dùng"), src: SFX.switch, vol: 0.45 }, { at: P(9, "đúng repo"), src: SFX.ding, vol: 0.3 }, { at: P(10, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "applemusic/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "applemusic/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
