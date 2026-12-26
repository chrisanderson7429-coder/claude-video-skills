// Kịch bản "Sellbird: AI tìm khách hàng và soạn thư chào hàng". Mỗi phần tử = một cảnh, đúng nguyên văn lời đọc.
import type { Mode } from "../../theme";
import type { IconName } from "../../components/clay/Icon";

export const PARAGRAPHS: string[] = [
  "Sản phẩm thì tốt, dịch vụ thì ổn, vậy mà ngày nào bạn cũng phải ngồi mò từng website, tìm xem ai là chủ, mò địa chỉ email rồi gõ từng lá thư chào hàng, gửi đi chẳng mấy ai trả lời.",
  "Việc tìm khách tốn thời gian đến mức bạn không còn sức làm việc chính.",
  "Có một công cụ mã nguồn mở tên Sellbird nhận làm gần hết chuỗi việc đó, ngay trên máy của bạn, thông qua Claude Code.",
  "Cách làm thế này. Bạn cho nó biết bạn bán gì và khách lý tưởng là ai, nó đọc website của bạn để hiểu sản phẩm.",
  "Sau đó bạn chốt những dấu hiệu cho thấy một doanh nghiệp đang cần mình, ví dụ chưa cho đặt lịch online hay đang tuyển người.",
  "Tiếp theo nó tìm doanh nghiệp phù hợp trên OpenStreetMap, đọc website từng nơi xem ai thật sự cần bạn,",
  "tìm người quyết định, kiểm tra địa chỉ email rồi viết cho mỗi người một lá thư riêng dựa trên đúng những gì nó đọc được.",
  "Điểm đáng yên tâm là mặc định không có thư nào được gửi nếu bạn chưa duyệt.",
  "Khi khách trả lời, nó soạn sẵn câu trả lời, lọc thư tự động, và ai từ chối thì nó dừng ngay.",
  "Về chi phí, phần mềm miễn phí nhưng không phải là không tốn gì. Bạn cần gói Claude Pro hoặc Max, hoặc gói ChatGPT có Codex, một hộp thư để gửi và một công cụ kiểm tra email.",
  "Cài đặt cần Python 3.11 trở lên, hoặc tải repo về rồi bảo Claude cài giúp.",
  "Một lưu ý rất quan trọng. Ở Việt Nam, Nghị định 91 coi email quảng cáo gửi khi người nhận chưa đồng ý là thư rác.",
  "Nên với khách trong nước, hãy dùng nó để tìm và hiểu khách hàng, rồi xin phép trước khi gửi. Gửi ra nước ngoài cũng phải xem luật nơi đó.",
  "Nếu bạn đang tự đi tìm khách từng người một, hãy lưu video lại, follow để xem thêm công cụ AI hay mỗi ngày, bình luận ngành bạn đang bán, và chia sẻ cho người bạn đang khởi nghiệp nhé.",
];

export const THEMES: Mode[] = ["dark", "light", "dark", "light", "dark", "light", "light", "dark", "light", "dark", "light", "dark", "light", "dark"];

export const EMPHASIS: string[] = [
  "từng website,", "ai là chủ,", "địa chỉ email", "từng lá thư", "chẳng mấy ai trả lời.", "tốn thời gian", "việc chính.",
  "mã nguồn mở", "Sellbird", "trên máy của bạn,", "Claude Code.", "bán gì", "khách lý tưởng", "đọc website", "dấu hiệu",
  "đang cần mình,", "đặt lịch online", "đang tuyển người.", "OpenStreetMap,", "thật sự cần", "người quyết định,", "kiểm tra", "một lá thư riêng",
  "không có thư nào", "chưa duyệt.", "soạn sẵn câu trả lời,", "lọc thư tự động,", "dừng ngay.", "miễn phí", "Claude Pro", "Max,", "Codex,",
  "một hộp thư", "công cụ kiểm tra email.", "Python 3.11", "bảo Claude cài giúp.", "rất quan trọng.", "Nghị định 91", "chưa đồng ý", "thư rác.",
  "xin phép", "xem luật", "lưu video", "follow", "bình luận", "chia sẻ",
];

export const BIG: string[] = [];

export const ICONS: { before: string; icon: IconName }[] = [
  { before: "dấu hiệu", icon: "search" },
  { before: "một hộp thư", icon: "mail" },
  { before: "bình luận", icon: "chat" },
];
