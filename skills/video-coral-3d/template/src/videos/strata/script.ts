// Kịch bản "Strata: chạy AI khổng lồ trên máy nhà". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn đang trả tiền hàng tháng cho AI, dùng một lúc lại đụng giới hạn, mà code của mình thì cứ phải gửi lên máy chủ người khác?",
  "Giờ bạn có thể chạy Claude Code với một model AI khổng lồ nằm ngay trên máy tính của mình. Không phí thuê bao, không giới hạn lượt dùng, và code không rời khỏi máy.",
  "Công cụ này tên là Strata, miễn phí, mã nguồn mở theo giấy phép MIT, và đã có hơn 65.000 sao trên GitHub.",
  "Bình thường, model cỡ này cần cả một máy chủ với hàng trăm GB bộ nhớ đồ họa, trong khi card của bạn có khi chỉ 12 GB.",
  "Bí quyết là model được chia thành hơn 24.000 chuyên gia tí hon, và mỗi từ chỉ cần 10 người trong số đó.",
  "Strata giữ những chuyên gia hay dùng nhất trên card đồ họa, phần còn lại cất trong RAM, rồi cho CPU xử lý song song. Bạn càng dùng nhiều, nó càng biết bạn cần chuyên gia nào.",
  "Thêm một trợ thủ nhỏ đoán trước vài từ tiếp theo để model lớn chỉ việc kiểm tra, nên tốc độ trả lời nhanh gần gấp đôi.",
  "Nó chạy được trên Nvidia, AMD, Intel và cả Mac.",
  "Bạn chỉ cần cài app, mở Strata Connect, chọn Claude Code, là agent chạy ngay trên máy bạn.",
  "Một lưu ý, card 12 GB thôi chưa đủ. Với model khổng lồ, máy bạn cần từ 64 GB RAM trở lên, còn máy yếu hơn thì nên chọn model nhỏ.",
  "Máy bạn đang có bao nhiêu RAM? Bình luận cho mình biết nhé. Follow để xem thêm công cụ AI hay, và chia sẻ cho người bạn đang tốn tiền vì AI.",
];

/** tối = vấn đề / bối cảnh / lưu ý; sáng = giải pháp / hé lộ / tin tốt. */
export const THEMES: Mode[] = ["dark", "light", "light", "dark", "light", "dark", "light", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "trả tiền hàng tháng", "giới hạn,", "máy chủ người khác?",
  "Claude Code", "khổng lồ", "máy tính của mình.", "phí thuê bao,", "rời khỏi máy.",
  "Strata,", "miễn phí,", "mã nguồn mở", "MIT,", "GitHub.",
  "máy chủ", "hàng trăm GB",
  "Bí quyết", "chuyên gia tí hon,",
  "card đồ họa,", "RAM,", "CPU", "song song.", "chuyên gia nào.",
  "trợ thủ nhỏ", "đoán trước", "kiểm tra,", "gấp đôi.",
  "Nvidia,", "AMD,", "Intel", "Mac.",
  "cài app,", "Strata Connect,", "Claude Code,",
  "lưu ý,", "chưa đủ.", "64 GB RAM", "model nhỏ.",
  "bao nhiêu RAM?", "Bình luận", "Follow", "chia sẻ",
];

/** Từ đinh: tách màn riêng, chữ cỡ lớn. */
export const BIG: string[] = ["65.000 sao", "12 GB.", "24.000", "gấp đôi.", "64 GB RAM"];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "code của mình", icon: "code" },
  { before: "Claude Code với", icon: "terminal" },
  { before: "Strata, miễn phí,", icon: "gift" },
  { before: "GitHub.", icon: "star" },
  { before: "chuyên gia tí hon,", icon: "cube" },
  { before: "trợ thủ nhỏ", icon: "spark" },
  { before: "lưu ý,", icon: "shield" },
  { before: "Bình luận", icon: "chat" },
];
