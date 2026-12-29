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

/** Đặt true sau khi đã có public/wifi/voice.mp3 (nap-giong.ps1 -Video wifi tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "point" },
  { at: P(0, "xoay vòng"), pose: "shrug" },
  { at: P(0, "đứng hình"), pose: "surprised" },
  { at: P(0, "chơi game"), pose: "warn" },
  { at: P(0, "gọi nhà"), pose: "think" },
  { at: P(0, "Nhiều người"), pose: "point" },
  { at: P(0, "chưa chắc"), pose: "shrug" },
  { at: S(1), pose: "thumbs" },
  { at: P(1, "mà trong"), pose: "surprised" },
  { at: P(1, "Trước khi"), pose: "point" },
  { at: P(1, "thủ phạm"), pose: "happy" },
  { at: S(2), pose: "point" },
  { at: P(2, "chưa thay"), pose: "warn" },
  { at: S(3), pose: "point" },
  { at: P(3, "xem kênh"), pose: "think" },
  { at: P(3, "và máy"), pose: "surprised" },
  { at: S(4), pose: "think" },
  { at: P(4, "thường in"), pose: "point" },
  { at: S(5), pose: "point" },
  { at: P(5, "ảnh đang"), pose: "palm" },
  { at: S(6), pose: "warn" },
  { at: P(6, "Bảo nó"), pose: "point" },
  { at: P(6, "tác dụng"), pose: "thumbs" },
  { at: S(7), pose: "happy" },
  { at: P(7, "liệt kê"), pose: "point" },
  { at: P(7, "cái lạ"), pose: "surprised" },
  { at: S(8), pose: "shrug" },
  { at: P(8, "tivi"), pose: "happy" },
  { at: P(8, "Nếu đúng"), pose: "warn" },
  { at: P(8, "đổi mật"), pose: "point" },
  { at: S(9), pose: "warn" },
  { at: P(9, "hướng dẫn"), pose: "point" },
  { at: S(10), pose: "shrug" },
  { at: P(10, "và Claude"), pose: "point" },
  { at: P(10, "Chỉ làm"), pose: "warn" },
  { at: S(11), pose: "palm" },
  { at: P(11, "follow"), pose: "thumbs" },
  { at: P(11, "bình luận"), pose: "point" },
  { at: P(11, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "CLAUDE CODE", title: "TÌM THỦ PHẠM", steps: [{ label: "NGỐN MẠNG", icon: "bolt", at: P(1, "ngốn") }, { label: "ĐI TÌM", icon: "search", at: P(1, "đi tìm") }] },
  { at: S(2), tag: "BƯỚC 1", title: "CHỈ KIỂM TRA", steps: [{ label: "MỤC CODE", icon: "code", at: P(2, "mục Code") }, { label: "KIỂM TRA", icon: "eye", at: P(2, "chỉ kiểm") }, { label: "CHƯA ĐỔI", icon: "lock", at: P(2, "chưa thay") }] },
  { at: S(3), tag: "BƯỚC 1", title: "NÓ XEM GÌ?", steps: [{ label: "TỐC ĐỘ", icon: "bolt", at: P(3, "tốc độ") }, { label: "KÊNH", icon: "wifi", at: P(3, "kênh") }, { label: "TẢI NGẦM", icon: "download", at: P(3, "tải lên") }] },
  { at: S(4), tag: "SOI SÂU", title: "MẬT KHẨU ROUTER", steps: [{ label: "QUẢN TRỊ", icon: "key", at: P(4, "quản trị") }, { label: "TEM ĐÁY", icon: "search", at: P(4, "tem dưới") }] },
  { at: S(5), tag: "BƯỚC 2", title: "NGUYÊN NHÂN", steps: [{ label: "KÊNH", icon: "wifi", at: P(5, "kênh bị") }, { label: "CẬP NHẬT", icon: "download", at: P(5, "chưa cập") }, { label: "ĐỒNG BỘ", icon: "cloud", at: P(5, "đồng bộ") }] },
  { at: S(6), tag: "BƯỚC 2", title: "SỬA TỪNG BƯỚC", steps: [{ label: "LƯU CŨ", icon: "disk", at: P(6, "lưu cấu") }, { label: "TỪNG BƯỚC", icon: "layers", at: P(6, "từng bước") }, { label: "ĐO LẠI", icon: "bolt", at: P(6, "đo lại") }] },
  { at: S(7), tag: "BƯỚC 3", title: "SOI THIẾT BỊ", steps: [{ label: "LIỆT KÊ", icon: "layers", at: P(7, "liệt kê") }, { label: "CÁI LẠ", icon: "warn", at: P(7, "cái lạ") }] },
  { at: S(8), tag: "BƯỚC 3", title: "AI ĐÂY?", steps: [{ label: "ĐỒ CỦA BẠN", icon: "tv", at: P(8, "tivi") }, { label: "ĐỔI MẬT KHẨU", icon: "key", at: P(8, "đổi mật") }] },
  { at: S(9), tag: "GIỚI HẠN", title: "ROUTER NHÀ MẠNG", steps: [{ label: "KHÓA QUYỀN", icon: "lock", at: P(9, "khóa bớt") }, { label: "TỰ BẤM", icon: "mouse", at: P(9, "tự bấm") }] },
  { at: S(10), tag: "GIỚI HẠN", title: "NHỚ KỸ", steps: [{ label: "GÓI MẠNG", icon: "bolt", at: P(10, "vượt gói") }, { label: "TRẢ PHÍ", icon: "lock", at: P(10, "trả phí") }, { label: "NHÀ MÌNH", icon: "home", at: P(10, "mạng nhà") }] },
  { at: S(11), tag: "CỘNG ĐỒNG", title: "CHẬM LÚC NÀO?", steps: [{ label: "FOLLOW", icon: "user", at: P(11, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(11, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(11, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["họp online", "chơi game", "gọi nhà", "Nhiều người", "tốn tiền"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  { at: P(0, "phim") - 4, src: SFX.click, vol: 0.4 }, { at: P(0, "đứng hình") - 4, src: SFX.switch, vol: 0.35 }, { at: P(0, "lại được"), src: SFX.ding, vol: 0.24 }, { at: P(0, "mới"), src: SFX.click, vol: 0.4 }, { at: P(0, "chưa chắc") + 4, src: SFX.switch, vol: 0.4 },
  { at: P(1, "mà trong") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(1, "thủ phạm"), src: SFX.ding, vol: 0.32 },
  { at: P(2, "mục Code") + 6, src: SFX.click, vol: 0.4 }, { at: P(2, "chưa thay") + 2, src: SFX.switch, vol: 0.45 },
  ...["tìm địa", "xem kênh", "và máy"].map((t) => ({ at: P(3, t) - 3, src: SFX.whoosh, vol: 0.26 })), ...[4, 10, 16, 22, 28, 34].map((d) => ({ at: P(3, "xem kênh") + d, src: SFX.click, vol: 0.2 })),
  { at: P(4, "thường in"), src: SFX.whoosh, vol: 0.3 }, { at: P(4, "dưới đáy") + 13, src: SFX.ding, vol: 0.32 },
  { at: P(6, "đồng ý") + 2, src: SFX.switch, vol: 0.5 }, { at: P(6, "cũ") - 2, src: SFX.switch, vol: 0.4 }, { at: P(6, "giải thích") - 3, src: SFX.whoosh, vol: 0.26 }, ...[11, 18, 25].map((d) => ({ at: P(6, "đo lại") + d, src: SFX.click, vol: 0.28 })),
  ...[0, 9, 18, 27, 36, 45].map((d) => ({ at: P(7, "bảo nó") + 6 + d, src: SFX.click, vol: 0.22 })), { at: P(7, "cái lạ"), src: SFX.switch, vol: 0.45 },
  { at: P(8, "của chính"), src: SFX.ding, vol: 0.28 }, { at: P(8, "Nếu đúng") - 3, src: SFX.whoosh, vol: 0.26 }, { at: P(8, "Wi-Fi") + 6, src: SFX.ding, vol: 0.32 },
  ...[0, 6, 12].map((d) => ({ at: P(9, "nhiều khi") + d, src: SFX.switch, vol: 0.32 })), { at: P(9, "tự bấm") + 3, src: SFX.click, vol: 0.45 },
  { at: P(10, "không thể") + 4, src: SFX.switch, vol: 0.45 }, ...["và Claude", "Chỉ làm"].map((t) => ({ at: P(10, t) - 3, src: SFX.whoosh, vol: 0.26 })), { at: P(11, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "wifi/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "wifi/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
