// Kịch bản "Open Ultron: trợ lý giọng nói mã nguồn mở". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn còn nhớ cảnh trong phim, người ta chỉ cần nói một câu là trợ lý ảo tự mở máy, đọc thư, nhắc lịch chứ.",
  "Giờ bạn có thể có một trợ lý kiểu đó ngay trên máy tính của mình, gọi tên là nó trả lời bằng giọng nói, bảo mở ứng dụng là nó mở, mà phần mềm thì miễn phí và mã nguồn mở.",
  "Nó tên là Open Ultron, được phát triển tiếp từ OpenJarvis, một nền tảng trợ lý cá nhân do các phòng nghiên cứu ở Stanford làm ra.",
  "Cách dùng rất đơn giản. Bạn chỉ cần nói Ultron rồi hỏi thời tiết, hỏi cuộc họp đầu tiên trong ngày, nhờ nhắc gọi điện cho mẹ lúc 7 giờ, hay hỏi trên màn hình đang có gì.",
  "Nếu kết nối Gmail và lịch Google, nó đọc được thư, soạn nháp giúp bạn, nhưng không tự ý gửi đi.",
  "Phần thú vị nhất là chế độ Pilot. Bạn bật lên, nói việc cần làm, nó dùng một con trỏ màu đỏ riêng để tự bấm, cuộn và gõ trên Windows.",
  "Trước khi đăng bài, gửi, mua hay xóa thứ gì, nó sẽ hỏi lại bạn. Muốn dừng thì nhấn phím Esc hai lần hoặc di chuột.",
  "Về quyền riêng tư, phần nhận diện từ gọi và chuyển giọng nói thành chữ chạy ngay trên máy.",
  "Bạn có thể cho nó chạy không cần mạng bằng mô hình cục bộ qua Ollama, nhưng trả lời sẽ chậm hơn một chút.",
  "Còn nếu muốn nhanh, hãy lấy một key miễn phí của NVIDIA, lúc đó nội dung câu hỏi sẽ được gửi lên máy chủ của họ.",
  "Để cài trên Windows 10 hoặc 11, bạn cần micro, công cụ uv và Node.js, rồi tải repo Open Ultron trên GitHub về.",
  "Nếu không rành dòng lệnh, bạn có thể nhờ Claude Code cài giúp, lưu ý Claude Code là dịch vụ trả phí.",
  "Ngoài máy tính, dự án còn có bản thử nghiệm cho điện thoại Android.",
  "Một lời nhắc là công cụ này có thể điều khiển máy và đọc thư của bạn, nên hãy đọc kỹ phần bảo mật trước khi cấp quyền.",
  "Lưu video lại, follow để xem thêm công cụ AI hay mỗi ngày, bình luận việc bạn muốn giao cho trợ lý đầu tiên, và chia sẻ cho người bạn mê công nghệ nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "light", "dark", "light", "dark", "light", "dark", "light", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "trong phim,", "nói một câu", "mở máy,", "đọc thư,", "nhắc lịch",
  "máy tính của mình,", "gọi tên", "giọng nói,", "mở ứng dụng", "miễn phí", "mã nguồn mở.",
  "Open Ultron,", "OpenJarvis,", "Stanford",
  "nói Ultron", "thời tiết,", "cuộc họp đầu tiên", "7 giờ,", "trên màn hình",
  "Gmail", "lịch Google,", "soạn nháp", "không tự ý gửi đi.",
  "chế độ Pilot.", "con trỏ màu đỏ", "tự bấm,", "hỏi lại bạn.", "phím Esc hai lần", "di chuột.",
  "quyền riêng tư,", "từ gọi", "ngay trên máy.", "không cần mạng", "Ollama,", "chậm hơn",
  "muốn nhanh,", "key miễn phí", "NVIDIA,", "máy chủ của họ.",
  "micro,", "uv", "Node.js,", "Open Ultron trên GitHub", "Claude Code cài giúp,", "trả phí.",
  "bản thử nghiệm", "Android.", "điều khiển máy", "phần bảo mật", "cấp quyền.",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "quyền riêng tư,", icon: "lock" },
  { before: "phần bảo mật", icon: "shield" },
  { before: "bình luận", icon: "chat" },
];
