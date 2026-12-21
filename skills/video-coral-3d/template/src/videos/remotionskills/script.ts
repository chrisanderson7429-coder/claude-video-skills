// Kịch bản "Remotion Agent Skills: dạy AI dựng video". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn nhờ AI dựng video bằng Remotion, nó viết code React rất nhanh, nhưng đến lúc làm video thì cứ đoán mò, animation lệch nhịp, phụ đề lệch tiếng, sửa hoài không xong?",
  "Vấn đề là AI chưa được dạy đúng cách làm việc với Remotion.",
  "Và chính đội ngũ Remotion đã làm ra một bộ skill để giải quyết chuyện này, đó là Remotion Agent Skills.",
  "Đây là bộ kỹ năng chuẩn cho các AI coding agent, trên GitHub đã gần 10.000 sao.",
  "Phần lớn là TypeScript và JavaScript, rất hợp với hệ sinh thái React và Node.js.",
  "Bạn chỉ cần một lệnh cài đặt duy nhất, Claude Code, Cursor hay Codex sẽ nắm được toàn bộ quy chuẩn dựng video với Remotion.",
  "Nếu dự án đã có Remotion thì chạy npx remotion skills add.",
  "Mọi thứ được chia thành 14 skill chuyên biệt, từ khởi tạo dự án, viết markup và chuyển động, làm phụ đề, bản đồ, cho đến xuất video.",
  "Kết quả là code sạch hơn, animation mượt theo từng khung hình, và âm thanh đồng bộ chuẩn ngay từ lần chạy đầu tiên.",
  "Nếu bạn đang dựng video bằng code, thử ngay để biến AI thành công cụ dựng video thực thụ.",
  "Bạn đang dựng video bằng công cụ nào? Bình luận cho mình biết nhé. Follow để xem thêm cách dùng AI làm video, và chia sẻ cho người bạn đang làm video bằng code.",
];

export const THEMES: Mode[] = ["dark", "dark", "light", "light", "dark", "light", "dark", "light", "dark", "light", "light"];

export const EMPHASIS: string[] = [
  "Remotion,", "rất nhanh,", "đoán mò,", "lệch nhịp,", "lệch tiếng,", "không xong?",
  "chưa được dạy",
  "đội ngũ Remotion", "Remotion Agent Skills.",
  "kỹ năng chuẩn", "AI coding agent,", "GitHub",
  "TypeScript", "JavaScript,", "React", "Node.js.",
  "một lệnh", "Claude Code,", "Cursor", "Codex", "quy chuẩn",
  "npx remotion skills add.",
  "skill chuyên biệt,", "xuất video.",
  "code sạch hơn,", "mượt", "đồng bộ chuẩn",
  "thử ngay", "thực thụ.",
  "công cụ nào?", "Bình luận", "Follow", "chia sẻ",
];

export const BIG: string[] = ["10.000 sao.", "14 skill"];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "code React", icon: "code" },
  { before: "Remotion Agent Skills.", icon: "layers" },
  { before: "GitHub đã", icon: "star" },
  { before: "một lệnh", icon: "terminal" },
  { before: "Bình luận", icon: "chat" },
];
