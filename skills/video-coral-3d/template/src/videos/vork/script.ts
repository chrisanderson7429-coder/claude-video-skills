// Kịch bản "Vork: engine 3D và VFX cho AI agent". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Làm đồ họa 3D và hiệu ứng VFX chất lượng điện ảnh mà không cần mở Blender, nghe có vẻ khó tin, nhưng giờ AI agent đã làm được rồi.",
  "Có một công cụ mã nguồn mở tên là Vork, là engine dựng hình 3D và VFX không giao diện, được xây dựng riêng cho AI agent.",
  "Bạn chỉ cần ra lệnh, agent sẽ tự viết cảnh, tự render, tự xem lại kết quả rồi chỉnh tiếp, không cần bạn kéo thả hay chỉnh tay gì cả.",
  "Cách hoạt động khá thú vị. Agent viết cả cảnh dưới dạng code, từ hình khối, vật liệu, máy quay, ánh sáng cho tới vật lý.",
  "Vork nhận code đó và render thẳng bằng card đồ họa. Điều hay là toàn bộ API lõi chỉ gói gọn trong khoảng 2.500 token, nên agent đọc một lần là nắm được cách dùng.",
  "Về tốc độ, tác giả đưa ra một ví dụ khá ấn tượng. Một triệu con chim bay, 192 khung hình độ phân giải 1080p, render xong trong 97 giây trên một card NVIDIA L4.",
  "Cùng số mẫu đó, Blender EEVEE ước tính mất khoảng 13 đến 18 phút. Theo số đo của họ, Vork nhanh hơn Blender từ 1,1 đến 2,3 lần ở ảnh tĩnh và phim, và nhanh hơn 8 đến 11 lần ở cảnh bầy chim.",
  "Vork viết bằng Rust và Slang, chạy trên Vulkan và Metal, nên dùng được cả Linux, Windows lẫn macOS. Không có GPU cũng không sao, bạn có thể render trên GPU đám mây của họ.",
  "Bắt đầu cũng rất nhanh. Chỉ cần chạy lệnh vork init để tạo dự án, vork skills add để cài kỹ năng cho agent, rồi vork render để ra ảnh.",
  "Hiện công cụ đang ở bản research preview và miễn phí trong giai đoạn này.",
  "Nếu bạn làm video, làm game hay thích thử đồ họa bằng AI, thì đây là công cụ rất đáng để bỏ ra vài phút thử.",
  "Hãy follow để xem thêm những công cụ AI hay mỗi ngày, bình luận nếu bạn muốn xem một bài hướng dẫn cài đặt chi tiết, và chia sẻ cho người bạn đang làm đồ họa nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "light", "dark", "light", "dark", "light", "dark", "light", "dark", "light", "light"];

export const EMPHASIS: string[] = [
  "3D", "VFX", "điện ảnh", "Blender,", "AI agent",
  "mã nguồn mở", "Vork,", "không giao diện,", "AI agent.",
  "ra lệnh,", "tự viết cảnh,", "tự render,", "tự xem lại", "chỉnh tiếp,",
  "dưới dạng code,", "vật lý.",
  "card đồ họa.", "API lõi", "nắm được",
  "Một triệu con chim", "NVIDIA L4.",
  "13 đến 18 phút.", "1,1 đến 2,3 lần", "8 đến 11 lần",
  "Rust", "Slang,", "Vulkan", "Metal,", "Linux,", "Windows", "macOS.", "GPU đám mây",
  "vork init", "vork skills add", "vork render",
  "research preview", "miễn phí",
  "vài phút thử.",
  "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = ["2.500 token,", "97 giây", "8 đến 11 lần"];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "3D và hiệu", icon: "cube" },
  { before: "mã nguồn mở tên", icon: "code" },
  { before: "dưới dạng code,", icon: "code" },
  { before: "card đồ họa.", icon: "gpu" },
  { before: "GPU đám mây", icon: "cloud" },
  { before: "vork init", icon: "terminal" },
  { before: "bình luận", icon: "chat" },
];
