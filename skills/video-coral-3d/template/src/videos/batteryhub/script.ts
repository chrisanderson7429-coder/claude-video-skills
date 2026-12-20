// Kịch bản "BatteryHub: xem pin chuột, tai nghe trên taskbar". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Đang chơi game hay đang họp thì chuột không dây tự nhiên tắt ngúm, tai nghe báo hết pin, mà trước đó chẳng có dấu hiệu gì?",
  "Muốn xem còn bao nhiêu pin thì lại phải mở mấy phần mềm của hãng vừa nặng vừa phiền.",
  "Có một công cụ nhỏ giúp bạn nhìn thấy pin của các thiết bị này ngay trên thanh taskbar của Windows.",
  "Công cụ này tên là BatteryHub, tên cũ là Wireless Device Battery Monitor. Nó miễn phí, mã nguồn mở và đã có hơn 7.900 sao trên GitHub.",
  "Cả ứng dụng chỉ nặng khoảng 350 KB, dùng chừng 2 MB RAM và không có dịch vụ chạy ngầm.",
  "Nó đọc trực tiếp từ thiết bị, nên phần lớn trường hợp bạn không cần mở Logitech G Hub, Razer Synapse hay Corsair iCUE nữa.",
  "Ngoài chuột và tai nghe, nó còn hỗ trợ cả bàn phím và tay cầm chơi game.",
  "Pin yếu thì con số chuyển sang màu đỏ, đang sạc thì hiện tia sét màu xanh.",
  "Cài đặt chỉ mất vài giây, không cần quyền admin, dùng cho Windows 10 và 11, và có sẵn tiếng Việt.",
  "Một lưu ý, ứng dụng chưa được ký số nên Windows có thể hiện cảnh báo, bạn nhớ tải đúng từ trang GitHub chính thức.",
  "Bạn đang dùng thiết bị không dây của hãng nào? Bình luận cho mình biết nhé. Follow để xem thêm công cụ hay, và chia sẻ cho người bạn hay bị hết pin giữa trận.",
];

export const THEMES: Mode[] = ["dark", "dark", "light", "light", "dark", "light", "light", "dark", "light", "dark", "light"];

export const EMPHASIS: string[] = [
  "tắt ngúm,", "hết pin,", "dấu hiệu gì?",
  "phần mềm của hãng", "vừa nặng", "vừa phiền.",
  "công cụ nhỏ", "thanh taskbar",
  "BatteryHub,", "miễn phí,", "mã nguồn mở", "GitHub.",
  "350 KB,", "2 MB RAM", "chạy ngầm.",
  "trực tiếp", "không cần mở",
  "bàn phím", "tay cầm chơi game.",
  "màu đỏ,", "tia sét màu xanh.",
  "vài giây,", "quyền admin,", "Windows 10 và 11,", "tiếng Việt.",
  "lưu ý,", "chưa được ký số", "GitHub chính thức.",
  "hãng nào?", "Bình luận", "Follow", "chia sẻ",
];

export const BIG: string[] = ["7.900 sao", "350 KB,", "2 MB RAM"];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "chuột không dây", icon: "mouse" },
  { before: "tai nghe báo", icon: "headset" },
  { before: "thanh taskbar", icon: "battery" },
  { before: "GitHub.", icon: "star" },
  { before: "bàn phím", icon: "keyboard" },
  { before: "tay cầm", icon: "gamepad" },
  { before: "lưu ý,", icon: "shield" },
  { before: "Bình luận", icon: "chat" },
];
