# Claude Video Skills

Ba skill cho [Claude Code](https://claude.com/claude-code) để dựng video dọc 9:16 (Reels, TikTok, Shorts) bằng [Remotion](https://www.remotion.dev/), từ một kịch bản tiếng Việt và file giọng đọc.

| Skill | Phong cách |
|---|---|
| [`video-gold-motion`](skills/video-gold-motion/SKILL.md) | Motion graphics nền đen, nhấn vàng gold, không có người dẫn. Mỗi đề mục có cảnh tiêu đề "01" lớn, cảnh chuyển liên tục (tối đa 6 giây), chữ bay vào từng từ, sơ đồ tự vẽ, phụ đề theo giọng. |
| [`video-character-explainer`](skills/video-character-explainer/SKILL.md) | Nền sáng, nhân vật hoạt hình dẫn chuyện ở góc dưới, mấp máy môi theo giọng, đổi tư thế theo câu. Thẻ viền đậm, phụ đề lớn hiện từng từ. Có sẵn bộ 10 pose mẫu; muốn dùng nhân vật của bạn thì thay ảnh theo [POSES.md](skills/video-character-explainer/POSES.md). |
| [`video-coral-3d`](skills/video-coral-3d/SKILL.md) | Vật thể 3D đất sét màu san hô, nền tối và nền kem xen kẽ đổi bằng hiệu ứng vỡ pixel, phụ đề karaoke chữ rất đậm (từ kế tiếp hiện mờ trước), nhân vật nhỏ góc dưới, linh vật pixel nhảy giữa các vật, thẻ HUD chương. Kèm [bản phân tích từng khung hình](skills/video-coral-3d/ANALYSIS.md) của video mẫu và công thức kịch bản 8 nhịp. |

Mỗi skill gồm `SKILL.md` (hướng dẫn cho Claude) và `template/`, một dự án Remotion chạy được ngay, có sẵn video ví dụ.

## Cài đặt

**Dạng plugin (khuyên dùng).** Trong Claude Code, chạy:

```
/plugin marketplace add chrisanderson7429-coder/claude-video-skills
/plugin install claude-video-skills@claude-video-skills
```

**Hoặc chép tay.** Chép thư mục skill cần dùng trong `skills/` (ví dụ `skills/video-coral-3d`) vào `~/.claude/skills/`, hoặc vào `.claude/skills/` của dự án.

Sau đó chỉ cần nói với Claude, ví dụ: *"Dựng video phong cách vàng gold từ kịch bản này và file giọng `voice.mp3`"*.

## Yêu cầu

- Node.js 18 trở lên
- [ffmpeg](https://ffmpeg.org/) trong PATH, để nạp giọng và soát khung hình
- Windows PowerShell để chạy `nap-giong.ps1` / `xuat-video.ps1`. Trên macOS/Linux có thể chạy trực tiếp các lệnh `node scripts/...` và `npx remotion ...` mà hai script đó gọi.

## Chạy thử template

```bash
cd skills/video-gold-motion/template      # hoặc video-character-explainer/template, video-coral-3d/template
npm install
npm run dev                               # mở Remotion Studio
npx remotion render GoldExample out/example.mp4
```

Video ví dụ chưa kèm giọng đọc (`HAS_VOICE = false`). Nạp giọng của bạn bằng `nap-giong.ps1` (xem SKILL.md).

## Giấy phép

MIT. Âm thanh hiệu ứng của `video-gold-motion` và `video-character-explainer` tải từ `remotion.media` khi render (`video-coral-3d` dùng tệp có sẵn trong `public/sfx/`). Font lấy từ Google Fonts qua `@remotion/google-fonts`. Remotion có [giấy phép riêng](https://www.remotion.dev/docs/license): miễn phí cho cá nhân và công ty nhỏ.
