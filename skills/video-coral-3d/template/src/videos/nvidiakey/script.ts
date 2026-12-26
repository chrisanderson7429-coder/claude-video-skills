// Kịch bản "Key API miễn phí của NVIDIA". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Đang code dở với trợ lý AI thì nó báo hết token, hoặc cuối tháng mở hóa đơn API ra mà giật mình,",
  "mỗi công cụ lại một tài khoản, một key, một khoản tiền riêng.",
  "Nếu bạn chủ yếu học hỏi và làm thử, có một cách đỡ tốn hơn nhiều, đó là dùng key API miễn phí của NVIDIA.",
  "Một key này gọi được nhiều mô hình mạnh, như GLM, Kimi hay Nemotron do chính NVIDIA làm.",
  "Cách lấy key chỉ có 3 bước. Đầu tiên, vào trang build.nvidia.com và tạo tài khoản miễn phí.",
  "Thứ 2, tìm mô hình bạn muốn dùng. Thứ 3, bấm tạo API key rồi sao chép lại, key bắt đầu bằng chữ nvapi, không cần nhập thẻ tín dụng.",
  "Có key rồi thì gắn vào công cụ viết code. Công cụ nào cho đổi địa chỉ API theo chuẩn OpenAI thì khai báo địa chỉ của NVIDIA cùng key là dùng được.",
  "Riêng Claude Code dùng chuẩn khác, nên bạn cần thêm một lớp trung gian chuyển đổi, ví dụ các proxy mã nguồn mở trên GitHub.",
  "Lớp này do cộng đồng làm, không phải tính năng chính thức, nên hãy chọn dự án uy tín và xem code trước khi giao key cho nó.",
  "Trước khi vui mừng thì nhớ mấy giới hạn. Gói miễn phí bị giới hạn tốc độ, nhiều người dùng cho biết khoảng 40 yêu cầu mỗi phút, nên chạy agent liên tục rất dễ bị chặn tạm thời.",
  "Đây là gói để thử nghiệm và phát triển, không dành cho sản phẩm thật.",
  "Câu hỏi và code của bạn được gửi lên máy chủ NVIDIA, đừng đưa dữ liệu nhạy cảm vào.",
  "Danh sách mô hình và điều kiện cũng có thể thay đổi.",
  "Tóm lại, nó rất hợp làm phương án dự phòng khi hết token, hoặc để thử xem mô hình nào hợp với mình.",
  "Lưu video lại để làm theo, follow để xem thêm mẹo dùng AI tiết kiệm, bình luận mô hình bạn muốn thử đầu tiên, và chia sẻ cho người bạn đang tốn tiền API nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "hết token,", "hóa đơn API", "giật mình,", "một tài khoản,", "một key,", "một khoản tiền riêng.",
  "học hỏi", "đỡ tốn hơn", "key API miễn phí", "NVIDIA.", "Một key", "GLM,", "Kimi", "Nemotron",
  "3 bước.", "build.nvidia.com", "tài khoản miễn phí.", "tìm mô hình", "tạo API key", "nvapi,", "không cần nhập thẻ",
  "công cụ viết code.", "chuẩn OpenAI", "địa chỉ của NVIDIA", "Claude Code", "lớp trung gian", "proxy mã nguồn mở",
  "do cộng đồng làm,", "dự án uy tín", "xem code", "mấy giới hạn.", "giới hạn tốc độ,", "40 yêu cầu", "bị chặn tạm thời.",
  "thử nghiệm", "không dành cho sản phẩm thật.", "máy chủ NVIDIA,", "dữ liệu nhạy cảm", "có thể thay đổi.",
  "phương án dự phòng", "hợp với mình.", "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "key API miễn phí", icon: "key" },
  { before: "dữ liệu nhạy cảm", icon: "lock" },
  { before: "bình luận", icon: "chat" },
];
