# Phân tích video mẫu (bóc từng khung hình)

Video gốc: Reel dọc 720×1280 (dựng lại ở 1080×1920), 30 fps, dài 50,5 giây, 1.514 khung hình. Đây là video giới thiệu một công cụ AI chạy trên máy tính cá nhân, lời đọc tiếng Anh khoảng 140 từ (≈ 2,8 từ/giây, rất nhanh).

Phân tích bằng cách tách khung 2 khung/giây (100 ảnh), soi kỹ 10 khung/giây ở các đoạn chuyển cảnh, đo độ sáng để tìm mốc đổi nền sáng/tối. Toạ độ dưới đây đã quy đổi sang khung 1080×1920.

## 1. Bố cục cố định (giữ nguyên suốt video)

```
┌──────────────────────────┐
│      [■] tên-kênh         │  y≈140   Huy hiệu kênh: ô vuông tối bo góc có linh vật pixel + tên kênh chữ đậm
│                          │
│   Phụ đề KARAOKE to       │  y≈260–420  1–2 dòng, căn giữa, chữ đậm 110–120px
│                          │
│     ┌──────────────┐     │
│     │  SÂN KHẤU    │     │  y≈480–1350  Vật thể 3D đất sét (máy tính, màn hình, khối mô hình…)
│     │  vật thể 3D  │     │              luôn chuyển động, vật sống sót qua nhiều cảnh
│     └──────────────┘     │
│ ┌──────────┐             │
│ │ HUD thẻ  │       ☺     │  y≈1390–1510 Thẻ chương (trái) · Nhân vật (phải, cắt ngang ngực)
│ └──────────┘    nhân vật │
└──────────────────────────┘
```

- **Không có khung giới thiệu.** Khung 0 đã có đủ vật thể, phụ đề và nhân vật. Câu đầu tiên vào ngay.
- **Nhân vật** (avatar hoạt hình của người làm kênh) ở góc dưới phải, rộng ≈ 40% khung, bị cắt ở ngực. Đổi tư thế theo câu: xoè tay giới thiệu, chỉ tay vào vật thể, nắm tay ăn mừng, chống cằm suy nghĩ, cầm kính lúp, "bắn tay" (finger guns), nháy mắt. Miệng mấp máy theo giọng.
- **Linh vật pixel**: một con quái vật pixel màu san hô (kiểu game 8-bit) nhảy qua lại giữa các vật thể, đậu lên phím ENTER và bấm, chui ra từ hộp quà, đẩy thẻ. Nó là "diễn viên phụ" giúp mắt người xem luôn có điểm để theo.
- **Thẻ HUD chương** (từ giây 10 trở đi): thẻ trắng bo góc ở trái dưới. Dòng trên có nhãn viên thuốc màu san hô (`TRICK`, `SETUP`, `STRATA`…) cạnh tiêu đề chữ đơn cách in hoa. Dòng dưới có 2–3 nút con (`GPU · RAM · CPU`, `INSTALL · CONNECT · CLAUDE CODE`) sáng lần lượt theo lời đọc, như thanh tiến trình của chương.

## 2. Màu và chất liệu

| Vai trò | Màu (ước lượng từ khung hình) |
|---|---|
| Nền tối | nâu đen ấm `#1F1916` → `#2A201C`, có chùm đèn sân khấu chiếu từ trên xuống |
| Nền sáng | kem `#F2EEE9`, quầng sáng hồng nhạt sau vật thể |
| Màu nhấn | san hô / đất nung `#E07A5F`, đậm `#C2553C`, nhạt `#F4C3B2` |
| Chữ | trắng `#FFFFFF` trên nền tối, mực `#1A1614` trên nền sáng |
| Chữ phụ / từ sắp nói | xám, mờ nhoè |

- **Chất liệu "đất sét 3D"**: mọi vật có gradient sáng ở mép trên, bóng mềm phía dưới, viền sáng mảnh, góc bo tròn. Khối mô hình AI là lưới các viên vuông bo tròn màu san hô (như thanh sô-cô-la). Kính (nắp case, chuông thuỷ tinh) có vệt phản chiếu chéo.
- **Nền tối**: chùm đèn hình nón trên đầu, lưới ô vuông rất mờ, vài ô pixel sáng nhấp nháy rải rác, vignette tối bốn góc, quầng cam ấm ở "sàn" dưới vật thể.
- **Nền sáng**: kem phẳng, ô pixel nhạt nhấp nháy, tia sáng toả từ tâm vật thể khi có khoảnh khắc "wow".

## 3. Phụ đề karaoke (điểm nhận diện mạnh nhất)

- Chữ không chân rất đậm (Inter Tight / SF Pro Display Black), cỡ ≈ 115px, khoảng chữ âm (−4%), căn giữa, tối đa 2 dòng.
- **Từ đang nói hiện rõ**, các từ đã nói giữ nguyên. **Từ kế tiếp hiện trước** ở dạng xám, nhoè, lệch xuống vài px, rồi "nét lại" đúng lúc được đọc. Người xem luôn thấy trước nửa nhịp.
- **Từ khoá tô san hô** (`free`, `Strata`, `hundreds`, `experts`, `machine`…).
- **Từ đinh** (con số, tên riêng, từ kêu gọi) tách thành **một màn riêng cỡ chữ gấp 1,6–2 lần**: `twelve.`, `60,000`, `ten`, `"LOCAL"`, `PC.`, `RAM,`. Có khi chữ có viền hoặc gradient san hô.
- Có **icon nhỏ chèn giữa câu** ngay trước danh từ: `</>` trước *Code*, hộp quà trước *free*, khối vuông trước *experts*, ngôi sao sau *GitHub*.
- Khi sang cụm mới, cụm cũ nhoè và mờ đi trong 3–4 khung, cụm mới bắt đầu bằng từ đầu tiên.
- Mỗi cụm 2–7 từ, ngắt theo dấu phẩy/chấm.

## 4. Nhịp dựng và chuyển cảnh

**Đổi nền tối ↔ sáng theo ý nghĩa** (đo độ sáng từng khung):

| Thời gian | Nền | Vai trò trong kịch bản | Lời (rút gọn) |
|---|---|---|---|
| 0,0 – 9,1s | Tối | Móc câu + lợi ích | "You can now run Claude Code for free on a giant AI model that lives on your PC. No subscription, no usage limits, and your code never leaves your computer." |
| 9,1 – 14,3s | Sáng | Hé lộ tên + bằng chứng xã hội | "It's called Strata. It's free, open source, and already has over 60,000 stars on GitHub." |
| 14,3 – 20,1s | Tối | Vấn đề | "Normally a model this big needs a server with hundreds of gigabytes of graphics memory. Your graphics card has twelve." |
| 20,1 – 25,6s | Sáng | Mẹo / cơ chế (phần 1) | "Here's the trick. The model is made of over 24,000 tiny experts, and every word only needs about ten." |
| 25,6 – 35,2s | Tối | Cơ chế (phần 2) | "So Strata keeps the busiest experts on your graphics card, parks the rest in RAM, and your processor works on them at the same time. And the more you use it, the better it learns which experts you need." |
| 35,2 – 41,0s | Sáng | Điểm cộng | "A small helper even guesses the next few words while the big model checks them, so answers come almost twice as fast." |
| 41,0 – 48,1s | Tối | Tương thích + 3 bước cài | "It runs on Nvidia, AMD and Mac. Install the app, type strata connect, pick Claude Code, and your agent runs on your own machine." |
| 48,1 – 50,5s | Sáng | Kêu gọi hành động | "Comment "LOCAL" and I'll send you the link." |

- **Quy luật**: nền tối = bối cảnh/vấn đề; nền sáng = hé lộ/giải pháp/tin tốt. Mỗi phân đoạn 5–10 giây.
- **Chuyển nền bằng "vỡ pixel"**: lưới ô vuông lật màu theo kiểu bậc thang từ dưới lên (hoặc trên xuống), khoảng 8–10 khung. Vật thể chính bay/thu nhỏ theo, không cắt cứng.
- **Trong cùng một nền không có cắt cảnh.** Vật thể sống sót và biến đổi: case máy tính ở giây 0 vẫn là case máy tính ở giây 30, chỉ đổi góc, thêm nhãn, mở nắp, sáng đèn. Khối mô hình vỡ thành 24.000 hạt rồi xếp lại thành lưới.
- **Mỗi 0,5–1,5 giây có một "nhịp hình"** khớp đúng một từ: thẻ giá rơi xuống đúng chữ *free*, kéo cắt thẻ giá, kim đồng hồ quay khi nói *usage limits*, số sao chạy từ 0 lên 63.347, card đồ hoạ hiện nhãn `12 GB` đúng chữ *twelve*.
- **Hiệu ứng phụ dùng lặp lại**: vòng sóng xung kích mảnh lan ra khi vật xuất hiện; ngôi sao/hạt confetti san hô bung ra khi có tin tốt; nhoè chuyển động khi vật bay; dấu tick trong khiên khi nói về an toàn; kính lúp phóng to con số; đèn nháy viền khi được nhắc tên.

## 5. Kịch bản: công thức 8 nhịp

1. **Móc câu** (≤ 4s): lợi ích lớn nhất + điều khó tin ("chạy AI khổng lồ miễn phí trên máy bạn").
2. **Xoá rào cản** (3–5s): "không A, không B, và C" (ba vế, vế cuối dài nhất).
3. **Tên + bằng chứng** (4–5s): tên công cụ, miễn phí/mã nguồn mở, con số ấn tượng.
4. **Vấn đề** (5–6s): "bình thường cần X khổng lồ… máy bạn chỉ có Y" (kết bằng con số nhỏ tách màn riêng).
5. **Mẹo** (5–6s): "Đây là mẹo." + cơ chế đơn giản hoá bằng một hình ảnh (khối lớn vỡ thành nhiều mảnh nhỏ).
6. **Cơ chế chi tiết** (8–10s): ai làm gì, ở đâu (GPU · RAM · CPU), càng dùng càng tốt.
7. **Điểm cộng + tương thích** (5–7s): nhanh gấp đôi, chạy trên mọi nền tảng.
8. **Cách dùng 3 bước + CTA bình luận từ khoá** (5–7s): "Bình luận "TỪ-KHOÁ", mình gửi link."

## 6. Âm thanh

Giọng đọc nhanh, liền mạch, ít khoảng nghỉ. Âm hiệu ứng ngắn ("pop", "whoosh", "ding") đặt đúng lúc vật thể xuất hiện. Nhạc nền (nếu có) rất nhỏ.

## 7. Cách skill này tái tạo phong cách

| Thành phần gốc | Trong template |
|---|---|
| Nền tối/sáng + chùm đèn + ô pixel | `Stage` (`src/components/Stage.tsx`) |
| Chuyển nền vỡ pixel | `PixelWipe`, tự chạy theo mảng `THEMES` trong `script.ts` |
| Phụ đề karaoke, từ kế tiếp nhoè, từ đinh tách màn, icon chèn | `Captions` (`src/components/Captions.tsx`), cú pháp trong `script.ts` |
| Huy hiệu kênh | `Handle` |
| Thẻ HUD chương | `Hud` |
| Linh vật pixel | `Mascot` |
| Vật thể đất sét 3D | `src/components/clay/*`: `Tower`, `Monitor`, `Keycap`, `PriceTag`, `Brick` (khối mô hình, vỡ hạt), `Gauge`, `Gpu`, `Server`, `Gift`, `Phone`, `Counter`, `Pill`… |
| Sóng xung kích, sao bung, tick | `Ring`, `Stars`, `CheckBadge` |
| Nhân vật đổi tư thế, mấp máy môi | `Character` (giữ từ skill nhân vật, dùng chung bộ pose) |

Không sao chép nhân vật, tên kênh hay linh vật của video gốc: template dùng nhân vật mẫu của repo, tên kênh và linh vật là thành phần riêng, đổi được.
