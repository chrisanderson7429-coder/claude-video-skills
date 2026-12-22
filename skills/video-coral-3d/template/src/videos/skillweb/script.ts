// Kịch bản "5 skill Claude giúp web AI đẹp như có nhà thiết kế". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Bạn mất cả buổi nhờ AI làm cho một trang web, chạy thì chạy được, nhưng nhìn vào là thấy nền tím, chữ chuyển màu, mấy cái thẻ xếp ngay ngắn y hệt hàng nghìn trang khác.",
  "Khách lướt qua không tin tưởng, mà bạn cũng không biết phải bảo AI sửa chỗ nào.",
  "Cái thiếu ở đây là con mắt thiết kế, và bạn có thể cài nó vào Claude bằng skill. Đây là 5 skill giúp trang web làm bằng AI nhìn như có nhà thiết kế chuyên nghiệp đứng sau.",
  "Đầu tiên là Taste Skill. Bạn chỉ cần mô tả ngắn một lần, ví dụ làm web cho một tiệm cà phê rang xay,",
  "nó sẽ tự chọn bảng màu, cặp phông chữ, bố cục và dựng ra một trang hoàn chỉnh, có ảnh thật và hiệu ứng mượt, như được một công ty thiết kế làm.",
  "Thứ 2 là Impeccable. Nó cho Claude một bộ ngôn ngữ thiết kế, bạn chỉ cần nói làm mấy thẻ bảng giá nổi bật hơn là nó biết chính xác phải đổi gì.",
  "Bạn còn có thể nhờ nó chấm điểm trang của mình và chỉ ra nên sửa chỗ nào trước.",
  "Thứ 3 là Unslop. Gõ lệnh gọi nó lên rồi bảo sửa trang quản trị,",
  "nó tự rà lại màu sắc, phông chữ, khoảng cách, biểu tượng và câu chữ, biến một giao diện làm vội thành giao diện được thiết kế tử tế.",
  "Thứ 4 là Hallmark. Skill này chống việc trang nào cũng giống nhau.",
  "Nó có 50 chủ đề, mỗi lần làm lại chọn một hướng thiết kế riêng, nên 5 trang web tiếp theo của bạn sẽ không trùng nhau.",
  "Cuối cùng là Web Design Guidelines. Nó rà code để tìm lỗi khả năng tiếp cận và lỗi trải nghiệm người dùng, ví dụ nút chỉ có biểu tượng mà thiếu nhãn, rồi chỉ đúng file và dòng cần sửa.",
  "Gợi ý cho bạn là dùng Taste Skill hoặc Hallmark khi bắt đầu, Impeccable và Unslop khi chỉnh sửa, còn Web Design Guidelines thì chạy trước khi đưa lên mạng.",
  "Lưu video lại, follow để xem thêm mẹo dùng AI mỗi ngày, bình luận bạn muốn thử skill nào, và chia sẻ cho người bạn đang làm web nhé.",
];

/** tối = vấn đề / giới thiệu skill, sáng = kết quả skill làm ra */
export const THEMES: Mode[] = ["dark", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "light"];

export const EMPHASIS: string[] = [
  "nền tím,", "chữ chuyển màu,", "y hệt", "hàng nghìn", "không tin tưởng,", "sửa chỗ nào.",
  "con mắt thiết kế,", "5 skill", "nhà thiết kế",
  "Taste Skill.", "Taste Skill", "mô tả ngắn", "cà phê rang xay,", "bảng màu,", "phông chữ,", "bố cục", "trang hoàn chỉnh,", "ảnh thật", "hiệu ứng mượt,",
  "Impeccable.", "Impeccable", "ngôn ngữ thiết kế,", "nổi bật hơn", "chấm điểm", "chỗ nào trước.",
  "Unslop.", "Unslop", "trang quản trị,", "màu sắc,", "khoảng cách,", "biểu tượng", "câu chữ,", "thiết kế tử tế.",
  "Hallmark.", "Hallmark", "giống nhau.", "hướng thiết kế riêng,", "không trùng nhau.",
  "Web Design Guidelines.", "Web Design Guidelines", "khả năng tiếp cận", "trải nghiệm người dùng,", "thiếu nhãn,", "đúng file và dòng",
  "bắt đầu,", "chỉnh sửa,", "đưa lên mạng.",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = ["50 chủ đề,"];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "con mắt thiết kế,", icon: "search" },
  { before: "chấm điểm", icon: "star" },
  { before: "đúng file", icon: "code" },
  { before: "bình luận", icon: "chat" },
];
