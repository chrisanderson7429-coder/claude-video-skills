// Kịch bản "apple-music-rust: nghe Apple Music trên máy tính". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Tháng nào cũng trả tiền Apple Music, nghe trên iPhone thì mê, giao diện đẹp, lời bài hát chạy theo từng chữ. Vậy mà ngồi vào máy tính lại thấy như một thế giới khác, còn ai dùng Linux thì Apple không làm app luôn.",
  "Có người chịu không nổi nên viết hẳn một app mới bằng Rust, tên là apple-music-rust, để nghe chính gói Apple Music của bạn trên máy tính.",
  "Đầu tiên là phần nhìn. Cả cửa sổ đổi màu theo từng bài, hiệu ứng kính trong, bìa album chuyển động, lời sáng lên từng từ khi bài hát có dữ liệu.",
  "Thứ 2 là chất âm. Nghe được lossless tới 24-bit 192 kHz trên Windows và Linux, có chế độ Bit-perfect đưa tín hiệu thẳng ra DAC. Tác giả nói chế độ này mới được kiểm trên thiết bị ảo, chưa thử trên card âm thanh thật.",
  "Thứ 3 là vọc âm thanh. Có equalizer, chỉnh sped up, slowed, reverb ngay khi đang phát, và AutoMix nối bài, dù chính tác giả nhận là chưa hay.",
  "Thứ 4, thư viện đồng bộ với iPhone, ghim hay thả tim trên máy thì điện thoại cũng thấy.",
  "Thứ 5 là nhẹ. Tác giả đo trên một máy của họ, lúc mở mà chưa phát nhạc tốn khoảng 136 MB RAM, app của Apple là 214 MB. Đổi lại, lúc mở cửa sổ nó ngốn CPU hơn.",
  "Nhưng nghe kỹ đoạn này. Đây không phải app của Apple, nó được dịch ngược, nên có thể trái điều khoản và không ai dám chắc tài khoản của bạn an toàn tuyệt đối.",
  "Phiên đăng nhập lưu trên máy không mã hóa, đừng dùng trên máy chung.",
  "Phần mềm còn ở bản alpha, chưa có tiếng Việt, và chỉ nên tải từ đúng repo của tác giả.",
  "Lưu video lại nếu bạn mê nghe nhạc, follow để xem thêm dự án mã nguồn mở hay, bình luận bạn đang nghe nhạc trên máy tính bằng gì, và chia sẻ cho người bạn dùng Linux nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "dark", "dark", "dark", "light", "light"];

export const EMPHASIS: string[] = [
  "trả tiền", "iPhone thì mê,", "giao diện đẹp,", "từng chữ.", "thế giới khác,", "Linux", "không làm app", "viết hẳn", "Rust,", "apple-music-rust,", "máy tính.",
  "phần nhìn.", "đổi màu", "kính trong,", "chuyển động,", "từng từ", "chất âm.", "lossless", "24-bit 192 kHz", "Bit-perfect", "thẳng ra DAC.", "thiết bị ảo,", "chưa thử",
  "vọc âm thanh.", "equalizer,", "sped up,", "slowed,", "reverb", "AutoMix", "chưa hay.", "đồng bộ", "ghim", "thả tim", "nhẹ.", "136 MB RAM,", "214 MB.", "ngốn CPU",
  "nghe kỹ", "không phải app của Apple,", "dịch ngược,", "trái điều khoản", "không ai dám chắc", "không mã hóa,", "máy chung.", "bản alpha,", "chưa có tiếng Việt,", "đúng repo",
  "Lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "bình luận", icon: "chat" },
];
