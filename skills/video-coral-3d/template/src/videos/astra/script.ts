// Kịch bản "Kho hơn 2.000 ví dụ GPT-6.3 Astra". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Thấy người ta dùng AI làm game, dựng phim, quay cảnh 3D mà mê, tới lượt mình mở khung chat ra thì ngồi đực mặt, không biết nó làm được tới đâu mà nhờ, gõ đại vài câu rồi nhận về thứ nhạt nhẽo.",
  "Nhiều khi thứ mình thiếu không phải công cụ, mà là một ví dụ để nhìn vào.",
  "Có một kho công khai trên GitHub tên Awesome GPT-6.3 Astra do EvoLink tổng hợp, gom hơn 2.000 ví dụ thật, trong đó 1.910 cái làm bằng GPT-6.3 Astra, phần còn lại là bản cũ 6.2.",
  "Phần GPT-6.3 Astra chia làm 8 nhóm. Nghe và phân tích âm nhạc. Dựng phim, hoạt hình bằng code. Cắt và phân tích video. Dựng mô hình 3D.",
  "Làm game và thế giới tương tác. Lập trình và mô phỏng chuyên ngành. Thiết kế giao diện. Và minh họa, nghệ thuật.",
  "Mỗi mục có mô tả ngắn, video hoặc ảnh xem thử và link bài gốc của người làm trên X. Muốn lục câu lệnh thì kho dẫn sang trang riêng của EvoLink.",
  "Đừng xem hết, sẽ ngợp. Chọn đúng một nhóm sát với việc của bạn, tìm một mẫu gần nhất, mở bài gốc xem họ làm ra sao, rồi thử lại bằng đề tài của mình.",
  "Nhưng nhớ 3 điều. Đây là những bản đẹp được tuyển chọn, thời gian và cách làm là theo lời người đăng.",
  "Bên làm kho bán dịch vụ API, nên vài skill đi kèm sẽ tốn phí.",
  "Và sản phẩm thuộc về người tạo ra nó, đừng tải về đăng lại như của mình.",
  "Lưu video lại làm kho ý tưởng, follow để xem thêm công cụ AI, bình luận bạn muốn thử nhóm nào, và chia sẻ cho người bạn đang bí ý tưởng làm nội dung nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "làm game,", "dựng phim,", "cảnh 3D", "khung chat", "đực mặt,", "tới đâu", "gõ đại", "nhạt nhẽo.", "không phải công cụ,", "một ví dụ",
  "Awesome GPT-6.3 Astra", "hơn 2.000 ví dụ", "1.910 cái", "bản cũ 6.2.", "8 nhóm.", "âm nhạc.", "hoạt hình bằng code.", "phân tích video.", "mô hình 3D.",
  "thế giới tương tác.", "mô phỏng chuyên ngành.", "giao diện.", "nghệ thuật.", "mô tả ngắn,", "xem thử", "link bài gốc", "câu lệnh",
  "ngợp.", "đúng một nhóm", "mẫu gần nhất,", "bài gốc", "đề tài của mình.", "3 điều.", "tuyển chọn,", "theo lời người đăng.", "tốn phí.", "người tạo ra nó,", "đừng tải về đăng lại",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
