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

/** Đặt true sau khi đã có public/remotionskills/voice.mp3 (nap-giong.ps1 -Video remotionskills tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "palm" }, { at: P(0, "đoán mò,"), pose: "shrug" }, { at: P(0, "sửa hoài"), pose: "warn" },
  { at: S(1), pose: "think" },
  { at: S(2), pose: "point" }, { at: P(2, "Remotion Agent Skills."), pose: "happy" },
  { at: S(3), pose: "palm" }, { at: P(3, "10.000"), pose: "happy" },
  { at: S(4), pose: "point" },
  { at: S(5), pose: "palm" }, { at: P(5, "Claude Code,"), pose: "point" }, { at: P(5, "quy chuẩn"), pose: "thumbs" },
  { at: S(6), pose: "point" },
  { at: S(7), pose: "palm" }, { at: P(7, "phụ đề,"), pose: "point" },
  { at: S(8), pose: "happy" }, { at: P(8, "lần chạy"), pose: "thumbs" },
  { at: S(9), pose: "point" }, { at: P(9, "thực thụ."), pose: "thumbs" },
  { at: S(10), pose: "think" }, { at: P(10, "Bình luận"), pose: "point" }, { at: P(10, "Follow"), pose: "thumbs" }, { at: P(10, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VẤN ĐỀ", title: "AI + VIDEO", steps: [
    { label: "LỆCH NHỊP", icon: "warn", at: S(1) }, { label: "CHƯA DẠY", icon: "lock", at: P(1, "chưa được dạy") }] },
  { at: S(2), tag: "REMOTION", title: "AGENT SKILLS", steps: [
    { label: "CHÍNH HÃNG", icon: "shield", at: P(2, "đội ngũ Remotion") }, { label: "BỘ SKILL", icon: "layers", at: P(2, "bộ skill") }] },
  { at: S(3), tag: "GITHUB", title: "REMOTION-DEV/SKILLS", steps: [
    { label: "CHUẨN", icon: "check", at: P(3, "kỹ năng chuẩn") }, { label: "9,9K SAO", icon: "star", at: P(3, "10.000") }] },
  { at: S(4), tag: "NGÔN NGỮ", title: "JS / TS", steps: [
    { label: "TYPESCRIPT", at: P(4, "TypeScript") }, { label: "JAVASCRIPT", at: P(4, "JavaScript,") }] },
  { at: S(5), tag: "CÀI ĐẶT", title: "1 LỆNH", steps: [
    { label: "CLAUDE", icon: "terminal", at: P(5, "Claude Code,") }, { label: "CURSOR", icon: "code", at: P(5, "Cursor") }, { label: "CODEX", icon: "spark", at: P(5, "Codex") }] },
  { at: S(6), tag: "ĐÃ CÓ", title: "REMOTION", steps: [
    { label: "SKILLS ADD", icon: "terminal", at: P(6, "npx") }] },
  { at: S(7), tag: "14 SKILL", title: "CHUYÊN BIỆT", steps: [
    { label: "TẠO", icon: "spark", at: P(7, "khởi tạo") }, { label: "PHỤ ĐỀ", icon: "chat", at: P(7, "phụ đề,") }, { label: "XUẤT", icon: "download", at: P(7, "xuất video.") }] },
  { at: S(8), tag: "KẾT QUẢ", title: "LẦN ĐẦU", steps: [
    { label: "SẠCH", icon: "code", at: P(8, "code sạch") }, { label: "MƯỢT", icon: "bolt", at: P(8, "mượt") }, { label: "ĐỒNG BỘ", icon: "check", at: P(8, "đồng bộ") }] },
  { at: S(9), tag: "THỬ NGAY", title: "AI DỰNG VIDEO", steps: [
    { label: "THỬ NGAY", icon: "bolt", at: P(9, "thử ngay") }] },
  { at: S(10), tag: "CỘNG ĐỒNG", title: "CÔNG CỤ NÀO?", steps: [
    { label: "BÌNH LUẬN", icon: "chat", at: P(10, "Bình luận") }, { label: "FOLLOW", icon: "user", at: P(10, "Follow") }, { label: "CHIA SẺ", icon: "share", at: P(10, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.3 }))),
  { at: P(0, "lệch nhịp,"), src: SFX.switch, vol: 0.4 }, { at: P(0, "lệch tiếng,"), src: SFX.switch, vol: 0.4 },
  { at: P(2, "đội ngũ Remotion"), src: SFX.ding, vol: 0.3 }, { at: P(3, "10.000"), src: SFX.ding, vol: 0.3 },
  { at: P(6, "npx") + 22, src: SFX.click, vol: 0.5 }, { at: P(8, "lần chạy"), src: SFX.ding, vol: 0.3 },
  { at: P(10, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "remotionskills/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "remotionskills/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
