import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { NumberTitle } from "../../components/clay/Docs";
import { Shot } from "../../components/clay/Demo";
import { PickStrat } from "../../components/clay/Stock";
import { AlphaRows, AutoMix, BitPath, CoverFlow, CpuSpike, DullPc, EqBoard, Heed, HiRes, LabTest, LinuxNone, LyricWall, NamePop, PayMonths, PhonePlay, PlanToPc, Player, RamRace, RiskBoard, RustCode, SessionOpen, SpeedLab, SyncBoth } from "../../components/clay/Music";

/*
 * Giao diện, bìa album, tên bài và lời hát đều tự vẽ / tự bịa; huy hiệu app KHÔNG phải logo chính thức; không dùng logo Apple.
 * Logo Rust, Linux: simple-icons (CC0). Không minh hoạ việc tải nhạc về máy. Vùng an toàn: y≈560–1360.
 */
const RUST = "applemusic/rust.svg", LINUX = "applemusic/linux.svg";

// 0 · tối · 6 demo: trả tiền từng tháng → bấm nghe → bìa trôi → lời chạy → máy tính xám → Linux không có app
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ng = q("nghe trên"), gi = q("giao diện"), lo = q("lời bài"), va = q("Vậy mà"), li = q("còn ai");
  return (
    <>
      <Shot y={960} at={-20} out={ng - 5} to="left"><PayMonths at={-24} every={6} stamp={q("trả tiền") - 3} /></Shot>
      <Shot y={960} at={ng - 3} out={gi - 5} to="down"><PhonePlay at={ng - 2} tap={ng + 9} /></Shot>
      <Shot y={960} at={gi - 3} out={lo - 5} from="right" to="left"><CoverFlow at={gi - 3} /></Shot>
      <Shot y={940} at={lo - 3} out={va - 5} to="down"><LyricWall at={lo + 1} per={2.6} /></Shot>
      <Shot y={960} at={va - 3} out={li - 5} from="left" to="left"><DullPc at={va - 1} split={q("như một")} /></Shot>
      <Shot y={960} at={li - 3}><LinuxNone linux={LINUX} at={li - 1} bump={q("không làm") - 2} /></Shot>
      <Flash at={q("không làm") - 2} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 880, y: 640 }, { at: ng + 9, x: 160, y: 760 }, { at: gi + 2, x: 880, y: 612 }, { at: lo + 2, x: 860, y: 622 }, { at: va + 6, x: 900, y: 632 }, { at: li + 8, x: 120, y: 660 }]} />
    </>
  );
};

// 1 · sáng · có người viết hẳn app mới bằng Rust, nghe gói của bạn trên máy tính
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const te = q("tên là"), de = q("để nghe");
  return (
    <>
      <Shot y={960} at={1} out={te - 5} from="down" to="left"><RustCode logo={RUST} at={0} rust={q("Rust") - 2} /></Shot>
      <Shot y={960} at={te - 3} out={de - 5} to="down"><NamePop at={te - 1} name="apple-music-rust" tag={q("apple-music-rust") + 14} /></Shot>
      <Stars at={te + 6} x={540} y={800} n={24} spread={520} />
      <Shot y={960} at={de - 3}><PlanToPc at={de} land={q("của bạn")} os={q("trên máy")} linux={LINUX} /></Shot>
      <Mascot keys={[{ at: 0, x: 975, y: 572 }, { at: te + 13, x: 150, y: 820 }, { at: de + 8, x: 880, y: 632 }]} />
    </>
  );
};

// 2 · tối · phần nhìn: đổi màu, kính trong, bìa động, lời từng từ
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const ca = q("Cả cửa");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={ca - 5} from="left" to="left"><NumberTitle n="1" name="PHẦN NHÌN" icon="eye" /></Shot>
      <Shot y={960} at={ca - 3}><Player tint={q("đổi màu") - 6} every={11} glass={q("hiệu ứng")} cover={q("bìa album")} lyric={q("lời sáng")} note={q("khi bài")} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: ca + 5, x: 900, y: 572 }]} />
    </>
  );
};

// 3 · sáng · chất âm: lossless, bit-perfect, mới kiểm trên thiết bị ảo
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const ng = q("Nghe được"), bp = q("có chế"), tg = q("Tác giả");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={ng - 5} from="left" to="left"><NumberTitle n="2" name="CHẤT ÂM" icon="speaker" /></Shot>
      <Shot y={960} at={ng - 3} out={bp - 5} to="left"><HiRes at={ng} bit={q("24-bit")} khz={q("192")} os={[q("Windows") - 2, q("Linux") - 2]} linux={LINUX} /></Shot>
      <Shot y={960} at={bp - 3} out={tg - 5} to="down"><BitPath at={bp} clear={q("đưa tín")} dac={q("ra DAC")} /></Shot>
      <Shot y={960} at={tg - 3}><LabTest at={tg - 2} ok={q("kiểm trên")} no={q("chưa thử")} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: ng + 6, x: 900, y: 572 }, { at: bp + 10, x: 900, y: 872 }, { at: tg + 12, x: 120, y: 572 }]} />
    </>
  );
};

// 4 · tối · vọc âm thanh: equalizer, sped up / slowed / reverb, AutoMix
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const co = q("Có equalizer"), ch = q("chỉnh sped"), am = q("và AutoMix");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={co - 5} from="left" to="left"><NumberTitle n="3" name="VỌC ÂM THANH" icon="music" /></Shot>
      <Shot y={960} at={co - 3} out={ch - 4} to="left"><EqBoard /></Shot>
      <Shot y={960} at={ch - 2} out={am - 5} to="down"><SpeedLab up={q("sped up")} slow={q("slowed")} rev={q("reverb")} live={q("ngay khi")} /></Shot>
      <Shot y={960} at={am - 3}><AutoMixDark join={q("nối bài") - 6} meh={q("chưa hay") - 6} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: co + 6, x: 900, y: 592 }, { at: ch + 6, x: 130, y: 640 }, { at: am + 8, x: 130, y: 660 }]} />
    </>
  );
};
const AutoMixDark: React.FC<{ join: number; meh: number }> = (p) => <AutoMix {...p} dark />;

// 5 · sáng · thư viện đồng bộ, ghim và thả tim thấy trên điện thoại
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const gh = q("ghim");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={gh - 7} from="left" to="left"><NumberTitle n="4" name="ĐỒNG BỘ IPHONE" icon="phone" /></Shot>
      <Shot y={960} at={gh - 5}><SyncBoth pin={gh + 4} heart={q("thả tim") + 2} fly={q("thì điện")} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: gh + 4, x: 180, y: 612 }]} />
    </>
  );
};

// 6 · tối · nhẹ RAM (số tác giả đo trên một máy), đổi lại ngốn CPU lúc mở
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const tg = q("Tác giả"), dl = q("Đổi lại");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={tg - 5} from="left" to="left"><NumberTitle n="5" name="NHẸ" icon="bolt" /></Shot>
      <Shot y={960} at={tg - 3} out={dl - 5} to="left"><RamRace at={tg - 2} a={q("136")} b={q("214")} src={q("trên một")} /></Shot>
      <Shot y={960} at={dl - 3}><CpuSpike open={dl} up={q("ngốn CPU") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: tg + 6, x: 900, y: 572 }, { at: dl + 8, x: 730, y: 592 }]} />
    </>
  );
};

// 7 · tối · cảnh báo: không phải app của Apple, trái điều khoản, tài khoản
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const da = q("Đây không");
  return (
    <>
      <Shot y={960} at={1} out={da - 5} from="down" to="left"><Heed at={q("nghe kỹ") - 3} /></Shot>
      <Shot y={960} at={da - 3}><RiskBoard a={q("không phải")} rev={q("nó được") - 5} b={q("nên có") - 5} c={q("và không") - 5} sure={q("dám chắc")} /></Shot>
      <Flash at={q("không phải")} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 140, y: 672 }, { at: da + 10, x: 110, y: 906 }]} />
    </>
  );
};

// 8 · tối · phiên đăng nhập không mã hoá, đừng dùng máy chung
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  return (
    <>
      <Shot y={960} at={1} from="right"><SessionOpen open={q("không mã") - 2} shared={q("đừng dùng") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 930, y: 692 }]} />
    </>
  );
};

// 9 · sáng · bản alpha, chưa có tiếng Việt, tải đúng repo
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  return (
    <>
      <Shot y={960} at={1} from="down"><AlphaRows a={q("bản alpha") - 12} b={q("chưa có") - 2} c={q("và chỉ")} repo="github.com/cheditx/apple-music-rust" ok={q("đúng repo")} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }]} />
    </>
  );
};

// 10 · sáng · lưu, follow, bình luận, chia sẻ
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(10);
  const fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot x={290} y={960} s={1.1} at={1} from="down">
        <Phone comments={[{ at: 6, text: "Lưu lại đã" }, { at: 28, text: "Mê nghe nhạc" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Nhìn thích ghê" }, { at: bl + 6, text: "Mở trình duyệt", hot: true }, { at: bl + 22, text: "App gốc", hot: true }, { at: bl + 38, text: "Mình dùng Linux", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("dự án") - 2} out={bl - 6} to="right"><Pill text="MÃ NGUỒN MỞ" icon="code" tone="dark" size={42} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Trình duyệt", "App gốc", "App khác"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
