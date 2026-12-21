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

/** Đặt true sau khi đã có public/vork/voice.mp3 (nap-giong.ps1 -Video vork tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "palm" }, { at: P(0, "khó tin,"), pose: "surprised" }, { at: P(0, "nhưng giờ"), pose: "point" },
  { at: S(1), pose: "palm" }, { at: P(1, "Vork,"), pose: "happy" }, { at: P(1, "không giao diện,"), pose: "point" },
  { at: S(2), pose: "palm" }, { at: P(2, "kéo thả"), pose: "thumbs" },
  { at: S(3), pose: "think" }, { at: P(3, "Agent viết"), pose: "point" },
  { at: S(4), pose: "palm" }, { at: P(4, "2.500"), pose: "surprised" }, { at: P(4, "đọc một lần"), pose: "thumbs" },
  { at: S(5), pose: "point" }, { at: P(5, "97"), pose: "surprised" },
  { at: S(6), pose: "think" }, { at: P(6, "Vork nhanh"), pose: "happy" },
  { at: S(7), pose: "point" }, { at: P(7, "Không có GPU"), pose: "palm" },
  { at: S(8), pose: "point" }, { at: P(8, "ra ảnh."), pose: "thumbs" },
  { at: S(9), pose: "palm" },
  { at: S(10), pose: "point" }, { at: P(10, "vài phút"), pose: "thumbs" },
  { at: S(11), pose: "thumbs" }, { at: P(11, "bình luận"), pose: "point" }, { at: P(11, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VORK", title: "3D · VFX", steps: [
    { label: "MÃ NGUỒN MỞ", icon: "code", at: P(1, "mã nguồn mở") }, { label: "CHO AGENT", icon: "spark", at: P(1, "AI agent.") }] },
  { at: S(2), tag: "VÒNG LẶP", title: "TỰ ĐỘNG", steps: [
    { label: "VIẾT", icon: "code", at: P(2, "viết cảnh,") }, { label: "RENDER", icon: "gpu", at: P(2, "render,") }, { label: "CHỈNH", icon: "spark", at: P(2, "chỉnh tiếp,") }] },
  { at: S(3), tag: "CÁCH LÀM", title: "CẢNH = CODE", steps: [
    { label: "HÌNH KHỐI", icon: "cube", at: P(3, "hình khối,") }, { label: "ÁNH SÁNG", icon: "bolt", at: P(3, "ánh sáng") }, { label: "VẬT LÝ", icon: "layers", at: P(3, "vật lý.") }] },
  { at: S(4), tag: "GPU", title: "API GỌN", steps: [
    { label: "RENDER GPU", icon: "gpu", at: P(4, "render thẳng") }, { label: "2.500 TOKEN", icon: "code", at: P(4, "2.500") }] },
  { at: S(5), tag: "TỐC ĐỘ", title: "BẦY CHIM", steps: [
    { label: "1 TRIỆU", icon: "spark", at: P(5, "Một triệu") }, { label: "97 GIÂY", icon: "bolt", at: P(5, "97") }] },
  { at: S(6), tag: "SO SÁNH", title: "VS EEVEE", steps: [
    { label: "×1,1–2,3", icon: "laptop", at: P(6, "1,1") }, { label: "×8–11", icon: "bolt", at: P(6, "8 đến") }] },
  { at: S(7), tag: "CHẠY TRÊN", title: "MỌI HỆ", steps: [
    { label: "LINUX", at: P(7, "Linux,") }, { label: "WINDOWS", at: P(7, "Windows") }, { label: "MACOS", at: P(7, "macOS.") }] },
  { at: S(8), tag: "BẮT ĐẦU", title: "3 LỆNH", steps: [
    { label: "INIT", icon: "terminal", at: P(8, "vork init") }, { label: "SKILLS", icon: "download", at: P(8, "vork skills add") }, { label: "RENDER", icon: "gpu", at: P(8, "vork render") }] },
  { at: S(9), tag: "LƯU Ý", title: "PREVIEW", steps: [
    { label: "RESEARCH", icon: "search", at: P(9, "research preview") }, { label: "MIỄN PHÍ", icon: "gift", at: P(9, "miễn phí") }] },
  { at: S(10), tag: "DÀNH CHO", title: "AI NÊN THỬ", steps: [
    { label: "VIDEO", at: P(10, "video,") }, { label: "GAME", at: P(10, "game") }, { label: "ĐỒ HỌA", at: P(10, "đồ họa") }] },
  { at: S(11), tag: "CỘNG ĐỒNG", title: "HƯỚNG DẪN?", steps: [
    { label: "FOLLOW", icon: "user", at: P(11, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(11, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(11, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.3 }))),
  { at: P(0, "Blender,"), src: SFX.switch, vol: 0.4 }, { at: P(1, "Vork,"), src: SFX.ding, vol: 0.3 },
  { at: P(4, "render thẳng"), src: SFX.whoosh, vol: 0.35 }, { at: P(5, "97"), src: SFX.ding, vol: 0.3 },
  { at: P(6, "8 đến"), src: SFX.ding, vol: 0.3 }, { at: P(8, "ra ảnh."), src: SFX.ding, vol: 0.3 },
  { at: P(11, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "vork/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "vork/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
