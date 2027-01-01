// Kịch bản "API Anything: agent học một lần rồi gọi thẳng". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Nhờ agent tra một quán ăn hay dò vé máy bay, rồi ngồi nhìn nó mở trình duyệt, chờ trang tải, mò từng nút, bấm trượt lại bấm, mà sốt hết cả ruột.",
  "Vừa lâu, vừa tốn token, trang đổi giao diện một cái là nó đứng hình.",
  "Có một repo mã nguồn mở tên API Anything đi theo hướng khác, học một lần rồi gọi thẳng, khỏi phải bấm.",
  "Mỗi khi bạn mở một trang web, phía sau có rất nhiều yêu cầu được gửi đi, và thường chỉ một cái mang đúng dữ liệu bạn cần.",
  "API Anything tìm ra yêu cầu đó, lưu lại và chừa chỗ trống cho từ khóa. Lần sau chỉ việc điền vào rồi gửi, phần lớn không cần mở trình duyệt.",
  "Nhiều trang đã được dạy sẵn như Google Maps, YouTube hay Google Flights. Muốn dạy trang mới thì đưa địa chỉ kèm vài giá trị mẫu, lúc học máy cần có trình duyệt Chromium.",
  "Cài đặt bằng lệnh npx api-anything setup, chọn Claude Code, Codex hay Cursor rồi khởi động lại.",
  "Dự án tự đo với các trang đã học sẵn, hỏi Google Maps bằng trình duyệt mất khoảng 18 giây, dùng công cụ này chưa tới 6 giây. Google Flights từ gần 47 giây còn hơn 14 giây. Nhưng YouTube thì gần như hòa, và chi phí không phải lúc nào cũng rẻ hơn.",
  "Trước khi dùng, nhớ 3 điều. Thao tác ghi, như đăng hay gửi, mặc định bị tắt.",
  "Trang cần đăng nhập thì nó sao chép cookie vào máy bạn, mà nhiều nền tảng như LinkedIn cấm truy cập tự động, dùng tài khoản chính rất dễ bị khóa.",
  "Lúc cài, không muốn chia sẻ dữ liệu ẩn danh thì nhớ từ chối.",
  "Công cụ này hợp nhất với những việc tra cứu lặp đi lặp lại mỗi ngày.",
  "Lưu video lại để thử, follow để xem thêm công cụ cho agent, bình luận trang web bạn muốn biến thành API, và chia sẻ cho người bạn đang ngồi chờ agent bấm từng nút nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light", "dark", "light"];

export const EMPHASIS: string[] = [
  "agent", "quán ăn", "vé máy bay,", "mở trình duyệt,", "chờ trang tải,", "mò từng nút,", "bấm trượt", "tốn token,", "đổi giao diện", "đứng hình.",
  "API Anything", "học một lần", "gọi thẳng,", "rất nhiều yêu cầu", "đúng dữ liệu", "lưu lại", "chỗ trống", "điền vào", "không cần mở trình duyệt.",
  "dạy sẵn", "Google Maps,", "YouTube", "Google Flights.", "giá trị mẫu,", "Chromium.", "npx api-anything setup,", "Claude Code,", "Codex", "Cursor",
  "18 giây,", "6 giây.", "47 giây", "14 giây.", "gần như hòa,", "không phải lúc nào", "3 điều.", "mặc định bị tắt.", "sao chép cookie", "LinkedIn", "cấm", "tài khoản chính", "bị khóa.",
  "chia sẻ dữ liệu", "từ chối.", "lặp đi lặp lại", "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
