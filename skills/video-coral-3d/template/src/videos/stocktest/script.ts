// Kịch bản "Để AI thử chiến lược cổ phiếu bằng tiền giả". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn mua một mã cổ phiếu vì thấy người ta hô, giá quay đầu thì không biết nên giữ hay cắt. Muốn thử một chiến lược cho đàng hoàng thì phải biết code, gom dữ liệu nhiều năm, rồi ngồi soi từng lệnh.",
  "Giờ phần nặng nhọc đó có thể giao cho AI làm thử. Nhưng nói trước, đây là cách kiểm tra ý tưởng bằng tiền giả, không phải máy in tiền.",
  "Đầu tiên, bạn mở Codex, chọn mô hình GPT 6.3 Astra rồi gõ lệnh persistent.",
  "Chế độ này cho nó làm một việc liên tục trong nhiều giờ, đổi lại tốn hạn mức nhanh hơn hẳn và cần gói ChatGPT trả phí.",
  "Thứ 2, bảo nó phân tích điều gì đã làm một mã cổ phiếu biến động trong 24 giờ qua.",
  "Thứ 3, yêu cầu nó đề xuất 5 chiến lược giao dịch và chạy thử từng cái trên dữ liệu giá nhiều năm.",
  "Thứ 4, đây là bước đáng tiền nhất. Mở một cuộc trò chuyện thứ hai, giao cho nó vai người kiểm tra, không được sửa gì, không tin bất cứ thứ gì.",
  "Nó chạy lại và loại những chiến lược gian lận, như lỡ dùng giá ngày mai, quên tính phí hay chỉ có vài lệnh mà khoe lãi lớn.",
  "Người kiểm tra này vẫn là AI, nên bạn phải tự xem lại.",
  "Thứ 5, nối với tài khoản giao dịch giả lập của Alpaca và chạy 2 chiến lược tốt nhất. Đăng ký bằng email, tiền trong đó là tiền ảo.",
  "Xin nhớ kỹ, lãi trên dữ liệu cũ hay trên tài khoản giả lập không đảm bảo lãi thật.",
  "Và ở Việt Nam, cá nhân chưa có kênh phổ thông hợp pháp để tự chuyển tiền ra nước ngoài mua cổ phiếu Mỹ, nên hãy dừng ở mức học và thử.",
  "Lưu video lại để làm theo, follow để xem thêm cách dùng AI vào việc thật, bình luận chiến lược bạn muốn đem ra thử, và chia sẻ cho người bạn đang hay mua theo cảm tính nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "người ta hô,", "quay đầu", "giữ hay cắt.", "biết code,", "nhiều năm,", "soi từng lệnh.", "giao cho AI", "tiền giả,", "không phải máy in tiền.",
  "Codex,", "GPT 6.3 Astra", "persistent.", "nhiều giờ,", "tốn hạn mức", "trả phí.", "biến động", "24 giờ qua.", "5 chiến lược", "chạy thử", "đáng tiền nhất.",
  "thứ hai,", "người kiểm tra,", "không được sửa gì,", "không tin", "gian lận,", "giá ngày mai,", "quên tính phí", "vài lệnh", "vẫn là AI,", "tự xem lại.",
  "giả lập", "Alpaca", "2 chiến lược", "tiền ảo.", "không đảm bảo lãi thật.", "Việt Nam,", "chưa có", "hợp pháp", "học và thử.", "Lưu video", "follow", "bình luận", "chia sẻ", "cảm tính",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
