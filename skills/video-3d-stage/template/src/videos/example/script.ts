// Mỗi phần tử là một đoạn, viết ĐÚNG nguyên văn lời đọc (để căn chữ theo giọng).
export const PARAGRAPHS: string[] = [
  "Cửa hàng của bạn giờ có thể tự trả lời khách, tự viết bài, và tự sửa lỗi trên web.",
  "Bạn chỉ cần lắp thêm ba món.",
  "Để trả lời khách, lắp Bộ Não. Nó đọc hết tài liệu của bạn, rồi đáp lại chỉ trong vài giây.",
  "Để viết bài, lắp Đôi Tay. Nó tự gõ, tự chọn màu thương hiệu, rồi lên lịch đăng.",
  "Còn với website của bạn, lắp Mắt Soi. Nó tìm ra lỗi, chỉ đúng chỗ khách bỏ đi, và tự vá ngay.",
  "Bình luận “LẮP” để nhận hướng dẫn cài cả ba.",
];

/** Nằm trong khung chọn xanh. Mỗi trang chữ tối đa MỘT cụm, thường là cụm cuối. */
export const EMPHASIS: string[] = [
  "trả lời khách,", "viết bài,", "sửa lỗi", "ba món.",
  "Bộ Não.", "vài giây.", "Đôi Tay.", "màu thương hiệu,", "Mắt Soi.", "khách bỏ đi,", "vá ngay.", "“LẮP”",
];

/** Giữ trắng đậm sau khi đọc xong (từ khoá phụ). */
export const KEEP: string[] = ["Cửa hàng", "tài liệu", "website"];
/** Bắt buộc mở trang chữ mới. */
export const BREAKS: string[] = ["tự viết bài,", "và tự sửa lỗi", "rồi đáp lại", "tự chọn màu", "lắp Mắt Soi."];
/** Trang chữ phóng to giữa khung (dùng 1 lần, để đổi nhịp). */
export const HERO: string[] = ["Còn với website"];
