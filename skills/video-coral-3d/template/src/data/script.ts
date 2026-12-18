// Kịch bản ví dụ (nội dung mẫu để minh hoạ template), theo công thức 8 nhịp trong ANALYSIS.md.
// Mỗi phần tử PARAGRAPHS là một đoạn = một cảnh. Viết ĐÚNG NGUYÊN VĂN lời đọc để căn chữ khớp giọng.
import type { Mode } from "../theme";
import type { IconName } from "../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn có thể chạy một mô hình AI cỡ lớn ngay trên máy tính của mình, không tốn phí hàng tháng.",
  "Không thuê bao, không giới hạn lượt hỏi, và dữ liệu của bạn không bao giờ rời khỏi máy.",
  "Bình thường, mô hình cỡ này cần máy chủ với hàng trăm gigabyte bộ nhớ đồ họa. Card đồ họa của bạn chỉ có mười hai.",
  "Mẹo nằm ở đây. Mô hình được chia thành hàng nghìn chuyên gia nhỏ, và mỗi từ chỉ cần gọi vài chuyên gia.",
  "Vì vậy, phần hay dùng nhất nằm trên card đồ họa, phần còn lại chờ trong RAM, và bộ xử lý cùng làm việc một lúc.",
  "Một mô hình phụ còn đoán trước vài từ tiếp theo, mô hình lớn chỉ việc kiểm tra, nên câu trả lời ra nhanh hơn hẳn.",
  "Chỉ cần ba bước: cài phần mềm, tải mô hình, rồi trò chuyện ngay trên máy của bạn.",
  "Bình luận \"LOCAL\", mình gửi bạn hướng dẫn chi tiết.",
];

/** Nền của từng đoạn. Quy luật: tối = bối cảnh / vấn đề, sáng = hé lộ / giải pháp / tin tốt. */
export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light"];

/** Cụm tô màu nhấn trong phụ đề (khớp từng chữ, kể cả dấu câu dính liền). */
export const EMPHASIS: string[] = [
  "mô hình AI", "máy tính", "phí hàng tháng.",
  "thuê bao,", "giới hạn", "rời khỏi máy.",
  "máy chủ", "hàng trăm gigabyte",
  "Mẹo", "chuyên gia", "vài chuyên gia.",
  "card đồ họa,", "RAM,", "bộ xử lý",
  "đoán trước", "kiểm tra,", "nhanh hơn hẳn.",
  "ba bước:", "trò chuyện",
  "hướng dẫn",
];

/** Từ đinh: tách thành một màn phụ đề riêng, chữ cỡ gấp đôi (con số, tên riêng, từ khoá kêu gọi). */
export const BIG: string[] = ["mười hai.", "hàng nghìn", "\"LOCAL\","];

/** Icon nhỏ chèn ngay TRƯỚC cụm từ trong phụ đề. */
export const ICONS: { before: string; icon: IconName }[] = [
  { before: "mô hình AI", icon: "cube" },
  { before: "dữ liệu", icon: "lock" },
  { before: "Card đồ họa", icon: "chip" },
  { before: "chuyên gia nhỏ,", icon: "cube" },
  { before: "đoán trước", icon: "spark" },
  { before: "ba bước:", icon: "terminal" },
];
