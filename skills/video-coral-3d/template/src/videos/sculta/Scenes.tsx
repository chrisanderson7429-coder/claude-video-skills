import React from "react";
import { useCurrentFrame } from "remotion";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Keycap, Phone, Pill, Place, Plane, Ring, Stars } from "../../components/clay/Clay";
import { Shot } from "../../components/clay/Demo";
import { PickStrat } from "../../components/clay/Stock";
import { AgentLine, BracketFold, BuildCheck, ButtonForest, Caliper, CubeJoin, DescribePlate, DrillMiss, FitBoard, LeakModel, LidClose, McpPlug, NodeGate, NoFit, NoNeed, OfficialOnly, OldName, OldNumbers, PreviewShots, PrintPlate, SixItems, SizeCubes, SpeedGap, TwoFiles, UndoStep, WrongCmds } from "../../components/clay/Forge";

/*
 * Mọi chi tiết 3D, dòng lệnh, lý do lỗi đều tự vẽ minh hoạ. Huy hiệu khối lập phương là hình tự vẽ, không phải logo chính thức của Sculta.
 * Logo Blender, Node.js, GitHub, npm, Cursor, MCP: simple-icons (CC0). Claude Code, OpenAI (cho Codex): lobehub (MIT).
 * Vùng an toàn: y≈560–1360.
 */
const D = "sculta/";

// 0 · tối · 6 demo: gập giá đỡ → đậy nắp hộp → in tấm đế → rừng nút → khoan lệch → vít không vừa
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const na = q("cái nắp"), de = q("miếng đế"), va = q("vậy mà"), mo = q("mò cả"), kt = q("cho đúng");
  return (
    <>
      <Shot y={960} at={-20} out={na - 5} to="left"><BracketFold at={-6} fold={22} /></Shot>
      <Shot y={960} at={na - 3} out={de - 5} to="left"><LidClose at={na - 2} shut={na + 14} /></Shot>
      <Shot y={960} at={de - 3} out={va - 5} to="left"><PrintPlate at={de - 2} dur={va - de - 6} /></Shot>
      <Shot y={960} at={va - 3} out={mo - 5} from="down" to="left"><ButtonForest at={va + 2} logo={D + "blender.svg"} stamp={q("rừng nút") - 4} /></Shot>
      <Shot y={960} at={mo - 3} out={kt - 5} to="left"><DrillMiss at={mo - 2} every={12} /></Shot>
      <Shot y={960} at={kt - 3}><NoFit at={kt} stamp={q("kích thước") - 1} /></Shot>
      <Flash at={q("rừng nút") - 4} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 150, y: 1500 }, { at: na + 6, x: 330, y: 1500 }, { at: de + 6, x: 900, y: 592 }, { at: va + 8, x: 880, y: 592 }, { at: mo + 6, x: 330, y: 1500 }, { at: kt + 8, x: 150, y: 1500 }]} />
    </>
  );
};

// 1 · sáng · AI viết lệnh sai tới sai lui, mô hình hở mà không hay
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const ck = q("có khi");
  return (
    <>
      <Shot y={960} at={1} out={ck - 5} from="down" to="left"><WrongCmds at={6} up={q("sai lên") - 2} down={q("sai xuống") - 2} /></Shot>
      <Shot y={960} at={ck - 3}><LeakModel leak={q("bị hở") - 2} blind={q("không hay") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: ck + 8, x: 130, y: 672 }]} />
    </>
  );
};

// 2 · tối · Sculta, agent dựng thay, tên cũ Forma
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const la = q("làm ra"), te = q("Tên cũ");
  return (
    <>
      <Shot y={960} at={-6} out={la - 5} from="down" to="left"><CubeJoin at={6} name="Sculta" open={q("mã nguồn") - 2} /></Shot>
      <Stars at={8} x={540} y={860} n={24} spread={520} />
      <Shot y={960} at={la - 3} out={te - 5} to="left"><AgentLine at={la} done={q("thay bạn") - 2} /></Shot>
      <Shot y={960} at={te - 3}><OldName at={q("Forma") - 2} old="Forma" now="Sculta" /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 1062 }, { at: la + 8, x: 170, y: 582 }, { at: te + 8, x: 900, y: 672 }]} />
    </>
  );
};

// 3 · sáng · tả bằng lời, tấm đế 40 × 20 mm, 4 lỗ
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  return (
    <>
      <Shot y={960} at={1} from="down"><DescribePlate say={q("ví dụ")} len={q("40") - 4} wid={q("20") - 4} holes={q("4") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }]} />
    </>
  );
};

// 4 · tối · vài dòng lệnh, dựng hình, tự kiểm tra; sai thì hoàn tác và báo lý do
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const bu = q("Bước nào");
  return (
    <>
      <Shot y={960} at={1} out={bu - 5} from="right" to="left"><BuildCheck code={q("viết")} build={q("dựng hình") - 2} scan={q("tự kiểm")} leak={q("có hở") - 2} edge={q("lỗi cạnh") - 4} /></Shot>
      <Shot y={960} at={bu - 3}><UndoStep bad={q("nào sai")} undo={q("hoàn tác") - 2} why={q("báo lý") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 572 }, { at: bu + 8, x: 130, y: 572 }]} />
    </>
  );
};

// 5 · sáng · ảnh xem trước, file STL và STEP
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const nh = q("và bạn");
  return (
    <>
      <Shot y={960} at={1} out={nh - 5} from="down" to="left"><PreviewShots at={q("xuất ảnh") - 2} look={q("tự soát") - 6} /></Shot>
      <Shot y={960} at={nh - 3}><TwoFiles stl={q("STL") - 3} print={q("để in") - 2} step={q("STEP") - 3} cad={q("đưa vào") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: nh + 8, x: 130, y: 572 }]} />
    </>
  );
};

// 6 · tối · không cần Blender, không cần card; vài MB so với gần 1 GB
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const co = q("Công cụ");
  return (
    <>
      <Shot y={960} at={1} out={co - 5} from="down" to="left"><NoNeed a={q("cài Blender")} b={q("card đồ")} logo={D + "blender.svg"} /></Shot>
      <Shot y={960} at={co - 3}><SizeCubes mb={q("vài MB") - 2} gb={q("gần 1") - 2} logo={D + "blender.svg"} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 582 }, { at: co + 8, x: 540, y: 775 }, { at: q("vài MB") + 14, x: 230, y: 1072 }]} />
    </>
  );
};

// 7 · sáng · tác giả đo: nhanh hơn 77 đến 89 lần
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  return (
    <>
      <Shot y={960} at={1} from="down"><SpeedGap what={q("khởi động") - 4} fast={q("nhanh hơn") - 2} a={q("77")} b={q("89") - 2} logo={D + "blender.svg"} /></Shot>
      <Flash at={q("nhanh hơn") - 2} color="#F2C14E" />
      <Mascot keys={[{ at: 0, x: 900, y: 572 }]} />
    </>
  );
};

// 8 · tối · 6 món nhỏ: đúng 3, sửa công cụ, đúng cả 6; số đo bản cũ, đừng coi là bảo đảm
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const ld = q("Đó là");
  return (
    <>
      <Shot y={960} at={1} out={ld - 5} from="down" to="left"><SixItems logo={D + "claudecode-color.svg"} first={q("đúng 3") + 4} fix={q("sửa công") - 2} all={q("cả 6")} /></Shot>
      <Shot y={960} at={ld - 3}><OldNumbers old={q("trên bản") - 2} no={q("đừng coi") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 600, y: 572 }, { at: ld + 8, x: 130, y: 672 }]} />
    </>
  );
};

// 9 · sáng · Node từ bản 18, thêm vào agent qua MCP
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const th = q("rồi thêm");
  return (
    <>
      <Shot y={960} at={1} out={th - 5} from="down" to="left"><NodeGate logo={D + "nodedotjs.svg"} node={q("Node") - 2} ver={q("18") - 2} /></Shot>
      <Shot y={960} at={th - 3}><McpPlug mcp={q("qua MCP") - 2} logo={D + "modelcontextprotocol.svg"} items={[{ at: q("Claude Code"), src: D + "claudecode-color.svg", name: "Claude Code" }, { at: q("Cursor"), src: D + "cursor.svg", name: "Cursor" }, { at: q("Codex"), src: D + "openai.svg", name: "Codex" }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 622 }, { at: th + 8, x: 210, y: 732 }]} />
    </>
  );
};

// 10 · tối · chỉ tải từ GitHub hoặc npm chính chủ
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  return (
    <>
      <Shot y={960} at={1} from="right"><OfficialOnly a={[{ at: q("GitHub") - 2, src: D + "github.svg", name: "GitHub" }, { at: q("npm") - 2, src: D + "npm.svg", name: "npm" }]} own={q("chính chủ") - 2} fake={q("cảnh báo") - 2} no={q("không phải") - 2} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }]} />
    </>
  );
};

// 11 · tối · hợp với gì, chưa thay được gì; đo lại trước khi in
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  const va = q("Và trước");
  return (
    <>
      <Shot y={960} at={1} out={va - 5} from="left" to="left"><FitBoard ok={q("kích thước")} no={q("chưa thay") - 2} anim={q("hoạt hình") - 2} clay={q("nặn nhân") - 2} /></Shot>
      <Shot y={960} at={va - 3}><Caliper shut={q("nhớ đo")} stamp={q("trước khi") + 4} /></Shot>
      <Mascot keys={[{ at: 0, x: 130, y: 572 }, { at: va + 8, x: 170, y: 612 }]} />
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
        <Phone comments={[{ at: 6, text: "Lưu để thử" }, { at: 28, text: "Tối nay in" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Khỏi mò nút" }, { at: bl + 4, text: "Móc treo", hot: true }, { at: bl + 20, text: "Hộp đựng vít", hot: true }, { at: bl + 36, text: "Giá đỡ loa", hot: true }, { at: cs + 4, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={770} y={680} s={1.15} at={3}><Keycap label="LƯU" w={260} press={8} /></Shot>
      <Shot x={770} y={860} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={260} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={770} y={850} r={260} />
      <Shot x={770} y={1080} at={q("công cụ") - 2} out={bl - 6} to="right"><Pill text="CÔNG CỤ AGENT" icon="wrench" tone="dark" size={40} /></Shot>
      <Shot x={770} y={1110} s={0.9} at={bl - 4}><PickStrat at={bl} items={["Móc treo", "Hộp đựng", "Giá đỡ"]} /></Shot>
      <Shot x={770} y={1300} s={1.25} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="dark" size={30} /></Shot>
      <Place x={770} y={1180} at={cs + 2} s={0.8} move={() => ({ x: 770 + fly * fly * 0.7, y: 1180 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={770} y={1200} n={18} />
      <Mascot keys={[{ at: 0, x: 770, y: 612 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13];
