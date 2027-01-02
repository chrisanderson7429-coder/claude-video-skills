import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { Shot } from "../../components/clay/Demo";
import { PickStrat } from "../../components/clay/Stock";
import { BlandOut, BlankChat, CardFlood, Curated, EightGroups, EntryCard, ExampleWall, FilmShoot, GameRun, GroupDemo, HowFar, NearSample, Orbit3D, OwnWork, PaidSkill, PickOne, PromptDoor, RemakeOwn, ThreeRules, ToolVsExample, VaultOpen } from "../../components/clay/Gallery";

/*
 * Mọi game, phim, tranh, mô hình trong video đều tự vẽ, KHÔNG lấy demo của người khác trong kho. Không dùng banner hay link của EvoLink.
 * Logo GitHub, X: simple-icons (CC0). Vùng an toàn: y≈560–1360.
 */
const D = "astra/";

// 0 · tối · 6 demo: chơi game → quay phim → lượn quanh khối 3D → khung chat trống → làm được tới đâu → thứ nhạt nhẽo
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ph = q("dựng phim"), qu = q("quay cảnh"), to = q("tới lượt"), kb = q("không biết"), go = q("gõ đại");
  return (
    <>
      <Shot y={960} at={-20} out={ph - 5} to="left"><GameRun at={-6} /></Shot>
      <Shot y={960} at={ph - 3} out={qu - 5} to="left"><FilmShoot at={ph - 1} /></Shot>
      <Shot y={960} at={qu - 3} out={to - 5} to="left"><Orbit3D at={qu - 2} /></Shot>
      <Shot y={960} at={to - 3} out={kb - 5} from="down" to="left"><BlankChat at={to + 2} stuck={q("đực mặt")} /></Shot>
      <Shot y={960} at={kb - 3} out={go - 5} to="left"><HowFar at={kb - 2} /></Shot>
      <Shot y={960} at={go - 3}><BlandOut at={go} send={q("rồi nhận") - 2} stamp={q("nhạt nhẽo") - 2} /></Shot>
      <Flash at={q("nhạt nhẽo") - 2} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 150, y: 1500 }, { at: ph + 6, x: 330, y: 1500 }, { at: qu + 6, x: 150, y: 1500 }, { at: to + 8, x: 950, y: 592 }, { at: kb + 8, x: 150, y: 1500 }, { at: go + 8, x: 330, y: 1500 }]} />
    </>
  );
};

// 1 · sáng · không thiếu công cụ, thiếu một ví dụ để nhìn
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  return (
    <>
      <Shot y={960} at={1} from="down"><ToolVsExample no={q("không phải") - 2} ex={q("một ví") - 4} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 1204 }]} />
    </>
  );
};

// 2 · tối · kho công khai, hơn 2.000 ví dụ, 1.910 cái GPT-6.3 Astra
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const gm = q("gom hơn");
  return (
    <>
      <Shot y={960} at={-6} out={gm - 5} from="down" to="left"><VaultOpen logo={D + "github.svg"} open={q("công khai") - 2} git={q("GitHub") - 2} name={q("Awesome") - 2} by={q("EvoLink") - 2} /></Shot>
      <Shot y={960} at={gm - 3}><ExampleWall total={q("2.000") - 4} big63={q("1.910") - 2} old={q("phần còn") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: gm + 8, x: 900, y: 572 }]} />
    </>
  );
};

// 3 · sáng · bảng 8 nhóm, rồi nhóm 1–4, mỗi nhóm một demo
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const a = q("Nghe và"), b = q("Dựng phim"), c = q("Cắt và"), d = q("Dựng mô");
  return (
    <>
      <Shot y={960} at={1} out={a - 5} from="down" to="left"><EightGroups at={q("8 nhóm")} /></Shot>
      <Shot y={960} at={a - 3} out={b - 5} to="left"><GroupDemo n={0} title="Nghe, phân tích âm nhạc" at={a - 3} /></Shot>
      <Shot y={960} at={b - 3} out={c - 5} to="left"><GroupDemo n={1} title="Phim, hoạt hình bằng code" at={b - 3} /></Shot>
      <Shot y={960} at={c - 3} out={d - 5} to="left"><GroupDemo n={2} title="Cắt và phân tích video" at={c - 3} /></Shot>
      <Shot y={960} at={d - 3}><GroupDemo n={3} title="Dựng mô hình 3D" at={d - 3} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: a + 8, x: 900, y: 572 }]} />
    </>
  );
};

// 4 · tối · nhóm 5–8
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const b = q("Lập trình"), c = q("Thiết kế"), d = q("Và minh");
  return (
    <>
      <Shot y={960} at={-4} out={b - 5} from="down" to="left"><GroupDemo n={4} title="Game, thế giới tương tác" at={-4} /></Shot>
      <Shot y={960} at={b - 3} out={c - 5} to="left"><GroupDemo n={5} title="Lập trình và mô phỏng" at={b - 3} /></Shot>
      <Shot y={960} at={c - 3} out={d - 5} to="left"><GroupDemo n={6} title="Thiết kế giao diện" at={c - 3} /></Shot>
      <Shot y={960} at={d - 3}><GroupDemo n={7} title="Minh họa, nghệ thuật" at={d - 3} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }]} />
    </>
  );
};

// 5 · sáng · một mục có gì; câu lệnh nằm ở trang riêng của EvoLink
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const mu = q("Muốn lục");
  return (
    <>
      <Shot y={960} at={1} out={mu - 5} from="down" to="left"><EntryCard desc={q("mô tả") - 2} media={q("video hoặc") - 2} link={q("link bài") - 2} x={D + "x.svg"} /></Shot>
      <Shot y={960} at={mu - 3}><PromptDoor want={q("câu lệnh") - 2} go={q("dẫn sang") - 2} site={q("trang riêng") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: mu + 8, x: 195, y: 652 }]} />
    </>
  );
};

// 6 · tối · đừng xem hết; chọn một nhóm, một mẫu, xem bài gốc, thử lại bằng đề tài mình
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const ch = q("Chọn đúng"), ti = q("tìm một"), ro = q("rồi thử");
  return (
    <>
      <Shot y={960} at={-6} out={ch - 5} from="down" to="left"><CardFlood stamp={q("sẽ ngợp") - 2} /></Shot>
      <Flash at={q("sẽ ngợp") - 2} color="#E5484D" />
      <Shot y={960} at={ch - 3} out={ti - 5} to="left"><PickOne lock={q("một nhóm") - 2} own={q("sát với") - 2} /></Shot>
      <Shot y={960} at={ti - 3} out={ro - 5} to="left"><NearSample near={q("gần nhất") - 2} open={q("mở bài") - 2} how={q("xem họ") - 2} /></Shot>
      <Shot y={960} at={ro - 3}><RemakeOwn swap={q("bằng đề") - 2} stamp={q("đề tài") - 2} /></Shot>
      <Stars at={q("đề tài") + 2} x={540} y={860} n={22} spread={520} />
      <Mascot keys={[{ at: 0, x: 130, y: 652 }, { at: ch + 8, x: 130, y: 572 }, { at: ti + 8, x: 900, y: 592 }, { at: ro + 8, x: 130, y: 572 }]} />
    </>
  );
};

// 7 · sáng · điều 1: bản đẹp được tuyển chọn, theo lời người đăng
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const da = q("Đây là");
  return (
    <>
      <Shot y={960} at={1} out={da - 5} from="down" to="left"><ThreeRules at={q("3 điều") - 2} /></Shot>
      <Shot y={960} at={da - 3}><Curated pick={q("tuyển chọn") - 4} say={q("theo lời") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 622 }, { at: da + 8, x: 900, y: 672 }]} />
    </>
  );
};

// 8 · tối · điều 2: bên làm kho bán dịch vụ API, vài skill tốn phí
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  return (
    <>
      <Shot y={960} at={-4} from="down"><PaidSkill sell={q("bán dịch") - 2} fee={q("sẽ tốn") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 672 }]} />
    </>
  );
};

// 9 · tối · điều 3: tác phẩm có chủ, đừng đăng lại
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  return (
    <>
      <Shot y={960} at={-3}><OwnWork own={q("thuộc về") - 2} no={q("đừng tải") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 672 }]} />
    </>
  );
};

// 10 · sáng · lưu, follow, bình luận nhóm muốn thử, chia sẻ
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(10);
  const fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot x={290} y={960} s={1.1} at={1} from="down">
        <Phone comments={[{ at: 6, text: "Lưu làm kho" }, { at: 28, text: "Hết bí rồi" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Xem thêm nữa" }, { at: bl + 4, text: "Nhóm làm game", hot: true }, { at: bl + 20, text: "Nhóm 3D", hot: true }, { at: bl + 36, text: "Nhóm âm nhạc", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("công cụ") - 2} out={bl - 6} to="right"><Pill text="CÔNG CỤ AI" icon="wrench" tone="dark" size={40} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Game", "3D", "Âm nhạc"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
