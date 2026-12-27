import React from "react";
import { useCurrentFrame } from "remotion";
import { track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, FlyCubes, Keycap, Phone, Pill, Place, Plane, Ring, Stars, WarnSign } from "../../components/clay/Clay";
import { BrandTile } from "../../components/clay/App";
import { Shot } from "../../components/clay/Demo";
import { FrameClip } from "../../components/clay/Voice";
import { AltTabDemo, BreakUi, CautionBoard, CmdDesk, DayPass, GlassBar, HeavyInstall, IslandGrid, LimitDesk, LogoBuild, MiniSwap, NoAccount, OneFile, PillMorph, ProcList, RamGrid, ReleasePick, SameBar, ShieldGuard, ShotPan, SkinTry, SwapBar, TapeUp, UiShot, Weekend, WorkGuard } from "../../components/clay/Desk";

/*
 * Logo, ảnh giao diện và đoạn phim thanh Smooth lấy từ repo fursonek/smooth (GPL-3.0; dữ liệu trong ảnh là dữ liệu giả của tác giả).
 * Taskbar cũ, cụm kính phóng to, viên thuốc, hạn mức và trang phát hành là hình vẽ minh hoạ. Vùng an toàn: y≈560–1360.
 */
const A = (n: string) => `smooth/${n}`;

// 0 · tối · 7 demo: ngồi cả ngày → ngày nào cũng thanh cũ → thử áo mới → cài nặng → chạy nền → gỡ ra vỡ giao diện → dán tạm
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const nh = q("nhìn mãi"), mu = q("muốn đổi"), so = q("sợ cài"), cn = q("chạy nền"), go = q("gỡ ra"), vn = q("Vậy nên"), dt = q("dùng tạm");
  return (
    <>
      <Shot y={930} at={-20} out={nh - 4} to="left"><DayPass at={-2} dur={nh} /></Shot>
      <Shot y={930} at={nh - 2} out={mu - 5} to="down"><SameBar at={nh + 1} every={7} /></Shot>
      <Shot y={930} at={mu - 3} out={so - 5} to="left" from="left"><SkinTry at={mu + 2} every={7} /></Shot>
      <Shot y={950} at={so - 3} out={cn - 4} to="right"><HeavyInstall at={so} slam={q("nặng máy")} /></Shot>
      <Shot y={950} at={cn - 2} out={go - 4} to="left"><ProcList at={cn - 1} every={3} /></Shot>
      <Shot y={940} at={go - 2} out={vn - 5} to="down" from="down"><BreakUi click={go + 6} crash={q("lỗi giao") - 2} /></Shot>
      <Shot y={930} at={vn - 3} from="left"><TapeUp at={vn + 1} every={6} stamp={dt - 2} /></Shot>
      <Mascot keys={[{ at: -20, x: 940, y: 1350 }, { at: mu, x: 150, y: 1340 }, { at: so + 2, x: 170, y: 838 }, { at: cn, x: 860, y: 612 }, { at: vn, x: 860, y: 850 }]} />
    </>
  );
};

// 1 · sáng · Smooth, mã nguồn mở → đúng một file 4,2 MB → Rust → không tài khoản
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const sm = q("Smooth"), lv = q("được việc"), mf = q("chỉ một");
  return (
    <>
      <Shot y={880} at={1} out={mf - 5} from="down" to="left"><LogoBuild src={A("logo.png")} name="Smooth" at={3} lock={sm - 3} /></Shot>
      <Shot y={1230} at={q("mã nguồn") - 3} out={lv - 6} from="down" to="right"><Pill text="MÃ NGUỒN MỞ" icon="code" tone="accent" size={50} /></Shot>
      <Shot y={1235} at={lv - 4} out={mf - 5} from="left" to="right"><MiniSwap at={q("theo cách") - 2} /></Shot>
      <Ring at={sm} x={540} y={780} r={420} /><Stars at={sm} x={540} y={800} n={22} spread={460} />
      <Shot x={300} y={960} at={mf - 3} from="left"><OneFile logo={A("logo.png")} name="smooth.exe" at={mf} weigh={q("4 MB") - 4} to={4.2} /></Shot>
      <Shot x={785} y={770} s={1.1} at={q("viết bằng") - 2}><BrandTile src={A("rust.svg")} label="Viết bằng Rust" w={390} /></Shot>
      <Shot x={785} y={1170} s={1} at={q("không cần") - 3} from="right"><NoAccount cut={q("tài khoản") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 930, y: 1340 }, { at: lv - 4, x: 880, y: 1000 }, { at: mf + 8, x: 250, y: 646 }]} />
    </>
  );
};

// 2 · tối · thanh cũ rơi, cụm kính nổi lên → phim thật trong repo → từng cụm một việc
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const kn = q("kính mờ") + 6, mc = q("mỗi cụm");
  return (
    <>
      <Shot y={940} at={1} out={kn + 4} to="left"><SwapBar drop={q("thay") - 2} rise={q("bằng những") - 6} /></Shot>
      <Shot y={900} at={kn + 6} out={mc - 2} to="down"><ShotPan imgW={1280} imgH={360} h={520} focus={[{ at: kn + 6, x: 0, y: 0, w: 912 * 0.76 }, { at: mc + 2, x: 560, y: 0, w: 912 * 0.76 }]}><FrameClip dir={A("bar")} n={75} from={kn + 6} start={9} w={1280} h={360} r={0} /></ShotPan></Shot>
      <Shot y={1220} at={kn + 10} out={mc - 2} from="down" to="down"><Pill text="THANH SMOOTH THẬT" icon="film" tone="light" size={42} /></Shot>
      <Shot y={960} at={mc} from="up"><IslandGrid show={mc + 1} at={[q("từ ứng"), q("thời tiết"), q("CPU"), q("RAM"), q("và ổ") + 2]} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 634 }, { at: mc + 6, x: 860, y: 592 }]} />
    </>
  );
};

// 3 · sáng · ba bảng thật / vẽ lại: Start, Alt Tab, cài đặt nhanh
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(3);
  const al = q("Alt"), bg = q("bảng cài"), lm = q("làm mới");
  const T = (k: [number, number][]) => track(f, k);
  return (
    <>
      <Place x={540} y={950} at={1} move={() => ({ x: T([[al - 8, 540], [al, 305]]), y: T([[al - 8, 950], [al, 806]]), s: T([[al - 8, 1], [al, 0.62]]) })}><UiShot src={A("start.png")} w={800} h={756} /></Place>
      <Place x={540} y={1210} at={al - 4} z={2} move={() => ({ y: T([[bg - 5, 1110], [bg + 3, 1212]]), s: T([[bg - 5, 0.98], [bg + 3, 0.62]]) })}><AltTabDemo at={al - 2} every={6} /></Place>
      <Place x={795} y={806} at={bg - 3} z={3} move={() => ({ x: T([[bg + 10, 640], [bg + 18, 790]]), y: T([[bg + 10, 940], [bg + 18, 806]]), s: T([[bg + 10, 1.06], [bg + 18, 0.655]]) })}><UiShot src={A("quick.png")} w={600} h={717} /></Place>
      <Ring at={lm} x={540} y={960} r={520} /><Stars at={lm} x={540} y={960} n={26} spread={520} />
      <Mascot keys={[{ at: 0, x: 960, y: 1360 }]} />
    </>
  );
};

// 4 · tối · viên thuốc: phóng vào → nhạc → hẹn giờ → thông báo → nở thành bảng thật
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const vt = q("viên thuốc"), op = q("để hiện") - 2;
  return (
    <>
      <Shot y={960} at={1} from="down"><PillMorph zoom={vt} music={q("Đang nghe") - 2} timer={q("hẹn giờ") - 2} msg={q("có thông") - 2} open={op} panel={A("home.png")} panelW={455} panelH={796} /></Shot>
      <Ring at={vt + 6} x={540} y={960} r={400} /><Stars at={op + 3} x={540} y={960} n={24} spread={500} />
      <Mascot keys={[{ at: 0, x: 900, y: 1330 }, { at: op, x: 180, y: 1330 }]} />
    </>
  );
};

// 5 · sáng · Win + V → danh sách đã sao chép (ảnh thật) → soi vào hình ảnh
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const bt = q("bạn thấy"), ha = q("cả hình");
  return (
    <>
      <Shot x={330} y={930} s={1.5} at={1} out={bt - 5} from="left"><Keycap label="WINDOWS" w={300} press={q("Windows")} /></Shot>
      <Shot x={810} y={930} s={1.5} at={5} out={bt - 5} to="right"><Keycap label="V" w={210} press={q("V")} accent /></Shot>
      <Ring at={q("V") + 2} x={810} y={930} r={330} />
      <Shot y={940} at={bt - 3} from="down"><ShotPan src={A("clipboard.jpg")} imgW={1500} imgH={694} h={700} focus={[{ at: 0, x: 60, y: 52, w: 820 }, { at: ha - 6, x: 60, y: 52, w: 820 }, { at: ha + 6, x: 72, y: 246, w: 470 }]} marks={[{ from: ha + 6, x: 84, y: 476, w: 430, h: 106 }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 540, y: 1330 }, { at: bt + 6, x: 860, y: 602 }]} />
    </>
  );
};

// 6 · tối · Claude Code / Codex: đã dùng bao nhiêu, bao giờ làm mới (số ví dụ)
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  return (
    <>
      <Shot y={610} s={1.04} at={1} from="down"><GlassBar at={3} /></Shot>
      <Shot y={1015} at={6} from="down"><LimitDesk at={[8, q("Codex") - 5]} used={q("còn hiện")} reset={q("bao giờ")} full={q("làm mới")} items={[{ logo: A("claudecode-color.svg"), name: "Claude Code", pct: 64, mins: 208 }, { logo: A("openai.svg"), name: "Codex", pct: 37, mins: 134 }]} /></Shot>
      <Ring at={q("thanh này")} x={968} y={610} r={150} /><FlyCubes at={q("thanh này") + 4} x0={960} y0={620} x1={300} y1={960} n={9} dur={16} /><FlyCubes at={q("thanh này") + 8} x0={960} y0={620} x1={780} y1={960} n={9} dur={14} />
      <Mascot keys={[{ at: 0, x: 900, y: 578 }]} />
    </>
  );
};

// 7 · sáng · 25 MB = 1 ô trong 640 ô của RAM 16 GB
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const mo = q("với một");
  return (
    <>
      <Shot x={470} y={606} at={1} out={mo - 3} from="left" to="left"><Pill text="SỐ ĐO CỦA CHÍNH TÁC GIẢ" icon="user" tone="dark" size={40} /></Shot>
      <Shot y={606} at={mo - 1} from="right"><Pill text="ĐO VỚI 1 MÀN HÌNH" icon="laptop" tone="dark" size={42} /></Shot>
      <Shot y={1010} at={2} from="down"><RamGrid at={6} lit={q("25 MB") - 2} /></Shot>
      <Stars at={q("25 MB") + 4} x={490} y={940} n={18} spread={360} />
      <Mascot keys={[{ at: 0, x: 960, y: 658 }]} />
    </>
  );
};

// 8 · tối · tải từ trang phát hành → --try → hai thanh cạnh nhau, chưa đổi gì
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const ro = q("rồi chạy"), ct = q("chưa thay"), tc = q("taskbar cũ");
  return (
    <>
      <Shot y={930} at={1} out={ro - 5} from="up"><ReleasePick logo={A("github.svg")} url="github.com/fursonek/smooth/releases" file="smooth.exe" size="4,2 MB" click={q("tải file") + 6} done={q("GitHub") + 4} /></Shot>
      <Shot y={970} at={ro - 3} from="right"><CmdDesk start={{ old: true, neo: false }} steps={[{ at: ro + 6, cmd: ".\\smooth.exe --try", run: q("Nó hiện") - 2, old: "on", neo: true, note: "", tone: "ok" }]} /></Shot>
      <Shot y={740} at={tc - 2} out={ct - 5} from="right" to="left"><Pill text="TASKBAR CŨ VẪN CÒN" icon="eye" tone="light" size={48} /></Shot>
      <Shot y={740} at={ct - 2} from="right"><Pill text="CHƯA THAY ĐỔI GÌ" icon="check" tone="light" size={52} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 622 }, { at: ro + 6, x: 860, y: 584 }]} />
    </>
  );
};

// 9 · sáng · install / quit / restore, mỗi lệnh đổi trạng thái màn hình
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  return (
    <>
      <Shot y={970} at={1} from="up"><CmdDesk start={{ old: true, neo: true }} steps={[
        { at: q("chạy lại"), cmd: ".\\smooth.exe --install", run: q("install"), old: "off", neo: true, note: "ĐÃ CÀI", tone: "ok" },
        { at: q("thì thoát") - 6, cmd: ".\\smooth.exe --quit", run: q("quit"), old: "on", neo: false, note: "ĐÃ THOÁT", tone: "ok" },
        { at: q("có lỗi") - 4, cmd: "", run: q("có lỗi"), old: "bad", neo: false, note: "TASKBAR LỖI?", tone: "warn" },
        { at: q("gõ restore") - 6, cmd: ".\\smooth.exe --restore", run: q("restore") + 6, old: "on", neo: false, note: "LẤY LẠI RỒI", tone: "ok" },
      ]} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 584 }]} />
    </>
  );
};

// 10 · tối · cân nhắc trước: chữ to, giữ trên màn hình tới hết cảnh
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const cn = q("cân nhắc"), ph = q("Phần mềm");
  return (
    <>
      <Shot y={870} s={1.9} at={1} out={ph - 6} from="up" to="left"><WarnSign /></Shot>
      <Shot y={1200} at={cn - 2} out={ph - 6} from="down" to="right"><Pill text="CÂN NHẮC TRƯỚC" icon="bell" tone="accent" size={52} /></Shot>
      <Ring at={cn} x={540} y={870} r={460} color="#E0A33F" />
      <Shot y={960} at={ph - 4} from="right"><CautionBoard head="CÂN NHẮC TRƯỚC" at={ph} lines={[
        { at: ph + 2, icon: "clock", text: "Phần mềm còn rất mới" },
        { at: q("mới chạy") - 2, icon: "laptop", text: "Mới chạy thử trên 1 bản", sub: "Windows 11" },
        { at: q("file chưa") - 3, icon: "key", text: "File chưa ký số" },
        { at: q("có thể") - 6, icon: "bell", text: "Windows có thể cảnh báo" },
      ]} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 1320 }, { at: ph + 4, x: 900, y: 582 }]} />
    </>
  );
};

// 11 · tối · máy làm việc: đừng vội; diệt virus: đừng tắt
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  const vt = q("và tuyệt"), dg = q("đừng tắt");
  return (
    <>
      <Shot y={940} at={1} out={vt - 4} from="right" to="left"><WorkGuard logo={A("logo.png")} go={6} stop={q("đừng vội") - 2} /></Shot>
      <Shot y={960} at={vt - 2} from="right"><ShieldGuard reach={dg - 5} block={dg + 1} /></Shot>
      <Flash at={dg + 1} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 960, y: 1360 }, { at: vt + 5, x: 860, y: 586 }]} />
    </>
  );
};

// 12 · sáng · lưu, follow, bình luận, chia sẻ
const S13: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(12);
  const ct = q("cuối tuần"), fo = q("follow"), bl = q("bình luận"), kc = q("khó chịu"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot x={290} y={960} s={1.1} at={1} from="down">
        <Phone comments={[{ at: 6, text: "Lưu lại đã" }, { at: ct + 8, text: "Cuối tuần vọc" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Đẹp thật!" }, { at: bl + 6, text: "Icon bé quá", hot: true }, { at: kc - 6, text: "Rối mắt quá", hot: true }, { at: kc + 14, text: "To quá trời" , hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={690} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={900} at={ct - 4}><Weekend at={ct + 2} /></Shot>
      <Shot x={770} y={1110} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={1100} r={260} />
      <Shot x={770} y={1290} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 622 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13];
