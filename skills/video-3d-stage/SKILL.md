---
name: video-3d-stage
description: Dựng video dọc 9:16 (Reels/TikTok/Shorts) kiểu sân khấu 3D trong cửa sổ ứng dụng, bằng Remotion + Three.js, từ một kịch bản và (nếu có) file giọng đọc. Nhân vật 3D được lắp thêm từng món đồ, hàng ô "?" lấp dần, chữ hiện từng từ trong khung chọn kiểu Figma, chuyển cảnh ô vuông pixel. Dùng khi người dùng muốn "video 3D", "kiểu 5 connectors", "nhân vật lắp đồ", "sân khấu 3D", hoặc đưa kịch bản dạng danh sách và muốn dựng theo phong cách này.
---

# Video sân khấu 3D trong cửa sổ

Video 1080×1920, 30 fps. Đọc `PHAN-TICH.md` trước khi dựng: đó là bản bóc tách clip mẫu (nhịp, bố cục, màu, ẩn dụ, âm thanh). `template/` là dự án Remotion chạy được ngay, có video ví dụ 36 giây đi qua đủ các thủ pháp.

## Luật phong cách (bắt buộc giữ)

1. **Khung cửa sổ và nền không di chuyển.** Toạ độ nằm trong `L` (`src/theme.ts`), không đổi theo cảnh. Chỉ ruột cửa sổ thay đổi.
2. **Mỗi ý là một vật thể có thật đang làm việc**, không phải thẻ chữ hay icon phóng to. Trước khi viết code, lập bảng "ý → vật thể → chuyển động" cho từng câu.
3. **Mỗi món một thế giới hình khác nhau**: đừng lắp ba món liên tiếp lên đầu nhân vật. Xen kẽ 3D, giao diện giả và cỗ máy ẩn dụ.
4. **Cứ 1,5–3 giây có một thay đổi lớn**, bám vào từ khoá trong lời đọc. Không cảnh nào đứng yên quá 3 giây, trừ khung kêu gọi cuối.
5. **Cú chạm phải có chuỗi phản ứng**: `hits` (bẹp) + `shakes` (rung) + `Dust` + `Sparks` + `pulseAt` + tiếng `thud`, rồi thẻ icon bay xuống ô.
6. **Đổi nền tối ↔ sáng 2–4 lần** bằng `PixelWipe`, chỉ ở chỗ đổi chủ đề. Kêu gọi luôn ở nền sáng.
7. **Mỗi trang chữ tối đa một khung chọn**, thường là cụm cuối. `HERO` (chữ phóng to giữa khung) dùng đúng một lần.
8. **Khung 0 phải có vật thể đang chuyển động**: đó là ảnh bìa.
9. Không dùng linh vật của Claude, nhân vật, tên hay ảnh đại diện của kênh khác. Nhân vật mặc định là `Mascot` trong template; hỏi người dùng tên kênh và màu thương hiệu nếu chưa có.

## Phong cách đã chốt

**Mặc định cho mọi video mới, trừ khi người dùng nói khác:** màu `bien` (xanh ngọc + cam) với `skin` = `dots` + `fill` + `dot` + `socket`. Đã đặt sẵn trong `defaultProps` ở `src/Root.tsx`; chép nguyên khi thêm composition.

Động cơ phun lửa (`BrainEngine`) và đường bi (`MarbleRun`) giống clip mẫu nhất: chỉ là ví dụ trong template. Với kịch bản thật, nghĩ vật thể mới theo nội dung.

## Video mẫu có giọng thật

`src/videos/tin-ai-t12` (89 giây, 6 món, 28 cảnh) là mẫu tốt nhất để chép cho video tin tức hoặc giới thiệu công cụ. Khối dựng dùng lại nằm ở `src/three/Kit.tsx`: chữ và khối chữ, thanh nối, hộp bao, phễu lọc, thẻ giá, bộ máy tính, laptop, micro, rào chắn, phím bấm, biển token, dòng chữ/ảnh/video.

`src/videos/5-repo` (90 giây, 5 món, 31 cảnh) là mẫu cho chủ đề học tập, xin việc, hệ thống. Khối dựng riêng nằm ở `src/three/KitWork.tsx`: `Panel` (bảng/màn hình/tờ giấy vẽ canvas), cửa có biển, sách, máy bay giấy, khối băng vỡ được, mũ cử nhân, mũ bảo hộ, tủ máy chủ, đám đông, lưới đóng góp GitHub. Cảnh kêu gọi 4 phím dùng lại được: `components/KeysCTA.tsx`. Video giới thiệu repo thì để địa chỉ repo ở thanh `url` của cửa sổ.

`src/videos/6-tro-ly` (93 giây, 6 món, 29 cảnh) là mẫu cho chủ đề làm nội dung, đội trợ lý AI. Khối dựng riêng ở `src/three/KitStudio.tsx`: `Bot` (linh vật 6 màu kèm đồ nghề theo khâu), kính lúp, ống nhòm, bút chì, tai nghe, máy quay, con dấu, bóng đèn, kéo, thẻ video, dây cáp mọc dần, khối trung tâm, bánh xe chạy, dấu đúng/sai. Nội dung nhắc tới avatar AI thì dùng linh vật tự vẽ, không dùng mặt người thật.

`src/videos/6-tin-cuoi-12` (104 giây, 6 món, 27 cảnh) là mẫu cho bản tin công cụ/mô hình AI có kèm lưu ý chi phí, phần cứng. Khối dựng riêng ở `src/three/KitNews.tsx`: hộp quà mở nắp, đài cát-xét, cột sóng âm, lồng kính, con trỏ 3D, bình thí nghiệm, màn nhung, chai sản phẩm, đồng hồ tính cước, dãy núi cắm cờ, cổng soát vé, bánh răng, biển cấm, cửa kho, quả cầu hạt, tạ đòn. Giọng đọc tên viết hoa thành tiếng (không đánh vần) thì khai báo `SPOKEN` trong `script.ts` để căn chữ đúng.

`src/videos/3-skill` (100 giây, 4 món, 26 cảnh) là mẫu cho bài "thêm skill/kết nối vào Claude", kể xuyên suốt bằng một ví dụ (tiệm bánh). Khối dựng riêng ở `src/three/KitDesk.tsx`: bàn phím lớn để linh vật nhảy lên, máy nhả giấy, đèn báo động, ghế bãi biển, tiệm bánh xây dần, mũ đầu bếp, cột tiệm cắt tóc, phong bì mở, lịch tuần có ô trống, công tắc gạt, lịch xé theo ngày, tủ hồ sơ nhiều ngăn có khóa, phích cắm, bảng treo đồ nghề.

`src/videos/7-nac` (97 giây, 7 món, 29 cảnh) là mẫu cho bài "N nấc / N cấp độ": mỗi nấc mở bằng cảnh núm vặn (`Turn`) rồi cắt sang một thế giới riêng. Khối dựng ở `src/three/KitSteps.tsx`: núm vặn nhiều nấc, bể cá vàng, xe cút kít, tách cà phê lớn, xe đua, quả cầu bói, tàu hỏa và toa, bia phi tiêu, đồng hồ báo thức, ly nước nhiều ống hút, máy đóng gói, domino, nút đỏ, vách leo núi. Thanh tiến độ nhận tới 7 ô.

`src/videos/6-hoat-hinh` (95 giây, 6 món, 31 cảnh) là mẫu cho bài "N kiểu / N phong cách": mỗi kiểu mở bằng bảng clap (`Clap`) rồi dựng lại chính phong cách đó thành một thế giới riêng. Khối dựng ở `src/three/KitFilm.tsx`: bảng clap, heo đất, đồng xu, tường dòng thời gian, hộp đồ nghề, Trái Đất, người que, đất sét bàn xoay, hộp nét mảnh, thành phố có đường đi tự vẽ, ghim bản đồ, điện thoại tách 6 lớp, đường ray biểu đồ, tảng băng, loa, băng cát-xét. `src/three/Cast.tsx` có sẵn `Guy` (linh vật đứng góc) và `Tag` (nhãn bật) để dùng chung.

Giọng thu nhỏ hơn khoảng −17 LUFS thì tăng âm lượng trước (`volume` + `alimiter`), không đổi tốc độ.

**Căn chữ không cần Whisper:** giọng đọc đúng nguyên văn và ngắt nghỉ rõ thì chạy `node scripts/align-pauses.mjs <giọng> <script.ts> <words.json>`. Đọc bảng in ra: mỗi cụm nên khoảng 155–230 ms/âm; cụm lệch hẳn là ghép sai.

**Nhạc nền:** `node scripts/mix-music.mjs <video> <nhạc> <giọng> <ra.mp4>` lót nhạc vào video đã render, không render lại hình. Mức chuẩn: nhạc thấp hơn giọng khoảng 18–21 dB khi đang nói. Nguồn: incompetech.com (CC BY 4.0, phải ghi nguồn trong bài đăng; FreePD đã đóng cửa).

**Con số ghi thêm trên hình** (giá, dung lượng, cấu hình, nước được dùng) phải tra nguồn trước; không có nguồn thì bỏ.

## Bảng màu

Chọn bằng `palette` trong `defaultProps` ở `src/Root.tsx`, hoặc lúc render: `--props='{"palette":"tim"}'`. Có sẵn: `cam` (gần clip mẫu), `tim`, `bien`, `hong`, `gold`, `duong`; thêm bộ mới trong `PALETTES` (`src/theme.ts`). Trong cảnh, lấy màu từ `P` và `T`, không gõ mã màu nhấn trực tiếp. Xanh lá = xong và đỏ = lỗi không đổi theo bộ màu.

## Chi tiết nhận diện (`skin`)

Truyền cạnh `palette`: `{"palette":"tim","skin":{"bg":"dots","mark":"fill","wipe":"dot","slot":"socket"}}`. Bỏ trống thì giống clip mẫu.

- `bg` (nền ngoài cửa sổ): `grid`, `glow` quầng màu, `dots` chấm in lưới, `echo` sóng khung, `contour` địa hình, `blueprint` bản vẽ kỹ thuật.
- `mark` (cụm chữ nhấn): `select`, `fill` nhãn tô đặc, `bracket` ngoặc góc.
- `wipe` (đổi nền tối ↔ sáng): `square`, `dot`, `slat` nan dọc.
- `slot` (ô tiến độ): `tile`, `socket` ổ cắm tròn.

Khi trộn, giữ một họ hình: đã dùng `dots` thì đi với `dot` và `socket`. Mỗi nền phải kiểm ở cả màn tối lẫn màn sáng.

## Khung kịch bản

Khoe thành quả (4–5s) → "chỉ cần lắp thêm N món" (2s) → N lần "Để [việc], lắp [tên]. Nó làm A, B, C." → bình luận từ khoá (4s) → giữ khung 2,5s. Nên có 3–5 món, 150–190 tiếng cho 45–50 giây.

Nếu kịch bản người dùng đưa chưa theo khung này: giữ nguyên lời, chỉ báo ngắn gọn chỗ nào nên đổi để hợp nhịp. Không tự sửa lời đọc.

## Bộ thành phần

| Thành phần | File | Dùng để |
|---|---|---|
| `Window` | `components/Window.tsx` | Cửa sổ: `title`+`icon` (app) hoặc `url` (trình duyệt); `bounceAt` = bung ra |
| `Headline` | `components/Headline.tsx` | Chữ dẫn, tự chia trang và tự căn giữa. Điều khiển bằng `KEEP`, `BREAKS`, `HERO` trong `script.ts` |
| `Slots`, `HookLabel` | `components/Slots.tsx` | Hàng ô tiến độ (`focus`, `fly`, `from` cho từng ô), nhãn chủ đề đoạn đầu |
| `PixelWipe`, `PixelRing` | `components/Pixel.tsx` | Chuyển nền, vòng sóng ăn mừng |
| `Toast`, `Detect`, `Cursor`, `CheckDot` | `components/Window.tsx` | Nhãn trạng thái, khung khoanh lỗi, con trỏ |
| `Stage3D` | `three/Stage3D.tsx` | Sân khấu + đèn + máy quay. `cam` = mốc `[frame, [x,y,z, nhìn-x,y,z]]`; hai mốc cùng frame = cắt cứng |
| `project` | `three/Stage3D.tsx` | Đổi điểm 3D ra toạ độ 2D để nhãn bám đúng vật |
| `Podium`, `Dust`, `Sparks`, `RBox`, `Mat`, `Hologram` | `three/Stage3D.tsx` | Bục, bụi, tia, khối bo góc, vật liệu, bản vẽ khung dây |
| `Mascot`, `BrainEngine`, `Glove`, `Crane` | `three/Props.tsx` | Nhân vật và phụ kiện |
| `PageStorm`, `OrbitTiles`, `MarbleRun` | `three/Props.tsx` | Bão trang giấy, icon bay quanh, phễu bán hàng kiểu đường bi |
| `canvasTex`, `textTex`, `pageTex` | `three/textures.ts` | Dán chữ, hình lên vật 3D |

Phụ kiện mới: ghép từ `RBox`, `cylinder`, `torus`, `tube` với `Mat` (nhờ vậy `Hologram` dùng được ngay). Gốc toạ độ của đồ đội đầu là đáy vật, đặt làm con của `Mascot`.

Trong clip mẫu còn các ẩn dụ **chưa có sẵn** trong template, cần thì dựng thêm: bàn phím 20 nút có đèn LED, đồng xu cào lộ lớp dưới, các trang web xếp hàng trước thước đo.

## Quy trình

1. Chép `src/videos/example` thành `src/videos/<ten>`, thêm `<Composition>` trong `src/Root.tsx`, đổi đường dẫn `example/voice.mp3` trong `Video.tsx`.
2. Điền `script.ts` đúng nguyên văn lời đọc. Cụm viết hoa toàn bộ (từ khoá bình luận) chỉ khớp với chữ hoa.
3. Chưa có giọng: `node scripts/fake-timeline.mjs src/videos/<ten>/script.ts src/videos/<ten>/words.json src/videos/<ten>/loudness.json`.
4. Lập bảng ẩn dụ cho từng câu, rồi dựng `Scenes.tsx`. Mọi mốc là **frame tuyệt đối**, lấy bằng `at(đoạn, "cụm từ", lệch)`. Không gõ số frame tay, để khi nạp giọng thật mọi thứ tự khớp lại.
5. Khai báo màn (tối/sáng), cảnh, ô và tiếng động trong `plan()` và `buildSfx()` ở `Video.tsx`.
6. Có giọng: `.\nap-giong.ps1 -Video <ten> -Giong <file>` (Windows), hoặc chạy lần lượt các lệnh `node scripts/...` trong file đó. Bước nhận dạng cần tải model từ `huggingface.co`.
7. **Tự soát**: dựng khung tĩnh ở mọi chỗ chuyển cảnh và giữa cảnh (`npx remotion still ... --scale=0.5`), rồi `node scripts/contact-sheet.mjs`. Kiểm: chữ tràn, nhãn lệch vật, vật che mặt nhân vật, cảnh trống, chữ dẫn trùng nội dung cảnh. Sửa xong mới render cả video.
8. Xuất: `npx remotion render <Id> out/<Id>.mp4 --crf=18`.

## Lưu ý kỹ thuật

- Máy không có card đồ hoạ (kể cả phiên Claude trên cloud): đặt `REMOTION_GL=swangle`. Không tải được Chrome của Remotion: đặt `REMOTION_CHROME=<đường dẫn chrome-headless-shell>`.
- Không dùng `useFrame` hay CSS animation. Ngẫu nhiên phải qua `rnd(hạt giống)`, nếu không hình sẽ nháy.
- Mỗi lúc chỉ nên có một `Stage3D` hiển thị (hai khi đang chuyển cảnh).
- Font và tiếng động nằm sẵn trong `public/`, render không cần mạng. Tạo lại tiếng động: `node scripts/make-sfx.mjs`.
- `HAS_VOICE = true` thì tiếng động tự giảm còn 55% để không lấn giọng.
