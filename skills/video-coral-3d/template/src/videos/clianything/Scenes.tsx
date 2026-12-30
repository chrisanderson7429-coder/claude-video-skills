import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { NumberTitle } from "../../components/clay/Docs";
import { Shot } from "../../components/clay/Demo";
import { PickStrat } from "../../components/clay/Stock";
import { AiNeedsCmd, AskCut, AskPhoto, BridgeUp, BuildRace, ButtonMash, CopyFirst, FoldToCli, GuideFlood, HubGather, NeedCards, NeedRealApp, OpenVsClosed, PluginInstall, ProjectPop, RemoteFail, SilentRun, SliderDrag, SourceToTool, StillYou, TrimAsk } from "../../components/clay/Cli";

/*
 * Logo: CLI-Anything (tệp icon của dự án, Apache 2.0), Claude Code (lobehub, MIT), Blender / GIMP / Python… (simple-icons, CC0).
 * Shotcut chỉ ghi chữ vì không có logo chính thức trong tay. Khung chat, phần mềm đều vẽ minh hoạ. Vùng an toàn: y≈560–1360.
 */
const D = "clianything/";
const CLAUDE = D + "claudecode-color.svg", APP = D + "clianything.png";

// 0 · tối · 6 demo: nhờ cắt video → nhờ chỉnh ảnh → hướng dẫn tuôn ra → bấm nút → kéo thanh → bạn vẫn là người làm
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ha = q("hay chỉnh"), no = q("nó hướng"), ba = q("bấm nút"), ke = q("kéo thanh"), nh = q("nhưng cuối");
  return (
    <>
      <Shot y={950} at={-20} out={ha - 4} to="left"><AskCut at={-20} cut={q("đoạn")} text="Cắt giúp mình đoạn này" /></Shot>
      <Shot y={950} at={ha - 2} out={no - 5} to="down"><AskPhoto at={ha - 2} fix={q("tấm")} text="Chỉnh sáng tấm ảnh này" /></Shot>
      <Shot y={960} at={no - 3} out={ba - 5} from="left" to="left"><GuideFlood logo={CLAUDE} at={no - 2} items={["Mở menu Tệp", "Chọn Nhập video", "Kéo vào dòng thời gian", "Bấm nút Cắt", "Chọn Bộ lọc", "Kéo thanh sáng", "Bấm Xuất file", "Chọn định dạng"]} /></Shot>
      <Shot y={950} at={ba - 3} out={ke - 5} to="down"><ButtonMash at={ba - 1} every={4} label="BẤM NÚT NÀY" /></Shot>
      <Shot y={950} at={ke - 3} out={nh - 5} from="left" to="right"><SliderDrag at={ke - 1} every={6} /></Shot>
      <Shot y={960} at={nh - 3}><StillYou logo={CLAUDE} at={nh - 2} stamp={q("vẫn là") - 2} /></Shot>
      <Flash at={q("vẫn là")} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 130, y: 582 }, { at: ha + 4, x: 880, y: 582 }, { at: no, x: 540, y: 572 }, { at: ba, x: 120, y: 572 }, { at: ke, x: 880, y: 582 }, { at: nh, x: 200, y: 622 }]} />
    </>
  );
};

// 1 · sáng · phần mềm cho người bấm chuột, AI cần câu lệnh
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const co = q("còn AI");
  return (
    <>
      <Shot y={950} at={1} out={co - 5} from="down" to="left"><ButtonMash at={4} every={6} /></Shot>
      <Shot y={960} at={co - 3}><AiNeedsCmd logo={CLAUDE} bump={co + 9} term={q("câu lệnh") - 6} cmd="cat-video 0s 30s" /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 572 }, { at: co + 6, x: 860, y: 582 }]} />
    </>
  );
};

// 2 · tối · CLI-Anything bắc cầu, biến phần mềm thành công cụ dòng lệnh
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const lk = q("CLI-Anything"), ba = q("bắc cây"), bi = q("biến phần");
  return (
    <>
      <Shot y={960} at={1} out={ba - 5} from="down" to="left"><ProjectPop src={APP} name="CLI-Anything" lock={lk} /></Shot>
      <Ring at={lk} x={540} y={850} r={440} /><Stars at={lk} x={540} y={850} n={26} spread={520} />
      <Shot y={960} at={ba - 3} out={bi - 4} to="down"><BridgeUp logo={CLAUDE} at={ba - 1} done={q("đó") - 1} /></Shot>
      <Shot y={960} at={bi - 2}><FoldToCli logo={CLAUDE} fold={q("thành công")} run={q("để Claude")} cmds={["cat-video 0s 30s", "do-sang +20", "xuat phim.mp4"]} /></Shot>
      <Mascot keys={[{ at: 0, x: 190, y: 1172 }, { at: ba + 9, x: 540, y: 702 }, { at: bi, x: 880, y: 572 }]} />
    </>
  );
};

// 3 · sáng · bước 1: cài đặt bằng 2 lệnh
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const tr = q("Trong Claude"), pl = q("rồi cài");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={tr - 5} from="left" to="left"><NumberTitle n="1" name="CÀI ĐẶT" icon="download" /></Shot>
      <Shot y={960} at={tr - 3}><PluginInstall logo={CLAUDE} app={APP} c1={[q("thêm kho") - 4, q("vào phần") - 6]} drop={q("vào phần")} c2={[pl + 4, q("cli-anything", 1) + 24]} plug={q("cli-anything", 1) + 27} two={q("2 lệnh") - 2} /></Shot>
      <Ring at={q("2 lệnh")} x={760} y={1086} r={330} />
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: tr + 4, x: 960, y: 572 }]} />
    </>
  );
};

// 4 · tối · bước 2: đồ có sẵn, gom trong CLI-Hub
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const cd = q("Cộng đồng"), gm = q("gom trong") + 8;
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={cd - 5} from="left" to="left"><NumberTitle n="2" name="DÙNG ĐỒ CÓ SẴN" icon="gift" /></Shot>
      <Shot y={960} at={cd - 3}><HubGather gather={gm} name={q("CLI-Hub") - 4} items={[
        { src: D + "inkscape.svg", name: "Inkscape", at: cd + 2 }, { src: D + "blender.svg", name: "Blender", at: q("Blender") - 3, hero: true }, { src: D + "obsstudio.svg", name: "OBS Studio", at: cd + 11 }, { src: D + "gimp.svg", name: "GIMP", at: q("GIMP") - 3, hero: true },
        { src: D + "libreoffice.svg", name: "LibreOffice", at: cd + 20 }, { icon: "film", name: "Shotcut", at: q("Shotcut") - 3, hero: true }, { src: D + "audacity.svg", name: "Audacity", at: cd + 29 }, { src: D + "kdenlive.svg", name: "Kdenlive", at: cd + 38 }]} /></Shot>
      <Stars at={q("CLI-Hub")} x={540} y={960} n={24} spread={520} />
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: cd + 8, x: 130, y: 655 }, { at: gm + 32, x: 130, y: 1240 }]} />
    </>
  );
};

// 5 · sáng · ví dụ: giữ 30 giây đầu, làm sáng, Shotcut chạy ngầm
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const cl = q("Claude gọi");
  return (
    <>
      <Shot y={970} at={1} out={cl - 5} from="down" to="left"><TrimAsk at={q("bạn bảo") - 4} keep={q("30 giây")} bright={q("làm sáng") + 2} /></Shot>
      <Shot y={960} at={cl - 3}><SilentRun logo={CLAUDE} app="Shotcut" call={cl + 4} run={q("chạy ngầm") - 2} nogui={q("không cần")} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 582 }, { at: cl + 10, x: 900, y: 572 }]} />
    </>
  );
};

// 6 · tối · bước 3: đưa mã nguồn, nó đọc, viết công cụ, viết bài kiểm tra
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const ba = q("Bạn chỉ");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={ba - 5} from="left" to="left"><NumberTitle n="3" name="CHƯA CÓ CÔNG CỤ?" icon="wrench" /></Shot>
      <Shot y={1210} at={q("chưa có") - 2} out={ba - 5} from="down" to="right"><Pill text="TỰ VIẾT LUÔN" icon="code" tone="accent" size={60} /></Shot>
      <Shot y={960} at={ba - 3}><SourceToTool cmd="/cli-anything ./phan-mem" type={ba} read={q("nó đọc")} write={q("tự viết")} test={q("viết luôn")} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: ba + 2, x: 880, y: 572 }]} />
    </>
  );
};

// 7 · sáng · nhanh 10–15 phút, phức tạp lâu hơn, bảo bổ sung
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  return (
    <>
      <Shot y={960} at={1} from="down"><BuildRace at={5} fast={q("phút") - 2} slow={q("phần mềm")} more={q("bảo nó") - 4} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }]} />
    </>
  );
};

// 8 · tối · không phải cái gì cũng được → phần mềm thật phải cài trên máy
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const mu = q("Muốn chạy");
  return (
    <>
      <Shot y={960} at={1} out={mu - 5} from="down" to="left"><RemoteFail at={6} every={5} stamp={q("cái gì")} /></Shot>
      <Shot y={960} at={mu - 3}><NeedRealApp call={mu + 4} put={q("cài trên") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 140, y: 612 }, { at: mu, x: 140, y: 712 }]} />
    </>
  );
};

// 9 · tối · tạo mới cần mã nguồn, phần mềm đóng thì kém
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  return (
    <>
      <Shot y={960} at={1} from="right"><OpenVsClosed open={q("cần mã") - 6} closed={q("phần mềm")} drop={q("kém đi")} /></Shot>
      <Mascot keys={[{ at: 0, x: 930, y: 582 }]} />
    </>
  );
};

// 10 · sáng · ba điều kiện → làm trên bản sao
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const va = q("Và nhớ");
  return (
    <>
      <Shot y={960} at={1} out={va - 5} from="down" to="left"><NeedCards rows={[{ at: q("Python") - 5, src: D + "python.svg", text: "Python 3.10", sub: "trở lên", c: "#3776AB" }, { at: q("mô hình"), icon: "chip", text: "Mô hình đủ mạnh", sub: "loại yếu dễ làm sai", c: "#E0A33F" }, { at: q("gói Claude"), src: CLAUDE, text: "Gói Claude trả phí", sub: "để dùng Claude Code", c: "#E07A5F" }]} /></Shot>
      <Shot y={960} at={va - 3}><CopyFirst logo={CLAUDE} copy={q("làm trên") - 4} work={q("của file") - 4} lock={q("đừng giao") + 2} /></Shot>
      <Flash at={q("đừng giao") + 2} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 900, y: 580 }, { at: va + 9, x: 150, y: 572 }]} />
    </>
  );
};

// 11 · sáng · lưu, follow, bình luận, chia sẻ
const S12: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(11);
  const fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot x={290} y={960} s={1.1} at={1} from="down">
        <Phone comments={[{ at: 6, text: "Lưu để cài thử" }, { at: 30, text: "Tối nay cài" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 44, text: "Dễ hiểu ghê" }, { at: bl + 6, text: "Giao Blender", hot: true }, { at: bl + 22, text: "Giao GIMP", hot: true }, { at: bl + 38, text: "Giao Shotcut", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("cách biến") - 2} out={bl - 6} to="right"><Pill text="AI LÀM VIỆC THẬT" icon="wrench" tone="dark" size={36} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Blender", "GIMP", "Shotcut"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
