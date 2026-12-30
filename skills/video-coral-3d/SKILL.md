---
name: video-coral-3d
description: Dựng video giải thích dọc 9:16 (Reels/TikTok/Shorts) phong cách vật thể 3D đất sét, nền tối và nền kem xen kẽ đổi bằng hiệu ứng vỡ pixel, màu nhấn san hô, phụ đề karaoke chữ rất đậm (từ kế tiếp hiện mờ trước), nhân vật hoạt hình nhỏ ở góc dưới phải, linh vật pixel nhảy giữa các vật, thẻ HUD chương ở trái dưới, bằng Remotion. Dùng khi người dùng muốn video "giới thiệu công cụ / sản phẩm công nghệ" kiểu Reel nước ngoài, "phong cách 3D san hô", hoặc đưa kịch bản + giọng đọc và muốn dựng theo mẫu này.
---

# Video 3D đất sét màu san hô

Video dọc 1080×1920, 30 fps. Phong cách được bóc từ một Reel giới thiệu công cụ AI (xem **[ANALYSIS.md](ANALYSIS.md)** cho bản phân tích từng khung hình: bố cục, màu, nhịp, công thức kịch bản). Thư mục `template/` là dự án Remotion chạy được ngay, có hai video: ví dụ 8 đoạn "Chạy AI ngay trên máy tính" (`src/Video.tsx`, composition `Coral3DExample`) và video thật 11 đoạn "Strata" (`src/videos/strata/`, composition `Strata`) làm mẫu cho video có giọng đọc.

## Phong cách (bắt buộc giữ)

- **Bố cục cố định**: huy hiệu kênh ở trên (y≈140) → phụ đề karaoke (y≈250–520) → sân khấu vật thể (y≈560–1360) → thẻ HUD trái dưới (y≈1390) + nhân vật phải dưới (đầu ở 850,1600, cắt ngang ngực).
- **Không có khung giới thiệu**: frame 0 đã có vật thể, phụ đề, nhân vật. Câu đầu là móc câu.
- **Nền đổi theo ý nghĩa**: `THEMES` trong `script.ts`, mỗi đoạn một giá trị. **Tối = bối cảnh / vấn đề, sáng = hé lộ / giải pháp / tin tốt.** Đổi nền tự chạy hiệu ứng vỡ pixel bậc thang. Mỗi phân đoạn cùng nền dài 5–10 giây.
- **Màu**: nền tối nâu đen ấm, nền sáng kem, màu nhấn san hô `#E07A5F` (đổi bằng prop `mauNhan`). Không thêm màu thứ ba, trừ trắng/kem cho vật liệu.
- **Vật thể là đất sét 3D**, không phải thẻ chữ phẳng: gradient sáng mép trên, bóng mềm dưới chân, bo góc lớn. Vật chính **ở lại và biến đổi** (sáng lên, đổi nhãn, nứt, vỡ, bay vào nhau), không cắt cứng trong cùng một nền.
- **Mỗi 0,5–1,5 giây một nhịp hình** khớp đúng một từ: vật mới vào, nhãn đổi, kim quay, số chạy, nút HUD sáng.
- **Phụ đề karaoke**: chữ Inter Tight 900, cỡ 108px, căn giữa, tối đa 2 dòng. Từ đang nói hiện rõ, **từ kế tiếp hiện trước dạng xám nhoè**. Từ trong `EMPHASIS` tô màu nhấn. Cụm trong `BIG` tách màn riêng, cỡ tối đa 190px (tự co để nằm gọn một dòng), tô gradient san hô (dùng cho con số, tên riêng, từ khoá bình luận). `ICONS` chèn icon nhỏ trước danh từ.
- **Linh vật pixel** nhảy giữa các vật trong mỗi cảnh (đậu lên phím, lên nóc màn hình…). Đặt điểm đáp bằng toạ độ chân chạm đất.
- **Ảnh chụp trang GitHub chỉ hiện khi lời đọc nhắc số sao** (yêu cầu của người dùng). Chỉ nhắc tên repo / skill mà không nhắc sao thì không hiện ảnh repo, không ghi số sao lên thẻ HUD: dành hình cho việc **giải thích đúng câu đang nói** (gõ lệnh, trước–sau, từng bước…). Thẻ số `NumberTitle` + tên là đủ để giới thiệu.
- **Đoạn mở đầu (khoảng 8 giây đầu) phải là chuỗi demo** (yêu cầu của người dùng: bản cũ "hơi tĩnh quá"; "không phải là chuyển động tại chỗ mà cần nhiều hiệu ứng demo hơn"). Bắt buộc với mọi video mới:
  1. Chia đoạn đầu thành **5–7 cảnh demo nối nhau**, mỗi cảnh 20–60 frame, mỗi cảnh là một thao tác diễn ra thật và có kết quả: gõ → gửi → trang tự dựng → bấm thử → sập; lịch bóc từng tờ; phong bì mở, hoá đơn cộng dồn; form tự điền; quẹt thẻ trừ tiền… **Không** tính lắc, trôi, nghiêng, phóng to một vật đứng yên là chuyển động.
  2. Trước khi viết mã, lập bảng: cụm từ trong lời đọc → thao tác → kết quả nhìn thấy. Từ nào nói tới việc gì thì hình làm đúng việc đó. Không cảnh nào đứng yên quá khoảng 1 giây.
  3. Dùng `<Shot at out from to>` trong `clay/Demo.tsx` để các cảnh lao vào và bay ra theo nhiều hướng (đừng bay lên trên, sẽ đè phụ đề). Có sẵn `AppBuild`, `TokenBar`, `CalendarFlip`, `BillOut`, `ToolSlots` + `FlyTo`, `SignupDemo`, `KeyDemo`, `PayDemo`; chủ đề khác thì vẽ demo mới đúng chủ đề, không dùng lại y nguyên.
  4. Cú chốt (nổ, đóng dấu) phải xong trước khi cảnh rời đi ít nhất 12 frame.
  5. Mẫu: composition `NvidiaKeyV2` (`src/videos/nvidiakey/Opening.tsx`). Soát tờ ảnh cứ 8 khung lấy 1: hai ô liền nhau phải khác nhau về nội dung. Sau đó chạy `node scripts/motion.mjs <video.mp4> 0 8` phải ra "ĐẠT"; phép đo này chỉ bắt được cảnh đứng yên, không thay được bước soát ảnh.
- **Có nhắc sao thì dùng ảnh thật**: chụp trang repo bằng Playwright (`colorScheme: "dark"`, 1280×1000 @2x), đưa vào `BrowserShot`, `focus` trượt tới nút sao và `marks` khoanh vùng. Cần mạng cho phép `github.com`, `github.githubassets.com`, `avatars.githubusercontent.com`. Logo chính thức (lấy từ kho mã nguồn qua `raw.githubusercontent.com`) vẫn dùng được khi giới thiệu tên, trong `LogoTile`. README thường có sẵn ảnh kết quả / trước–sau: tải về dùng luôn (`WebShot`) thay vì vẽ minh hoạ, ghi nhãn là mẫu trong repo và xem giấy phép có buộc ghi nguồn không. Không vẽ logo giả; số liệu đối chiếu với repo trước khi đưa lên hình. Ảnh lưu vào `public/<video>/`.
- **Thẻ HUD** bắt đầu từ đoạn 2: nhãn ngắn + tiêu đề, 2–3 nút sáng lần lượt theo lời đọc (như mục lục của chương).

## Công thức kịch bản 8 nhịp (≈ 45–60 giây)

| # | Nền | Nhịp | Mẫu câu |
|---|---|---|---|
| 1 | Tối | Móc câu | "Bạn có thể [lợi ích lớn khó tin], [không tốn X]." |
| 2 | Sáng | Xoá rào cản / hé lộ tên | "Không A, không B, và C." / "Nó tên là ___. Miễn phí, mã nguồn mở, ___ sao trên GitHub." |
| 3 | Tối | Vấn đề | "Bình thường cần [thứ khổng lồ]. Máy bạn chỉ có [số nhỏ]." (số nhỏ đưa vào `BIG`) |
| 4 | Sáng | Mẹo | "Mẹo nằm ở đây. [Hình ảnh hoá cơ chế bằng một ẩn dụ vật lý]." |
| 5 | Tối | Cơ chế chi tiết | "Vì vậy, [ai] làm [gì] ở [đâu]…" (3 nơi → 3 nút HUD) |
| 6 | Sáng | Điểm cộng | "[Tính năng phụ] nên [nhanh hơn / rẻ hơn]." |
| 7 | Tối | Cách dùng 3 bước | "Chỉ cần ba bước: ___, ___, rồi ___." |
| 8 | Sáng | Kêu gọi | "Bình luận "TỪ-KHOÁ", mình gửi bạn ___." (từ khoá vào `BIG`) |

Câu ngắn, nhịp nhanh (~3,5 âm tiết/giây). Chỉ đưa con số, tên công cụ, tính năng khi người dùng cung cấp hoặc đã kiểm chứng; không tự bịa số liệu.

## Bộ thành phần

| Tệp | Thành phần |
|---|---|
| `src/components/VideoShell.tsx` | Khung chung của mọi video: nền, cảnh, HUD, nhân vật, phụ đề, huy hiệu, giọng, âm hiệu ứng. Mỗi video chỉ khai báo một `VideoDef`. |
| `src/components/Stage.tsx` | `Stage` (nền tối/sáng: chùm đèn, lưới ô, ô pixel nhấp nháy, vignette, cảnh chuyển vỡ pixel), `WipeEdge` (khối pixel quét qua nội dung). Tự chạy theo `THEMES`. |
| `src/components/Captions.tsx` | Phụ đề karaoke (đọc `EMPHASIS`, `BIG`, `ICONS`). |
| `src/components/Chrome.tsx` | `Handle` (huy hiệu kênh), `Hud` (thẻ chương), `Mascot` (linh vật nhảy theo `keys`), `Sprite`. |
| `src/components/clay/Clay.tsx` | `Place` (đặt vật tại tâm x,y; `at` vào, `out` rời, `move` di chuyển theo frame), vật thể: `Tower` (case máy tính, quạt quay, RAM/GPU/CPU sáng), `Monitor` (terminal gõ chữ), `Keycap`, `PriceTag` (cắt dây rơi), `Brick` (khối mô hình: nứt, vỡ tung, sáng từng ô), `Swarm` (bầy hạt hàng nghìn ô), `Gauge`, `Gpu`, `Server`, `Phone` (bình luận nổi lên), `Box`, `Plane`, `NameCard` (thẻ tên sản phẩm), key API trong `clay/Key.tsx` (`ClayKey`, `AiChat`, `ToolCost`, `SignupPage`, `ModelPicker`, `KeyMaker` luôn dùng key giả đã che, `ApiSettings`, `PlugTile` + `AdapterBox`, `RateGate`, `VerdictCard`, `ShiftList`), chuỗi demo mở đầu trong `clay/Demo.tsx` (`Shot`, `AppBuild`, `BillOut`, `SignupDemo`, `KeyDemo`, `PayDemo`…), bán hàng/email trong `clay/Sales.tsx` (`HappyChat`, `SiteFlip`, `OwnerHunt`, `EmailGuess`, `LetterType`, `SendVoid`, `PinMap`, `LetterWeave`, `ApprovalGate`, `ReplyDesk`, `NeedList`, `LawBoard`, `ConsentFlow`, `LawGlobe`…), màn hình / taskbar trong `clay/Desk.tsx` (`Desktop`, `OldBar`, `GlassBar`, `SkinTry`, `HeavyInstall`, `ProcList`, `BreakUi`, `LogoBuild`, `OneFile`, `IslandGrid`, `PillMorph`, `ShotPan` lia ảnh thật, `LimitDesk`, `RamGrid`, `ReleasePick`, `CmdDesk` gõ lệnh đổi trạng thái màn hình, `CautionBoard` bảng lưu ý chữ to, `ShieldGuard`…), cổ phiếu / thử chiến lược trong `clay/Stock.tsx` (`BuyTap`, `ShoutChat` nhóm hô mua, `PriceTurn` nến quay đầu, `HoldOrCut`, `RuleSnap`, `CodeWall`, `YearPile`, `OrderScan`, `HandOver`, `IdeaTest`, `MoneyPrinter`, `CodexSetup` chọn mô hình + gõ lệnh, `HoursRun`, `QuotaDrain`, `PaidGate`, `MoveWhy`, `StratDeal`, `BackSweep`, `TwoChats` hai cuộc trò chuyện, `StratRow`, `SelfCheck`, `PaperLink`, `NotPromise`, `MoneyGate`, `StopLearn`; biểu đồ luôn có nhãn "VÍ DỤ GIẢ ĐỊNH", không đưa con số lãi), Wi-Fi / mạng trong nhà trong `clay/Wifi.tsx` (`StreamSpin` phim xoay vòng, `MeetFreeze` họp đứng hình, `GameLag`, `CallIsp`, `BuyRouter`, `SwapStill`, `HouseNet` ngôi nhà + kính lúp, `CodeTab` mục Code của Claude, `SpeedTest`, `FindRouter`, `ChannelJam`, `HiddenLoad`, `RouterLabel` lật đáy đọc tem, `CauseList`, `NoAcceptAll`, `SaveOld`, `StepMeasure` làm từng bước rồi đo, `DeviceRadar`, `OddFlip`, `KickOut`, `LockedPanel`, `PlanCap`, `HomeOnly`; IP, tốc độ, tên máy luôn kèm nhãn "VÍ DỤ"), AI điều khiển phần mềm / dòng lệnh trong `clay/Cli.tsx` (`AskCut`, `AskPhoto`, `GuideFlood` hướng dẫn tuôn ra, `ButtonMash`, `SliderDrag`, `StillYou`, `AiNeedsCmd`, `ProjectPop` logo dự án, `BridgeUp` cây cầu, `FoldToCli` phần mềm gập thành cửa sổ lệnh, `PluginInstall` 2 lệnh cài, `HubGather` kệ công cụ gom vào hộp, `TrimAsk`, `SilentRun` chạy ngầm, `SourceToTool`, `BuildRace`, `RemoteFail`, `NeedRealApp`, `OpenVsClosed`, `NeedCards`, `CopyFirst` bản sao / bản gốc), app máy tính trong `clay/App.tsx` (`Win`, `NoteApp`, `AppCutaway`, `UiPiece` có bản vẽ nét đứt `wire`, `VirtualTable`, `DockDemo`, `CodeEditor`, `FpsRing`, `Slab`, `CargoFile`, `BrandTile`, `TradeApp`), trợ lý giọng nói trong `clay/Voice.tsx` (`VoiceOrb`, `SayBubble`, `AnswerCard`, `MailCard`, `AskDialog`, `ToggleRow`, `LocalBox`, `FilmFrame`, `KeyCard`, `FrameClip` phát đoạn quay thật đã tách khung từ GIF/WebP trong README), trang web trong `clay/Web.tsx` (`WebShot` ảnh kết quả thật trong khung trình duyệt, `SlopPage`, `DesignTile`, `PricingCards`, `RankList`, `IconButton`, `StageRow`, `PromptBox` ô gõ lệnh cho AI, `WordCard`, `CodeScan` rà code, `CoffeeCup`), giấy tờ và danh sách trong `clay/Docs.tsx` (`Invoice` hóa đơn chạy số + đóng dấu, `LawPaper`, `NumberTitle`/`NumberCard` cho video dạng "4 điều…", `CheckRow`, `AltImage`, `SignupForm`, `Recursion`, `Multiply`, `FocusRow`), `LogoTile` / `BrowserShot` / `Timeline` (`clay/Media.tsx`: logo thật, ảnh chụp trang có zoom + khoanh vùng, dòng thời gian giọng–animation–phụ đề), thiết bị trong `clay/Devices.tsx` (`Battery`, `Mouse`, `Headset`, `KeyboardBoard`, `Gamepad`, `Taskbar`, `AppWindow`, `WarnDialog`), `RepoCard` (repo kiểu GitHub, sao chạy số), `Coin`, `Platform` (thẻ nền tảng có tick), `WarnSign`, `RamStick`, `Bubble`, `Token`, `Pill`, `Counter`, `Meter`, `CheckBadge`, `FloorShadow`; hiệu ứng: `Ring` (sóng xung kích), `Stars` (sao bung), `Flash`, `Slash`, `FlyCubes`. Chất liệu: `clay()`, `metal()`, `cream()`. |
| `src/components/clay/Icon.tsx` | Icon nét đậm (`code`, `cube`, `lock`, `chip`, `spark`, `terminal`, `gift`, `star`, `check`, `download`, `plug`, `chat`, `bolt`, `ram`, `cpu`, `gpu`, `search`, `cloud`, `shield`, `infinity`). |
| `src/components/Character.tsx` | Nhân vật đổi pose, mấp máy môi (dùng chung bộ pose với `video-character-explainer`, xem [POSES.md](POSES.md)). |
| `src/lib.ts` | `q`/`phraseFrame`, `between`, `track` (nội suy nhiều mốc), `enter`, `popIn`, `rnd`. |

Chủ đề khác máy tính thì vẽ thêm vật thể mới trong `clay/` theo cùng chất liệu (`clay()` cho khối màu nhấn, `metal()` cho khối tối, `cream()` cho khối sáng), kích thước cố định, đặt bằng `Place`.

## Quy trình

1. **Tạo video mới**: chép `src/videos/strata` thành `src/videos/<ten>` (gồm `script.ts`, `Scenes.tsx`, `Video.tsx`, `words.json`, `loudness.json`), đặt `HAS_VOICE = false`, thêm một `<Composition>` trong `src/Root.tsx`.
2. **Kịch bản** (`script.ts`): `PARAGRAPHS` (mỗi phần tử một cảnh, viết đúng nguyên văn lời đọc; đoạn của người dùng dài quá 8 giây hoặc lẫn hai ý tối/sáng thì tách thành hai cảnh ở dấu chấm), `THEMES` (nền từng cảnh), `EMPHASIS`, `BIG`, `ICONS`. Mỗi cụm phải khớp từng chữ (so khớp bỏ dấu câu, không phân biệt hoa thường). Con số viết bằng chữ số như lời đọc (`65.000`, `12 GB`).
3. **Chưa có giọng**: `node scripts/fake-timeline.mjs src/videos/<ten>/script.ts src/videos/<ten>/words.json src/videos/<ten>/loudness.json` tạo mốc ước lượng để dựng trước.
4. **Dựng cảnh** (`Scenes.tsx`): mỗi cảnh một component, xuất mảng `SCENES`. `const q = cues(p)` rồi `q("cụm từ", lầnXuấtHiện, lệchFrame)` cho frame (tương đối trong cảnh) khi giọng nói cụm đó. Đặt vật bằng `<Place x y at={q("…")} out={…} move={(t) => ({ x: track(t, [[a, x0], [b, x1]]) })}>`. Mỗi cảnh có `<Mascot keys=[…]>` với điểm đáp là đỉnh một vật. **Khung đầu mỗi cảnh không được trống**: vật chính vào ở frame 2–6, không chờ tới từ khoá.
5. **Nhân vật, HUD, âm thanh** trong `Video.tsx`: `buildPoses()` (pose theo câu), `buildHud()` (một thẻ mỗi cảnh, 2–4 nút sáng theo cụm từ), `buildSfx()`. Nhạc nền: chép tệp vào `public/<ten>/music.mp3` rồi đặt `music: { src: "<ten>/music.mp3", volume: 0.1 }` trong `DEF` (tự mờ vào/ra, tự lặp). Đo `ffmpeg -i <tệp> -af volumedetect -f null -` cho cả nhạc và giọng: nhạc sau khi nhân `volume` nên thấp hơn giọng 12–16 dB để không át giọng và âm hiệu ứng.
6. **Nạp giọng**: `.\nap-giong.ps1 -Video <ten> -Giong <file> [-TocDo 1.1] [-KhoangLang]`. Mặc định nhận dạng bằng Whisper (cần mạng lần đầu để tải model). `-KhoangLang` căn chữ theo khoảng lặng + số âm tiết (`scripts/align-pauses.mjs`), không cần Whisper, rất khớp với giọng TTS nghỉ đều ở dấu câu. Chạy tay trên macOS/Linux: `ffmpeg -i <file> -filter:a atempo=1.1 public/<ten>/voice.mp3`, `node scripts/align-pauses.mjs public/<ten>/voice.mp3 src/videos/<ten>/script.ts src/videos/<ten>/words.json`, `node scripts/loudness.mjs ffmpeg public/<ten>/voice.mp3 src/videos/<ten>/loudness.json`, rồi đặt `HAS_VOICE = true`. Từ Latin/viết tắt đọc nhiều âm tiết (vd `CPU`) thêm vào bảng `SYL` trong `align-pauses.mjs`.
7. **Tự soát**: chạy `node scripts/review-frames.mjs <Id> <thư mục ra> 20` (chỉ vẽ 1/20 số khung và ghép tờ 8×2, khoảng nửa phút). Muốn xem chuyển động thì render nhẹ `npx remotion render <Id> out/low.mp4 --scale=0.4 --muted`, tách 2 khung/giây và ghép lưới (`node scripts/contact-sheet.mjs out/low.mp4 <mốc giây>` hoặc ffmpeg `fps=2,tile=10x2`). Kiểm từng khung: cảnh trống (nhất là đầu cảnh), vật đè phụ đề hoặc HUD, vật bị nhân vật che, phụ đề quá 2 dòng, linh vật lơ lửng, nền không đổi đúng ý nghĩa. Sửa đến khi mọi cảnh đạt ≥ 8/10; kiểm lại khung đã sửa bằng `npx remotion still <Id> out/x.png --frame=<n>`.
8. **Xuất**: `.\xuat-video.ps1 -Composition <Id>` → `out/<Id>.mp4`. Đổi tên kênh (`tenKenh`) và màu nhấn (`mauNhan`) trong Remotion Studio hoặc `src/Root.tsx`.

## Lưu ý kỹ thuật

- **Render bản gửi đi bằng `bash scripts/render-safe.sh <Id> <ra.mp4> <bundle> [trình duyệt]`**, không dùng `remotion render --concurrency=4`: nhiều tab trong một trình duyệt làm vài khung bị chụp lúc vẽ dở (mất vật, bị cắt ngang đúng 1 khung). Script chia phần chạy song song, mỗi trình duyệt một tab. Muốn kiểm: render hai lần cùng một đoạn rồi `node scripts/flicker.mjs a.mp4 b.mp4`, phải ra "SẠCH".
- `q("cụm từ")` lấy lần xuất hiện đầu tiên, không phân biệt hoa thường: "Đây là" khớp cả trong "ở đây là". Cảnh trống bất thường thì kiểm tra chỗ này trước, dùng `q("Đây là", 1)` cho lần thứ hai.
- Mọi chuyển động dựa trên `useCurrentFrame()`. Không dùng CSS `transition`/`animation`.
- Toạ độ tuyệt đối theo khung 1080×1920. Vật thể giữ trong y≈560–1360, x≈60–1020.
- Dòng phụ đề tiếng Việt cần `lineHeight ≥ 1.2` để dấu không chạm dòng trên (đã đặt 1.22).
- Bộ lọc `blur` nặng khi render: mỗi khung tối đa vài vật đang nhoè. Máy ít nhân thì render lâu, đừng ép `--concurrency` cao hơn số nhân CPU.
- Không dùng emoji trong vật thể (máy render có thể thiếu font emoji).
- Âm hiệu ứng nằm trong `public/sfx/` (tổng hợp bằng ffmpeg, không cần mạng); thay tệp cùng tên để dùng âm khác.
- Giọng đọc (`public/**/voice.mp3`) và nhạc nền (`public/**/music.*`) không được đưa vào git (`.gitignore`); máy khác cần nạp lại giọng.
- Trên Windows, whisper.cpp không chạy trong đường dẫn có dấu tiếng Việt. Script đã tự dùng `%LOCALAPPDATA%\remotion-whisper`.
- Không sao chép nhân vật, tên kênh hay linh vật của video gốc. Nhân vật dùng bộ pose của bạn (`public/poses/`), tên kênh là prop.
