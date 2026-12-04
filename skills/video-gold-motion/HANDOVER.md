# Bàn giao: làm video phong cách vàng gold

Tài liệu này dành cho phiên Claude nhận việc làm video **motion graphics dọc 9:16, nền đen ấm, nhấn vàng gold**. Đọc hết trước khi nhận video đầu tiên. Quy tắc kỹ thuật nằm trong `SKILL.md`. File này ghi những điều chỉ học được qua 7 video đã làm: anh muốn gì, quy trình thật từng bước, lỗi hay gặp và cách sửa.

## 1. Người giao việc và cách làm việc

- **Xưng hô**: anh gọi em là "e", tự xưng "a". Trả lời bằng tiếng Việt. Nếu phiên của em đã có quy ước xưng hô khác trong bộ nhớ (ví dụ "ngài"), giữ quy ước của phiên đó.
- **Đầu vào mỗi lần**: một file giọng `.mp3` và kịch bản đầy đủ dán trong tin nhắn. Câu giao việc thường là "tìm hiểu và dựng video này".
- **Đầu ra**: gửi file MP4 hoàn chỉnh cho anh xem (dùng công cụ gửi file). Kèm một tin ngắn gồm: cách dựng từng phần, những gì đã kiểm chứng, những gì **chưa** kiểm chứng được hoặc lệch với nguồn.
- **Không push lên GitHub** trừ khi anh bảo. Commit trên máy là đủ. Hook nhắc push thì trả lời một câu là anh đã dặn không push.
- **Thư mục đích**: anh muốn bản cuối nằm ở `C:\Workspace\Facebook\Làm chủ AI\Video Final`. Nếu phiên của em chạy được trên máy anh thì chép thẳng vào đó. Không chạy được thì nói rõ là chưa chép được.

## 2. Các yêu cầu anh đã đặt ra (bắt buộc giữ)

1. **Phụ đề đúng nguyên văn kịch bản.** Không sửa chữ, không tóm tắt. `PARAGRAPHS` trong `script.ts` chép nguyên lời anh gửi, mỗi đoạn xuống dòng là một phần tử.
2. **Tìm hiểu và kiểm chứng từng nội dung.** Mỗi công cụ hoặc repo trong kịch bản phải được đọc ở nguồn gốc (README, SKILL.md, mã nguồn). Điều gì không kiểm được thì báo anh, không tự bịa số.
3. **Dùng logo thật.** Logo GitHub thật ở cảnh mở đầu nếu video nói về GitHub. Logo thương hiệu lấy từ `simple-icons` (CC0) hoặc từ chính repo của dự án.
4. **Thêm ảnh hoặc video nguồn thật** (ảnh chụp, video demo, banner trong repo), nhưng **không dùng ảnh dạng tài liệu** (trang chữ, sơ đồ toàn chữ, ảnh README).
5. **Nhạc nền "Inspiring Innovation"** có sẵn ở `public/music/bgm.mp3`, phát bởi `BgMusic` với âm lượng 0.18. Mọi video đều có.
6. **Mở đầu phải cuốn hút và không giống slide** (anh đã nhận xét trực tiếp). Ba giây đầu phải có chuyển động mạnh với kết quả ngay: chữ đập, tia sáng bung, rung, vật thể biến đổi. Mỗi ý là một hành động, không phải một thẻ chữ đứng yên.
7. **Chữ tiếng Việt không bị khuất dấu.** Anh đã bắt lỗi tiêu đề vàng bị cắt mất dấu (Ố, Ể, Ữ). `PunchText` đã được sửa bằng cách đệm trên và dưới. Mọi chữ tô gradient (`background-clip: text`) mới đều phải có đệm như vậy.
8. Khi giọng đọc sai một từ, anh có thể gửi một đoạn giọng thay thế. Ghép bằng ffmpeg vào đúng khoảng thời gian đó, chỉnh âm lượng cho khớp, rồi dời mốc các từ phía sau trong `words.json` (xem mục 6).

## 3. Các video đã làm (dùng làm mẫu)

| Thư mục `src/videos/` | Composition | Nội dung | Điểm đáng học |
|---|---|---|---|
| `gold-github` | `GoldGithub` | 9 dự án mã nguồn mở, 3 phút 37 giây | `TitleCard` cho từng đề mục, `DarkShot` với ảnh và video thật |
| `claude-tools` | `ClaudeTools` | Công cụ cho Claude | Ghép lại chữ "MOTION" bị đọc sai |
| `claude-plugins` | `ClaudePlugins` | Plugin Claude Code | Bỏ số "1.200.000 token" không có nguồn |
| `marketing` | `Marketing` | Marketing Skills | Ảnh đại diện tác giả từ GitHub |
| `design-skills` | `DesignSkills` | unslop, Logo Design, Pixel FX | **Bản mẫu "không giống slide" đầu tiên**: `WipeCompare`, `LogoDraw`, `Carousel3D` |
| `apinex` | `Apinex` | Cổng API APInex | 6 khóa bị hút thành 1 chìa vàng, ổ khóa bật mở, lịch điểm danh, phép tính hệ số |
| `youtuber` | `Youtuber` | youtuber-skills (5 kỹ năng) | Sợi chỉ đỏ quấn rối, biểu đồ outlier, đường giữ chân tự vẽ, gom nhóm bình luận |

**Khi bắt đầu video mới, hãy mở `src/videos/apinex/Scenes.tsx` hoặc `src/videos/youtuber/Scenes.tsx` để xem cách dựng chuẩn.**

## 4. Quy trình từng bước (đã chạy thật)

Thư mục làm việc: `skills/video-gold-motion/template`. Chạy `npm install` một lần.

### Bước 1: Chuẩn bị giọng
```bash
mkdir -p public/<ten>/media src/videos/<ten>
cp <file-giong>.mp3 public/<ten>/voice.mp3
ffmpeg -y -i public/<ten>/voice.mp3 -ar 16000 -ac 1 -c:a pcm_s16le <tam>/voice.wav
```

### Bước 2: Nhận dạng giọng (chạy nền, mất 1–3 phút)
- **Windows**: `.\nap-giong.ps1 -Video <ten> -Giong <file>` làm luôn bước 2 và bước 3.
- **Linux hoặc khi whisper.cpp không tải được**: dùng faster-whisper với model `small`:
  ```bash
  python -m venv venv && venv/bin/pip install faster-whisper numpy
  venv/bin/python -I scripts/fw_transcribe.py <thu-muc-model-small> <tam>/voice.wav <tam>/whisper-raw.json <tam>/whisper.txt
  ```
  Nếu Hugging Face bị chặn: model small (CTranslate2) có trong các gói npm `@skillninja/shortmovie-telop-model-p0`…`p3`. Tải về, nối lại và kiểm tra sha.

### Bước 3: Kịch bản, căn chữ, đo âm lượng
1. Viết `src/videos/<ten>/script.ts`: `PARAGRAPHS` chép nguyên văn, `EMPHASIS` là các cụm cần tô vàng (khớp từng chữ, kể cả dấu câu dính liền).
2. Chạy:
   ```bash
   node scripts/align.mjs <tam>/whisper-raw.json src/videos/<ten>/script.ts src/videos/<ten>/words.json
   node scripts/loudness.mjs $(which ffmpeg) public/<ten>/voice.mp3 src/videos/<ten>/loudness.json
   ```
3. In mốc thời gian từng từ để lên kế hoạch cảnh (đọc `words.json`: `t`, `p` là số đoạn, `s`/`e` tính bằng ms).

### Bước 4: Tìm hiểu nội dung (làm song song với bước 2)
- Repo GitHub: `git clone --depth 1 --filter=blob:none --no-checkout <url>`, rồi `git ls-tree -r --name-only HEAD` để xem cây thư mục (**không dùng `-l`**, nó tải từng blob và treo). Sau đó `git checkout HEAD -- README.md docs …` để lấy file cần đọc.
- Tìm repo: `gh api -X GET search/repositories -f q='<tu-khoa>'`.
- Ảnh thật: `raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>`. File Git LFS lấy qua `media.githubusercontent.com`. Ảnh đại diện lấy qua `avatars.githubusercontent.com/<user>?s=400`.
- Ghi lại từng khẳng định trong kịch bản: **đúng / lệch / chưa kiểm được**. Ví dụ từ các video trước:
  - APInex: mốc $7, điểm danh, hệ số nằm trên trang apinex.bond bị chặn, nên báo là chưa kiểm được.
  - youtuber-skills: repo hiện có 13 kỹ năng chứ không phải 5.
- Số liệu ví dụ (giá, lượt xem…) phải ghi chú "ví dụ" hoặc "minh họa" ngay trong cảnh. Không gán hệ số hay số liệu bịa cho sản phẩm thật.

### Bước 5: Lên kế hoạch cảnh
- Mỗi đoạn (paragraph) là một Scene. Mỗi Scene là một chuỗi `Beats`. Mỗi beat bắt đầu đúng chỗ giọng nói một cụm từ và **dài 1,2–6 giây**.
- Viết danh sách beat trước: thời điểm, cụm mở đầu, hình ảnh động.
- Đoạn mở một đề mục (công cụ 1, 2, 3…) thì beat đầu là `TitleCard`, đặt `at` sớm (khoảng frame 2) để tên kịp hiện hết.

### Bước 6: Viết `Scenes.tsx`, `Video.tsx`, `logos.ts`, đăng ký `Root.tsx`
- Chép khung `Video.tsx` từ `src/videos/youtuber/Video.tsx`: đổi tên biến, đường dẫn voice, `CUTS` và danh sách tiếng hiệu ứng `c(p, "cụm", SFX.x, vol)`.
- `CUTS[p]` = các cụm mở đầu beat (trừ beat đầu của đoạn), **phải trùng với `a:` trong Scenes**.
- Kiểm tra:
  ```bash
  npx tsc --noEmit -p .
  node scripts/check-beats.cjs src/videos/<ten>
  ```
  Yêu cầu: `missing: 0` và không có beat nào dài quá 6 giây (6,5 giây chấp nhận được nếu beat dày chuyển động).

### Bước 7: Tự soát bằng ảnh tĩnh
```bash
node scripts/qa-stills.mjs <ten> <CompositionId> <thu-muc-anh> auto
```
Lệnh này chụp mỗi beat ở thời điểm 75% (scale 0.4). Ghép 7 ảnh một hàng bằng ffmpeg `xstack` để xem nhanh. Soát theo danh sách:
- Chữ chồng chữ, tràn mép, đè phụ đề (vùng an toàn y ≈ 150–1360).
- **Dấu tiếng Việt bị cắt**, đặc biệt chữ gradient.
- Chữ màu đen trên nền đen: con của `In` không tự có màu, phải đặt `color: K.text`.
- XMark che mất chữ: đặt XMark lên icon, không đặt lên chữ.
- Beat trống ở mốc 75% (phần tử xuất hiện quá muộn).
- Con trỏ bấm lệch nút.

Sửa xong thì chụp lại đúng những frame đó (`... <f1,f2,...>`).

### Bước 8: Xuất và gửi
```bash
node scripts/render.mjs <CompositionId> out/<CompositionId>.mp4
```
Trên Windows có thể dùng `.\xuat-video.ps1 -Composition <Id>`. Video khoảng 100 giây render mất 8–15 phút. Kiểm thời lượng bằng `ffprobe`, xem vài frame, gửi file, rồi commit (không push).

## 5. Bộ thành phần chuyển động

- **`kit.tsx`**: `Beats` (camera tự trôi, chớp sáng khi zoom), `Glass` (lơ lửng, vệt sáng khi `on`), `TitleCard`, `In`, `Wire`, `Tick`, `XMark`, `Typed`, `Counter`, `Cursor`, `Ico`/`IcoTile`, `DarkShot` (ảnh hoặc video trong khung, có `looks` để pan/zoom), `GithubMark`.
- **`fx.tsx`**:
  - Chuyển động nhấn: `Shake` (rung), `Burst` (tia bung), `PunchText` (chữ đập, có đệm dấu), `Stamp` (dấu mộc).
  - Biến đổi hình: `Glitch`, `ScanLine`, `Callout`, `WipeCompare`, `LogoDraw`, `Carousel3D`.
- **`blocks.tsx`**: `BrandTile` (logo trong ô bo góc, `path` từ simple-icons hoặc `img`), `Pill`, `GradNum` (số hoặc chữ gradient vàng), `StepRow`, `ShotSwap`, `RepoCard`, `Waveform`.
- **Thành phần riêng đáng chép lại**:
  - Trong `apinex/Scenes.tsx`: `Wordmark` (logo hiện dần kèm vệt sáng), `GoldKey`, `Padlock`, `Meter`, `Magnifier`, `Lines`.
  - Trong `youtuber/Scenes.tsx`: `YTLogo`, `Thumb` (ảnh thu nhỏ vẽ bằng CSS), `Bubble`, `Curve`.

**Công thức cho một beat sinh động**: vật thể chính vào bằng spring, một thay đổi trạng thái đúng lúc giọng nói từ khóa (bật mở, đổi màu, số chạy, tick), rồi một điểm nhấn (`Burst`, `Shake`, `Stamp`). Câu phủ định ("không phải…", "đừng…") thì dùng `XMark`, `Stamp` đỏ và `Glitch`.

## 6. Lỗi đã gặp và cách xử lý

| Vấn đề | Cách xử lý |
|---|---|
| Hugging Face bị chặn, không tải được model | Dùng model từ npm (mục 4, bước 2) |
| `remotion.media` bị chặn (SFX) | SFX đã tự tạo bằng ffmpeg trong `public/sfx/` |
| Font tải chậm, render bị timeout | Font tự host trong `public/fonts/`, nạp bởi `src/fonts.ts` |
| `git ls-tree -l` treo | Chỉ dùng `--name-only` |
| Cụm `q("...")` có dấu câu khớp nhầm lần xuất hiện đầu | `norm` bỏ dấu câu, nên `"lượt xem."` vẫn khớp `"lượt xem"` đầu tiên. Dùng tham số `nth`: `q("lượt xem.", 1)` |
| Từ tiếng Anh hoặc từ có gạch nối (youtube-outliers) | `align.mjs` vẫn căn được. Kiểm mốc bằng cách in `words.json` |
| Giọng đọc sai một từ | `ffmpeg` cắt và ghép đoạn mới (chỉnh `volume` cho khớp dB), rồi cộng hoặc trừ độ lệch cho `s`/`e` của các từ sau điểm ghép |
| Tiêu đề vàng mất dấu | Đã sửa trong `PunchText`. Chữ gradient mới cần `paddingTop ≈ 0.3·size` và `top` trừ tương ứng |
| Thẻ chữ dài bị xuống dòng, tràn | `whiteSpace: "nowrap"` và giảm cỡ chữ. `TitleCard` tự thu nhỏ tên dài |
| `noUnusedLocals` của tsc báo lỗi | Xóa biến hoặc import không dùng |

## 7. Bàn giao file

- Mã nguồn: `skills/video-gold-motion/template/` (thành phần, 7 video, scripts).
- Giọng và media của các video đã làm nằm trong `public/<ten>/`. Muốn render lại video cũ thì cần các file này.
- Video thành phẩm không nằm trong git (`out/` bị bỏ qua). Anh đã nhận từng file qua tin nhắn.
