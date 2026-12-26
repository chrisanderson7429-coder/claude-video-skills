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

/** Đặt true sau khi đã có public/sellbird/voice.mp3 (nap-giong.ps1 -Video sellbird tự bật). */
export const HAS_VOICE = false;
const P = phraseFrame;
const S = sceneStart;

const buildPoses = (): PoseCue[] => [
  { at: 0, pose: "thumbs" },
  { at: P(0, "vậy mà"), pose: "shrug" },
  { at: P(0, "từng website"), pose: "think" },
  { at: P(0, "tìm xem"), pose: "point" },
  { at: P(0, "mò địa"), pose: "think" },
  { at: P(0, "rồi gõ"), pose: "point" },
  { at: P(0, "chẳng mấy"), pose: "surprised" },
  { at: S(1), pose: "shrug" },
  { at: S(2), pose: "point" },
  { at: P(2, "Sellbird"), pose: "happy" },
  { at: P(2, "ngay trên"), pose: "thumbs" },
  { at: S(3), pose: "palm" },
  { at: P(3, "nó đọc"), pose: "point" },
  { at: S(4), pose: "point" },
  { at: P(4, "ví dụ"), pose: "think" },
  { at: P(4, "đang tuyển"), pose: "happy" },
  { at: S(5), pose: "point" },
  { at: P(5, "thật sự"), pose: "thumbs" },
  { at: S(6), pose: "think" },
  { at: P(6, "rồi viết"), pose: "point" },
  { at: P(6, "dựa trên"), pose: "happy" },
  { at: S(7), pose: "palm" },
  { at: P(7, "không có thư"), pose: "warn" },
  { at: S(8), pose: "point" },
  { at: P(8, "từ chối"), pose: "warn" },
  { at: S(9), pose: "palm" },
  { at: P(9, "không phải"), pose: "think" },
  { at: P(9, "Bạn cần"), pose: "point" },
  { at: S(10), pose: "point" },
  { at: P(10, "bảo Claude"), pose: "thumbs" },
  { at: S(11), pose: "surprised" },
  { at: P(11, "Ở Việt"), pose: "warn" },
  { at: S(12), pose: "point" },
  { at: P(12, "xin phép"), pose: "thumbs" },
  { at: P(12, "Gửi ra"), pose: "warn" },
  { at: S(13), pose: "palm" },
  { at: P(13, "follow"), pose: "thumbs" },
  { at: P(13, "bình luận"), pose: "point" },
  { at: P(13, "chia sẻ"), pose: "wave" },
];

const buildHud = (): HudItem[] => [
  { at: S(1), tag: "VẤN ĐỀ", title: "MẤT THỜI GIAN", steps: [{ label: "TÌM KHÁCH", icon: "search", at: P(1, "tốn thời") }, { label: "HẾT SỨC", icon: "warn", at: P(1, "không còn") }] },
  { at: S(2), tag: "SELLBIRD", title: "MÃ NGUỒN MỞ", steps: [{ label: "CHUỖI VIỆC", icon: "layers", at: P(2, "nhận làm") }, { label: "MÁY BẠN", icon: "laptop", at: P(2, "ngay trên") }, { label: "CLAUDE", icon: "terminal", at: P(2, "thông qua") }] },
  { at: S(3), tag: "BƯỚC 1", title: "KHAI BÁO", steps: [{ label: "BÁN GÌ", icon: "cube", at: P(3, "bán gì") }, { label: "KHÁCH NÀO", icon: "user", at: P(3, "khách lý") }, { label: "ĐỌC WEB", icon: "search", at: P(3, "nó đọc") }] },
  { at: S(4), tag: "BƯỚC 2", title: "CHỐT DẤU HIỆU", steps: [{ label: "ĐẶT LỊCH", icon: "calendar", at: P(4, "đặt lịch") }, { label: "TUYỂN NGƯỜI", icon: "user", at: P(4, "đang tuyển") }] },
  { at: S(5), tag: "BƯỚC 3", title: "TÌM DOANH NGHIỆP", steps: [{ label: "BẢN ĐỒ", icon: "search", at: P(5, "OpenStreetMap") }, { label: "ĐỌC WEB", icon: "laptop", at: P(5, "đọc website") }] },
  { at: S(6), tag: "BƯỚC 4", title: "THƯ RIÊNG", steps: [{ label: "NGƯỜI", icon: "user", at: P(6, "quyết định") }, { label: "EMAIL", icon: "mail", at: P(6, "kiểm tra") }, { label: "VIẾT", icon: "keyboard", at: P(6, "rồi viết") }] },
  { at: S(7), tag: "YÊN TÂM", title: "BẠN DUYỆT", steps: [{ label: "CHƯA DUYỆT", icon: "lock", at: P(7, "mặc định") }, { label: "KHÔNG GỬI", icon: "shield", at: P(7, "không có thư") }] },
  { at: S(8), tag: "KHI TRẢ LỜI", title: "TỰ XỬ LÝ", steps: [{ label: "SOẠN", icon: "keyboard", at: P(8, "soạn sẵn") }, { label: "LỌC", icon: "mail", at: P(8, "lọc thư") }, { label: "DỪNG", icon: "warn", at: P(8, "dừng ngay") }] },
  { at: S(9), tag: "CHI PHÍ", title: "CẦN NHỮNG GÌ", steps: [{ label: "GÓI AI", icon: "spark", at: P(9, "Bạn cần") }, { label: "HỘP THƯ", icon: "mail", at: P(9, "một hộp") }, { label: "KIỂM TRA", icon: "shield", at: P(9, "một công") }] },
  { at: S(10), tag: "CÀI ĐẶT", title: "2 CÁCH", steps: [{ label: "PYTHON 3.11+", icon: "code", at: P(10, "Python") }, { label: "NHỜ CLAUDE", icon: "terminal", at: P(10, "bảo Claude") }] },
  { at: S(11), tag: "LƯU Ý", title: "NGHỊ ĐỊNH 91", steps: [{ label: "CHƯA ĐỒNG Ý", icon: "warn", at: P(11, "chưa đồng") }, { label: "THƯ RÁC", icon: "trash", at: P(11, "thư rác") }] },
  { at: S(12), tag: "LÀM ĐÚNG", title: "XIN PHÉP TRƯỚC", steps: [{ label: "TRONG NƯỚC", icon: "check", at: P(12, "xin phép") }, { label: "NƯỚC NGOÀI", icon: "shield", at: P(12, "Gửi ra") }] },
  { at: S(13), tag: "CỘNG ĐỒNG", title: "BẠN BÁN GÌ?", steps: [{ label: "FOLLOW", icon: "user", at: P(13, "follow") }, { label: "BÌNH LUẬN", icon: "chat", at: P(13, "bình luận") }, { label: "CHIA SẺ", icon: "share", at: P(13, "chia sẻ") }] },
];

const buildSfx = (hud: HudItem[]): Sfx[] => [
  ...SCENES.map((_, p) => ({ at: S(p), src: p > 0 && modeOf(p) !== modeOf(p - 1) ? SFX.whip : SFX.whoosh, vol: 0.3 })),
  ...hud.flatMap((h) => h.steps.map((s) => ({ at: s.at, src: SFX.click, vol: 0.26 }))),
  ...["dịch vụ", "tìm xem", "mò địa", "rồi gõ", "gửi đi"].map((t) => ({ at: P(0, t) - 3, src: SFX.whoosh, vol: 0.26 })),
  ...[0, 8, 16, 24, 32, 40].map((d) => ({ at: P(0, "ngày nào") + d, src: SFX.click, vol: 0.2 })),
  { at: P(0, "địa chỉ") + 16, src: SFX.ding, vol: 0.22 }, { at: P(2, "Sellbird"), src: SFX.ding, vol: 0.32 }, { at: P(5, "thật sự"), src: SFX.ding, vol: 0.3 },
  { at: P(6, "dựa trên") + 13, src: SFX.switch, vol: 0.4 }, { at: P(7, "chưa duyệt") + 5, src: SFX.switch, vol: 0.45 }, { at: P(8, "từ chối") + 8, src: SFX.switch, vol: 0.45 },
  { at: P(9, "miễn phí"), src: SFX.ding, vol: 0.32 }, { at: P(11, "rất quan"), src: SFX.switch, vol: 0.45 }, { at: P(11, "thư rác") - 4, src: SFX.switch, vol: 0.5 },
  { at: P(12, "xin phép"), src: SFX.ding, vol: 0.3 }, { at: P(13, "từng người") + 4, src: SFX.whoosh, vol: 0.35 }, { at: P(13, "chia sẻ"), src: SFX.whoosh, vol: 0.35 },
];

export const DEF: VideoDef = {
  words: wordsJson as Word[], loud: loudJson as number[], scenes: SCENES, themes: THEMES, big: BIG, icons: ICONS,
  poses: buildPoses, hud: buildHud, sfx: buildSfx, voice: HAS_VOICE ? "sellbird/voice.mp3" : null, tail: 30,
  music: HAS_VOICE ? { src: "sellbird/music.mp3", volume: 0.16 } : null,
};

export const Video: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF} />;
