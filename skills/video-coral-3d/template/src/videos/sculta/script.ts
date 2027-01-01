// Kịch bản "Sculta: agent dựng chi tiết 3D từ vài dòng lệnh". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Chỉ cần một cái giá đỡ, cái nắp hộp hay miếng đế để in 3D, vậy mà mở Blender lên là hoa mắt vì cả rừng nút, mò cả buổi chưa đục nổi cái lỗ cho đúng kích thước.",
  "Nhờ AI viết lệnh cho Blender thì sai lên sai xuống, có khi ra mô hình bị hở mà không hay.",
  "Sculta là công cụ mã nguồn mở làm ra để AI agent dựng những món như vậy thay bạn. Tên cũ của nó là Forma.",
  "Bạn mô tả món đồ bằng lời, ví dụ tấm đế dài 40 mm, rộng 20 mm, có 4 lỗ bắt vít.",
  "Agent viết vài dòng lệnh, Sculta dựng hình rồi tự kiểm tra xem có hở hay lỗi cạnh không. Bước nào sai thì hoàn tác và báo lý do.",
  "Nó còn xuất ảnh xem trước để agent tự soát, và bạn nhận file STL để in hoặc STEP để đưa vào phần mềm CAD.",
  "Không cần cài Blender, không cần card đồ họa. Công cụ chỉ nặng vài MB, trong khi Blender gần 1 GB.",
  "Tác giả đo phần khởi động và xuất file, nhanh hơn Blender chạy ngầm khoảng 77 đến 89 lần.",
  "Bài thử 6 món nhỏ với Claude Haiku 5.5 thì lần đầu chỉ đúng 3, sau khi sửa công cụ mới đúng cả 6. Đó là số đo trên bản cũ, đừng coi là bảo đảm.",
  "Để dùng, máy cần Node từ bản 18, rồi thêm Sculta vào Claude Code, Cursor hay Codex qua MCP.",
  "Chỉ tải từ GitHub hoặc npm chính chủ, vì tác giả cảnh báo có trang không phải của họ.",
  "Nó hợp với chi tiết có kích thước rõ ràng, chưa thay được Blender cho hoạt hình hay nặn nhân vật. Và trước khi in, nhớ đo lại kích thước.",
  "Lưu video lại để thử, follow để xem thêm công cụ cho agent, bình luận món đồ bạn muốn dựng, và chia sẻ cho người bạn đang mê in 3D nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "dark", "light"];

export const EMPHASIS: string[] = [
  "giá đỡ,", "nắp hộp", "miếng đế", "in 3D,", "Blender", "rừng nút,", "cái lỗ", "đúng kích thước.", "sai lên sai xuống,", "bị hở", "Sculta", "mã nguồn mở", "Forma.",
  "bằng lời,", "40 mm,", "20 mm,", "4 lỗ bắt vít.", "vài dòng lệnh,", "tự kiểm tra", "hở", "lỗi cạnh", "hoàn tác", "báo lý do.",
  "ảnh xem trước", "STL", "STEP", "Không cần", "card đồ họa.", "vài MB,", "gần 1 GB.", "77 đến 89 lần.", "đúng 3,", "đúng cả 6.", "bản cũ,", "đừng coi là bảo đảm.",
  "bản 18,", "Claude Code,", "Cursor", "Codex", "MCP.", "GitHub", "npm", "chính chủ,", "không phải của họ.", "kích thước rõ ràng,", "chưa thay được", "đo lại kích thước.",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
