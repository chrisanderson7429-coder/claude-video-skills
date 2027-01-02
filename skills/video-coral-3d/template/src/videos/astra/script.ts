// Kịch bản "Awesome GPT-6.3 Astra Videos". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Thấy người ta dùng AI làm game, dựng phim, quay cảnh 3D mà mê, tới lượt mình mở khung chat ra thì ngồi đực mặt, không biết câu lệnh phải viết thế nào, gõ đại vài dòng rồi nhận về thứ nhạt nhẽo.",
  "Nhiều khi thứ mình thiếu không phải công cụ, mà là một câu lệnh thật để nhìn vào.",
  "Có một repo công khai tên Awesome GPT-6.3 Astra Videos, gom hơn 2.800 sản phẩm người dùng X làm bằng GPT-6.3 Astra, bài nào cũng từ 5.000 lượt xem trở lên, cập nhật hằng ngày.",
  "Kho chia thành 9 nhóm, đông nhất là dựng cảnh 3D, làm game và hoạt hình chuyển động.",
  "Còn lại là chỉnh video, vật lý và vật liệu, máy móc bổ dọc, mô phỏng, giao diện web và hình vẽ vector.",
  "Đáng xem nhất là 2 chỗ. Hơn 400 bài có câu lệnh do chính người làm chia sẻ, trong đó gần 150 cái đầy đủ.",
  "Và hơn 400 bài so cùng một đề giữa Astra với Claude, Gemini hay model khác, nhìn là thấy mỗi bên mạnh yếu ra sao.",
  "Cách dùng là mở trang web đi kèm, lọc đúng nhóm mình cần, chọn mẫu có câu lệnh đầy đủ, chép về rồi đổi thành đề tài của bạn.",
  "Nhưng nhớ 3 điều. Bài nào do model nào làm là theo lời người đăng, kho không tự chạy lại.",
  "Phần lớn bài không kèm câu lệnh.",
  "Và sản phẩm thuộc về người tạo, đừng tải về đăng lại như của mình.",
  "Lưu video lại làm kho ý tưởng, follow để xem thêm công cụ AI, bình luận bạn muốn thử nhóm nào, và chia sẻ cho người bạn đang bí ý tưởng nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "làm game,", "dựng phim,", "cảnh 3D", "khung chat", "đực mặt,", "viết thế nào,", "gõ đại", "nhạt nhẽo.", "không phải công cụ,", "câu lệnh thật",
  "Awesome GPT-6.3 Astra Videos,", "hơn 2.800 sản phẩm", "5.000 lượt xem", "hằng ngày.", "9 nhóm,", "cảnh 3D,", "hoạt hình chuyển động.", "chỉnh video,", "vật liệu,", "bổ dọc,", "mô phỏng,", "giao diện web", "vector.",
  "2 chỗ.", "Hơn 400 bài", "gần 150 cái", "cùng một đề", "Claude,", "Gemini", "mạnh yếu", "trang web", "lọc đúng nhóm", "câu lệnh đầy đủ,", "chép về", "đề tài của bạn.",
  "3 điều.", "theo lời người đăng,", "không tự chạy lại.", "không kèm câu lệnh.", "thuộc về người tạo,", "đừng tải về đăng lại",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
