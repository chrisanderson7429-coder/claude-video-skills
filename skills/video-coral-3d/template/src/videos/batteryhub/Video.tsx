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

/** Đặt true sau khi đã có public/batteryhub/voice.mp3 (nap-giong.ps1 -Video batteryhub tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "surprised" }, { at: P(0, "tai nghe"), pose: "warn" }, { at: P(0, "mà trước"), pose: "shrug" },
  { at: S(1), pose: "think" }, { at: P(1, "vừa nặng"), pose: "shrug" },
  { at: S(2), pose: "point" }, { at: P(2, "thanh taskbar"), pose: "happy" },
  { at: S(3), pose: "palm" }, { at: P(3, "7.900"), pose: "happy" },
  { at: S(4), pose: "point" }, { at: P(4, "không có"), pose: "thumbs" },
  { at: S(5), pose: "palm" }, { at: P(5, "không cần"), pose: "point" },
  { at: S(6), pose: "thumbs" },
  { at: S(7), pose: "point" }, { at: P(7, "đang sạc"), pose: "happy" },
  { at: S(8), pose: "palm" }, { at: P(8, "tiếng Việt."), pose: "thumbs" },
  { at: S(9), pose: "warn" }, { at: P(9, "bạn nhớ"), pose: "point" },
  { at: S(10), pose: "think" }, { at: P(10, "Bình luận"), pose: "point" }, { at: P(10, "Follow"), pose: "thumbs" }, { at: P(10, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VẤN ĐỀ", title: "XEM PIN", steps: [
    { label: "NẶNG", icon: "cube", at: P(1, "vừa nặng") }, { label: "PHIỀN", icon: "warn", at: P(1, "vừa phiền.") }] },
  { at: S(2), tag: "GIẢI PHÁP", title: "TASKBAR", steps: [
    { label: "CHUỘT", icon: "mouse", at: P(2, "pin của") }, { label: "TAI NGHE", icon: "headset", at: P(2, "pin của") + 5 }, { label: "BÀN PHÍM", icon: "keyboard", at: P(2, "pin của") + 10 }] },
  { at: S(3), tag: "BATTERYHUB", title: "MIỄN PHÍ", steps: [
    { label: "MÃ NGUỒN MỞ", icon: "code", at: P(3, "mã nguồn mở") }, { label: "7.900 SAO", icon: "star", at: P(3, "7.900") }] },
  { at: S(4), tag: "SIÊU NHẸ", title: "TÀI NGUYÊN", steps: [
    { label: "350 KB", icon: "download", at: P(4, "350") }, { label: "2 MB RAM", icon: "ram", at: P(4, "2 MB") }, { label: "0 NỀN", icon: "check", at: P(4, "không có") }] },
  { at: S(5), tag: "TRỰC TIẾP", title: "BỎ APP HÃNG", steps: [
    { label: "LOGITECH", at: P(5, "Logitech") }, { label: "RAZER", at: P(5, "Razer") }, { label: "CORSAIR", at: P(5, "Corsair") }] },
  { at: S(6), tag: "HỖ TRỢ", title: "4 LOẠI", steps: [
    { label: "CHUỘT", at: P(6, "chuột") }, { label: "TAI NGHE", at: P(6, "tai nghe,") }, { label: "PHÍM", at: P(6, "bàn phím") }, { label: "TAY CẦM", at: P(6, "tay cầm") }] },
  { at: S(7), tag: "TRẠNG THÁI", title: "MÀU PIN", steps: [
    { label: "PIN YẾU", icon: "battery", at: P(7, "màu đỏ,") }, { label: "ĐANG SẠC", icon: "bolt", at: P(7, "tia sét") }] },
  { at: S(8), tag: "CÀI ĐẶT", title: "WINDOWS", steps: [
    { label: "VÀI GIÂY", icon: "bolt", at: P(8, "vài giây,") }, { label: "KO ADMIN", icon: "shield", at: P(8, "quyền admin,") }, { label: "TIẾNG VIỆT", icon: "chat", at: P(8, "tiếng Việt.") }] },
  { at: S(9), tag: "LƯU Ý", title: "AN TOÀN", steps: [
    { label: "CHƯA KÝ SỐ", icon: "lock", at: P(9, "ký số") }, { label: "GITHUB GỐC", icon: "check", at: P(9, "GitHub") }] },
  { at: S(10), tag: "CỘNG ĐỒNG", title: "HÃNG NÀO?", steps: [
    { label: "BÌNH LUẬN", icon: "chat", at: P(10, "Bình luận") }, { label: "FOLLOW", icon: "user", at: P(10, "Follow") }, { label: "CHIA SẺ", icon: "share", at: P(10, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.3 }))),
  { at: P(0, "tắt ngúm,"), src: SFX.switch, vol: 0.45 }, { at: P(0, "hết pin,"), src: SFX.switch, vol: 0.45 },
  { at: P(2, "thanh taskbar"), src: SFX.ding, vol: 0.3 }, { at: P(3, "BatteryHub,"), src: SFX.ding, vol: 0.3 },
  { at: P(7, "màu đỏ,"), src: SFX.whip, vol: 0.3 }, { at: P(7, "tia sét"), src: SFX.ding, vol: 0.3 },
  { at: P(9, "cảnh báo,"), src: SFX.switch, vol: 0.4 }, { at: P(10, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "batteryhub/voice.mp3" : null, tail: 30,
  // nhạc nền 16% (~ -16 dB), to hơn video Strata một chút nhưng vẫn dưới giọng
  music: HAS_VOICE ? { src: "batteryhub/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
