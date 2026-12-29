// Kịch bản "Wi-Fi chậm: để Claude Code tìm thủ phạm". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Tối về mở phim thì xoay vòng vòng, họp online thì đứng hình, chơi game thì giật, gọi nhà mạng lại được bảo mọi thứ vẫn bình thường. Nhiều người liền đi mua router mới, tốn tiền mà chưa chắc đã hết.",
  "Vì có khi Wi-Fi không yếu, mà trong nhà đang có thứ âm thầm ngốn băng thông. Trước khi mua gì, bạn có thể nhờ Claude Code đi tìm thủ phạm.",
  "Đầu tiên, mở Claude, chọn mục Code rồi bảo nó chỉ kiểm tra thôi, chưa thay đổi gì.",
  "Nó đo tốc độ, tìm địa chỉ router, xem kênh Wi-Fi có đang chen chúc với nhà hàng xóm không và máy bạn có đang tải lên tải xuống ngầm không.",
  "Muốn soi sâu hơn thì nó cần mật khẩu quản trị router, thường in ở tem dưới đáy máy.",
  "Thứ 2, nó đưa danh sách nguyên nhân, ví dụ kênh bị nghẽn, router chưa cập nhật hay ảnh đang đồng bộ lên mây.",
  "Đừng bấm đồng ý tất cả. Bảo nó lưu cấu hình cũ, giải thích rồi làm từng bước, xong đo lại để biết cái nào thật sự có tác dụng.",
  "Thứ 3, chuyện ít ai làm, bảo nó liệt kê mọi thiết bị đang dùng Wi-Fi nhà bạn và đánh dấu cái lạ.",
  "Cái lạ chưa chắc là người ngoài, có khi là tivi hay đồ thông minh của chính bạn. Nếu đúng là người lạ, hãy đổi mật khẩu Wi-Fi.",
  "Có vài giới hạn cần biết. Router của nhà mạng nhiều khi khóa bớt quyền, lúc đó nó chỉ hướng dẫn bạn tự bấm.",
  "Tốc độ cũng không thể vượt gói bạn đang đăng ký, và Claude Code cần gói trả phí. Chỉ làm trên mạng nhà mình thôi nhé.",
  "Lưu video lại để tối nay thử, follow để xem thêm cách dùng AI giải quyết việc trong nhà, bình luận mạng nhà bạn hay chậm lúc nào, và chia sẻ cho người đang định mua router mới nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "xoay vòng vòng,", "đứng hình,", "giật,", "vẫn bình thường.", "mua router mới,", "chưa chắc đã hết.", "không yếu,", "ngốn băng thông.", "Claude Code", "thủ phạm.",
  "mục Code", "chỉ kiểm tra thôi,", "chưa thay đổi gì.", "đo tốc độ,", "địa chỉ router,", "chen chúc", "ngầm", "mật khẩu quản trị", "dưới đáy máy.",
  "nguyên nhân,", "bị nghẽn,", "chưa cập nhật", "đồng bộ", "Đừng bấm", "lưu cấu hình cũ,", "từng bước,", "đo lại", "ít ai làm,", "mọi thiết bị", "cái lạ.",
  "chưa chắc", "tivi", "đồ thông minh", "đổi mật khẩu Wi-Fi.", "giới hạn", "khóa bớt quyền,", "tự bấm.", "không thể vượt gói", "gói trả phí.", "mạng nhà mình",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
