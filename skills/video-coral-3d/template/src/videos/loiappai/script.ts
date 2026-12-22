// Kịch bản "4 cái bẫy khiến app làm bằng AI trả giá đắt". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn vừa nhờ AI viết xong một cái app, chạy ngon, đẩy lên mạng và nghĩ là xong việc.",
  "Nhưng chỉ một đêm ngủ dậy, bạn có thể thấy trước mặt một hóa đơn hàng chục đến hàng trăm nghìn đô, hoặc một lá đơn kiện.",
  "Chuyện này đã xảy ra thật rồi, và thường đến từ những thứ rất nhỏ mà AI không tự nhắc bạn. Đây là 4 cái bẫy bạn nên kiểm tra trước khi cho người khác dùng app của mình.",
  "Đầu tiên là tiền băng thông. Nhiều người nghĩ trang tĩnh thì chẳng tốn gì. Vậy mà đã có một trang tĩnh bị tấn công, kéo dữ liệu liên tục và nhận hóa đơn hơn 100.000 đô.",
  "May là câu chuyện lan truyền nên được xóa nợ, nhưng không phải ai cũng may như vậy. Cách phòng là đặt giới hạn chi tiêu, chặn truy cập bất thường và đặt trước app một lớp chống tấn công.",
  "Thứ 2 là khả năng tiếp cận. Nếu người dùng không thể thao tác bằng bàn phím, hay ảnh không có chữ mô tả, bạn đang gạt người khiếm thị ra ngoài. Ở Mỹ, các vụ kiện website vì lỗi này lên tới hàng nghìn vụ mỗi năm.",
  "Hãy thử dùng app chỉ bằng phím Tab và thêm mô tả cho mọi hình ảnh.",
  "Thứ 3 là nhắn tin khi chưa được phép. Bạn có danh sách chờ rồi gửi tin quảng cáo mà người ta chưa đồng ý bằng văn bản, thì theo luật Mỹ, mỗi tin có thể bị đòi 500 đô. Mười nghìn tin là năm triệu đô.",
  "Vì vậy form đăng ký cần có ô đồng ý rõ ràng và lưu lại bằng chứng.",
  "Thứ 4 là hàm tự gọi lại chính nó. Một công ty khởi nghiệp đã nhận hóa đơn đám mây khoảng 72.000 đô chỉ sau một đêm thử nghiệm vì vòng lặp không có điểm dừng. Cảnh báo ngân sách còn đến không kịp.",
  "Hãy giới hạn số phiên bản chạy cùng lúc và luôn đặt điều kiện dừng.",
  "Cách nhanh nhất là bảo luôn AI của bạn, hãy rà toàn bộ app này xem có chỗ nào tốn băng thông không giới hạn, lỗi tiếp cận, gửi tin chưa xin phép hay vòng lặp vô hạn không, rồi chỉ cho tôi cách sửa.",
  "Lưu video lại để kiểm tra dần, follow để xem thêm mẹo dùng AI mỗi ngày, bình luận bạn đang mắc lỗi nào, và chia sẻ cho người bạn đang làm app nhé.",
];

/** tối = cái bẫy / hậu quả, sáng = cách phòng / tin tốt */
export const THEMES: Mode[] = ["light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light"];

export const EMPHASIS: string[] = [
  "chạy ngon,", "xong việc.", "một đêm", "hóa đơn", "hàng trăm nghìn đô,", "lá đơn kiện.",
  "xảy ra thật", "rất nhỏ", "4 cái bẫy",
  "băng thông.", "trang tĩnh", "tấn công,", "xóa nợ,", "giới hạn chi tiêu,", "truy cập bất thường", "chống tấn công.",
  "khả năng tiếp cận.", "bàn phím,", "chữ mô tả,", "khiếm thị", "hàng nghìn vụ",
  "phím Tab", "thêm mô tả",
  "chưa được phép.", "chưa đồng ý", "luật Mỹ,", "ô đồng ý", "bằng chứng.",
  "tự gọi lại", "một đêm thử nghiệm", "điểm dừng.", "không kịp.", "số phiên bản", "điều kiện dừng.",
  "bảo luôn AI", "băng thông không giới hạn,", "lỗi tiếp cận,", "chưa xin phép", "vòng lặp vô hạn", "cách sửa.",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = ["100.000 đô.", "500 đô.", "năm triệu đô.", "72.000 đô"];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "app, chạy ngon,", icon: "code" },
  { before: "4 cái bẫy", icon: "warn" },
  { before: "bàn phím,", icon: "keyboard" },
  { before: "bảo luôn AI", icon: "spark" },
  { before: "bình luận", icon: "chat" },
];
