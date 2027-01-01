// "7 nấc dùng Claude". Lời đọc nguyên văn từ phiên viết kịch bản.
export const PARAGRAPHS: string[] = [
  "Dùng Claude cả năm trời mà hôm nào cũng phải kể lại mình làm nghề gì, bán gì, thích viết kiểu nào, rồi chép câu trả lời ra ngoài sửa cả buổi. Trong khi người ta giao việc xong đã thong thả đi uống cà phê. Chênh nhau không phải ở chỗ ai giỏi hơn, mà ở cách dùng. Có 7 nấc, bạn thử xem mình đang đứng ở đâu.",
  "Đầu tiên là hỏi đáp. Có gì hỏi nấy như tra Google, và nhận về câu trả lời chung chung.",
  "Thứ 2 là dặn trước bối cảnh. Tạo một Project trên Claude, ghi rõ bạn bán gì, khách là ai, giọng văn ra sao. Ai dùng Claude Code thì ghi vào file CLAUDE.md.",
  "Thứ 3 là nối công cụ. Thêm skill và connector như Gmail, Google Drive hay Canva, để Claude làm trên đúng tài liệu của bạn thay vì đoán mò.",
  "Thứ 4 là hẹn lịch. Ví dụ sáng thứ 2 nào cũng tóm tắt hộp thư và liệt kê việc cần làm. Phần này cần gói trả phí, và chỉ nên để nó soạn nháp, đừng cho tự gửi.",
  "Thứ 5 là nhờ nó làm công cụ riêng, như bảng theo dõi đơn hàng chạy ngay trên trình duyệt. Không cần biết code, nhưng nhớ chạy thử rồi mới nhập dữ liệu thật.",
  "Thứ 6 là chia việc cho nhiều agent, một đứa tìm tài liệu, một đứa xử lý số liệu, một đứa soát lại. Nhanh hơn, nhưng cũng tốn hạn mức hơn.",
  "Cuối cùng là tự đóng gói skill. Đưa cho Claude mẫu báo cáo và cách bạn vẫn làm, nhờ nó viết thành skill, lần sau gọi ra là làm đúng quy trình đó.",
  "Không cần leo một phát lên đỉnh. Đang ở nấc nào thì tuần này tập đúng nấc kế tiếp.",
  "Lưu video lại làm lộ trình, follow để xem thêm mẹo dùng Claude, bình luận bạn đang ở nấc mấy, và chia sẻ cho người bạn vẫn chỉ dùng AI để hỏi đáp nhé.",
];

export const EMPHASIS: string[] = ["kể lại", "sửa cả buổi.", "uống cà phê.", "cách dùng.", "7 nấc,", "hỏi đáp.", "chung chung.", "dặn trước bối cảnh.", "Project", "bán gì,", "khách là ai,", "giọng văn", "CLAUDE.md.", "nối công cụ.", "đúng tài liệu", "đoán mò.", "hẹn lịch.", "sáng thứ 2", "cần gói trả phí,", "soạn nháp,", "đừng cho tự gửi.", "công cụ riêng,", "trên trình duyệt.", "chạy thử", "dữ liệu thật.", "nhiều agent,", "tìm tài liệu,", "xử lý số liệu,", "soát lại.", "tốn hạn mức hơn.", "tự đóng gói skill.", "mẫu báo cáo", "viết thành skill,", "đúng quy trình đó.", "nấc kế tiếp.", "Lưu video", "follow", "bình luận", "chia sẻ",
];
export const SPOKEN: string[] = ["CLAUDE"];
export const KEEP: string[] = ["Claude", "cả năm trời", "nghề gì,", "kiểu nào,", "người ta", "thong thả", "giỏi hơn,", "đứng ở đâu.", "Google,", "Claude Code", "Google Drive", "connector", "hộp thư", "biết code,", "Nhanh hơn,", "lần sau", "lên đỉnh.", "nấc nào", "nấc mấy,", "lộ trình,", "hỏi đáp nhé."];
export const BREAKS: string[] = ["mà hôm", "phải kể", "mình làm", "bán gì,", "thích viết", "rồi chép", "ra ngoài", "Trong khi", "giao việc", "đã thong", "đi uống", "không phải", "ở chỗ", "mà ở", "Có 7", "bạn thử", "mình đang", "Có gì", "như tra", "và nhận", "câu trả", "trên Claude,", "ghi rõ", "khách là", "giọng văn", "Ai dùng", "thì ghi", "Thêm skill", "như Gmail,", "Google Drive", "hay Canva,", "để Claude", "trên đúng", "thay vì", "sáng thứ", "nào cũng", "tóm tắt", "và liệt", "Phần này", "và chỉ", "đừng cho", "như bảng", "chạy ngay", "Không cần", "nhưng nhớ", "rồi mới", "một đứa", "nhưng cũng", "Đưa cho", "mẫu báo", "và cách", "nhờ nó", "lần sau", "là làm", "leo một", "Đang ở", "thì tuần", "tập đúng", "làm lộ", "follow", "để xem", "bình luận", "bạn đang", "và chia", "cho người", "vẫn chỉ", "để hỏi"];
export const HERO: string[] = [];
