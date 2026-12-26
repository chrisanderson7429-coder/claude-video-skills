import React from "react";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, Ring } from "../../components/clay/Clay";
import { AppBuild, BillOut, CalendarFlip, FlyTo, KeyDemo, PayDemo, Shot, SignupDemo, TokenBar, ToolSlots } from "../../components/clay/Demo";
import { ThemeProps, VideoDef, VideoShell, SFX } from "../../components/VideoShell";
import { phraseFrame as P } from "../../lib";
import { sceneStart as S } from "../../scenes/common";
import { SCENES } from "./Scenes";
import { DEF } from "./Video";

/* Bản mở đầu kiểu "chuỗi demo": 8 giây đầu là 7 thao tác nối nhau. Dùng làm mẫu cho đoạn đầu của video mới. */

// 0 · gõ yêu cầu → trang web tự dựng → bấm mua thử → hết token, trang sập → lịch bóc tới 30 → phong bì mở, hoá đơn cộng dồn
const D1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const ht = q("hết token"), hc = q("hoặc cuối"), mo = q("mở hóa"), gm = q("mà giật");
  return (
    <>
      <Shot y={925} at={-20} out={hc - 5} to="left"><AppBuild prompt="Làm trang bán áo" send={10} clicks={[40, 50]} stop={ht} /></Shot>
      <Shot y={1325} at={-20} out={hc - 5} to="down"><TokenBar from={48200} start={11} stop={ht} /></Shot>
      <Shot y={960} s={1.25} at={hc - 3} out={mo - 1} from="right" to="left"><CalendarFlip a={24} b={30} at={hc} dur={mo - hc - 4} /></Shot>
      <Shot y={985} at={mo - 1} from="down"><BillOut title="HÓA ĐƠN API" open={mo + 2} rows={[["Viết code", 212], ["Sửa lỗi", 318], ["Chạy agent", 469]]} shock={gm} /></Shot>
      <Flash at={ht} /><Ring at={gm} x={540} y={1130} r={520} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 830, y: 607 }, { at: hc - 2, x: 900, y: 1330 }]} />
    </>
  );
};

// 1 · mỗi công cụ: đăng ký → tạo key → quẹt thẻ; mỗi lần xong thì bay vào cả 3 công cụ
const D2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const a = q("một tài"), b = q("một key"), c = q("một khoản"), X = [200, 540, 880], Y = 760;
  const hit = [a + 14, b + 15, c + 13], src: [number, number] = [540, 1090], ic = ["user", "key", "cart"] as const;
  return (
    <>
      {(["code", "chat", "terminal"] as const).map((i, k) => <Shot key={i} x={X[k]} y={Y} at={1 + k * 3} from={(["left", "up", "right"] as const)[k]}><ToolSlots name={`Công cụ ${k + 1}`} icon={i} slots={hit.map((h, j) => ({ icon: ic[j], at: h + k * 2, hot: j === 2 }))} /></Shot>)}
      <Shot y={1130} at={6} out={b - 4} from="down"><SignupDemo type={10} press={a + 3} /></Shot>
      <Shot y={1130} at={b - 3} out={c - 4}><KeyDemo spin={b - 1} lock={b + 8} /></Shot>
      <Shot y={1130} at={c - 3}><PayDemo swipe={c - 2} each={20} times={3} /></Shot>
      {hit.flatMap((h, j) => X.map((x, k) => <FlyTo key={`${j}${k}`} at={h + k * 2 - 9} from={src} to={[x - 90 + j * 89, Y + 50]} icon={ic[j]} hot={j === 2} />))}
      <Mascot keys={[{ at: 0, x: 880, y: 655 }, { at: b, x: 540, y: 655 }, { at: c, x: 200, y: 655 }]} />
    </>
  );
};

export const DEF_V2: VideoDef = {
  ...DEF, scenes: [D1, D2, ...SCENES.slice(2)],
  sfx: (hud) => [
    ...DEF.sfx(hud),
    ...[10, 40, 50].map((at) => ({ at, src: SFX.click, vol: 0.4 })), ...[0, 6, 12].map((d) => ({ at: P(0, "hoặc cuối") + d, src: SFX.whoosh, vol: 0.22 })),
    { at: P(0, "mở hóa"), src: SFX.whip, vol: 0.35 }, { at: P(0, "mà giật"), src: SFX.ding, vol: 0.35 }, { at: S(1) + 28, src: SFX.click, vol: 0.4 },
  ],
};
export const VideoV2: React.FC<ThemeProps> = (props) => <VideoShell {...props} def={DEF_V2} />;
