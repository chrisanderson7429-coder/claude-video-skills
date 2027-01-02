import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { Shot } from "../../components/clay/Demo";
import { Eg } from "../../components/clay/Music";
import { PickStrat } from "../../components/clay/Stock";
import { BlandOut, BlankChat, FilmShoot, GameRun, GroupDemo, GroupRows, NineGroups, Orbit3D, OwnWork, ThreeRules, ToolVsExample, VaultOpen } from "../../components/clay/Gallery";
import { CopySwap, FewPrompts, PromptPile, PromptPuzzle, PromptSheet, SameBrief, TheirWord, TwoSpots, ViewGate, WebFilter, WorkWall } from "../../components/clay/Prompts";

/*
 * Mọi game, phim, mô hình, câu lệnh, lượt xem trên thẻ và kết quả so sánh đều tự vẽ minh hoạ, KHÔNG lấy sản phẩm của người khác trong kho.
 * Logo GitHub, X: simple-icons (CC0). OpenAI (cho GPT-6.3 Astra), Claude, Gemini: lobehub (MIT). Vùng an toàn: y≈560–1360.
 */
const D = "astra/";

// 0 · tối · 6 demo: chơi game → quay phim → lượn quanh khối 3D → khung chat trống → câu lệnh viết sao → thứ nhạt nhẽo
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ph = q("dựng phim"), qu = q("quay cảnh"), to = q("tới lượt"), kb = q("không biết"), go = q("gõ đại");
  return (
    <>
      <Shot y={960} at={-20} out={ph - 5} to="left"><GameRun at={-6} /></Shot>
      <Shot y={960} at={ph - 3} out={qu - 5} to="left"><FilmShoot at={ph - 1} /></Shot>
      <Shot y={960} at={qu - 3} out={to - 5} to="left"><Orbit3D at={qu - 2} /></Shot>
      <Shot y={960} at={to - 3} out={kb - 5} from="down" to="left"><BlankChat at={to + 2} stuck={q("đực mặt")} /></Shot>
      <Shot y={960} at={kb - 3} out={go - 5} to="left"><PromptPuzzle at={kb - 2} /></Shot>
      <Shot y={960} at={go - 3}><BlandOut at={go} send={q("rồi nhận") - 2} stamp={q("nhạt nhẽo") - 2} /></Shot>
      <Flash at={q("nhạt nhẽo") - 2} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 150, y: 1500 }, { at: ph + 6, x: 330, y: 1500 }, { at: qu + 6, x: 150, y: 1500 }, { at: to + 8, x: 950, y: 592 }, { at: kb + 8, x: 150, y: 1500 }, { at: go + 8, x: 330, y: 1500 }]} />
    </>
  );
};

// 1 · sáng · không thiếu công cụ, thiếu một câu lệnh thật để nhìn
const S2: React.FC<SceneProps> = () => {
  const q = cues(1), ex = q("một câu") - 4;
  return (
    <>
      <Shot y={960} at={1} from="down"><ToolVsExample no={q("không phải") - 2} ex={ex} label="MỘT CÂU LỆNH THẬT"><PromptSheet w={600} h={440} at={ex + 2} size={35} speed={2.6} /><Eg x={430} y={7} /></ToolVsExample></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 1204 }]} />
    </>
  );
};

// 2 · tối · repo công khai; hơn 2.800 sản phẩm; từ 5.000 lượt xem; cập nhật hằng ngày
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const gm = q("gom hơn"), ba = q("bài nào");
  return (
    <>
      <Shot y={960} at={-6} out={gm - 5} from="down" to="left"><VaultOpen logo={D + "github.svg"} open={q("công khai") - 2} git={q("repo") - 2} name={q("Awesome") - 2} title="Awesome GPT-6.3 Astra Videos" size={61} /></Shot>
      <Shot y={960} at={gm - 3} out={ba - 5} to="left"><WorkWall total={q("2.800") - 4} num="2.800" who={q("người dùng") - 2} x={D + "x.svg"} tool={q("GPT-6.3", 1) - 2} toolName="BẰNG GPT-6.3 ASTRA" /></Shot>
      <Shot y={960} at={ba - 3}><ViewGate min={q("từ 5.000") - 2} daily={q("cập nhật") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: gm + 8, x: 900, y: 572 }, { at: ba + 8, x: 900, y: 592 }]} />
    </>
  );
};

// 3 · sáng · bảng 9 nhóm, rồi ba nhóm đông nhất
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const a = q("đông nhất");
  return (
    <>
      <Shot y={960} at={1} out={a - 5} from="down" to="left"><NineGroups at={q("9 nhóm")} /></Shot>
      <Shot y={960} at={a - 3}><GroupRows items={[{ n: 0, title: ["Dựng", "cảnh 3D"], at: q("dựng cảnh") - 2 }, { n: 1, title: ["Làm", "game"], at: q("làm game") - 2 }, { n: 2, title: ["Hoạt hình", "chuyển động"], at: q("hoạt hình") - 2 }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: a + 8, x: 900, y: 572 }]} />
    </>
  );
};

// 4 · tối · sáu nhóm còn lại
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const b = q("vật lý"), c = q("máy móc"), d = q("mô phỏng"), e = q("hình vẽ");
  return (
    <>
      <Shot y={960} at={-4} out={b - 5} from="down" to="left"><GroupDemo n={3} title="Chỉnh video" at={2} /></Shot>
      <Shot y={960} at={b - 3} out={c - 5} to="left"><GroupDemo n={4} title="Vật lý và vật liệu" at={b - 3} /></Shot>
      <Shot y={960} at={c - 3} out={d - 5} to="left"><GroupDemo n={5} title="Máy móc bổ dọc" at={c - 3} /></Shot>
      <Shot y={960} at={d - 3} out={e - 5} to="left"><GroupRows items={[{ n: 6, title: ["Mô", "phỏng"], at: d - 3 }, { n: 7, title: ["Giao diện", "web"], at: q("giao diện") - 2 }]} /></Shot>
      <Shot y={960} at={e - 3}><GroupDemo n={8} title="Hình vẽ vector" at={e - 3} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }]} />
    </>
  );
};

// 5 · sáng · 2 chỗ đáng xem; chỗ 1: câu lệnh do chính người làm chia sẻ
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const h = q("Hơn 400");
  return (
    <>
      <Shot y={960} at={1} out={h - 5} from="down" to="left"><TwoSpots at={q("2 chỗ") - 2} /></Shot>
      <Shot y={960} at={h - 3}><PromptPile total={h + 4} num="400" by={q("chính người") - 2} full={q("gần 150") - 2} fullNum="150" part={0.34} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 592 }, { at: h + 8, x: 130, y: 572 }]} />
    </>
  );
};

// 6 · tối · chỗ 2: so cùng một đề giữa Astra, Claude, Gemini, model khác
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  return (
    <>
      <Shot y={960} at={-6} from="down"><SameBrief total={q("hơn 400") - 2} num="400" brief={q("cùng một") - 2} items={[{ at: q("Astra") - 2, src: D + "openai.svg", name: "Astra" }, { at: q("Claude") - 2, src: D + "claude-color.svg", name: "Claude" }, { at: q("Gemini") - 2, src: D + "gemini-color.svg", name: "Gemini" }, { at: q("model khác") - 2, name: "Model khác" }]} look={q("nhìn là") - 2} verdict={q("mạnh yếu") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }]} />
    </>
  );
};

// 7 · sáng · mở trang web, lọc nhóm, chọn mẫu, chép về đổi đề tài
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const ch = q("chép về");
  return (
    <>
      <Shot y={960} at={1} out={ch - 5} from="down" to="left"><WebFilter filter={q("lọc đúng") - 2} choose={q("chọn mẫu") - 2} full={q("đầy đủ") - 4} /></Shot>
      <Shot y={960} at={ch - 3}><CopySwap copy={ch} swap={q("thành đề") - 2} stamp={q("đề tài") - 2} /></Shot>
      <Stars at={q("đề tài") + 2} x={540} y={860} n={22} spread={520} />
      <Mascot keys={[{ at: 0, x: 130, y: 572 }]} />
    </>
  );
};

// 8 · tối · nhớ 3 điều; điều 1: theo lời người đăng, kho không tự chạy lại
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const b = q("Bài nào");
  return (
    <>
      <Shot y={960} at={-4} out={b - 5} from="down" to="left"><ThreeRules at={q("3 điều") - 2} items={[["Lời đăng", "chat"], ["Ít câu lệnh", "terminal"], ["Có chủ", "user"]]} /></Shot>
      <Shot y={960} at={b - 3}><TheirWord say={q("theo lời") - 2} no={q("kho không") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 622 }, { at: b + 8, x: 920, y: 672 }]} />
    </>
  );
};

// 9 · tối · điều 2: phần lớn bài không kèm câu lệnh
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  return (
    <>
      <Shot y={960} at={-3}><FewPrompts no={q("không kèm") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 920, y: 672 }]} />
    </>
  );
};

// 10 · tối · điều 3: tác phẩm có chủ, đừng đăng lại
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  return (
    <>
      <Shot y={960} at={-3}><OwnWork own={q("thuộc về") - 2} no={q("đừng tải") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 920, y: 672 }]} />
    </>
  );
};

// 11 · sáng · lưu, follow, bình luận nhóm muốn thử, chia sẻ
const S12: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(11);
  const fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot x={290} y={960} s={1.1} at={1} from="down">
        <Phone comments={[{ at: 6, text: "Lưu làm kho" }, { at: 28, text: "Hết bí rồi" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Xem thêm nữa" }, { at: bl + 4, text: "Nhóm làm game", hot: true }, { at: bl + 20, text: "Nhóm 3D", hot: true }, { at: bl + 36, text: "Nhóm hoạt hình", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("công cụ") - 2} out={bl - 6} to="right"><Pill text="CÔNG CỤ AI" icon="wrench" tone="dark" size={40} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Game", "3D", "Hoạt hình"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
