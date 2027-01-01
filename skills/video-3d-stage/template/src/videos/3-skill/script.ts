// "3 skill miễn phí và 1 kết nối cho Claude". Lời đọc nguyên văn từ phiên viết kịch bản.
export const PARAGRAPHS: string[] = [
  "Gõ cho Claude một câu cụt ngủn, nhận về cả trang chữ chung chung, đọc phát biết ngay máy viết, thế là lại hì hục sửa tay cả buổi rồi tự hỏi sao người ta dùng AI nhàn thế. Nhiều khi không phải AI dở, mà là mình chưa trang bị gì cho nó. Có 3 skill miễn phí và 1 kết nối rất đáng thêm vào Claude.",
  "Đầu tiên là Prompt Master. Bạn nhờ nó viết câu lệnh từ một ý còn dang dở, ví dụ bài khai trương tiệm bánh. Thiếu thông tin quan trọng thì nó hỏi lại, tối đa 3 câu, rồi mới viết thành câu lệnh đầy đủ cho đúng công cụ bạn định dùng.",
  "Thứ 2 là Stop Slop, chuyên soát và cắt những lối viết nghe là biết AI, kiểu mở bài rào đón, câu chữ sáo rỗng. Có điều bộ quy tắc của nó soạn cho tiếng Anh, viết tiếng Việt thì bạn nhớ thêm danh sách những câu mình ghét.",
  "Thứ 3 là kết nối Gmail và Google Calendar, có sẵn trong Claude. Nó đọc thư, xem lịch, tìm giờ trống rồi soạn thư hẹn khách giúp bạn. Mặc định trước khi gửi nó sẽ hỏi bạn, và phần này đừng bật chế độ tự chạy.",
  "Cuối cùng là Last30Days. Muốn biết 30 ngày qua người ta bàn gì về một chủ đề, nó lục Reddit, Hacker News, GitHub rồi tóm lại kèm nguồn. Thêm X hay YouTube thì cần chạy bước thiết lập, và nội dung chủ yếu là tiếng Anh.",
  "Về cách cài, Prompt Master và Stop Slop thì tải file zip, vào Customize, chọn Skills rồi tải lên, nhớ bật quyền chạy code. Last30Days thì nên cài trên Claude Code.",
  "Skill là do người khác viết, nên đọc qua file SKILL.md rồi hãy cài.",
  "Lưu video lại để cài dần, follow để xem thêm mẹo dùng Claude, bình luận việc bạn muốn Claude làm hộ nhất, và chia sẻ cho người bạn ngày nào cũng ngồi sửa bài AI viết nhé.",
];

export const EMPHASIS: string[] = ["cụt ngủn,", "chữ chung chung,", "máy viết,", "sửa tay cả buổi", "nhàn thế.", "chưa trang bị gì", "3 skill miễn phí", "1 kết nối", "Prompt Master.", "viết câu lệnh", "khai trương tiệm bánh.", "tối đa 3 câu,", "câu lệnh đầy đủ", "Stop Slop,", "soát và cắt", "mở bài rào đón,", "sáo rỗng.", "soạn cho tiếng Anh,", "những câu mình ghét.", "Gmail và Google Calendar,", "đọc thư,", "xem lịch,", "tìm giờ trống", "nó sẽ hỏi bạn,", "đừng bật chế độ tự chạy.", "Last30Days.", "30 ngày qua", "kèm nguồn.", "bước thiết lập,", "chủ yếu là tiếng Anh.", "tải file zip,", "vào Customize,", "chọn Skills", "bật quyền chạy code.", "trên Claude Code.", "SKILL.md", "Lưu video", "follow", "bình luận", "chia sẻ",
];
export const SPOKEN: string[] = ["SKILL"];
export const KEEP: string[] = ["Claude", "tự hỏi", "AI dở,", "hỏi lại,", "đúng công cụ", "lối viết", "tiếng Việt", "có sẵn", "hẹn khách", "Mặc định", "Reddit,", "Hacker News,", "GitHub", "YouTube", "Stop Slop", "người khác viết,"];
export const BREAKS: string[] = ["nhận về", "đọc phát", "thế là", "hì hục", "rồi tự", "sao người", "mà là", "cho nó.", "Có 3", "và 1", "rất đáng", "Bạn nhờ", "từ một", "ví dụ", "Thiếu thông", "thì nó hỏi", "tối đa", "rồi mới", "cho đúng", "bạn định", "chuyên soát", "những lối", "nghe là", "kiểu mở", "câu chữ", "Có điều", "soạn cho", "viết tiếng", "thêm danh", "có sẵn", "Nó đọc", "tìm giờ", "rồi soạn", "giúp bạn.", "trước khi", "nó sẽ", "và phần", "đừng bật", "Muốn biết", "người ta bàn", "về một", "nó lục", "rồi tóm", "Thêm X", "thì cần", "và nội", "Prompt Master và", "thì tải", "vào Customize,", "chọn Skills", "nhớ bật", "thì nên", "nên đọc", "rồi hãy", "để cài", "follow", "để xem", "bình luận", "bạn muốn", "và chia", "ngày nào", "sửa bài"];
export const HERO: string[] = [];
