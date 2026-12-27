// Kịch bản "Smooth: một file hơn 4 MB thay áo mới cho taskbar Windows 11". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Ngồi trước máy tính cả ngày mà nhìn mãi một thanh taskbar cũ, muốn đổi cho đẹp thì sợ cài phần mềm nặng máy, chạy nền đủ thứ, gỡ ra lại lỗi giao diện. Vậy nên nhiều người đành dùng tạm cho qua.",
  "Có một phần mềm mã nguồn mở tên Smooth làm được việc này theo cách khá gọn, chỉ một file hơn 4 MB, viết bằng Rust, không cần tài khoản.",
  "Nó thay thanh taskbar bằng những cụm kính mờ nổi trên màn hình, mỗi cụm một việc, từ ứng dụng đang mở, thời tiết cho đến CPU, RAM và ổ đĩa.",
  "Start menu, Alt Tab và bảng cài đặt nhanh cũng được làm mới.",
  "Hay nhất là viên thuốc nhỏ ở giữa. Đang nghe nhạc, hẹn giờ hay có thông báo, nó tự đổi để hiện đúng thứ bạn cần.",
  "Bấm Windows và V, bạn thấy lại những gì đã sao chép, cả hình ảnh.",
  "Nếu bạn hay dùng Claude Code hoặc Codex, thanh này còn hiện hạn mức đã dùng bao nhiêu và bao giờ được làm mới.",
  "Theo số đo của chính tác giả, nó chỉ chiếm khoảng 25 MB RAM với một màn hình.",
  "Muốn thử, bạn tải file từ trang phát hành trên GitHub, rồi chạy với tham số try. Nó hiện bên cạnh taskbar cũ, chưa thay đổi gì.",
  "Ưng thì chạy lại với tham số install. Không ưng thì thoát bằng quit, còn taskbar cũ có lỗi gì thì gõ restore để lấy lại.",
  "Nhưng hãy cân nhắc trước. Phần mềm còn rất mới, mới chạy thử trên một bản Windows 11, và file chưa ký số nên Windows có thể cảnh báo.",
  "Máy làm việc quan trọng thì đừng vội, và tuyệt đối đừng tắt trình diệt virus để cài.",
  "Lưu video lại để cuối tuần vọc, follow để xem thêm đồ hay cho máy tính, bình luận thanh taskbar của bạn đang khó chịu nhất chỗ nào, và chia sẻ cho người bạn mê trang trí góc làm việc nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "taskbar cũ,", "nặng máy,", "đủ thứ,", "lỗi giao diện.", "dùng tạm", "mã nguồn mở", "Smooth", "một file", "4 MB,", "Rust,", "không cần tài khoản.",
  "cụm kính mờ", "ứng dụng đang mở,", "thời tiết", "CPU,", "ổ đĩa.", "Start menu,", "Alt Tab", "cài đặt nhanh", "viên thuốc nhỏ", "nghe nhạc,", "hẹn giờ", "thông báo,", "tự đổi",
  "Windows và V,", "đã sao chép,", "cả hình ảnh.", "Claude Code", "Codex,", "hạn mức", "làm mới.", "25 MB RAM", "chính tác giả,", "GitHub,", "tham số try.", "chưa thay đổi gì.",
  "tham số install.", "quit,", "restore", "cân nhắc trước.", "rất mới,", "một bản Windows 11,", "chưa ký số", "cảnh báo.", "đừng vội,", "đừng tắt", "trình diệt virus",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "hẹn giờ", icon: "clock" },
  { before: "bình luận", icon: "chat" },
];
