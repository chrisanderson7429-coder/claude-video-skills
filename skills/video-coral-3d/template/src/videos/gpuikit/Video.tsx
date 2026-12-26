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

/** Đặt true sau khi đã có public/gpuikit/voice.mp3 (nap-giong.ps1 -Video gpuikit tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "neutral" },
  { at: P(0, "nó ngốn"), pose: "surprised" },
  { at: P(0, "khựng"), pose: "shrug" },
  { at: S(1), pose: "think" },
  { at: P(1, "bên trong"), pose: "surprised" },
  { at: S(2), pose: "happy" },
  { at: P(2, "lại kẹt"), pose: "shrug" },
  { at: P(2, "cái nút"), pose: "think" },
  { at: S(3), pose: "happy" },
  { at: P(3, "giải quyết"), pose: "thumbs" },
  { at: S(4), pose: "palm" },
  { at: P(4, "vẽ giao"), pose: "point" },
  { at: P(4, "120"), pose: "surprised" },
  { at: S(5), pose: "happy" },
  { at: P(5, "biểu mẫu"), pose: "point" },
  { at: P(5, "lấy ra"), pose: "thumbs" },
  { at: S(6), pose: "think" },
  { at: P(6, "Bảng dữ"), pose: "point" },
  { at: P(6, "chỉ vẽ"), pose: "thumbs" },
  { at: S(7), pose: "palm" },
  { at: P(7, "kéo thả"), pose: "point" },
  { at: S(8), pose: "point" },
  { at: P(8, "báo lỗi"), pose: "warn" },
  { at: P(8, "chạy ổn"), pose: "thumbs" },
  { at: S(9), pose: "palm" },
  { at: P(9, "macOS"), pose: "point" },
  { at: P(9, "trên web"), pose: "happy" },
  { at: S(10), pose: "warn" },
  { at: P(10, "vì nó"), pose: "point" },
  { at: P(10, "phát hành"), pose: "thumbs" },
  { at: S(11), pose: "palm" },
  { at: P(11, "bỏ phần"), pose: "warn" },
  { at: P(11, "chỉ giữ"), pose: "point" },
  { at: P(11, "tự thiết"), pose: "happy" },
  { at: S(12), pose: "point" },
  { at: P(12, "là xong"), pose: "thumbs" },
  { at: S(13), pose: "warn" },
  { at: P(13, "biết Rust"), pose: "point" },
  { at: S(14), pose: "palm" },
  { at: P(14, "follow"), pose: "thumbs" },
  { at: P(14, "bình luận"), pose: "point" },
  { at: P(14, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "LÝ DO", title: "BÊN TRONG APP", steps: [{ label: "TRÌNH DUYỆT", icon: "search", at: P(1, "trình duyệt") }] },
  { at: S(2), tag: "RUST", title: "TỰ LÀM HẾT", steps: [{ label: "NÚT", icon: "mouse", at: P(2, "cái nút") }, { label: "BẢNG", icon: "layers", at: P(2, "cái bảng") }, { label: "SOẠN THẢO", icon: "code", at: P(2, "khung soạn") }] },
  { at: S(3), tag: "REPO", title: "GPUI KIT", steps: [{ label: "GIẢI ĐÚNG CHỖ", icon: "check", at: P(3, "đúng chỗ") }] },
  { at: S(4), tag: "BỘ KHUNG", title: "VẼ BẰNG GPU", steps: [{ label: "RUST", icon: "code", at: P(4, "bằng Rust") }, { label: "GPU", icon: "gpu", at: P(4, "card đồ") }, { label: "120 FPS", icon: "bolt", at: P(4, "120") }] },
  { at: S(5), tag: "CÓ SẴN", title: "75+ THÀNH PHẦN", steps: [{ label: "FORM", at: P(5, "biểu mẫu") }, { label: "MENU", at: P(5, "thanh điều") }, { label: "HỘP", at: P(5, "hộp thoại") }, { label: "BIỂU ĐỒ", at: P(5, "biểu đồ") }] },
  { at: S(6), tag: "PHẦN KHÓ 1", title: "BẢNG DỮ LIỆU", steps: [{ label: "CUỘN", icon: "layers", at: P(6, "cuộn được") }, { label: "CHỈ VẼ PHẦN HIỆN", icon: "check", at: P(6, "chỉ vẽ") }] },
  { at: S(7), tag: "PHẦN KHÓ 2", title: "BỐ CỤC PANEL", steps: [{ label: "KÉO", at: P(7, "kéo thả") }, { label: "CHIA", at: P(7, "chia cửa") }, { label: "ĐỔI CỠ", at: P(7, "đổi kích") }] },
  { at: S(8), tag: "PHẦN KHÓ 3", title: "SOẠN CODE", steps: [{ label: "TÔ MÀU", at: P(8, "tô màu") }, { label: "GỢI Ý", at: P(8, "gợi ý") }, { label: "BÁO LỖI", at: P(8, "báo lỗi") }] },
  { at: S(9), tag: "NỀN TẢNG", title: "MỘT MÃ NGUỒN", steps: [{ label: "MAC", at: P(9, "macOS") }, { label: "WIN", at: P(9, "Windows") }, { label: "LINUX", at: P(9, "Linux") }, { label: "WEB", at: P(9, "trên web") }] },
  { at: S(10), tag: "THỰC TẾ", title: "LONGBRIDGE PRO", steps: [{ label: "THƯƠNG MẠI", icon: "cart", at: P(10, "thương mại") }, { label: "PHÁT HÀNH", icon: "check", at: P(10, "phát hành") }] },
  { at: S(11), tag: "TÙY BIẾN", title: "GIAO DIỆN RIÊNG", steps: [{ label: "BỎ VỎ", icon: "layers", at: P(11, "bỏ phần") }, { label: "GIỮ LÕI", icon: "lock", at: P(11, "chỉ giữ") }, { label: "TỰ VẼ", icon: "spark", at: P(11, "tự thiết") }] },
  { at: S(12), tag: "CÀI ĐẶT", title: "1 DÒNG", steps: [{ label: "CARGO", icon: "terminal", at: P(12, "file Cargo") }, { label: "XONG", icon: "check", at: P(12, "là xong") }] },
  { at: S(13), tag: "LƯU Ý", title: "AI DÙNG ĐƯỢC?", steps: [{ label: "LẬP TRÌNH", icon: "code", at: P(13, "lập trình") }, { label: "BIẾT RUST", icon: "terminal", at: P(13, "biết Rust") }] },
  { at: S(14), tag: "CỘNG ĐỒNG", title: "LÀM APP GÌ?", steps: [{ label: "FOLLOW", icon: "user", at: P(14, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(14, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(14, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.28 }))),
  { at: P(0, "bấm vào"), src: SFX.click, vol: 0.5 }, { at: P(1, "bên trong"), src: SFX.whoosh, vol: 0.4 }, { at: P(3, "đúng chỗ"), src: SFX.ding, vol: 0.3 },
  { at: P(5, "lấy ra"), src: SFX.ding, vol: 0.3 }, { at: P(7, "chia cửa"), src: SFX.switch, vol: 0.4 }, { at: P(10, "phát hành"), src: SFX.ding, vol: 0.3 },
  { at: P(11, "bỏ phần"), src: SFX.whoosh, vol: 0.35 }, { at: P(11, "bên trên"), src: SFX.switch, vol: 0.45 }, { at: P(12, "là xong"), src: SFX.ding, vol: 0.35 }, { at: P(14, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "gpuikit/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "gpuikit/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
