// Kịch bản video "5 công cụ cho Claude Code khi chạm hạn mức" (motion graphics vàng gold).
// Giọng: public/claude-plugins/voice.mp3. Lời viết đúng nguyên văn kịch bản gốc.
export const PARAGRAPHS: string[] = [
  "Claude Code đang làm dở thì chạm hạn mức, trả lời dài mà công việc vẫn rối. 5 công cụ sau giúp bạn đổi model, tổ chức quy trình và rà lỗi bảo mật bài bản hơn, chứ không biến hạn mức thành vô hạn hay thay cả đội lập trình.",
  "Đầu tiên là OmniRoute, cổng kết nối nhiều nhà cung cấp AI. Khi một tuyến hết hạn mức, bạn có thể chuyển sang model còn dùng được. Đây không phải cách mở khóa Claude miễn phí: cần tài khoản phù hợp, vẫn chịu giới hạn và phí từng nhà cung cấp. Đổi model cũng có thể đổi chất lượng.",
  "Thứ hai, Superpowers đưa công việc vào quy trình: làm rõ yêu cầu, chốt thiết kế, lập kế hoạch, viết kiểm thử rồi triển khai và rà lại. Các agent có thể chia nhiệm vụ, nhưng bạn vẫn cần duyệt thiết kế, chạy thử và kiểm mã; không phải thay trọn đội phát triển.",
  "Thứ ba, Caveman bỏ lời xã giao và câu thừa để câu trả lời ngắn hơn, giữ nguyên mã, lệnh và thông tin kỹ thuật. Mục tiêu là giảm token phần diễn giải, không bảo đảm tổng hóa đơn giảm một tỷ lệ cố định. Nội dung khó vẫn cần giải thích đủ rõ.",
  "Thứ tư, Claude Code Setup là plugin chính thức của Anthropic. Nó đọc dự án rồi đề xuất hooks, skills, subagents và MCP servers phù hợp. Điểm dễ hiểu nhầm: bản này chỉ phân tích và khuyến nghị, không tự sửa file hay cài hết cấu hình thay bạn.",
  "Thứ năm, Claude Security quét mã, kiểm chứng phát hiện và đề xuất bản vá để người dùng xét duyệt. Plugin đang beta, dùng model và hạn mức tài khoản; cần gói trả phí hoặc quyền truy cập API phù hợp. Quét có thể tốn nhiều token, không thay kiểm thử hay bảo đảm hết lỗ hổng.",
  "Muốn thử, bắt đầu với một công cụ trên dự án nhỏ. Tìm đúng nguồn chính thức, đọc quyền truy cập trước khi cài; riêng OmniRoute là gateway, không phải plugin Claude thông thường.",
  "Bình luận PLUGINS để trao đổi công cụ muốn thử, Chia sẻ cho người đang dùng Claude Code và Theo dõi kênh để xem thêm cách dùng có kiểm chứng.",
];

export const EMPHASIS: string[] = [
  "chạm hạn mức,", "trả lời dài", "vẫn rối.", "5 công cụ", "đổi model,", "tổ chức quy trình", "rà lỗi bảo mật", "không biến hạn mức thành vô hạn",
  "OmniRoute,", "nhiều nhà cung cấp AI.", "hết hạn mức,", "chuyển sang model", "không phải cách mở khóa Claude miễn phí:", "giới hạn và phí", "đổi chất lượng.",
  "Superpowers", "quy trình:", "làm rõ yêu cầu,", "chốt thiết kế,", "lập kế hoạch,", "viết kiểm thử", "rà lại.", "chia nhiệm vụ,", "duyệt thiết kế,", "kiểm mã;",
  "Caveman", "lời xã giao", "câu thừa", "ngắn hơn,", "giữ nguyên mã,", "giảm token", "không bảo đảm", "giải thích đủ rõ.",
  "Claude Code Setup", "chính thức của Anthropic.", "hooks,", "skills,", "subagents", "MCP servers", "chỉ phân tích và khuyến nghị,", "không tự sửa file",
  "Claude Security", "kiểm chứng phát hiện", "bản vá", "xét duyệt.", "beta,", "gói trả phí", "nhiều token,", "không thay kiểm thử",
  "một công cụ", "dự án nhỏ.", "nguồn chính thức,", "quyền truy cập", "gateway,",
  "PLUGINS", "Chia sẻ", "Theo dõi kênh",
];
