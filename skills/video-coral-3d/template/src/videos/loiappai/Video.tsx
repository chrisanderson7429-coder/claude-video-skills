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

/** Đặt true sau khi đã có public/loiappai/voice.mp3 (nap-giong.ps1 -Video loiappai tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "palm" }, { at: P(0, "xong việc."), pose: "thumbs" },
  { at: S(1), pose: "think" }, { at: P(1, "hóa đơn"), pose: "surprised" },
  { at: S(2), pose: "warn" }, { at: P(2, "và thường"), pose: "palm" }, { at: P(2, "4 cái bẫy"), pose: "point" },
  { at: S(3), pose: "point" }, { at: P(3, "chẳng tốn"), pose: "shrug" }, { at: P(3, "tấn công,"), pose: "surprised" },
  { at: S(4), pose: "happy" }, { at: P(4, "nhưng không"), pose: "shrug" }, { at: P(4, "Cách phòng"), pose: "point" },
  { at: S(5), pose: "point" }, { at: P(5, "khiếm thị"), pose: "warn" }, { at: P(5, "hàng nghìn"), pose: "surprised" },
  { at: S(6), pose: "palm" }, { at: P(6, "thêm mô tả"), pose: "thumbs" },
  { at: S(7), pose: "point" }, { at: P(7, "chưa đồng ý"), pose: "warn" }, { at: P(7, "năm triệu"), pose: "surprised" },
  { at: S(8), pose: "point" }, { at: P(8, "lưu lại"), pose: "thumbs" },
  { at: S(9), pose: "point" }, { at: P(9, "72.000"), pose: "surprised" }, { at: P(9, "Cảnh báo"), pose: "shrug" },
  { at: S(10), pose: "palm" }, { at: P(10, "điều kiện dừng."), pose: "thumbs" },
  { at: S(11), pose: "happy" }, { at: P(11, "hãy rà"), pose: "point" }, { at: P(11, "rồi chỉ"), pose: "thumbs" },
  { at: S(12), pose: "palm" }, { at: P(12, "follow"), pose: "thumbs" }, { at: P(12, "bình luận"), pose: "point" }, { at: P(12, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "SAU 1 ĐÊM", title: "TRẢ GIÁ", steps: [{ label: "HÓA ĐƠN", icon: "cloud", at: P(1, "hóa đơn") }, { label: "ĐƠN KIỆN", icon: "warn", at: P(1, "lá đơn") }] },
  { at: S(2), tag: "KIỂM TRA", title: "4 CÁI BẪY", steps: [1, 2, 3, 4].map((n, k) => ({ label: `BẪY ${n}`, at: P(2, "4 cái bẫy") + k * 6 })) },
  { at: S(3), tag: "BẪY 1/4", title: "BĂNG THÔNG", steps: [{ label: "TẤN CÔNG", icon: "warn", at: P(3, "tấn công,") }, { label: "100.000$", icon: "cloud", at: P(3, "100.000") }] },
  { at: S(4), tag: "BẪY 1/4", title: "CÁCH PHÒNG", steps: [{ label: "HẠN MỨC", at: P(4, "giới hạn") }, { label: "CHẶN", at: P(4, "chặn") }, { label: "LÁ CHẮN", at: P(4, "chống tấn công.") }] },
  { at: S(5), tag: "BẪY 2/4", title: "TIẾP CẬN", steps: [{ label: "BÀN PHÍM", icon: "keyboard", at: P(5, "bàn phím,") }, { label: "MÔ TẢ ẢNH", icon: "search", at: P(5, "chữ mô tả,") }] },
  { at: S(6), tag: "BẪY 2/4", title: "CÁCH SỬA", steps: [{ label: "PHÍM TAB", icon: "keyboard", at: P(6, "phím Tab") }, { label: "THÊM MÔ TẢ", icon: "check", at: P(6, "thêm mô tả") }] },
  { at: S(7), tag: "BẪY 3/4", title: "NHẮN TIN", steps: [{ label: "500$/TIN", icon: "chat", at: P(7, "500") }, { label: "5 TRIỆU $", icon: "warn", at: P(7, "năm triệu") }] },
  { at: S(8), tag: "BẪY 3/4", title: "CÁCH SỬA", steps: [{ label: "Ô ĐỒNG Ý", icon: "check", at: P(8, "ô đồng ý") }, { label: "BẰNG CHỨNG", icon: "lock", at: P(8, "bằng chứng.") }] },
  { at: S(9), tag: "BẪY 4/4", title: "TỰ GỌI LẠI", steps: [{ label: "72.000$", icon: "cloud", at: P(9, "72.000") }, { label: "KHÔNG DỪNG", icon: "infinity", at: P(9, "vòng lặp") }] },
  { at: S(10), tag: "BẪY 4/4", title: "CÁCH SỬA", steps: [{ label: "GIỚI HẠN", icon: "layers", at: P(10, "số phiên bản") }, { label: "ĐIỂM DỪNG", icon: "check", at: P(10, "điều kiện dừng.") }] },
  { at: S(11), tag: "NHỜ AI", title: "RÀ CẢ 4 LỖI", steps: ["băng thông", "lỗi tiếp cận,", "gửi tin", "vòng lặp"].map((w, k) => ({ label: `BẪY ${k + 1}`, at: P(11, w) })) },
  { at: S(12), tag: "CỘNG ĐỒNG", title: "LỖI NÀO?", steps: [{ label: "FOLLOW", icon: "user", at: P(12, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(12, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(12, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.28 }))),
  { at: P(0, "xong việc."), src: SFX.ding, vol: 0.3 }, { at: P(1, "hoặc"), src: SFX.switch, vol: 0.4 },
  { at: P(4, "xóa nợ,"), src: SFX.ding, vol: 0.3 }, { at: P(6, "phím Tab"), src: SFX.click, vol: 0.5 },
  { at: P(7, "năm triệu"), src: SFX.switch, vol: 0.4 }, { at: P(8, "ô đồng ý"), src: SFX.ding, vol: 0.3 },
  { at: P(9, "72.000"), src: SFX.switch, vol: 0.4 }, { at: P(10, "điều kiện dừng."), src: SFX.ding, vol: 0.3 },
  { at: P(12, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "loiappai/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "loiappai/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
