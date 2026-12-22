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

/** Đặt true sau khi đã có public/skillweb/voice.mp3 (nap-giong.ps1 -Video skillweb tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "shrug" }, { at: P(0, "nền tím,"), pose: "surprised" }, { at: P(0, "y hệt"), pose: "shrug" },
  { at: S(1), pose: "warn" }, { at: P(1, "mà bạn"), pose: "think" },
  { at: S(2), pose: "palm" }, { at: P(2, "bằng skill."), pose: "happy" }, { at: P(2, "5 skill"), pose: "point" },
  { at: S(3), pose: "point" }, { at: S(4), pose: "palm" }, { at: P(4, "dựng ra"), pose: "point" }, { at: P(4, "hiệu ứng"), pose: "happy" },
  { at: S(5), pose: "point" }, { at: P(5, "nổi bật"), pose: "thumbs" }, { at: S(6), pose: "think" }, { at: P(6, "chỉ ra"), pose: "point" },
  { at: S(7), pose: "point" }, { at: S(8), pose: "palm" }, { at: P(8, "biến một"), pose: "surprised" }, { at: P(8, "thành giao diện"), pose: "thumbs" },
  { at: S(9), pose: "point" }, { at: P(9, "trang nào"), pose: "warn" }, { at: S(10), pose: "surprised" }, { at: P(10, "mỗi lần"), pose: "point" }, { at: P(10, "không trùng"), pose: "thumbs" },
  { at: S(11), pose: "point" }, { at: P(11, "ví dụ nút"), pose: "think" }, { at: P(11, "rồi chỉ"), pose: "point" },
  { at: S(12), pose: "palm" }, { at: P(12, "đưa lên"), pose: "thumbs" },
  { at: S(13), pose: "palm" }, { at: P(13, "follow"), pose: "thumbs" }, { at: P(13, "bình luận"), pose: "point" }, { at: P(13, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VẤN ĐỀ", title: "WEB LÀM BẰNG AI", steps: [{ label: "MẤT KHÁCH", icon: "user", at: P(1, "không tin") }, { label: "KẸT Ý", icon: "search", at: P(1, "sửa chỗ") }] },
  { at: S(2), tag: "GIẢI PHÁP", title: "CÀI SKILL", steps: [1, 2, 3, 4, 5].map((n, k) => ({ label: `${n}`, at: P(2, "5 skill") + k * 6 })) },
  { at: S(3), tag: "SKILL 1/5", title: "TASTE SKILL", steps: [{ label: "132K SAO", icon: "star", at: P(3, "mô tả") }, { label: "1 MÔ TẢ", icon: "chat", at: P(3, "làm web") }] },
  { at: S(4), tag: "SKILL 1/5", title: "KẾT QUẢ", steps: [{ label: "MÀU", at: P(4, "bảng màu,") }, { label: "CHỮ", at: P(4, "cặp phông") }, { label: "BỐ CỤC", at: P(4, "bố cục") }] },
  { at: S(5), tag: "SKILL 2/5", title: "IMPECCABLE", steps: [{ label: "130K SAO", icon: "star", at: P(5, "ngôn ngữ") }, { label: "NỔI BẬT", icon: "bolt", at: P(5, "nổi bật") }] },
  { at: S(6), tag: "SKILL 2/5", title: "KẾT QUẢ", steps: [{ label: "CHẤM ĐIỂM", icon: "star", at: P(6, "chấm điểm") }, { label: "ƯU TIÊN", icon: "check", at: P(6, "chỉ ra") }] },
  { at: S(7), tag: "SKILL 3/5", title: "UNSLOP", steps: [{ label: "32,9K SAO", icon: "star", at: P(7, "gọi nó") }, { label: "/UNSLOP", icon: "terminal", at: P(7, "rồi bảo") }] },
  { at: S(8), tag: "SKILL 3/5", title: "KẾT QUẢ", steps: [{ label: "MÀU", at: P(8, "màu sắc,") }, { label: "CHỮ", at: P(8, "phông chữ,") }, { label: "CÁCH", at: P(8, "khoảng cách,") }, { label: "ICON", at: P(8, "biểu tượng") }] },
  { at: S(9), tag: "SKILL 4/5", title: "HALLMARK", steps: [{ label: "72K SAO", icon: "star", at: P(9, "Skill này") + 24 }, { label: "KHÁC BIỆT", icon: "layers", at: P(9, "giống nhau.") }] },
  { at: S(10), tag: "SKILL 4/5", title: "KẾT QUẢ", steps: [{ label: "50 CHỦ ĐỀ", icon: "layers", at: P(10, "50 chủ đề,") }, { label: "KHÔNG TRÙNG", icon: "check", at: P(10, "không trùng") }] },
  { at: S(11), tag: "SKILL 5/5", title: "RÀ CODE", steps: [{ label: "TIẾP CẬN", icon: "keyboard", at: P(11, "khả năng") }, { label: "FILE:DÒNG", icon: "code", at: P(11, "đúng file") }] },
  { at: S(12), tag: "GỢI Ý", title: "DÙNG KHI NÀO", steps: [{ label: "BẮT ĐẦU", at: P(12, "bắt đầu,") }, { label: "SỬA", at: P(12, "chỉnh sửa,") }, { label: "ĐĂNG", at: P(12, "đưa lên") }] },
  { at: S(13), tag: "CỘNG ĐỒNG", title: "SKILL NÀO?", steps: [{ label: "FOLLOW", icon: "user", at: P(13, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(13, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(13, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.28 }))),
  { at: P(0, "nền tím,"), src: SFX.switch, vol: 0.4 }, { at: P(2, "bằng skill."), src: SFX.ding, vol: 0.3 },
  { at: P(4, "dựng ra"), src: SFX.ding, vol: 0.3 }, { at: P(5, "nổi bật"), src: SFX.ding, vol: 0.3 }, { at: P(8, "thành giao diện"), src: SFX.ding, vol: 0.3 },
  { at: P(10, "không trùng"), src: SFX.ding, vol: 0.3 }, { at: P(11, "thiếu nhãn,"), src: SFX.switch, vol: 0.4 }, { at: P(13, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "skillweb/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "skillweb/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
