import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { Shot } from "../../components/clay/Demo";
import { PickStrat } from "../../components/clay/Stock";
import { AskAgent, BehindPage, CookieRisk, DailyLoop, DeclineShare, FeverWait, HuntButtons, KnownSites, LayoutShift, MissClick, OpenBrowsers, PageLoad, RepoPop, SetupCli, SlotTemplate, SlowCost, TeachNew, ThreeNotes, TieCost, TimeRace, TwoWays, WriteOff } from "../../components/clay/Agent";

/*
 * Trang web, lời nhờ, yêu cầu mạng đều vẽ minh hoạ. Huy hiệu API Anything là hình tự vẽ, không phải logo chính thức.
 * Logo Google Maps, YouTube, Cursor: simple-icons (CC0). Claude Code, OpenAI (cho Codex): lobehub (MIT). Google Flights, LinkedIn chỉ ghi chữ.
 * Vùng an toàn: y≈560–1360.
 */
const D = "apianything/";

// 0 · tối · 6 demo: nhờ tra → trình duyệt bật ra → chờ tải → mò nút → bấm trượt → sốt ruột
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ng = q("rồi ngồi"), ch = q("chờ trang"), mo = q("mò từng"), tr = q("bấm trượt"), so = q("mà sốt");
  return (
    <>
      <Shot y={960} at={-20} out={ng - 5} to="left"><AskAgent at={-16} two={q("hay dò")} a="Tìm quán ăn gần đây" b="Dò vé máy bay rẻ" /></Shot>
      <Shot y={960} at={ng - 3} out={ch - 5} to="down"><OpenBrowsers at={ng - 1} /></Shot>
      <Shot y={960} at={ch - 3} out={mo - 5} to="left"><PageLoad at={ch - 2} /></Shot>
      <Shot y={960} at={mo - 3} out={tr - 5} from="left" to="down"><HuntButtons at={mo - 2} /></Shot>
      <Shot y={960} at={tr - 3} out={so - 5} to="left"><MissClick at={tr} /></Shot>
      <Shot y={960} at={so - 3}><FeverWait at={so} stamp={q("sốt hết") - 1} /></Shot>
      <Flash at={q("sốt hết")} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 130, y: 572 }, { at: ng + 6, x: 900, y: 612 }, { at: ch + 6, x: 900, y: 582 }, { at: mo + 6, x: 180, y: 582 }, { at: tr + 6, x: 900, y: 582 }, { at: so + 8, x: 880, y: 682 }]} />
    </>
  );
};

// 1 · sáng · lâu, tốn token, trang đổi giao diện thì đứng hình
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const tg = q("trang đổi");
  return (
    <>
      <Shot y={960} at={1} out={tg - 5} from="down" to="left"><SlowCost token={q("tốn token") - 3} /></Shot>
      <Shot y={960} at={tg - 3}><LayoutShift move={q("giao diện") - 4} freeze={q("đứng hình") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 572 }, { at: tg + 10, x: 140, y: 562 }]} />
    </>
  );
};

// 2 · tối · API Anything: học một lần rồi gọi thẳng
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const ap = q("API Anything"), ho = q("học một");
  return (
    <>
      <Shot y={960} at={1} out={ho - 7} from="down" to="left"><RepoPop at={ap} name="API Anything" /></Shot>
      <Stars at={ap + 2} x={540} y={830} n={24} spread={520} />
      <Shot y={960} at={ho - 5}><TwoWays learn={ho + 2} call={q("gọi thẳng")} skip={q("khỏi phải")} /></Shot>
      <Mascot keys={[{ at: 0, x: 150, y: 1062 }, { at: ho + 8, x: 900, y: 572 }]} />
    </>
  );
};

// 3 · sáng · phía sau trang web có nhiều yêu cầu, chỉ một cái đúng
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  return (
    <>
      <Shot y={960} at={1} from="down"><BehindPage open={q("phía sau")} one={q("chỉ một")} good={q("mang đúng")} /></Shot>
      <Mascot keys={[{ at: 0, x: 170, y: 612 }, { at: q("phía sau") + 10, x: 150, y: 690 }]} />
    </>
  );
};

// 4 · tối · tìm ra, lưu thành mẫu có chỗ trống, lần sau điền vào rồi gửi
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const lu = q("lưu lại");
  return (
    <>
      <Shot y={960} at={1} from="right"><SlotTemplate save={lu} slot={q("chừa chỗ")} fill={q("điền vào") - 3} send={q("rồi gửi") + 4} nob={q("không cần")} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }, { at: lu + 8, x: 150, y: 572 }]} />
    </>
  );
};

// 5 · sáng · trang đã dạy sẵn → dạy trang mới, lúc học cần Chromium
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const mu = q("Muốn dạy");
  return (
    <>
      <Shot y={960} at={1} out={mu - 5} from="down" to="left"><KnownSites items={[{ at: q("Google Maps") - 4, src: D + "googlemaps.svg", name: "Google Maps" }, { at: q("YouTube") - 3, src: D + "youtube.svg", name: "YouTube" }, { at: q("Google Flights") - 3, name: "Google Flights" }]} /></Shot>
      <Shot y={960} at={mu - 3}><TeachNew url={q("đưa địa") - 2} vals={q("vài giá") - 2} chro={q("lúc học")} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 582 }, { at: mu + 8, x: 130, y: 572 }]} />
    </>
  );
};

// 6 · tối · cài bằng một lệnh, chọn agent, khởi động lại
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  return (
    <>
      <Shot y={960} at={1} from="down"><SetupCli type={[q("npx") - 4, q("setup") + 6]} pick={q("chọn")} restart={q("khởi động")} items={[{ at: q("Claude Code"), src: D + "claudecode-color.svg", name: "Claude Code" }, { at: q("Codex"), src: D + "openai.svg", name: "Codex" }, { at: q("Cursor"), src: D + "cursor.svg", name: "Cursor" }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }]} />
    </>
  );
};

// 7 · sáng · số dự án tự đo: Google Maps, Google Flights, YouTube hoà, chi phí
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const gf = q("Google Flights"), nh = q("Nhưng YouTube");
  return (
    <>
      <Shot y={960} at={1} out={gf - 6} from="down" to="left"><TimeRace src={D + "googlemaps.svg"} site="Google Maps" max={20} note={q("tự đo") - 2} slow={[q("18"), 18, "khoảng 18 giây"]} fast={[q("6"), 6, "chưa tới 6 giây"]} /></Shot>
      <Shot y={960} at={gf - 4} out={nh - 6} to="left"><TimeRace site="Google Flights" max={50} note={-30} slow={[q("47"), 47, "gần 47 giây"]} fast={[q("14"), 14.400, "hơn 14 giây"]} /></Shot>
      <Shot y={960} at={nh - 4}><TieCost src={D + "youtube.svg"} tie={q("gần như")} cost={q("chi phí") - 2} no={q("không phải")} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }, { at: gf + 8, x: 180, y: 572 }, { at: nh + 8, x: 900, y: 572 }]} />
    </>
  );
};

// 8 · tối · nhớ 3 điều: thao tác ghi mặc định bị tắt
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const th = q("Thao tác");
  return (
    <>
      <Shot y={960} at={1} out={th - 5} from="down" to="left"><ThreeNotes at={q("3") - 6} /></Shot>
      <Shot y={960} at={th - 3}><WriteOff a={q("đăng") - 2} b={q("gửi") - 2} off={q("mặc định")} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 612 }, { at: th + 8, x: 900, y: 682 }]} />
    </>
  );
};

// 9 · tối · cookie nằm trên máy, LinkedIn cấm tự động, tài khoản chính dễ bị khoá
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  return (
    <>
      <Shot y={960} at={1} from="right"><CookieRisk copy={q("sao chép")} ban={q("mà nhiều")} auto={q("cấm truy")} lock={q("dùng tài")} hit={q("bị khóa") - 2} /></Shot>
      <Flash at={q("bị khóa") - 2} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 940, y: 602 }, { at: q("mà nhiều") + 8, x: 590, y: 612 }, { at: q("dùng tài") + 8, x: 840, y: 602 }]} />
    </>
  );
};

// 10 · sáng · từ chối chia sẻ dữ liệu ẩn danh
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  return (
    <>
      <Shot y={960} at={1} from="down"><DeclineShare ask={q("chia sẻ") - 2} no={q("từ chối") - 4} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }]} />
    </>
  );
};

// 11 · tối · hợp nhất với việc tra cứu lặp lại mỗi ngày
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  return (
    <>
      <Shot y={970} at={1} from="left"><DailyLoop rep={q("lặp đi") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 140, y: 642 }]} />
    </>
  );
};

// 12 · sáng · lưu, follow, bình luận, chia sẻ
const S13: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(12);
  const fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot x={290} y={960} s={1.1} at={1} from="down">
        <Phone comments={[{ at: 6, text: "Lưu để thử" }, { at: 28, text: "Tối nay cài" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Agent đỡ mò" }, { at: bl + 6, text: "Trang giá vé", hot: true }, { at: bl + 26, text: "Trang thời tiết", hot: true }, { at: bl + 48, text: "Trang tin tức", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("công cụ") - 2} out={bl - 6} to="right"><Pill text="CÔNG CỤ AGENT" icon="wrench" tone="dark" size={40} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Giá vé", "Thời tiết", "Tin tức"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13];
