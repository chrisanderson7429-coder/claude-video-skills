import React from "react";
import { useCurrentFrame } from "remotion";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import {
  Box, CheckBadge, Coin, Flash, FloorShadow, FlyCubes, Keycap, NameCard, Phone, Pill, Place, Plane, Platform, RamStick,
  RepoCard, Ring, Server, Slash, Stars, WarnSign,
} from "../../components/clay/Clay";
import { AppWindow, Battery, Gamepad, Headset, KeyboardBoard, Mouse, Taskbar, WarnDialog } from "../../components/clay/Devices";

// Vùng an toàn cho vật thể: y≈560–1360. q("cụm") = frame giọng đọc cụm đó (tương đối trong cảnh).

// 0 · tối · nỗi đau: chuột tắt ngúm, tai nghe hết pin, không báo trước
export const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const ch = q("chuột"), tn = q("tắt ngúm,"), tai = q("tai nghe"), hp = q("hết pin,"), dh = q("chẳng có");
  const shake = (a: number) => (t: number) => ({ rot: t >= a && t < a + 14 ? Math.sin((t - a) * 2.4) * 6 : 0 });
  return (
    <>
      <Place x={300} y={1210} at={0}><FloorShadow w={300} /></Place>
      <Place x={300} y={950} at={0} s={0.95} move={shake(tn)}><Mouse off={between(f, tn, tn + 8, 0, 1)} /></Place>
      <Place x={300} y={690} at={ch} s={0.75}><Battery pct={track(f, [[ch, 34], [tn, 2]])} state={f >= tn ? "dead" : "ok"} /></Place>
      <Ring at={tn} x={300} y={950} r={300} color="#E5484D" />
      <Place x={790} y={1210} at={0}><FloorShadow w={360} /></Place>
      <Place x={790} y={980} at={2} s={0.95} move={shake(hp)}><Headset off={between(f, hp, hp + 8, 0, 1)} /></Place>
      <Place x={790} y={690} at={tai} s={0.75}><Battery pct={track(f, [[tai, 20], [hp, 0]])} state="dead" /></Place>
      <Ring at={hp} x={790} y={960} r={300} color="#E5484D" />
      <Flash at={tn} color="#E5484D" />
      <Place x={545} y={1290} at={dh} s={1}><Pill text="KHÔNG BÁO TRƯỚC" icon="warn" tone="accent" size={26} /></Place>
      <Mascot keys={[{ at: 0, x: 300, y: 770 }, { at: tai + 4, x: 790, y: 815 }, { at: dh + 6, x: 545, y: 1245 }]} />
    </>
  );
};

// 1 · tối · phải mở phần mềm hãng: nặng, phiền
export const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const mo = q("mở"), na = q("vừa nặng"), ph = q("vừa phiền.");
  return (
    <>
      <Place x={420} y={800} at={2} s={0.95}><AppWindow title="Phần mềm hãng A" /></Place>
      <Place x={560} y={930} at={mo} s={0.95}><AppWindow title="Phần mềm hãng B" /></Place>
      <Place x={700} y={1060} at={mo + 6} s={0.95}><AppWindow title="Phần mềm hãng C" /></Place>
      <Place x={220} y={1230} at={na} s={1.1}><Pill text="NẶNG" icon="cube" tone="accent" size={30} /></Place>
      <Place x={880} y={680} at={ph} s={1.1}><Pill text="PHIỀN" icon="warn" tone="accent" size={30} /></Place>
      <Ring at={na} x={220} y={1230} r={200} />
      <Ring at={ph} x={880} y={680} r={200} />
      <Mascot keys={[{ at: 0, x: 420, y: 640 }, { at: mo + 10, x: 560, y: 770 }, { at: ph + 4, x: 880, y: 630 }]} />
    </>
  );
};

const TRAY = (at: number) => [
  { icon: "mouse" as const, pct: 82, at },
  { icon: "headset" as const, pct: 64, at: at + 5 },
  { icon: "keyboard" as const, pct: 47, at: at + 10 },
];

// 2 · sáng · giải pháp: pin hiện ngay trên taskbar
export const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const cc = q("công cụ nhỏ"), pin = q("pin của"), tb = q("thanh taskbar");
  return (
    <>
      <Place x={230} y={760} at={2} s={0.6}><Mouse /></Place>
      <Place x={540} y={760} at={5} s={0.6}><Headset /></Place>
      <Place x={850} y={770} at={8} s={0.5}><KeyboardBoard /></Place>
      <Place x={540} y={1180} at={cc} s={1.02}><Taskbar items={TRAY(pin + 4)} /></Place>
      <FlyCubes at={pin} x0={230} y0={760} x1={720} y1={1180} n={6} dur={10} />
      <FlyCubes at={pin + 5} x0={540} y0={760} x1={820} y1={1180} n={6} dur={10} />
      <FlyCubes at={pin + 10} x0={850} y0={770} x1={920} y1={1180} n={6} dur={10} />
      <Ring at={tb} x={820} y={1180} r={340} />
      <Stars at={tb + 4} x={820} y={1180} n={18} />
      <Mascot keys={[{ at: 0, x: 540, y: 660 }, { at: tb + 6, x: 260, y: 1120 }]} />
    </>
  );
};

// 3 · sáng · tên + bằng chứng: BatteryHub, tên cũ, miễn phí, mã nguồn mở, 7.900 sao
export const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const bh = q("BatteryHub,"), tc = q("tên cũ"), mp = q("miễn phí,"), mn = q("mã nguồn mở"), vd = q("và đã có"), ss = q("7.900");
  return (
    <>
      <Place x={540} y={740} at={4} s={1.05} move={(t) => ({ y: track(t, [[vd, 740], [vd + 10, 650]]), s: track(t, [[vd, 1.05], [vd + 10, 0.8]]) })}>
        <NameCard name="BATTERYHUB" sub="PIN THIẾT BỊ · TASKBAR" />
      </Place>
      <Ring at={bh} x={540} y={740} r={420} />
      <Flash at={bh} />
      <Place x={540} y={1000} at={tc} out={mp} s={1}><Pill text="Wireless Device Battery Monitor" icon="layers" tone="dark" size={22} /></Place>
      <Place x={300} y={1110} at={mp - 2} out={vd} s={0.8}><Box label="0đ" open={mp + 4} /></Place>
      <Stars at={mp + 6} x={300} y={1060} n={14} spread={220} />
      <Place x={770} y={1110} at={mn} out={vd} s={1}><Pill text="MÃ NGUỒN MỞ" icon="code" tone="dark" size={26} /></Place>
      <Place x={540} y={1060} at={vd + 2} s={1.05}><RepoCard name="BatteryHub" desc="Xem pin chuột, tai nghe ngay trên taskbar" stars={7900} starsAt={ss} /></Place>
      <Stars at={ss + 20} x={420} y={1130} n={22} spread={400} />
      <Mascot keys={[{ at: 6, x: 700, y: 630 }, { at: mp + 8, x: 300, y: 1010 }, { at: vd + 8, x: 780, y: 935 }]} />
    </>
  );
};

// 4 · tối · siêu nhẹ: 350 KB, 2 MB RAM, không chạy ngầm
export const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const kb = q("350"), mb = q("2 MB"), kc = q("không có");
  return (
    <>
      <Place x={250} y={880} at={2} s={1}><Coin text="350" sub="KB" d={260} /></Place>
      <Ring at={kb} x={250} y={880} r={260} />
      <Place x={560} y={900} at={mb - 4} s={0.95}><RamStick label="2 MB" glow={0.4} /></Place>
      <Place x={850} y={930} at={kc - 4} s={0.7}>
        <div style={{ position: "relative" }}><Server label="CHẠY NGẦM" fill={0.3} /><Slash at={kc + 6} w={320} h={560} /></div>
      </Place>
      <Place x={540} y={1290} at={kc + 10}><Pill text="NHẸ TÊNH" icon="check" tone="accent" size={28} /></Place>
      <Stars at={kc + 12} x={540} y={1250} n={16} />
      <Mascot keys={[{ at: 0, x: 250, y: 745 }, { at: mb + 6, x: 560, y: 705 }, { at: kc + 14, x: 850, y: 735 }]} />
    </>
  );
};

// 5 · sáng · đọc trực tiếp, không cần phần mềm hãng
export const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const tt = q("trực tiếp"), lg = q("Logitech"), rz = q("Razer"), co = q("Corsair");
  const apps = [{ t: "Logitech G Hub", at: lg, y: 640 }, { t: "Razer Synapse", at: rz, y: 860 }, { t: "Corsair iCUE", at: co, y: 1080 }];
  return (
    <>
      <Place x={230} y={900} at={2} s={0.8}><Mouse /></Place>
      <FlyCubes at={tt} x0={230} y0={880} x1={300} y1={1290} n={8} dur={14} lift={-60} />
      <Place x={420} y={1290} at={tt + 4} s={1}><Battery pct={82} /></Place>
      {apps.map((a) => (
        <Place key={a.t} x={760} y={a.y} at={a.at - 4} s={0.62}>
          <div style={{ position: "relative" }}><AppWindow title={a.t} /><Slash at={a.at + 6} w={460} h={320} /></div>
        </Place>
      ))}
      <Ring at={tt} x={230} y={900} r={260} />
      <Mascot keys={[{ at: 0, x: 230, y: 750 }, { at: co + 12, x: 420, y: 1230 }]} />
    </>
  );
};

// 6 · sáng · hỗ trợ: chuột, tai nghe, bàn phím, tay cầm
export const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const P = [
    { n: "Chuột", i: "mouse" as const, at: q("chuột"), x: 300, y: 760 },
    { n: "Tai nghe", i: "headset" as const, at: q("tai nghe,"), x: 780, y: 760 },
    { n: "Bàn phím", i: "keyboard" as const, at: q("bàn phím"), x: 300, y: 1050 },
    { n: "Tay cầm", i: "gamepad" as const, at: q("tay cầm"), x: 780, y: 1050 },
  ];
  return (
    <>
      {P.map((p, k) => <Place key={p.n} x={p.x} y={p.y} at={k === 0 ? 2 : p.at - 3} s={1.12}><Platform name={p.n} icon={p.i} ok={p.at + 4} /></Place>)}
      {P.map((p) => <Ring key={p.n} at={p.at} x={p.x} y={p.y} r={240} dur={16} />)}
      <Stars at={P[3].at + 6} x={780} y={1050} n={18} />
      <Mascot keys={P.map((p, k) => ({ at: k === 0 ? 0 : p.at, x: p.x - 60, y: p.y - 84 }))} />
    </>
  );
};

// 7 · tối · pin yếu → đỏ, đang sạc → tia sét xanh
export const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(7);
  const py = q("Pin yếu"), md = q("màu đỏ,"), sc = q("đang sạc"), ts = q("tia sét");
  const low = f >= md - 2;
  const items = [
    { icon: "mouse" as const, pct: track(f, [[py, 38], [md, 9]]), state: (low ? "low" : "ok") as "low" | "ok", at: 2 },
    { icon: "headset" as const, pct: track(f, [[ts, 41], [ts + 60, 58]]), state: (f >= ts - 2 ? "charge" : "ok") as "charge" | "ok", at: 4 },
  ];
  return (
    <>
      <Place x={300} y={760} at={py - 4} s={1.15}><Battery pct={items[0].pct} state={low ? "low" : "ok"} /></Place>
      <Ring at={md} x={300} y={760} r={260} color="#E5484D" />
      <Place x={780} y={760} at={sc - 4} s={1.15}><Battery pct={items[1].pct} state={f >= ts - 2 ? "charge" : "ok"} /></Place>
      <Ring at={ts} x={780} y={760} r={260} color="#4CC38A" />
      <Place x={540} y={1120} at={0} s={1.02}><Taskbar items={items} /></Place>
      <Mascot keys={[{ at: 0, x: 260, y: 1060 }, { at: md + 4, x: 300, y: 690 }, { at: ts + 4, x: 780, y: 690 }]} />
    </>
  );
};

// 8 · sáng · cài vài giây, không cần admin, Win 10/11, tiếng Việt
export const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const vg = q("vài giây,"), ad = q("không cần"), wi = q("Windows"), tv = q("tiếng Việt.");
  return (
    <>
      <Place x={260} y={780} at={2} s={0.8}><Box label="SETUP" open={vg} /></Place>
      <Place x={260} y={1000} at={vg}><Pill text="VÀI GIÂY" icon="bolt" tone="accent" size={26} /></Place>
      <Stars at={vg + 4} x={260} y={740} n={12} spread={200} />
      <Place x={770} y={780} at={ad - 2} s={0.62}><CheckBadge at={ad + 2} /></Place>
      <Place x={770} y={1000} at={ad + 2}><Pill text="KHÔNG CẦN ADMIN" icon="shield" tone="light" size={22} /></Place>
      <Place x={300} y={1210} at={wi} s={0.85}><Platform name="Win 10" icon="laptop" ok={wi + 6} /></Place>
      <Place x={780} y={1210} at={q("11,")} s={0.85}><Platform name="Win 11" icon="laptop" ok={q("11,") + 6} /></Place>
      <Place x={540} y={990} at={tv - 2} s={0.6}><Coin text="VI" sub="TIẾNG VIỆT" /></Place>
      <Ring at={tv} x={540} y={990} r={240} />
      <Mascot keys={[{ at: 0, x: 260, y: 670 }, { at: ad + 6, x: 770, y: 660 }, { at: tv + 4, x: 540, y: 915 }]} />
    </>
  );
};

// 9 · tối · lưu ý: chưa ký số → cảnh báo, tải đúng GitHub chính thức
export const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const ks = q("ký số"), cb = q("cảnh báo,"), td = q("tải đúng"), gh = q("GitHub");
  return (
    <>
      <Place x={540} y={700} at={2} out={cb} s={0.9}><WarnSign size={230} /></Place>
      <Place x={540} y={980} at={ks - 2} out={td} s={1}><Pill text="CHƯA KÝ SỐ" icon="lock" tone="dark" size={28} /></Place>
      <Place x={540} y={830} at={cb - 4} out={td} s={1.3}><WarnDialog title="Cảnh báo" body="Ứng dụng này chưa được ký số. Chỉ chạy nếu bạn tin nguồn tải." /></Place>
      <Flash at={cb} color="#C2553C" />
      <Place x={540} y={880} at={td} s={1.05}><RepoCard name="BatteryHub" desc="Tải từ trang Releases chính thức" stars={7900} starsAt={-60} /></Place>
      <Place x={540} y={1200} at={gh}><Pill text="GITHUB CHÍNH THỨC" icon="check" tone="accent" size={28} /></Place>
      <Ring at={gh} x={540} y={1200} r={300} />
      <Mascot keys={[{ at: 0, x: 700, y: 760 }, { at: td + 8, x: 780, y: 755 }]} />
    </>
  );
};

// 10 · sáng · kêu gọi: hãng nào, follow, chia sẻ
export const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(10);
  const bl = q("Bình luận"), fo = q("Follow"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={810} y={820} at={0} out={fo} s={0.75}><Gamepad /></Place>
      <Place x={400} y={1020} at={2} s={1.08}>
        <Phone comments={[
          { at: bl + 2, text: "Logitech" }, { at: bl + 10, text: "Razer" }, { at: bl + 18, text: "Corsair", hot: true },
          { at: bl + 26, text: "SteelSeries" }, { at: fo + 6, text: "HyperX", hot: true },
        ]} />
      </Place>
      <Place x={810} y={900} at={fo - 2} s={1.2}><Keycap label="FOLLOW" w={240} press={fo + 4} accent /></Place>
      <Ring at={fo + 4} x={810} y={890} r={280} />
      <Place x={800} y={1120} at={cs - 2} s={1.15}><Pill text="CHIA SẺ" icon="share" tone="light" size={28} /></Place>
      <Place x={780} y={700} at={cs + 2} s={0.8} move={() => ({ x: 780 + fly * fly * 0.8, y: 700 - fly * 9, rot: -10 - fly * 0.5, o: fly > 26 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={780} y={700} n={18} />
      <Mascot keys={[{ at: 0, x: 810, y: 720 }, { at: fo + 10, x: 810, y: 830 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
