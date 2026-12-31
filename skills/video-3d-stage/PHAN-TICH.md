# Phân tích phong cách "sân khấu 3D trong cửa sổ"

Nguồn: clip mẫu 52,2 giây, 720×1280, 30 fps, chủ đề "5 connectors for Claude". Số đo dưới đây lấy trực tiếp từ khung hình rồi quy về 1080×1920 (nhân 1,5). Mốc từng từ lấy bằng nhận dạng giọng nói; mục nào là suy đoán thì có ghi rõ.

## 1. Công thức trong một câu

Một nhân vật 3D đứng trong **khung cửa sổ không bao giờ di chuyển**. Mỗi món trong danh sách là một **món đồ được lắp lên người nhân vật** (hoặc một cỗ máy ẩn dụ), và **hàng ô "?" bên dưới** được lấp dần để giữ người xem tới món cuối.

## 2. Kịch bản: khung 6 nhịp

| Nhịp | Thời gian | Lời gốc | Việc của hình |
|---|---|---|---|
| 1. Khoe thành quả | 0–4,7s | "Claude can now do deep research, control your browser, and use all of your apps." | Nhân vật đã lắp đủ đồ. Mỗi vế câu thêm một món: động cơ rơi xuống → tay bật ra → icon bay quanh |
| 2. Giật lại | 5–7s | "You just have to add five connectors." | Đồ rơi rụng, để lại **bản vẽ khung dây xanh** của phần còn thiếu. 5 ô "?" được chia ra |
| 3. Vòng lặp món | 7–45s | "For the [việc], add [tên]. [Tên] làm được A, B và C." | Lắp vào → cho xem nó chạy |
| 4. Nhịp nghỉ | 38–39,5s | "And for your own website," | Khung trống, chữ phóng to giữa màn hình, khung cửa sổ tự vẽ bằng nét xanh |
| 5. Kêu gọi | 46–49s | "Just comment CONNECT, and the prompt that sets up all five lands in your DMs." | Diễn lại đúng thao tác: bấm theo dõi → gõ bình luận → nhận tin nhắn |
| 6. Giữ khung | 50–52s | (không lời) | "Comment “CONNECT”" đứng yên khoảng 2 giây |

Nhịp độ: 148 từ trong khoảng 50 giây (gần 180 từ/phút). Tiếng Việt nên viết **150–190 tiếng cho 45–50 giây**.

Cách viết câu:
- Mở mỗi món bằng **cùng một mẫu câu** ("Để [việc], lắp [tên]"). Người xem học luật chơi ở món 1 rồi tự đoán các món sau.
- Nói **việc trước, tên sau**. Tên rơi vào cuối câu, đúng lúc món đồ "cạch" vào vị trí.
- Phần lợi ích là **bộ ba động từ** ("fills out forms, tests websites, uses tools..."), mỗi động từ là một cảnh.
- Không chào, không giới thiệu kênh, không "trong video này".

## 3. Bố cục (cố định suốt video)

| Lớp | Vị trí ở 1080×1920 | Ghi chú |
|---|---|---|
| Chữ dẫn | tâm y = 324 | 1–2 dòng, cỡ 70, dòng cách 92 |
| Cửa sổ | x 88, y 455, rộng 904, cao 880, bo 22 | gần vuông |
| Thanh tiêu đề | cao 54–63 | 3 chấm macOS + tên app hoặc ô địa chỉ có khoá |
| Hàng ô | y 1420, ô 114, hở 16, bo 27 | kèm dòng "n / 5 connected" chữ đơn cách ở y 1569 |
| Trống | y > 1600 | chừa cho tên kênh, mô tả và nút của Reels/TikTok |

- 4 giây đầu, chỗ của hàng ô là **nhãn chủ đề** "5 connectors for Claude".
- Nền chỉ là màu phẳng + lưới ô 60px gần như vô hình. **Nền không chuyển động.** Mọi chuyển động dồn vào cửa sổ nên mắt không bị phân tán.
- Thỉnh thoảng có vật **vượt ra ngoài mép cửa sổ** (quạt thẻ màu, đồng xu lửa, thẻ icon bay xuống ô) để tạo chiều sâu.

## 4. Màu

| Vai trò | Tối | Sáng |
|---|---|---|
| Nền / lưới | `#080808` / `#121212` | `#EBECE4` / `#E1E2D9` |
| Chữ mới / chữ đã đọc | `#FFFFFF` / `#8A8A8A` | `#0B0B0C` / `#8B8C86` |
| Khung chọn: nền / viền | `#171D32` / `#6183F2` | `#CFDAF9` / `#6183F2` |

- Xanh `#6183F2` luôn mang một nghĩa: **đang chọn / đang chờ lắp / bản vẽ**. Xanh lá = xong. Đỏ = lỗi, mất khách.
- Nhân vật là **khối màu ấm bão hoà duy nhất** trên sân khấu tối (cam `#F48560` ở clip mẫu), nên luôn nổi nhất khung hình.
- Nền **đổi tối ↔ sáng đúng 3 lần**: 31s (sang sáng), 38,3s (về tối), 45,9s (sang sáng để kêu gọi). Mỗi lần đổi là đổi chủ đề, và là cú "làm mới mắt" quanh giây 30, 38 và 46.

## 5. Chữ dẫn (thay phụ đề)

- Phông grotesk kiểu Inter, đậm 600, khoảng cách chữ siết khoảng −4%.
- Từng từ hiện **đúng lúc giọng chạm tới** (lệch dưới 0,1 giây), trong 5–7 khung: nhoè → nét, trượt nhẹ từ phải.
- Cả khối **luôn tự căn giữa theo phần đã hiện**: dòng nở ra hai bên; khi có dòng hai thì dòng một bị đẩy lên.
- Ba cấp độ: từ vừa đọc trắng → khoảng 0,3 giây sau mờ xám → **từ khoá giữ trắng**.
- Cụm đắt nhất nằm trong **khung chọn kiểu Figma**: viền xanh, hai chấm tròn ở góc trên trái và dưới phải. Mỗi trang tối đa một khung.
- Hết câu: cả khối nhoè đi trong 4–5 khung rồi trang mới vào. Mỗi trang 3–8 từ.

## 6. Bảy ẩn dụ hình (phần làm nên giá trị clip)

Nguyên tắc: **không minh hoạ công cụ, mà minh hoạ điều công cụ làm, bằng một vật có thật.**

| Ý trừu tượng | Vật thể | Thời điểm |
|---|---|---|
| Khả năng nghiên cứu mạnh | Động cơ xe độ, ống xả phun lửa, cẩu xích hạ xuống đầu | 7–12s |
| Đọc cả internet | Bão trang web bay xoáy vào động cơ, thanh LIVE nhảy tên miền | 13–15,5s |
| Điều khiển trình duyệt | Hai bàn tay con trỏ chuột gắn vào người; một tay lao vào ống kính rồi **biến thành con trỏ thật** trên trang web | 17–19,4s |
| Nối 20 app một lần | Bàn phím thép 20 nút tối, đèn LED đếm. Bấm từng nút thì chậm, một cú quẹt thì sáng hết | 25–30,7s |
| Lấy dữ liệu trang web | Đồng xu cào: cào lớp giao diện, lộ chữ thô bên dưới, có vụn cào bay | 32–35s |
| Lấy bộ nhận diện | Quạt thẻ màu Pantone xoè ra | 35,3–36,5s |
| Nghiên cứu đối thủ | Ba trang web mọc chân đứng xếp hàng trước thước đo chiều cao như ảnh nhận diện nghi phạm, có đèn flash | 36,7–38,2s |
| Khách rơi rớt trên web | Đường bi 4 bậc (Home → Product → Cart → Checkout). Con bọ làm gãy bậc cuối, bi rơi mất, bộ đếm "lost" tăng; miếng vá đáp vào, bi về cốc "Paid" | 39,6–45,8s |

## 7. Nhân vật và 3D

- Hình khối cực đơn giản (hộp, hai mắt chữ nhật, tay chân cụt). Tính cách đến từ **chuyển động**: thỉnh thoảng chớp mắt, bẹp xuống khi bị vật rơi trúng rồi nảy lại, nhún nhẹ khi đứng yên.
- **Đối lập chất liệu**: thân mờ như đất nặn, phụ kiện là kim loại bóng và nhiều chi tiết. Vì vậy phụ kiện trông "xịn" dù nhân vật rất đơn giản.
- Sân khấu: bục tròn thấp có vòng đèn xanh nhạt, sàn nhám tối, spot từ trên, ám xanh bên trái và ám ấm bên phải ở cảnh cận.
- Máy quay:
  - Mở đầu ở **cận cảnh**, kéo lùi ra toàn cảnh trong gần 1 giây.
  - Lúc lắp đồ: chính diện, gần như đứng yên, để dồn chú ý vào cú chạm.
  - Lúc khoe sức mạnh: cắt cứng sang **cận góc thấp chếch 30–40°**, rồi quay rất chậm quanh nhân vật.
  - Cú chạm nào cũng rung máy 5–8 khung.
- Phản ứng dây chuyền sau mỗi cú lắp: chạm → bẹp → rung → bụi toả ngang → vòng đèn sáng lên → thẻ icon bật ra → bay xuống ô → ô nảy → tick xanh → số đếm tăng. Cả chuỗi khoảng 1 giây.

## 8. Chuyển cảnh

| Kiểu | Dùng khi | Chi tiết |
|---|---|---|
| Cắt cứng trong cửa sổ | Đa số | Khung đứng yên, chỉ ruột đổi, nên cắt gắt mà không giật |
| Ô vuông pixel nở ra | Đổi nền tối ↔ sáng | Ô mọc từ tâm ra trên đúng lưới nền, khoảng 0,45 giây. Lần cuối mọc từ góc dưới trái, chỗ cốc "Paid" |
| Vật thể thành cầu nối | Từ 3D sang giao diện thật | Bàn tay 3D → con trỏ chuột |
| Co nhỏ rồi trượt đi | Đổi hẳn sang vật khác | Cửa sổ thu nhỏ, bàn phím trồi lên phía sau |
| Khung tự vẽ bằng nét | Mở chương mới | Viền xanh chạy quanh rồi cảnh bung ra |

Nhịp cắt: cứ **1,5–3 giây** có một thay đổi lớn, và gần như mỗi từ khoá có một chuyển động nhỏ.

## 9. Âm thanh

- Giọng nam trẻ (cao độ giữa khoảng 135 Hz), đọc liền, khoảng nghỉ chỉ 0,15–0,4 giây.
- Âm lượng chung −14,1 LUFS, dao động rất hẹp (LRA 1,8): giọng được nén đều.
- **Gần như không có nhạc nền.** Ở quãng 9,15–9,45s tín hiệu tụt còn khoảng −59 dB, tức là im lặng thật; các quãng nghỉ khác chỉ còn tiếng động. Cảm giác "đã" đến từ tiếng động khớp hình.
- Loại tiếng động suy ra từ hình và phổ âm (không tách riêng được): vút, va chạm nặng, "cạch" kim loại, lửa bùng, gõ phím, pop, ting.

## 10. Vì sao giữ được người xem

1. **Khung hình đầu đã có chuyện**: động cơ phun lửa treo lơ lửng, chưa cần chữ.
2. **Khoe trước, tước đi sau**: người xem muốn thấy nhân vật được lắp lại đủ đồ.
3. **Hàng ô "?"**: còn ô trống thì còn lý do ở lại.
4. **Mỗi món là một thế giới hình khác nhau**, nhưng khung không đổi: vừa mới vừa quen.
5. **Kêu gọi bằng cách diễn lại thao tác**, không chỉ nói.

## 11. Phần giữ và phần thay khi làm cho kênh mình

Giữ: bố cục, nhịp, cách hiện chữ, ngôn ngữ chuyển động, cấu trúc kịch bản.

Thay: nhân vật, màu chủ đạo, tên và ảnh kênh, bộ ẩn dụ. Nhân vật cam trong clip mẫu là linh vật của Claude Code và ảnh bức tượng là ảnh đại diện của tác giả kênh, nên template dùng nhân vật riêng. Logo công cụ chỉ dùng khi kịch bản nhắc tới công cụ đó.
