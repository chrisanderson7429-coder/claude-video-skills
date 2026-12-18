import React from "react";
import { PoseCue } from "./components/Character";
import { HudItem } from "./components/Chrome";
import { SFX, Sfx, ThemeProps, VideoDef, VideoShell } from "./components/VideoShell";
import { S1, S2, S3, S4 } from "./scenes/ScenesA";
import { S5, S6, S7, S8 } from "./scenes/ScenesB";
import { modeOf, sceneStart, SceneProps } from "./scenes/common";
import { phraseFrame, Word } from "./lib";
import { BIG, ICONS, THEMES } from "./data/script";
import wordsJson from "./data/words.json";
import loudJson from "./data/loudness.json";

export const OY_WORDS = wordsJson as Word[];
const OY_LOUD = loudJson as number[];

const SCENES: React.FC<SceneProps>[] = [S1, S2, S3, S4, S5, S6, S7, S8];
/** Đặt true sau khi đã có public/voice.mp3 (chạy nap-giong.ps1). */
export const HAS_VOICE = false;
export const TAIL = 40; // giữ khung cuối sau giọng đọc

const P = phraseFrame;

/** Tư thế nhân vật theo câu. */
const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "palm" }, { at: P(0, "mô hình AI"), pose: "point" }, { at: P(0, "không tốn"), pose: "happy" },
  { at: sceneStart(1), pose: "palm" }, { at: P(1, "dữ liệu"), pose: "point" }, { at: P(1, "rời khỏi máy."), pose: "thumbs" },
  { at: sceneStart(2), pose: "think" }, { at: P(2, "hàng trăm"), pose: "surprised" }, { at: P(2, "mười hai."), pose: "shrug" },
  { at: sceneStart(3), pose: "point" }, { at: P(3, "hàng nghìn"), pose: "palm" }, { at: P(3, "mỗi từ"), pose: "think" },
  { at: sceneStart(4), pose: "point" }, { at: P(4, "RAM,"), pose: "palm" }, { at: P(4, "cùng làm việc"), pose: "happy" },
  { at: sceneStart(5), pose: "palm" }, { at: P(5, "kiểm tra,"), pose: "point" }, { at: P(5, "nhanh hơn hẳn."), pose: "happy" },
  { at: sceneStart(6), pose: "palm" }, { at: P(6, "tải mô hình,"), pose: "point" }, { at: P(6, "trò chuyện"), pose: "thumbs" },
  { at: sceneStart(7), pose: "point" }, { at: P(7, "hướng dẫn"), pose: "thumbs" },
];

/** Thẻ HUD chương ở trái dưới: mỗi đoạn một thẻ, các nút sáng lần lượt theo lời đọc. */
const buildHud = (): HudItem[] => [
  { at: sceneStart(1), tag: "LỢI ÍCH", title: "TẠI MÁY", steps: [
    { label: "0Đ", icon: "gift", at: P(1, "thuê bao,") }, { label: "VÔ HẠN", icon: "infinity", at: P(1, "giới hạn") }, { label: "RIÊNG TƯ", icon: "lock", at: P(1, "rời khỏi máy.") }] },
  { at: sceneStart(2), tag: "VẤN ĐỀ", title: "BỘ NHỚ", steps: [
    { label: "MÁY CHỦ", icon: "cloud", at: P(2, "máy chủ") }, { label: "12 GB", icon: "gpu", at: P(2, "mười hai.") }] },
  { at: sceneStart(3), tag: "MẸO", title: "CHUYÊN GIA", steps: [
    { label: "HÀNG NGHÌN", icon: "cube", at: P(3, "hàng nghìn") }, { label: "VÀI / TỪ", icon: "spark", at: P(3, "vài chuyên gia.") }] },
  { at: sceneStart(4), tag: "CHIA VIỆC", title: "3 NƠI", steps: [
    { label: "GPU", icon: "gpu", at: P(4, "card đồ họa,") }, { label: "RAM", icon: "ram", at: P(4, "RAM,") }, { label: "CPU", icon: "cpu", at: P(4, "bộ xử lý") }] },
  { at: sceneStart(5), tag: "TĂNG TỐC", title: "ĐOÁN TRƯỚC", steps: [
    { label: "ĐOÁN", icon: "spark", at: P(5, "đoán trước") }, { label: "DUYỆT", icon: "check", at: P(5, "kiểm tra,") }, { label: "NHANH", icon: "bolt", at: P(5, "nhanh hơn hẳn.") }] },
  { at: sceneStart(6), tag: "CÀI ĐẶT", title: "3 BƯỚC", steps: [
    { label: "CÀI", icon: "download", at: P(6, "cài") }, { label: "TẢI", icon: "cube", at: P(6, "tải mô hình,") }, { label: "CHAT", icon: "chat", at: P(6, "trò chuyện") }] },
  { at: sceneStart(7), tag: "BÌNH LUẬN", title: "NHẬN LINK", steps: [
    { label: "\"LOCAL\"", icon: "chat", at: P(7, "Bình luận") }, { label: "LINK", icon: "download", at: P(7, "gửi bạn") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: sceneStart(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.35 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.35 }))),
  { at: P(0, "chạy"), src: SFX.click, vol: 0.5 }, { at: P(0, "tháng."), src: SFX.switch, vol: 0.45 },
  { at: P(1, "rời khỏi máy."), src: SFX.ding, vol: 0.35 }, { at: P(2, "mười hai."), src: SFX.whip, vol: 0.35 },
  { at: P(3, "chia"), src: SFX.whoosh, vol: 0.4 }, { at: P(4, "một lúc."), src: SFX.ding, vol: 0.3 },
  { at: P(5, "nhanh hơn hẳn."), src: SFX.ding, vol: 0.3 }, { at: P(7, "gửi bạn"), src: SFX.whoosh, vol: 0.4 },
];

export const DEF: VideoDef = {
  words: OY_WORDS, loud: OY_LOUD, scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "voice.mp3" : null, tail: TAIL,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
