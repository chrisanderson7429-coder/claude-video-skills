import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { NumberTitle } from "../../components/clay/Docs";
import { Shot } from "../../components/clay/Demo";
import { PaidGate, PickStrat } from "../../components/clay/Stock";
import { BuyRouter, CallIsp, CauseList, ChannelJam, CodeTab, DeviceRadar, FindRouter, GameLag, HiddenLoad, HomeOnly, HouseNet, KickOut, LockedPanel, MeetFreeze, NoAcceptAll, OddFlip, PlanCap, RouterLabel, SaveOld, SpeedTest, StepMeasure, StreamSpin, StrongWifi, SwapStill } from "../../components/clay/Wifi";

/*
 * Logo Claude Code: bộ icon lobehub (MIT). Tên thiết bị, địa chỉ IP, tốc độ đều là ví dụ và có nhãn trên hình.
 * Vùng an toàn: y≈560–1360.
 */
const LOGO = "wifi/claudecode-color.svg";

// 0 · tối · 6 demo: phim xoay → họp đứng hình → game giật → gọi nhà mạng → mua router → lắp vào vẫn xoay
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ho = q("họp online"), ch = q("chơi game"), go = q("gọi nhà"), nh = q("Nhiều người"), to = q("tốn tiền");
  return (
    <>
      <Shot y={950} at={-20} out={ho - 4} to="left"><StreamSpin play={q("phim") - 4} stuck={q("xoay") + 1} /></Shot>
      <Shot y={950} at={ho - 2} out={ch - 5} to="down"><MeetFreeze at={q("đứng hình") - 6} every={4} /></Shot>
      <Shot y={940} at={ch - 3} out={go - 5} from="left" to="left"><GameLag at={ch - 3} /></Shot>
      <Shot y={960} at={go - 3} out={nh - 5} to="left"><CallIsp answer={q("lại được")} text="Mọi thứ vẫn|bình thường!" slow={q("vẫn bình")} /></Shot>
      <Shot y={950} at={nh - 3} out={to - 5} from="down" to="right"><BuyRouter at={q("đi mua") - 6} pay={q("mới")} /></Shot>
      <Shot y={950} at={to - 3} from="left"><SwapStill at={to + 1} still={q("chưa chắc") + 4} /></Shot>
      <Mascot keys={[{ at: -20, x: 880, y: 628 }, { at: ho, x: 880, y: 612 }, { at: ch, x: 140, y: 622 }, { at: go, x: 230, y: 622 }, { at: nh, x: 880, y: 602 }, { at: to, x: 300, y: 660 }]} />
    </>
  );
};

// 1 · sáng · sóng vẫn mạnh → trong nhà có thứ ngốn mạng → Claude Code đi tìm
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const ma = q("mà trong"), fd = q("thủ phạm");
  return (
    <>
      <Shot y={950} at={1} out={ma - 5} from="down" to="left"><StrongWifi at={6} /></Shot>
      <Shot y={960} at={ma - 3}><HouseNet logo={LOGO} eat={q("thứ âm")} seek={q("Trước khi")} found={fd} /></Shot>
      <Ring at={fd} x={770} y={1200} r={360} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 170, y: 760 }, { at: ma, x: 900, y: 752 }]} />
    </>
  );
};

// 2 · tối · bước 1: mở Claude → mục Code → chỉ kiểm tra
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const mo = q("mở Claude"), lk = q("chưa thay") + 2;
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={mo - 2} from="left" to="left"><NumberTitle n="1" name="CHỈ KIỂM TRA" icon="search" /></Shot>
      <Shot y={960} at={mo}><CodeTab logo={LOGO} click={q("mục Code") + 6} type={q("rồi bảo") + 2} end={q("chưa thay")} lock={lk} prompt="Chỉ kiểm tra, chưa thay đổi gì. Đo tốc độ, tìm router và liệt kê những thứ làm Wi-Fi chậm." /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: mo + 6, x: 880, y: 572 }]} />
    </>
  );
};

// 3 · sáng · bốn phép kiểm tra: tốc độ → địa chỉ router → kênh chen chúc → tải ngầm
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const ti = q("tìm địa"), xe = q("xem kênh"), ma = q("và máy");
  return (
    <>
      <Shot y={950} at={1} out={ti - 4} from="down" to="left"><SpeedTest at={4} dur={24} /></Shot>
      <Shot y={950} at={ti - 2} out={xe - 5} to="down"><FindRouter at={ti} lock={q("router")} ip="192.168.1.1" /></Shot>
      <Shot y={960} at={xe - 3} out={ma - 5} from="left" to="left"><ChannelJam at={xe + 4} every={6} /></Shot>
      <Shot y={960} at={ma - 3}><HiddenLoad at={ma + 1} items={[["cloud", "Ảnh lên mây"], ["download", "Bản cập nhật"], ["film", "Video tải nền"]]} /></Shot>
      <Mascot keys={[{ at: 0, x: 180, y: 612 }, { at: ti, x: 210, y: 692 }, { at: xe, x: 890, y: 612 }, { at: ma, x: 880, y: 612 }]} />
    </>
  );
};

// 4 · tối · mật khẩu quản trị nằm ở tem đáy máy
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const th = q("thì nó"), fi = q("dưới đáy") - 1;
  return (
    <>
      <Shot y={930} at={1} out={th - 4} from="left" to="left"><Pill text="SOI SÂU HƠN" icon="search" tone="accent" size={90} /></Shot>
      <Shot y={960} at={th - 2}><RouterLabel flip={q("thường in") - 2} fill={fi} /></Shot>
      <Ring at={q("mật khẩu")} x={540} y={770} r={440} />
      <Stars at={fi + 14} x={540} y={770} n={20} spread={420} />
      <Mascot keys={[{ at: 0, x: 540, y: 826 }, { at: th, x: 860, y: 572 }]} />
    </>
  );
};

// 5 · sáng · bước 2: danh sách nguyên nhân
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const ds = q("danh sách") + 6;
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={ds - 2} from="left" to="left"><NumberTitle n="2" name="NGUYÊN NHÂN" icon="layers" /></Shot>
      <Shot y={960} at={ds}><CauseList rows={[{ at: q("kênh bị") - 6, icon: "wifi", text: "Kênh bị nghẽn", v: 0.92, c: "#E5484D" }, { at: q("router chưa") - 3, icon: "download", text: "Router chưa cập nhật", v: 0.7, c: "#E0A33F" }, { at: q("ảnh đang") - 3, icon: "cloud", text: "Ảnh đang đồng bộ", v: 0.48, c: "#5B8DB8" }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: ds + 4, x: 880, y: 582 }]} />
    </>
  );
};

// 6 · tối · đừng đồng ý tất cả → lưu cấu hình cũ → từng bước, đo lại
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const ba = q("Bảo nó"), gi = q("giải thích"), bl = q("đồng ý") + 2;
  return (
    <>
      <Shot y={950} at={1} out={ba - 5} from="down" to="left"><NoAcceptAll reach={bl - 4} block={bl} /></Shot>
      <Flash at={bl} color="#E5484D" />
      <Shot y={950} at={ba - 3} out={gi - 5} to="down"><SaveOld at={ba + 1} lock={q("cũ") - 2} /></Shot>
      <Shot y={960} at={gi - 3} from="left"><StepMeasure meas={q("đo lại") + 2} steps={[{ at: gi + 6, text: "Đổi kênh", v: 74, good: true }, { at: q("làm từng"), text: "Cập nhật", v: 26, good: false }, { at: q("bước") + 3, text: "Dừng đồng bộ", v: 90, good: true }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 692 }, { at: ba + 8, x: 200, y: 782 }, { at: gi + 6, x: 900, y: 562 }]} />
    </>
  );
};

// 7 · sáng · bước 3: ra-đa thiết bị, đánh dấu cái lạ
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const ba = q("bảo nó"), od = q("cái lạ");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={ba - 5} from="left" to="left"><NumberTitle n="3" name="SOI THIẾT BỊ" icon="wifi" /></Shot>
      <Shot y={1210} at={q("ít ai") - 4} out={ba - 5} from="down" to="right"><Pill text="ÍT AI LÀM" icon="eye" tone="accent" size={60} /></Shot>
      <Shot y={960} at={ba - 3}><DeviceRadar at={ba + 6} every={9} items={[["laptop", "Laptop"], ["phone", "Điện thoại"], ["tv", "Tivi"], ["printer", "Máy in"], ["speaker", "Loa"], ["eye", "Không tên"]]} odd={od} /></Shot>
      <Ring at={od} x={210} y={1220} r={330} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: ba + 10, x: 930, y: 1030 }]} />
    </>
  );
};

// 8 · sáng · cái lạ có thể là đồ của bạn → người lạ thật thì đổi mật khẩu
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const ne = q("Nếu đúng"), dn = q("Wi-Fi") + 6;
  return (
    <>
      <Shot y={950} at={1} out={ne - 5} from="down" to="left"><OddFlip flips={[{ at: q("tivi") - 3, icon: "tv", text: "Tivi" }, { at: q("đồ thông") - 1, icon: "bulb", text: "Bóng đèn" }]} own={q("của chính")} ask={q("người ngoài")} /></Shot>
      <Shot y={960} at={ne - 3}><KickOut change={q("đổi mật")} done={dn} /></Shot>
      <Stars at={dn} x={540} y={1180} n={20} spread={420} />
      <Mascot keys={[{ at: 0, x: 170, y: 900 }, { at: ne + 10, x: 540, y: 1032 }]} />
    </>
  );
};

// 9 · tối · giới hạn: router nhà mạng khóa quyền → bạn tự bấm
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const ro = q("Router của"), tp = q("tự bấm") + 3;
  return (
    <>
      <Shot y={930} at={1} out={ro - 5} from="left" to="right"><Pill text="GIỚI HẠN CẦN BIẾT" icon="warn" tone="accent" size={62} /></Shot>
      <Shot y={960} at={ro - 3}><LockedPanel rows={["Đổi kênh Wi-Fi", "Cập nhật máy", "Đổi mật khẩu"]} locks={q("nhiều khi")} guide={q("nó chỉ") + 4} tap={tp} /></Shot>
      <Stars at={tp} x={540} y={980} n={18} spread={420} />
      <Mascot keys={[{ at: 0, x: 540, y: 836 }, { at: ro, x: 880, y: 562 }]} />
    </>
  );
};

// 10 · tối · không vượt gói mạng → cần gói trả phí → chỉ mạng nhà mình
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const va = q("và Claude"), ch = q("Chỉ làm");
  return (
    <>
      <Shot y={960} at={1} out={va - 5} from="down" to="left"><PlanCap at={4} hit={q("không thể") + 4} /></Shot>
      <Shot y={950} at={va - 3} out={ch - 5} to="down"><PaidGate at={va - 1} ok={q("cần gói")} name="Claude Code" /></Shot>
      <Shot y={960} at={ch - 3} from="left"><HomeOnly at={ch - 2} text={q("mạng nhà") - 4} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 1160 }, { at: va, x: 570, y: 622 }, { at: ch + 6, x: 170, y: 562 }]} />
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
        <Phone comments={[{ at: 6, text: "Tối nay thử" }, { at: 30, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Dễ hiểu ghê" }, { at: bl + 6, text: "Chậm buổi tối", hot: true }, { at: bl + 22, text: "Cứ họp là giật", hot: true }, { at: bl + 38, text: "Cuối tuần chậm", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("cách dùng") - 2} out={bl - 6} to="right"><Pill text="AI LO VIỆC NHÀ" icon="home" tone="dark" size={40} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Buổi tối", "Lúc họp", "Cuối tuần"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
