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

/** Đặt true sau khi đã có public/smooth/voice.mp3 (nap-giong.ps1 -Video smooth tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "shrug" },
  { at: P(0, "muốn đổi"), pose: "happy" },
  { at: P(0, "sợ cài"), pose: "warn" },
  { at: P(0, "chạy nền"), pose: "think" },
  { at: P(0, "gỡ ra"), pose: "point" },
  { at: P(0, "lỗi giao"), pose: "surprised" },
  { at: P(0, "Vậy nên"), pose: "shrug" },
  { at: S(1), pose: "point" },
  { at: P(1, "Smooth"), pose: "happy" },
  { at: P(1, "chỉ một"), pose: "thumbs" },
  { at: P(1, "không cần"), pose: "palm" },
  { at: S(2), pose: "point" },
  { at: P(2, "nổi trên"), pose: "happy" },
  { at: P(2, "từ ứng"), pose: "point" },
  { at: S(3), pose: "palm" },
  { at: P(3, "làm mới"), pose: "thumbs" },
  { at: S(4), pose: "point" },
  { at: P(4, "Đang nghe"), pose: "happy" },
  { at: P(4, "nó tự"), pose: "thumbs" },
  { at: S(5), pose: "point" },
  { at: P(5, "cả hình"), pose: "surprised" },
  { at: S(6), pose: "palm" },
  { at: P(6, "thanh này"), pose: "point" },
  { at: P(6, "bao giờ"), pose: "happy" },
  { at: S(7), pose: "think" },
  { at: P(7, "25 MB"), pose: "thumbs" },
  { at: S(8), pose: "point" },
  { at: P(8, "Nó hiện"), pose: "happy" },
  { at: P(8, "chưa thay"), pose: "thumbs" },
  { at: S(9), pose: "thumbs" },
  { at: P(9, "Không ưng"), pose: "shrug" },
  { at: P(9, "gõ restore"), pose: "point" },
  { at: S(10), pose: "warn" },
  { at: P(10, "Phần mềm"), pose: "point" },
  { at: P(10, "file chưa"), pose: "warn" },
  { at: S(11), pose: "think" },
  { at: P(11, "đừng vội"), pose: "warn" },
  { at: P(11, "đừng tắt"), pose: "warn" },
  { at: S(12), pose: "palm" },
  { at: P(12, "follow"), pose: "thumbs" },
  { at: P(12, "bình luận"), pose: "point" },
  { at: P(12, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "SMOOTH", title: "MÃ NGUỒN MỞ", steps: [{ label: "1 FILE", icon: "cube", at: P(1, "chỉ một") }, { label: "RUST", icon: "code", at: P(1, "viết bằng") }, { label: "0 TÀI KHOẢN", icon: "user", at: P(1, "không cần") }] },
  { at: S(2), tag: "THAY TASKBAR", title: "CỤM KÍNH MỜ", steps: [{ label: "ỨNG DỤNG", icon: "layers", at: P(2, "từ ứng") }, { label: "THỜI TIẾT", icon: "cloud", at: P(2, "thời tiết") }, { label: "CPU RAM", icon: "cpu", at: P(2, "CPU") }] },
  { at: S(3), tag: "LÀM MỚI", title: "3 BẢNG", steps: [{ label: "START", icon: "search", at: P(3, "Start") }, { label: "ALT TAB", icon: "layers", at: P(3, "Alt") }, { label: "CÀI NHANH", icon: "bolt", at: P(3, "bảng cài") }] },
  { at: S(4), tag: "HAY NHẤT", title: "VIÊN THUỐC", steps: [{ label: "NHẠC", icon: "music", at: P(4, "nghe nhạc") }, { label: "HẸN GIỜ", icon: "clock", at: P(4, "hẹn giờ") }, { label: "THÔNG BÁO", icon: "bell", at: P(4, "thông báo") }] },
  { at: S(5), tag: "WIN + V", title: "ĐÃ SAO CHÉP", steps: [{ label: "CHỮ", icon: "keyboard", at: P(5, "những gì") }, { label: "HÌNH ẢNH", icon: "film", at: P(5, "cả hình") }] },
  { at: S(6), tag: "DÙNG AI", title: "HẠN MỨC", steps: [{ label: "ĐÃ DÙNG", icon: "bolt", at: P(6, "đã dùng") }, { label: "LÀM MỚI", icon: "clock", at: P(6, "bao giờ") }] },
  { at: S(7), tag: "NHẸ MÁY", title: "SỐ TÁC GIẢ ĐO", steps: [{ label: "25 MB RAM", icon: "ram", at: P(7, "25 MB") }, { label: "1 MÀN HÌNH", icon: "laptop", at: P(7, "với một") }] },
  { at: S(8), tag: "CHẠY THỬ", title: "THAM SỐ TRY", steps: [{ label: "TẢI FILE", icon: "download", at: P(8, "tải file") }, { label: "TRY", icon: "terminal", at: P(8, "rồi chạy") }, { label: "CHƯA ĐỔI", icon: "check", at: P(8, "chưa thay") }] },
  { at: S(9), tag: "3 LỆNH", title: "CÀI VÀ GỠ", steps: [{ label: "INSTALL", icon: "download", at: P(9, "install") }, { label: "QUIT", icon: "plug", at: P(9, "quit") }, { label: "RESTORE", icon: "check", at: P(9, "restore") }] },
  { at: S(10), tag: "LƯU Ý", title: "CÂN NHẮC TRƯỚC", steps: [{ label: "CÒN MỚI", icon: "clock", at: P(10, "rất mới") }, { label: "CHƯA KÝ SỐ", icon: "warn", at: P(10, "chưa ký") }] },
  { at: S(11), tag: "AN TOÀN", title: "ĐỪNG LÀM", steps: [{ label: "ĐỪNG VỘI", icon: "clock", at: P(11, "đừng vội") }, { label: "ĐỪNG TẮT", icon: "shield", at: P(11, "đừng tắt") }] },
  { at: S(12), tag: "CỘNG ĐỒNG", title: "TASKBAR CỦA BẠN?", steps: [{ label: "FOLLOW", icon: "user", at: P(12, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(12, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(12, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["nhìn mãi", "muốn đổi", "sợ cài", "chạy nền", "gỡ ra", "Vậy nên"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  ...[1, 8, 15, 22, 29].map((d) => ({ at: P(0, "nhìn mãi") + d, src: SFX.click, vol: 0.2 })), ...[2, 9, 16, 23].map((d) => ({ at: P(0, "muốn đổi") + d, src: SFX.click, vol: 0.22 })),
  { at: P(0, "nặng máy"), src: SFX.switch, vol: 0.5 }, { at: P(0, "lỗi giao") - 2, src: SFX.switch, vol: 0.5 }, { at: P(0, "dùng tạm") - 2, src: SFX.switch, vol: 0.45 },
  { at: P(1, "Smooth") - 2, src: SFX.ding, vol: 0.32 }, { at: P(1, "tài khoản") - 2, src: SFX.switch, vol: 0.4 },
  { at: P(3, "làm mới"), src: SFX.ding, vol: 0.3 }, { at: P(4, "để hiện") - 2, src: SFX.whoosh, vol: 0.34 },
  { at: P(5, "Windows"), src: SFX.click, vol: 0.4 }, { at: P(5, "V"), src: SFX.click, vol: 0.4 }, { at: P(6, "làm mới"), src: SFX.ding, vol: 0.3 },
  { at: P(7, "25 MB") - 2, src: SFX.ding, vol: 0.32 }, { at: P(8, "GitHub") + 4, src: SFX.ding, vol: 0.26 }, { at: P(8, "Nó hiện") - 2, src: SFX.click, vol: 0.4 },
  { at: P(9, "có lỗi"), src: SFX.switch, vol: 0.45 }, { at: P(9, "restore") + 6, src: SFX.ding, vol: 0.3 }, { at: P(10, "cân nhắc"), src: SFX.switch, vol: 0.45 },
  ...["mới chạy", "file chưa", "có thể"].map((t) => ({ at: P(10, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  { at: P(11, "đừng vội") - 2, src: SFX.switch, vol: 0.45 }, { at: P(11, "đừng tắt") + 1, src: SFX.switch, vol: 0.5 }, { at: P(12, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "smooth/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "smooth/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
