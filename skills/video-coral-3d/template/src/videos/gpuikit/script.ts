// Kịch bản "GPUI Kit: làm app máy tính bằng Rust, vẽ bằng GPU". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn mở một ứng dụng nhỏ trên máy tính, chỉ để ghi chú hay nhắn tin, mà nó ngốn mấy trăm MB bộ nhớ, bấm vào còn khựng một nhịp.",
  "Lý do thường là bên trong ứng dụng đó đang chạy nguyên một trình duyệt.",
  "Còn nếu bạn chuyển sang viết bằng Rust cho nhẹ thì lại kẹt ở chỗ khác, là phải tự làm từ cái nút, cái bảng cho đến khung soạn thảo.",
  "GPUI Kit là một repo giải quyết đúng chỗ kẹt đó.",
  "GPUI Kit là bộ khung làm ứng dụng máy tính bằng Rust, vẽ giao diện thẳng bằng card đồ họa và hướng tới 120 khung hình mỗi giây.",
  "Nó có sẵn hơn 75 thành phần, từ biểu mẫu, thanh điều hướng, hộp thoại cho đến biểu đồ, lấy ra là dùng.",
  "Đáng giá nhất là mấy phần rất khó tự làm. Bảng dữ liệu cuộn được qua hàng trăm nghìn dòng vì chỉ vẽ phần đang hiện.",
  "Bố cục dạng panel cho kéo thả tab, chia cửa sổ và đổi kích thước.",
  "Còn trình soạn code có tô màu cú pháp, gợi ý và báo lỗi, chạy ổn ở mức 200 nghìn dòng.",
  "Một mã nguồn Rust có thể chạy trên macOS, Windows, Linux, và cả trên web qua WebAssembly.",
  "Đây cũng không phải dự án làm cho vui, vì nó được dùng để xây Longbridge Pro, một ứng dụng thương mại đang phát hành thật.",
  "Nếu muốn giao diện mang chất riêng, bạn có thể bỏ phần giao diện có sẵn, chỉ giữ lớp xử lý hành vi rồi tự thiết kế bên trên.",
  "Cài đặt thì gọn, chỉ cần thêm gpui-kit vào file Cargo là xong.",
  "Lưu ý đây là công cụ cho lập trình viên, bạn cần biết Rust thì mới tận dụng được.",
  "Lưu video lại nếu bạn đang định làm app máy tính, follow để xem thêm công cụ lập trình hay mỗi ngày, bình luận loại ứng dụng bạn muốn làm, và chia sẻ cho người bạn đang học Rust nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "ứng dụng nhỏ", "mấy trăm MB", "khựng một nhịp.", "nguyên một trình duyệt.",
  "bằng Rust", "tự làm", "cái nút,", "cái bảng", "khung soạn thảo.", "GPUI Kit", "đúng chỗ kẹt đó.",
  "card đồ họa", "120 khung hình", "75 thành phần,", "biểu mẫu,", "hộp thoại", "biểu đồ,", "lấy ra là dùng.",
  "Bảng dữ liệu", "hàng trăm nghìn dòng", "phần đang hiện.", "kéo thả tab,", "chia cửa sổ", "đổi kích thước.",
  "tô màu cú pháp,", "gợi ý", "báo lỗi,", "200 nghìn dòng.", "macOS,", "Windows,", "Linux,", "WebAssembly.",
  "Longbridge Pro,", "phát hành thật.", "chất riêng,", "lớp xử lý hành vi", "tự thiết kế",
  "gpui-kit", "file Cargo", "lập trình viên,", "biết Rust", "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "card đồ họa", icon: "gpu" },
  { before: "file Cargo", icon: "code" },
  { before: "bình luận", icon: "chat" },
];
