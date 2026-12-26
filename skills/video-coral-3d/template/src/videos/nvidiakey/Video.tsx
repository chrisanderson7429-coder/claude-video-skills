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

/** Đặt true sau khi đã có public/nvidiakey/voice.mp3 (nap-giong.ps1 -Video nvidiakey tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "point" },
  { at: P(0, "hết token"), pose: "surprised" },
  { at: P(0, "hoặc cuối"), pose: "think" },
  { at: P(0, "giật mình"), pose: "surprised" },
  { at: S(1), pose: "shrug" },
  { at: S(2), pose: "palm" },
  { at: P(2, "đỡ tốn"), pose: "happy" },
  { at: P(2, "đó là"), pose: "point" },
  { at: P(2, "NVIDIA"), pose: "thumbs" },
  { at: S(3), pose: "palm" },
  { at: P(3, "GLM"), pose: "point" },
  { at: P(3, "chính NVIDIA"), pose: "happy" },
  { at: S(4), pose: "happy" },
  { at: P(4, "Đầu tiên"), pose: "point" },
  { at: P(4, "miễn phí"), pose: "thumbs" },
  { at: S(5), pose: "point" },
  { at: P(5, "sao chép"), pose: "happy" },
  { at: P(5, "không cần"), pose: "thumbs" },
  { at: S(6), pose: "palm" },
  { at: P(6, "Công cụ nào"), pose: "point" },
  { at: P(6, "là dùng"), pose: "thumbs" },
  { at: S(7), pose: "warn" },
  { at: P(7, "một lớp"), pose: "point" },
  { at: S(8), pose: "think" },
  { at: P(8, "không phải"), pose: "warn" },
  { at: P(8, "chọn dự án"), pose: "point" },
  { at: S(9), pose: "warn" },
  { at: P(9, "Gói miễn"), pose: "point" },
  { at: P(9, "bị chặn"), pose: "surprised" },
  { at: S(10), pose: "palm" },
  { at: P(10, "không dành"), pose: "warn" },
  { at: S(11), pose: "point" },
  { at: P(11, "đừng đưa"), pose: "warn" },
  { at: S(12), pose: "shrug" },
  { at: S(13), pose: "happy" },
  { at: P(13, "dự phòng"), pose: "thumbs" },
  { at: P(13, "hoặc để"), pose: "think" },
  { at: P(13, "nào hợp"), pose: "point" },
  { at: S(14), pose: "palm" },
  { at: P(14, "follow"), pose: "thumbs" },
  { at: P(14, "bình luận"), pose: "point" },
  { at: P(14, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VẤN ĐỀ", title: "MỖI CÔNG CỤ", steps: [{ label: "TÀI KHOẢN", icon: "user", at: P(1, "một tài") }, { label: "KEY", icon: "key", at: P(1, "một key") }, { label: "TIỀN", icon: "cart", at: P(1, "một khoản") }] },
  { at: S(2), tag: "CÁCH KHÁC", title: "KEY MIỄN PHÍ", steps: [{ label: "HỌC", icon: "search", at: P(2, "học hỏi") }, { label: "THỬ", icon: "code", at: P(2, "làm thử") }, { label: "0 ĐỒNG", icon: "gift", at: P(2, "miễn phí") }] },
  { at: S(3), tag: "MỘT KEY", title: "NHIỀU MÔ HÌNH", steps: [{ label: "GLM", at: P(3, "GLM") }, { label: "KIMI", at: P(3, "Kimi") }, { label: "NEMOTRON", at: P(3, "Nemotron") }] },
  { at: S(4), tag: "BƯỚC 1/3", title: "TẠO TÀI KHOẢN", steps: [{ label: "VÀO TRANG", icon: "search", at: P(4, "build.nvidia.com") }, { label: "ĐĂNG KÝ", icon: "user", at: P(4, "tạo tài") }] },
  { at: S(5), tag: "BƯỚC 2 + 3", title: "LẤY KEY", steps: [{ label: "MÔ HÌNH", at: P(5, "tìm mô") }, { label: "TẠO KEY", at: P(5, "bấm tạo") }, { label: "SAO CHÉP", at: P(5, "sao chép") }] },
  { at: S(6), tag: "GẮN VÀO", title: "CÔNG CỤ CODE", steps: [{ label: "ĐỊA CHỈ", icon: "cloud", at: P(6, "khai báo") }, { label: "KEY", icon: "key", at: P(6, "cùng key") }, { label: "XONG", icon: "check", at: P(6, "là dùng") }] },
  { at: S(7), tag: "CLAUDE CODE", title: "CẦN CHUYỂN ĐỔI", steps: [{ label: "KHÁC CHUẨN", icon: "warn", at: P(7, "chuẩn khác") }, { label: "THÊM PROXY", icon: "plug", at: P(7, "một lớp") }] },
  { at: S(8), tag: "CẨN THẬN", title: "CHỌN PROXY", steps: [{ label: "UY TÍN", icon: "shield", at: P(8, "uy tín") }, { label: "XEM CODE", icon: "code", at: P(8, "xem code") }] },
  { at: S(9), tag: "GIỚI HẠN 1", title: "TỐC ĐỘ", steps: [{ label: "KHOẢNG 40/PHÚT", icon: "bolt", at: P(9, "khoảng 40") }, { label: "DỄ BỊ CHẶN", icon: "lock", at: P(9, "bị chặn") }] },
  { at: S(10), tag: "GIỚI HẠN 2", title: "MỤC ĐÍCH", steps: [{ label: "THỬ NGHIỆM", icon: "check", at: P(10, "thử nghiệm") }, { label: "SẢN PHẨM", icon: "warn", at: P(10, "không dành") }] },
  { at: S(11), tag: "GIỚI HẠN 3", title: "DỮ LIỆU", steps: [{ label: "GỬI ĐI", icon: "cloud", at: P(11, "được gửi") }, { label: "ĐỪNG GỬI MẬT", icon: "lock", at: P(11, "nhạy cảm") }] },
  { at: S(12), tag: "GIỚI HẠN 4", title: "CÓ THỂ ĐỔI", steps: [{ label: "MÔ HÌNH", icon: "cube", at: P(12, "mô hình") }, { label: "ĐIỀU KIỆN", icon: "lock", at: P(12, "điều kiện") }] },
  { at: S(13), tag: "TÓM LẠI", title: "HỢP ĐỂ LÀM GÌ", steps: [{ label: "DỰ PHÒNG", icon: "shield", at: P(13, "dự phòng") }, { label: "THỬ MÔ HÌNH", icon: "search", at: P(13, "thử xem") }] },
  { at: S(14), tag: "CỘNG ĐỒNG", title: "THỬ MÔ HÌNH NÀO?", steps: [{ label: "FOLLOW", icon: "user", at: P(14, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(14, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(14, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.28 }))),
  { at: P(0, "hết token"), src: SFX.switch, vol: 0.45 }, { at: P(2, "miễn phí"), src: SFX.ding, vol: 0.3 }, { at: P(4, "miễn phí"), src: SFX.ding, vol: 0.3 },
  { at: P(5, "bấm tạo"), src: SFX.click, vol: 0.5 }, { at: P(6, "là dùng"), src: SFX.ding, vol: 0.35 }, { at: P(7, "một lớp"), src: SFX.switch, vol: 0.45 },
  { at: P(9, "bị chặn"), src: SFX.switch, vol: 0.45 }, { at: P(11, "nhạy cảm"), src: SFX.switch, vol: 0.4 }, { at: P(13, "khi hết"), src: SFX.ding, vol: 0.3 }, { at: P(14, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "nvidiakey/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "nvidiakey/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
