import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { NumberTitle } from "../../components/clay/Docs";
import { Shot } from "../../components/clay/Demo";
import { BackSweep, BuyTap, CodeWall, CodexSetup, FeeMissing, FewTrades, HandOver, HoldOrCut, HoursRun, IdeaTest, MoneyGate, MoneyPrinter, MoveWhy, NotPromise, OrderScan, PaidGate, PaperJoin, PaperLink, PeekTomorrow, PickStrat, PriceTurn, QuotaDrain, RuleSnap, SelfCheck, ShoutChat, StopLearn, StratDeal, StratRow, TwoChats, YearPile } from "../../components/clay/Stock";

/*
 * Logo Codex: bộ icon lobehub (MIT). Alpaca chỉ ghi chữ, không vẽ logo. Mọi biểu đồ là đường giả định có nhãn, không đưa con số lãi.
 * Vùng an toàn: y≈560–1360.
 */
const LOGO = "stocktest/codex-color.svg";

// 0 · tối · 8 demo: bấm mua → đám đông hô → giá quay đầu → giữ/cắt → lắp luật → code lỗi → gom năm → soi lệnh
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const vi = q("vì thấy"), gi = q("giá quay"), kb = q("không biết"), mt = q("Muốn thử"), bc = q("phải biết"), gd = q("gom dữ"), ro = q("rồi ngồi");
  return (
    <>
      <Shot y={940} at={-20} out={vi - 4} to="left"><BuyTap buy={q("cổ phiếu") - 5} /></Shot>
      <Shot y={950} at={vi - 2} out={gi - 5} to="down"><ShoutChat at={vi} every={5} items={["Vào đi!", "Mua ngay!", "Sắp bay rồi!", "Múc! Múc!", "Lên nữa đó!", "Không mua là tiếc!", "Vào lẹ!", "Tất tay!"]} /></Shot>
      <Shot y={940} at={gi - 3} out={kb - 4} to="left"><PriceTurn at={gi - 2} turn={gi + 9} end={kb + 2} /></Shot>
      <Shot y={960} at={kb - 2} out={mt - 5} to="right"><HoldOrCut at={kb + 2} every={8} /></Shot>
      <Shot y={950} at={mt - 3} out={bc - 5} from="left" to="left"><RuleSnap at={mt - 2} every={12} rules={[["NẾU", "Giá vượt đỉnh cũ"], ["THÌ", "Mua vào"], ["LỖ", "Tới mức thì cắt"]]} /></Shot>
      <Shot y={950} at={bc - 3} out={gd - 5} to="down"><CodeWall at={bc - 2} /></Shot>
      <Shot y={960} at={gd - 3} out={ro - 5} from="down" to="left"><YearPile at={gd - 3} every={2} /></Shot>
      <Shot y={950} at={ro - 3}><OrderScan at={ro - 2} /></Shot>
      <Mascot keys={[{ at: -20, x: 880, y: 604 }, { at: vi, x: 880, y: 584 }, { at: gi, x: 880, y: 592 }, { at: kb, x: 540, y: 750 }, { at: mt, x: 900, y: 622 }, { at: bc, x: 880, y: 602 }, { at: gd, x: 800, y: 1022 }, { at: ro, x: 880, y: 582 }]} />
    </>
  );
};

// 1 · sáng · giao cho AI → thử ý tưởng bằng tiền giả → máy in tiền bị gạch
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const nh = q("Nhưng nói"), kp = q("không phải");
  return (
    <>
      <Shot y={960} at={1} out={nh - 5} from="down" to="left"><HandOver logo={LOGO} at={q("giao cho") - 14} every={6} items={[["code", "Viết code"], ["disk", "Số liệu"], ["search", "Soi lệnh"]]} /></Shot>
      <Shot y={960} at={nh - 3} out={kp - 5} to="down"><IdeaTest at={nh} fan={q("đây là") + 2} tag={q("tiền giả") - 2} /></Shot>
      <Shot y={960} at={kp - 3} from="left"><MoneyPrinter at={kp - 2} stop={q("in tiền") + 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 170, y: 1330 }, { at: nh, x: 900, y: 620 }, { at: kp, x: 820, y: 592 }]} />
    </>
  );
};

// 2 · tối · mở Codex → chọn GPT-6.3 Astra → /persistent
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const op = q("Codex") - 2, en = q("persistent") + 10;
  return (
    <>
      <Shot y={960} at={1} from="down"><CodexSetup logo={LOGO} open={op} pick={q("GPT")} type={q("rồi gõ")} enter={en} /></Shot>
      <Stars at={en} x={540} y={1180} n={20} spread={420} />
      <Mascot keys={[{ at: 0, x: 150, y: 1330 }, { at: op + 4, x: 880, y: 572 }]} />
    </>
  );
};

// 3 · sáng · chạy nhiều giờ → hạn mức tụt nhanh → gói trả phí
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const dl = q("đổi lại"), cg = q("và cần");
  return (
    <>
      <Shot y={960} at={1} out={dl - 5} from="down" to="left"><HoursRun at={6} dur={dl - 8} tasks={["Đọc giá", "Viết code", "Chạy thử", "Sửa lỗi", "Chạy lại", "So kết quả", "Ghi lại", "Thử tiếp"]} /></Shot>
      <Shot y={960} at={dl - 3} out={cg - 5} to="down"><QuotaDrain at={dl + 6} dur={cg - dl - 12} /></Shot>
      <Shot y={950} at={cg - 3} from="right"><PaidGate at={cg - 1} ok={q("ChatGPT")} /></Shot>
      <Stars at={q("trả phí")} x={720} y={1120} n={18} spread={360} />
      <Mascot keys={[{ at: 0, x: 235, y: 702 }, { at: dl, x: 310, y: 602 }, { at: cg, x: 570, y: 622 }]} />
    </>
  );
};

// 4 · tối · bước 2: đường giá 24 giờ, ghim nguyên nhân
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const ba = q("bảo nó"), a = q("điều gì"), b = q("biến động");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={ba + 6} from="left" to="left"><NumberTitle n="2" name="VÌ SAO GIÁ CHẠY?" icon="search" /></Shot>
      <Shot y={960} at={ba + 8}><MoveWhy at={ba + 12} dur={b - ba - 4} pins={[{ at: a + 14, icon: "bell", text: "Tin mới?", k: 5 }, { at: b - 6, icon: "layers", text: "Cả ngành giảm?", k: 9 }, { at: b + 14, icon: "chat", text: "Báo cáo lãi?", k: 13 }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: ba + 14, x: 900, y: 562 }]} />
    </>
  );
};

// 5 · sáng · bước 3: chia 5 chiến lược → chạy thử từng cái
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const yc = q("yêu cầu"), ch = q("và chạy");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={yc + 6} from="left" to="left"><NumberTitle n="3" name="5 CHIẾN LƯỢC" icon="layers" /></Shot>
      <Shot y={960} at={yc + 8} out={ch - 5} to="down"><StratDeal at={yc + 10} every={5} items={[["bolt", "Theo đà"], ["clock", "Mua đáy"], ["spark", "Vượt đỉnh"], ["bell", "Theo tin"], ["shield", "Phòng thủ"]]} /></Shot>
      <Shot y={960} at={ch - 3}><BackSweep at={ch + 2} every={15} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: yc + 14, x: 90, y: 1330 }, { at: ch + 2, x: 900, y: 562 }]} />
    </>
  );
};

// 6 · tối · bước 4: cuộc trò chuyện thứ hai, vai người kiểm tra, hai luật
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const dt = q("đáng tiền"), mo = q("Mở một");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={mo - 5} from="left" to="left"><NumberTitle n="4" name="NGƯỜI KIỂM TRA" icon="shield" /></Shot>
      <Shot y={1210} at={q("đây là") - 2} out={mo - 5} from="down" to="right"><Pill text="BƯỚC ĐÁNG TIỀN NHẤT" icon="star" tone="accent" size={56} /></Shot>
      <Ring at={dt} x={540} y={920} r={460} /><Stars at={dt} x={540} y={920} n={26} spread={520} />
      <Shot y={960} at={mo - 3}><TwoChats open={q("thứ hai") - 8} role={q("người kiểm") - 2} rules={[{ at: q("không được") - 3, icon: "lock", text: "Không được sửa gì" }, { at: q("không tin") - 3, icon: "eye", text: "Không tin thứ gì" }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: mo, x: 760, y: 622 }, { at: q("thứ hai"), x: 880, y: 648 }]} />
    </>
  );
};

// 7 · tối · chạy lại 5 chiến lược, loại 3 kiểu gian lận
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const nh = q("như lỡ"), qu = q("quên tính"), ch = q("chỉ có") + 3, kh = q("khoe lãi");
  const a = q("ngày mai") + 4, b = q("phí") + 2, c = kh + 14;
  return (
    <>
      <Shot y={670} at={1} from="right"><StratRow scan={q("chạy lại")} cuts={[[0, a], [1, b], [3, c]]} pass={c + 8} /></Shot>
      <Shot y={1060} at={7} out={nh - 5} from="down" to="left"><Pill text="CHẠY LẠI TỪ ĐẦU" icon="search" tone="light" size={64} /></Shot>
      <Shot y={1200} at={q("gian lận") - 4} out={nh - 5} from="down" to="right"><Pill text="LOẠI GIAN LẬN" icon="trash" tone="accent" size={64} /></Shot>
      <Shot y={1080} at={nh - 3} out={qu - 5} to="left"><PeekTomorrow at={q("giá ngày") - 6} hit={a} /></Shot>
      <Shot y={1080} at={qu - 3} out={ch - 4} from="down" to="right"><FeeMissing at={qu - 1} hit={b} /></Shot>
      <Shot y={1080} at={ch - 2} from="left"><FewTrades at={ch} brag={kh - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 540, y: 1000 }, { at: nh, x: 960, y: 1360 }]} />
    </>
  );
};

// 8 · sáng · vẫn là AI → bạn tự xem lại
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const bn = q("nên bạn");
  return (
    <>
      <Shot y={960} at={1} from="down"><SelfCheck logo={LOGO} flip={bn + 2} rows={[{ at: q("phải tự"), text: "Đọc lại từng lệnh" }, { at: q("xem lại"), text: "Tính lại phí" }, { at: q("xem lại") + 10, text: "Xem năm thua lỗ" }]} /></Shot>
      <Ring at={bn + 4} x={540} y={700} r={380} />
      <Mascot keys={[{ at: 0, x: 900, y: 860 }]} />
    </>
  );
};

// 9 · sáng · bước 5: nối Alpaca giả lập → email → tiền ảo
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const no = q("nối với"), dk = q("Đăng ký");
  return (
    <>
      <Shot y={920} s={1.18} at={1} out={no - 3} from="left" to="left"><NumberTitle n="5" name="TÀI KHOẢN GIẢ LẬP" icon="plug" /></Shot>
      <Shot y={960} at={no - 1} out={dk - 5} to="down"><PaperLink logo={LOGO} plug={q("Alpaca")} run={q("chạy 2") - 2} /></Shot>
      <Shot y={960} at={dk - 3}><PaperJoin type={dk} press={q("email") + 8} wallet={q("tiền trong") + 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 880, y: 768 }, { at: no + 15, x: 90, y: 1002 }, { at: dk, x: 880, y: 582 }]} />
    </>
  );
};

// 10 · tối · lãi cũ / giả lập không đảm bảo lãi thật
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const la = q("lãi trên"), kd = q("không đảm");
  return (
    <>
      <Shot y={930} at={1} out={la - 4} from="left" to="right"><Pill text="XIN NHỚ KỸ" icon="warn" tone="accent" size={96} /></Shot>
      <Shot y={960} at={la - 3}><NotPromise rows={[{ at: la - 2, icon: "disk", text: "Lãi trên dữ liệu cũ" }, { at: q("hay trên") - 3, icon: "laptop", text: "Lãi trên tài khoản giả lập" }]} ne={kd - 2} stamp={q("lãi thật")} /></Shot>
      <Flash at={kd + 2} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 540, y: 826 }, { at: la, x: 900, y: 562 }]} />
    </>
  );
};

// 11 · tối · quy định ngoại hối: chữ to → dừng ở học và thử
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  const nh = q("nên hãy");
  return (
    <>
      <Shot y={960} at={1} out={nh - 5} from="left" to="left"><MoneyGate go={[q("cá nhân") - 14, q("tự chuyển")]} buy={q("cổ phiếu Mỹ")} note={q("chưa có") - 2} lines={["Cá nhân chưa có kênh", "PHỔ THÔNG HỢP PHÁP", "để mua cổ phiếu Mỹ"]} /></Shot>
      <Shot y={960} at={nh - 3}><StopLearn at={nh} learn={q("học")} tryAt={q("thử")} /></Shot>
      <Ring at={q("dừng")} x={540} y={790} r={420} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 870, y: 562 }, { at: nh + 10, x: 130, y: 1062 }]} />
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
        <Phone comments={[{ at: 6, text: "Lưu lại đã" }, { at: 30, text: "Để làm theo" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 36, text: "Dễ hiểu ghê" }, { at: bl + 6, text: "Thử vượt đỉnh", hot: true }, { at: bl + 22, text: "Thử theo đà", hot: true }, { at: bl + 38, text: "Thử mua đáy", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("cách dùng") - 2} out={bl - 6} to="right"><Pill text="AI VÀO VIỆC THẬT" icon="spark" tone="dark" size={36} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Vượt đỉnh", "Theo đà", "Mua đáy"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13];
