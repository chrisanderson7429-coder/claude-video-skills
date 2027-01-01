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

/** Đặt true sau khi đã có public/apianything/voice.mp3 (nap-giong.ps1 -Video apianything tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "point" },
  { at: P(0, "rồi ngồi"), pose: "surprised" },
  { at: P(0, "chờ trang"), pose: "think" },
  { at: P(0, "mò từng"), pose: "point" },
  { at: P(0, "bấm trượt"), pose: "shrug" },
  { at: P(0, "mà sốt"), pose: "surprised" },
  { at: S(1), pose: "think" },
  { at: P(1, "trang đổi"), pose: "point" },
  { at: P(1, "đứng hình"), pose: "shrug" },
  { at: S(2), pose: "palm" },
  { at: P(2, "API Anything"), pose: "happy" },
  { at: P(2, "học một"), pose: "point" },
  { at: P(2, "gọi thẳng"), pose: "thumbs" },
  { at: S(3), pose: "point" },
  { at: P(3, "phía sau"), pose: "surprised" },
  { at: P(3, "chỉ một"), pose: "point" },
  { at: S(4), pose: "think" },
  { at: P(4, "lưu lại"), pose: "point" },
  { at: P(4, "Lần sau"), pose: "happy" },
  { at: P(4, "không cần"), pose: "thumbs" },
  { at: S(5), pose: "happy" },
  { at: P(5, "Google Maps"), pose: "point" },
  { at: P(5, "Muốn dạy"), pose: "palm" },
  { at: P(5, "lúc học"), pose: "point" },
  { at: S(6), pose: "point" },
  { at: P(6, "chọn"), pose: "happy" },
  { at: P(6, "khởi động"), pose: "thumbs" },
  { at: S(7), pose: "think" },
  { at: P(7, "18"), pose: "point" },
  { at: P(7, "6"), pose: "surprised" },
  { at: P(7, "Google Flights"), pose: "point" },
  { at: P(7, "Nhưng YouTube"), pose: "palm" },
  { at: P(7, "không phải"), pose: "shrug" },
  { at: S(8), pose: "warn" },
  { at: P(8, "Thao tác"), pose: "point" },
  { at: P(8, "mặc định"), pose: "warn" },
  { at: S(9), pose: "point" },
  { at: P(9, "mà nhiều"), pose: "think" },
  { at: P(9, "cấm truy"), pose: "warn" },
  { at: S(10), pose: "palm" },
  { at: P(10, "từ chối"), pose: "warn" },
  { at: S(11), pose: "happy" },
  { at: P(11, "lặp đi"), pose: "thumbs" },
  { at: S(12), pose: "palm" },
  { at: P(12, "follow"), pose: "thumbs" },
  { at: P(12, "bình luận"), pose: "point" },
  { at: P(12, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VÌ SAO?", title: "AGENT CHẬM", steps: [{ label: "LÂU", icon: "clock", at: P(1, "Vừa lâu") }, { label: "TỐN TOKEN", icon: "bolt", at: P(1, "tốn token") }, { label: "ĐỨNG HÌNH", icon: "pause", at: P(1, "đứng hình") }] },
  { at: S(2), tag: "API ANYTHING", title: "HƯỚNG KHÁC", steps: [{ label: "HỌC 1 LẦN", icon: "file", at: P(2, "học một") }, { label: "GỌI THẲNG", icon: "bolt", at: P(2, "gọi thẳng") }] },
  { at: S(3), tag: "CÁCH LÀM", title: "PHÍA SAU TRANG", steps: [{ label: "NHIỀU YÊU CẦU", icon: "link", at: P(3, "rất nhiều") }, { label: "1 CÁI ĐÚNG", icon: "check", at: P(3, "chỉ một") }] },
  { at: S(4), tag: "CÁCH LÀM", title: "LƯU THÀNH MẪU", steps: [{ label: "LƯU", icon: "disk", at: P(4, "lưu lại") }, { label: "CHỖ TRỐNG", icon: "search", at: P(4, "chừa chỗ") }, { label: "GỬI", icon: "share", at: P(4, "rồi gửi") }] },
  { at: S(5), tag: "TRANG WEB", title: "DẠY SẴN + MỚI", steps: [{ label: "DẠY SẴN", icon: "check", at: P(5, "dạy sẵn") }, { label: "GIÁ TRỊ", icon: "file", at: P(5, "giá trị") }, { label: "CHROMIUM", icon: "laptop", at: P(5, "Chromium") }] },
  { at: S(6), tag: "CÀI ĐẶT", title: "MỘT LỆNH", steps: [{ label: "GÕ LỆNH", icon: "terminal", at: P(6, "npx") }, { label: "CHỌN AGENT", icon: "user", at: P(6, "chọn") }, { label: "MỞ LẠI", icon: "bolt", at: P(6, "khởi động") }] },
  { at: S(7), tag: "SỐ ĐO", title: "DỰ ÁN TỰ ĐO", steps: [{ label: "MAPS", icon: "search", at: P(7, "6") }, { label: "FLIGHTS", icon: "clock", at: P(7, "14") }, { label: "YOUTUBE", icon: "film", at: P(7, "gần như") }] },
  { at: S(8), tag: "NHỚ 3 ĐIỀU", title: "ĐIỀU 1", steps: [{ label: "THAO TÁC GHI", icon: "file", at: P(8, "Thao tác") }, { label: "BỊ TẮT", icon: "lock", at: P(8, "mặc định") }] },
  { at: S(9), tag: "NHỚ 3 ĐIỀU", title: "ĐIỀU 2", steps: [{ label: "COOKIE", icon: "copy", at: P(9, "cookie") }, { label: "BỊ CẤM", icon: "warn", at: P(9, "cấm truy") }, { label: "BỊ KHÓA", icon: "lock", at: P(9, "bị khóa") }] },
  { at: S(10), tag: "NHỚ 3 ĐIỀU", title: "ĐIỀU 3", steps: [{ label: "DỮ LIỆU", icon: "share", at: P(10, "dữ liệu") }, { label: "TỪ CHỐI", icon: "check", at: P(10, "từ chối") }] },
  { at: S(11), tag: "HỢP NHẤT", title: "TRA CỨU", steps: [{ label: "LẶP LẠI", icon: "clock", at: P(11, "lặp đi") }, { label: "MỖI NGÀY", icon: "calendar", at: P(11, "mỗi ngày") }] },
  { at: S(12), tag: "CỘNG ĐỒNG", title: "TRANG NÀO?", steps: [{ label: "FOLLOW", icon: "user", at: P(12, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(12, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(12, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["rồi ngồi", "chờ trang", "mò từng", "bấm trượt", "mà sốt"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  ...[0, 8, 16, 24].map((d) => ({ at: P(0, "rồi ngồi") + d, src: SFX.click, vol: 0.28 })), ...[0, 6, 12, 18].map((d) => ({ at: P(0, "mò từng") + d, src: SFX.click, vol: 0.28 })),
  { at: P(0, "hay dò"), src: SFX.switch, vol: 0.34 },
  { at: P(0, "bấm trượt") + 3, src: SFX.switch, vol: 0.4 },
  { at: P(0, "bấm trượt") + 11, src: SFX.switch, vol: 0.4 },
  { at: P(0, "bấm trượt") + 19, src: SFX.switch, vol: 0.4 },
  { at: P(0, "sốt hết"), src: SFX.switch, vol: 0.5 },
  { at: P(1, "tốn token") - 3, src: SFX.switch, vol: 0.38 },
  { at: P(1, "trang đổi") - 3, src: SFX.whoosh, vol: 0.26 },
  { at: P(1, "đứng hình") - 2, src: SFX.switch, vol: 0.48 },
  { at: P(2, "API Anything"), src: SFX.ding, vol: 0.32 },
  { at: P(2, "học một") - 5, src: SFX.whoosh, vol: 0.26 },
  { at: P(2, "gọi thẳng"), src: SFX.whoosh, vol: 0.32 },
  { at: P(2, "khỏi phải"), src: SFX.switch, vol: 0.4 },
  { at: P(3, "phía sau"), src: SFX.whoosh, vol: 0.32 },
  { at: P(3, "chỉ một"), src: SFX.switch, vol: 0.42 },
  { at: P(3, "mang đúng"), src: SFX.ding, vol: 0.28 },
  { at: P(4, "lưu lại"), src: SFX.switch, vol: 0.4 },
  { at: P(4, "chừa chỗ"), src: SFX.click, vol: 0.3 },
  { at: P(4, "điền vào") - 3, src: SFX.whoosh, vol: 0.28 },
  { at: P(4, "rồi gửi") + 4, src: SFX.ding, vol: 0.3 },
  { at: P(4, "không cần"), src: SFX.switch, vol: 0.36 },
  { at: P(5, "Google Maps") - 4, src: SFX.whoosh, vol: 0.28 },
  { at: P(5, "YouTube") - 3, src: SFX.whoosh, vol: 0.28 },
  { at: P(5, "Google Flights") - 3, src: SFX.whoosh, vol: 0.28 },
  { at: P(5, "Muốn dạy") - 3, src: SFX.whoosh, vol: 0.26 },
  { at: P(5, "vài giá") - 2, src: SFX.click, vol: 0.3 },
  { at: P(5, "vài giá") + 4, src: SFX.click, vol: 0.3 },
  { at: P(5, "vài giá") + 10, src: SFX.click, vol: 0.3 },
  { at: P(5, "lúc học"), src: SFX.ding, vol: 0.26 },
  { at: P(6, "setup") + 6, src: SFX.ding, vol: 0.28 },
  { at: P(6, "Claude Code"), src: SFX.click, vol: 0.34 },
  { at: P(6, "Codex"), src: SFX.click, vol: 0.34 },
  { at: P(6, "Cursor"), src: SFX.click, vol: 0.34 },
  { at: P(6, "khởi động"), src: SFX.whoosh, vol: 0.3 },
  { at: P(7, "18"), src: SFX.switch, vol: 0.38 },
  { at: P(7, "6"), src: SFX.ding, vol: 0.3 },
  { at: P(7, "Google Flights") - 4, src: SFX.whoosh, vol: 0.26 },
  { at: P(7, "47"), src: SFX.switch, vol: 0.38 },
  { at: P(7, "14"), src: SFX.ding, vol: 0.3 },
  { at: P(7, "Nhưng YouTube") - 4, src: SFX.whoosh, vol: 0.26 },
  { at: P(7, "gần như"), src: SFX.switch, vol: 0.36 },
  { at: P(7, "không phải"), src: SFX.switch, vol: 0.44 },
  { at: P(8, "3") - 6, src: SFX.ding, vol: 0.3 },
  { at: P(8, "Thao tác") - 3, src: SFX.whoosh, vol: 0.26 },
  { at: P(8, "mặc định"), src: SFX.switch, vol: 0.46 },
  { at: P(9, "sao chép"), src: SFX.whoosh, vol: 0.3 },
  { at: P(9, "mà nhiều"), src: SFX.whoosh, vol: 0.26 },
  { at: P(9, "cấm truy"), src: SFX.switch, vol: 0.46 },
  { at: P(9, "bị khóa") - 2, src: SFX.switch, vol: 0.5 },
  { at: P(10, "từ chối") - 4, src: SFX.switch, vol: 0.44 },
  { at: P(11, "lặp đi") - 2, src: SFX.ding, vol: 0.28 },
  { at: P(12, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "apianything/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "apianything/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
