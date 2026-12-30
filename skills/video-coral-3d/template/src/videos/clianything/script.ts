// Kịch bản "CLI-Anything: Claude tự dùng phần mềm". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn nhờ Claude cắt một đoạn video hay chỉnh một tấm ảnh, nó hướng dẫn rất nhiệt tình, bấm nút này, kéo thanh kia, nhưng cuối cùng người ngồi làm vẫn là bạn.",
  "Lý do là nhiều phần mềm được làm cho con người bấm chuột, còn AI thì cần câu lệnh.",
  "Có một dự án mã nguồn mở tên CLI-Anything bắc cây cầu đó, biến phần mềm thành công cụ dòng lệnh để Claude Code tự thao tác.",
  "Đầu tiên là cài đặt. Trong Claude Code, bạn thêm kho HKUDS CLI-Anything vào phần plugin rồi cài plugin cli-anything, tổng cộng 2 lệnh.",
  "Thứ 2, dùng đồ có sẵn. Cộng đồng đã làm công cụ cho nhiều phần mềm như Blender, GIMP hay Shotcut, gom trong một nơi gọi là CLI-Hub.",
  "Ví dụ bạn bảo giữ 30 giây đầu của video và làm sáng lên, Claude gọi Shotcut chạy ngầm, bạn không cần mở giao diện.",
  "Thứ 3, phần mềm chưa có công cụ thì sao. Bạn chỉ cho nó mã nguồn, nó đọc, tự viết công cụ, viết luôn bài kiểm tra.",
  "Nhanh thì mươi mười lăm phút, phần mềm phức tạp sẽ lâu hơn và có thể phải bảo nó bổ sung thêm.",
  "Nhưng đừng nghĩ cái gì nó cũng điều khiển được. Muốn chạy thì phần mềm thật vẫn phải cài trên máy.",
  "Tạo công cụ mới thì cần mã nguồn, phần mềm đóng sẽ cho kết quả kém đi nhiều.",
  "Ngoài ra cần Python 3.10 trở lên, mô hình đủ mạnh và gói Claude trả phí. Và nhớ cho nó làm trên bản sao của file, đừng giao ngay bản gốc.",
  "Lưu video lại để cài thử, follow để xem thêm cách biến AI thành người làm việc thật, bình luận phần mềm bạn muốn giao cho Claude nhất, và chia sẻ cho người bạn đang ngồi bấm chuột cả ngày nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light", "light"];

export const EMPHASIS: string[] = [
  "cắt", "chỉnh", "hướng dẫn", "bấm nút này,", "kéo thanh kia,", "vẫn là bạn.", "bấm chuột,", "cần câu lệnh.", "CLI-Anything", "cây cầu", "công cụ dòng lệnh", "tự thao tác.",
  "cài đặt.", "thêm kho", "cài plugin", "2 lệnh.", "có sẵn.", "Blender,", "GIMP", "Shotcut,", "CLI-Hub.", "30 giây đầu", "sáng lên,", "chạy ngầm,", "không cần mở",
  "chưa có công cụ", "mã nguồn,", "tự viết công cụ,", "bài kiểm tra.", "mươi mười lăm phút,", "lâu hơn", "bổ sung thêm.", "đừng nghĩ", "phần mềm thật", "cài trên máy.",
  "phần mềm đóng", "kém đi nhiều.", "Python 3.10", "đủ mạnh", "trả phí.", "bản sao", "bản gốc.", "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
