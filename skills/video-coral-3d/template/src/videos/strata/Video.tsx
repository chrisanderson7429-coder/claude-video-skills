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

/** Đặt true sau khi đã có public/strata/voice.mp3 (nap-giong.ps1 -Video strata tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "shrug" }, { at: P(0, "đụng giới hạn"), pose: "warn" }, { at: P(0, "mà code"), pose: "think" },
  { at: S(1), pose: "palm" }, { at: P(1, "khổng lồ"), pose: "point" }, { at: P(1, "Không phí"), pose: "happy" },
  { at: S(2), pose: "palm" }, { at: P(2, "65.000"), pose: "happy" },
  { at: S(3), pose: "think" }, { at: P(3, "hàng trăm"), pose: "surprised" }, { at: P(3, "có khi"), pose: "shrug" },
  { at: S(4), pose: "point" }, { at: P(4, "24.000"), pose: "palm" }, { at: P(4, "mỗi từ"), pose: "think" },
  { at: S(5), pose: "point" }, { at: P(5, "RAM,"), pose: "palm" }, { at: P(5, "Bạn càng"), pose: "happy" },
  { at: S(6), pose: "palm" }, { at: P(6, "kiểm tra,"), pose: "point" }, { at: P(6, "gấp đôi."), pose: "happy" },
  { at: S(7), pose: "thumbs" },
  { at: S(8), pose: "palm" }, { at: P(8, "chọn"), pose: "point" }, { at: P(8, "là agent"), pose: "thumbs" },
  { at: S(9), pose: "warn" }, { at: P(9, "Với model"), pose: "think" }, { at: P(9, "còn máy"), pose: "palm" },
  { at: S(10), pose: "think" }, { at: P(10, "Bình luận"), pose: "point" }, { at: P(10, "Follow"), pose: "thumbs" }, { at: P(10, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "LỢI ÍCH", title: "TẠI MÁY", steps: [
    { label: "0Đ", icon: "gift", at: P(1, "Không phí") }, { label: "VÔ HẠN", icon: "infinity", at: P(1, "không giới hạn") }, { label: "RIÊNG TƯ", icon: "lock", at: P(1, "rời khỏi") }] },
  { at: S(2), tag: "STRATA", title: "MIỄN PHÍ", steps: [
    { label: "MIT", icon: "code", at: P(2, "MIT,") }, { label: "65K SAO", icon: "star", at: P(2, "65.000") }] },
  { at: S(3), tag: "VẤN ĐỀ", title: "BỘ NHỚ", steps: [
    { label: "MÁY CHỦ", icon: "cloud", at: P(3, "máy chủ") }, { label: "12 GB", icon: "gpu", at: P(3, "12 GB.") }] },
  { at: S(4), tag: "BÍ QUYẾT", title: "CHUYÊN GIA", steps: [
    { label: "24.000+", icon: "cube", at: P(4, "24.000") }, { label: "10 / TỪ", icon: "spark", at: P(4, "10 người") }] },
  { at: S(5), tag: "STRATA", title: "CHIA VIỆC", steps: [
    { label: "GPU", icon: "gpu", at: P(5, "card đồ họa,") }, { label: "RAM", icon: "ram", at: P(5, "RAM,") }, { label: "CPU", icon: "cpu", at: P(5, "CPU") }] },
  { at: S(6), tag: "TĂNG TỐC", title: "ĐOÁN TRƯỚC", steps: [
    { label: "ĐOÁN", icon: "spark", at: P(6, "đoán trước") }, { label: "DUYỆT", icon: "check", at: P(6, "kiểm tra,") }, { label: "GẦN ×2", icon: "bolt", at: P(6, "gấp đôi.") }] },
  { at: S(7), tag: "CHẠY TRÊN", title: "MỌI MÁY", steps: [
    { label: "NVIDIA", at: P(7, "Nvidia,") }, { label: "AMD", at: P(7, "AMD,") }, { label: "INTEL", at: P(7, "Intel") }, { label: "MAC", at: P(7, "Mac.") }] },
  { at: S(8), tag: "CÀI ĐẶT", title: "3 BƯỚC", steps: [
    { label: "CÀI APP", icon: "download", at: P(8, "cài app,") }, { label: "CONNECT", icon: "plug", at: P(8, "Strata Connect,") }, { label: "CLAUDE", icon: "terminal", at: P(8, "Claude Code,") }] },
  { at: S(9), tag: "LƯU Ý", title: "CẤU HÌNH", steps: [
    { label: "≥ 64 GB RAM", icon: "ram", at: P(9, "64 GB RAM") }, { label: "MODEL NHỎ", icon: "cube", at: P(9, "model nhỏ.") }] },
  { at: S(10), tag: "CỘNG ĐỒNG", title: "SỐ RAM?", steps: [
    { label: "BÌNH LUẬN", icon: "chat", at: P(10, "Bình luận") }, { label: "FOLLOW", icon: "user", at: P(10, "Follow") }, { label: "CHIA SẺ", icon: "share", at: P(10, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.3 }))),
  { at: P(0, "giới hạn,"), src: SFX.switch, vol: 0.4 }, { at: P(1, "chạy"), src: SFX.click, vol: 0.45 },
  { at: P(1, "rời khỏi"), src: SFX.ding, vol: 0.3 }, { at: P(2, "Strata,"), src: SFX.ding, vol: 0.3 },
  { at: P(3, "12 GB."), src: SFX.whip, vol: 0.3 }, { at: P(4, "chia"), src: SFX.whoosh, vol: 0.35 },
  { at: P(6, "gấp đôi."), src: SFX.ding, vol: 0.3 }, { at: P(9, "chưa đủ."), src: SFX.switch, vol: 0.4 },
  { at: P(10, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "strata/voice.mp3" : null, tail: 30,
  // nhạc nền 10% (~ -20 dB, thấp hơn giọng khoảng 13 dB); đặt null nếu chưa có tệp public/strata/music.mp3
  music: HAS_VOICE ? { src: "strata/music.mp3", volume: 0.1 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
