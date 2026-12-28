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

/** Đặt true sau khi đã có public/stocktest/voice.mp3 (nap-giong.ps1 -Video stocktest tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "point" },
  { at: P(0, "vì thấy"), pose: "happy" },
  { at: P(0, "giá quay"), pose: "surprised" },
  { at: P(0, "không biết"), pose: "shrug" },
  { at: P(0, "Muốn thử"), pose: "think" },
  { at: P(0, "phải biết"), pose: "warn" },
  { at: P(0, "gom dữ"), pose: "point" },
  { at: P(0, "rồi ngồi"), pose: "think" },
  { at: S(1), pose: "palm" },
  { at: P(1, "Nhưng nói"), pose: "point" },
  { at: P(1, "không phải"), pose: "warn" },
  { at: S(2), pose: "point" },
  { at: P(2, "persistent"), pose: "happy" },
  { at: S(3), pose: "thumbs" },
  { at: P(3, "đổi lại"), pose: "surprised" },
  { at: P(3, "và cần"), pose: "point" },
  { at: S(4), pose: "think" },
  { at: P(4, "điều gì"), pose: "point" },
  { at: S(5), pose: "point" },
  { at: P(5, "và chạy"), pose: "happy" },
  { at: S(6), pose: "thumbs" },
  { at: P(6, "Mở một"), pose: "point" },
  { at: P(6, "không được"), pose: "warn" },
  { at: S(7), pose: "think" },
  { at: P(7, "như lỡ"), pose: "surprised" },
  { at: P(7, "quên tính"), pose: "shrug" },
  { at: P(7, "khoe lãi"), pose: "warn" },
  { at: S(8), pose: "think" },
  { at: P(8, "nên bạn"), pose: "point" },
  { at: S(9), pose: "happy" },
  { at: P(9, "Đăng ký"), pose: "point" },
  { at: P(9, "tiền ảo"), pose: "thumbs" },
  { at: S(10), pose: "warn" },
  { at: S(11), pose: "point" },
  { at: P(11, "chưa có"), pose: "warn" },
  { at: P(11, "nên hãy"), pose: "palm" },
  { at: S(12), pose: "palm" },
  { at: P(12, "follow"), pose: "thumbs" },
  { at: P(12, "bình luận"), pose: "point" },
  { at: P(12, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "GIAO CHO AI", title: "THỬ Ý TƯỞNG", steps: [{ label: "TIỀN GIẢ", icon: "check", at: P(1, "tiền giả") }, { label: "KHÔNG IN TIỀN", icon: "warn", at: P(1, "không phải") }] },
  { at: S(2), tag: "BƯỚC 1", title: "MỞ CODEX", steps: [{ label: "CODEX", icon: "terminal", at: P(2, "Codex") }, { label: "ASTRA", icon: "spark", at: P(2, "GPT") }, { label: "PERSISTENT", icon: "infinity", at: P(2, "persistent") }] },
  { at: S(3), tag: "PERSISTENT", title: "ĐƯỢC VÀ MẤT", steps: [{ label: "NHIỀU GIỜ", icon: "clock", at: P(3, "nhiều giờ") }, { label: "HẠN MỨC", icon: "bolt", at: P(3, "tốn hạn") }, { label: "TRẢ PHÍ", icon: "lock", at: P(3, "trả phí") }] },
  { at: S(4), tag: "BƯỚC 2", title: "PHÂN TÍCH", steps: [{ label: "BIẾN ĐỘNG", icon: "bolt", at: P(4, "biến động") }, { label: "24 GIỜ", icon: "clock", at: P(4, "24") }] },
  { at: S(5), tag: "BƯỚC 3", title: "ĐỀ XUẤT, CHẠY THỬ", steps: [{ label: "5 CHIẾN LƯỢC", icon: "layers", at: P(5, "5 chiến") }, { label: "NHIỀU NĂM", icon: "disk", at: P(5, "chạy thử") }] },
  { at: S(6), tag: "BƯỚC 4", title: "SOI LỖI", steps: [{ label: "CHAT 2", icon: "chat", at: P(6, "thứ hai") }, { label: "KHÔNG SỬA", icon: "lock", at: P(6, "không được") }, { label: "KHÔNG TIN", icon: "eye", at: P(6, "không tin") }] },
  { at: S(7), tag: "BƯỚC 4", title: "LOẠI GIAN LẬN", steps: [{ label: "NGÀY MAI", icon: "eye", at: P(7, "ngày mai") }, { label: "PHÍ", icon: "warn", at: P(7, "quên tính") }, { label: "ÍT LỆNH", icon: "layers", at: P(7, "vài lệnh") }] },
  { at: S(8), tag: "NHỚ", title: "TỰ XEM LẠI", steps: [{ label: "VẪN LÀ AI", icon: "chip", at: P(8, "vẫn là") }, { label: "BẠN XEM", icon: "eye", at: P(8, "phải tự") }] },
  { at: S(9), tag: "BƯỚC 5", title: "GIẢ LẬP", steps: [{ label: "ALPACA", icon: "plug", at: P(9, "Alpaca") }, { label: "EMAIL", icon: "mail", at: P(9, "email") }, { label: "TIỀN ẢO", icon: "check", at: P(9, "tiền ảo") }] },
  { at: S(10), tag: "LƯU Ý", title: "KHÔNG ĐẢM BẢO", steps: [{ label: "DỮ LIỆU CŨ", icon: "disk", at: P(10, "dữ liệu") }, { label: "GIẢ LẬP", icon: "laptop", at: P(10, "giả lập") }] },
  { at: S(11), tag: "VIỆT NAM", title: "NGOẠI HỐI", steps: [{ label: "CHƯA CÓ KÊNH", icon: "warn", at: P(11, "chưa có") }, { label: "HỌC VÀ THỬ", icon: "check", at: P(11, "học") }] },
  { at: S(12), tag: "CỘNG ĐỒNG", title: "BẠN THỬ GÌ?", steps: [{ label: "FOLLOW", icon: "user", at: P(12, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(12, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(12, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["vì thấy", "giá quay", "không biết", "Muốn thử", "phải biết", "gom dữ", "rồi ngồi"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  { at: P(0, "cổ phiếu") - 5, src: SFX.click, vol: 0.4 }, ...[0, 10, 20].map((d) => ({ at: P(0, "vì thấy") + d, src: SFX.click, vol: 0.2 })),
  { at: P(0, "giá quay") + 9, src: SFX.switch, vol: 0.45 }, ...[6, 14, 22, 30].map((d) => ({ at: P(0, "không biết") + d, src: SFX.click, vol: 0.22 })), ...[2, 14, 26].map((d) => ({ at: P(0, "Muốn thử") + d, src: SFX.switch, vol: 0.28 })),
  { at: P(1, "in tiền") + 2, src: SFX.switch, vol: 0.5 }, { at: P(2, "persistent") + 10, src: SFX.ding, vol: 0.32 }, { at: P(3, "trả phí") - 2, src: SFX.ding, vol: 0.26 },
  ...["đổi lại", "và cần"].map((t) => ({ at: P(3, t) - 3, src: SFX.whoosh, vol: 0.26 })), ...[0, 12, 24, 36, 48].map((d) => ({ at: P(5, "và chạy") + 2 + d, src: SFX.click, vol: 0.2 })),
  { at: P(6, "đáng tiền"), src: SFX.ding, vol: 0.32 }, { at: P(6, "người kiểm") - 2, src: SFX.switch, vol: 0.4 },
  { at: P(7, "ngày mai") + 4, src: SFX.switch, vol: 0.45 }, { at: P(7, "phí") + 4, src: SFX.switch, vol: 0.45 }, { at: P(7, "khoe lãi") + 14, src: SFX.switch, vol: 0.45 },
  { at: P(8, "nên bạn"), src: SFX.whoosh, vol: 0.3 }, { at: P(9, "Alpaca"), src: SFX.switch, vol: 0.4 }, { at: P(9, "tiền trong") + 2, src: SFX.ding, vol: 0.28 },
  { at: P(10, "không đảm") + 2, src: SFX.switch, vol: 0.5 }, { at: P(11, "tự chuyển") + 12, src: SFX.switch, vol: 0.45 }, { at: P(11, "nên hãy"), src: SFX.whoosh, vol: 0.3 }, { at: P(12, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "stocktest/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "stocktest/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
