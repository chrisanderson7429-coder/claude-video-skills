import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, MONO } from "../../theme";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import {
  Box, CheckBadge, Coin, Counter, cream, clay, Flash, FlyCubes, Gauge, Gpu, Keycap, metal, Meter, Monitor, Phone, Pill, Place, Plane, Platform,
  Ring, Slash, Stars,
} from "../../components/clay/Clay";
import { AppWindow, Mouse } from "../../components/clay/Devices";
import { BrowserShot, Flock, LoopRing, RenderStage } from "../../components/clay/Media";

// Logo chính thức (docs/images/readme-header-dark.png trong repo voyager-so/vork) + ảnh chụp trang GitHub (chế độ tối, 2560×2000).
const REPO = { src: "vork/repo.png", url: "github.com/voyager-so/vork", imgW: 2560, imgH: 2000 };
const AREA = {
  top: { x: 30, y: 300, w: 1400 },
  about: { x: 1560, y: 300, w: 1000 },
  topics: { x: 1600, y: 760, w: 960 },
};

/** Thẻ logo ngang "vork by Voyager" trên nền tối. */
const VorkHeader: React.FC<{ w?: number }> = ({ w = 720 }) => (
  <div style={{ width: w, height: w * 0.3, ...metal(36), border: `3px solid rgba(255,255,255,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
    <Img src={staticFile("vork/vork-header.png")} style={{ width: w * 1.05, height: w * 0.2625 }} />
  </div>
);

const AIChip: React.FC<{ size?: number }> = ({ size = 220 }) => (
  <div style={{ width: size, height: size, ...clay(C.accent, size * 0.26), display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size * 0.36, color: "#fff" }}>AI</div>
  </div>
);

// 0 · tối · móc câu: 3D/VFX điện ảnh không cần Blender, AI agent làm được
export const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const vfx = q("VFX"), kc = q("không cần mở"), bl = q("Blender,"), kt = q("khó tin,"), ag = q("AI agent");
  return (
    <>
      <Place x={540} y={800} at={0} s={1.05}><RenderStage lit={between(f, 4, vfx + 10, 0, 1)} label="CINEMATIC" /></Place>
      <Place x={790} y={1180} at={kc - 2} s={0.62}><div style={{ position: "relative" }}><AppWindow title="Blender" note="Mở phần mềm…" /><Slash at={bl + 4} w={460} h={320} /></div></Place>
      <Place x={540} y={1300} at={kt}><Pill text="KHÓ TIN?" icon="warn" tone="dark" size={26} /></Place>
      <Place x={260} y={1180} at={ag - 2} s={0.8}><AIChip /></Place>
      <Ring at={ag} x={260} y={1180} r={260} />
      <Stars at={ag + 4} x={260} y={1180} n={16} />
      <Mascot keys={[{ at: 0, x: 860, y: 565 }, { at: ag + 6, x: 260, y: 1090 }]} />
    </>
  );
};

// 1 · sáng · tên + định nghĩa: Vork, mã nguồn mở, engine 3D/VFX không giao diện, cho AI agent (logo + ảnh chụp repo)
export const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const mn = q("mã nguồn mở"), vk = q("Vork,"), en = q("engine"), kg = q("không giao diện,"), ag = q("AI agent.");
  return (
    <>
      <Place x={540} y={760} at={4} s={1.05} move={(t) => ({ y: track(t, [[kg - 4, 760], [kg + 8, 600]]), s: track(t, [[kg - 4, 1.05], [kg + 8, 0.72]]) })}><VorkHeader /></Place>
      <Ring at={vk} x={540} y={760} r={420} />
      <Flash at={vk} />
      <Place x={540} y={1000} at={mn} out={kg - 4} s={1}><Pill text="MÃ NGUỒN MỞ" icon="code" tone="light" size={28} /></Place>
      <Place x={540} y={1110} at={en} out={kg - 4} s={1}><Pill text="ENGINE 3D · VFX" icon="cube" tone="accent" size={28} /></Place>
      <Place x={540} y={1000} at={kg} s={0.95}>
        <BrowserShot {...REPO} h={560} focus={[{ at: kg, ...AREA.top }, { at: ag, ...AREA.about }]} marks={[{ from: ag + 6, x: 1940, y: 590, w: 570, h: 200 }]} />
      </Place>
      <Mascot keys={[{ at: 6, x: 830, y: 655 }, { at: kg + 10, x: 820, y: 525 }]} />
    </>
  );
};

// 2 · sáng · vòng lặp agent: ra lệnh → viết cảnh → render → xem lại → chỉnh, không kéo thả
export const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const rl = q("ra lệnh,"), vc = q("viết cảnh,"), rd = q("render,"), xl = q("xem lại"), ct = q("chỉnh tiếp,"), kt = q("kéo thả");
  return (
    <>
      <Place x={540} y={920} at={rl - 4} s={0.95}>
        <LoopRing r={250} steps={[
          { label: "VIẾT CẢNH", icon: "code", at: vc }, { label: "RENDER", icon: "gpu", at: rd },
          { label: "XEM LẠI", icon: "search", at: xl }, { label: "CHỈNH", icon: "spark", at: ct },
        ]} />
      </Place>
      <Place x={540} y={920} at={rl} s={0.55}><AIChip /></Place>
      <Place x={190} y={1290} at={kt - 4} s={0.42}><div style={{ position: "relative" }}><Mouse /><Slash at={kt + 2} w={240} h={360} /></div></Place>
      <Place x={480} y={1300} at={kt + 4}><Pill text="KHÔNG KÉO THẢ" icon="check" tone="accent" size={24} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 820 }, { at: kt + 8, x: 480, y: 1255 }]} />
    </>
  );
};

// 3 · tối · cảnh viết bằng code: hình khối, vật liệu, máy quay, ánh sáng, vật lý
export const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  return (
    <>
      <Place x={540} y={880} at={2} s={1.25}>
        <Monitor title="scene.json" badge="CODE" lines={[
          { at: q("Agent viết"), text: "{" },
          { at: q("hình khối,"), text: '  "mesh": "sphere",', color: C.accentSoft },
          { at: q("vật liệu,"), text: '  "material": "glass",' },
          { at: q("máy quay,"), text: '  "camera": { "fov": 35 },', color: C.accentSoft },
          { at: q("ánh sáng"), text: '  "light": "sunset",' },
          { at: q("vật lý."), text: '  "physics": true }', color: C.accentSoft },
        ]} />
      </Place>
      <Place x={880} y={600} at={q("vật lý.")} s={0.9}><Pill text="TẤT CẢ LÀ CODE" icon="code" tone="accent" size={24} /></Place>
      <Mascot keys={[{ at: 0, x: 300, y: 590 }, { at: q("ánh sáng"), x: 760, y: 590 }]} />
    </>
  );
};

// 4 · sáng · code → render bằng GPU; API lõi 2.500 token, đọc một lần là hiểu
export const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(4);
  const rt = q("render thẳng"), ap = q("API lõi"), tk = q("2.500"), dm = q("đọc một lần");
  return (
    <>
      <Place x={260} y={740} at={2} out={ap} s={0.55}><Monitor title="scene.json" badge="CODE" lines={[{ at: 0, text: '{ "mesh": "sphere" }' }]} /></Place>
      <FlyCubes at={rt} x0={260} y0={720} x1={540} y1={1150} n={10} dur={14} />
      <Place x={540} y={1170} at={rt - 4} out={ap} s={0.95}><Gpu label="GPU" glow={between(f, rt + 10, rt + 18, 0, 1)} /></Place>
      <Place x={790} y={760} at={rt + 14} out={ap} s={0.55}><RenderStage /></Place>
      <Place x={540} y={880} at={ap - 2} s={1}>
        <div style={{ width: 560, ...cream(30), padding: 30, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.accentDeep, letterSpacing: "0.1em" }}>API LÕI CỦA VORK</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}><Counter to={2500} at={tk} dur={18} size={90} /><div style={{ fontFamily: MONO, fontSize: 32, color: "#5A4C44" }}>token</div></div>
          <Meter label="ĐỌC" value={between(f, dm, dm + 16, 0.05, 1)} w={300} hot />
        </div>
      </Place>
      <Place x={880} y={1200} at={dm + 6} s={0.5}><CheckBadge at={dm + 8} /></Place>
      <Mascot keys={[{ at: 0, x: 260, y: 610 }, { at: ap + 4, x: 700, y: 700 }]} />
    </>
  );
};

// 5 · tối · ví dụ tốc độ: 1 triệu con chim, 192 khung hình 1080p, 97 giây trên NVIDIA L4
export const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const mt = q("Một triệu"), kh = q("192"), s97 = q("97"), l4 = q("NVIDIA L4.");
  return (
    <>
      <Place x={540} y={860} at={2} out={mt - 6} s={1.1}><Gauge dark value={track(useCurrentFrame(), [[4, 0.1], [mt - 10, 0.95]])} unit="TỐC ĐỘ" label="VÍ DỤ CỦA TÁC GIẢ" /></Place>
      <Place x={540} y={860} at={mt - 6}><Flock at={mt - 6} n={900} /></Place>
      <Place x={540} y={600} at={mt}>
        <div style={{ ...cream(22), padding: "10px 22px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#fff", background: C.accent, borderRadius: 10, padding: "4px 10px" }}>CHIM</div>
          <Counter to={1000000} at={mt} dur={24} size={56} />
        </div>
      </Place>
      <Place x={300} y={1180} at={kh}><Pill text="192 KHUNG" icon="layers" tone="light" size={26} /></Place>
      <Place x={760} y={1180} at={q("1080p,")}><Pill text="1080p" icon="laptop" tone="light" size={26} /></Place>
      <Place x={540} y={1290} at={l4 - 2} s={0.7}><Gpu label="L4" glow={1} /></Place>
      <Ring at={s97} x={540} y={860} r={460} />
      <Mascot keys={[{ at: 0, x: 540, y: 1250 }, { at: kh + 6, x: 300, y: 1135 }, { at: l4 + 4, x: 760, y: 1135 }]} />
    </>
  );
};

// 6 · sáng · so sánh Blender EEVEE: 13–18 phút; Vork nhanh hơn 1,1–2,3× (phim), 8–11× (bầy chim)
export const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(6);
  const be = q("Blender EEVEE"), ph = q("13"), vn = q("Vork nhanh"), r1 = q("1,1"), r8 = q("8 đến");
  return (
    <>
      <Place x={540} y={760} at={be - 4} s={1.05}>
        <div style={{ ...cream(30), padding: "30px 34px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.accentDeep, letterSpacing: "0.1em" }}>THỜI GIAN RENDER · BẦY CHIM</div>
          <Meter label="EEVEE" value={between(f, ph, ph + 20, 0.05, 1)} w={520} />
          <div style={{ fontFamily: MONO, fontSize: 24, color: "#5A4C44", marginLeft: 166 }}>{f >= ph ? "~13–18 phút (ước tính)" : ""}</div>
          <Meter label="VORK" value={between(f, ph + 6, ph + 14, 0.02, 0.11)} w={520} hot />
          <div style={{ fontFamily: MONO, fontSize: 24, color: C.accentDeep, marginLeft: 166 }}>{f >= ph + 8 ? "97 giây" : ""}</div>
        </div>
      </Place>
      <Place x={300} y={1160} at={r1 - 2} s={0.62}><Coin text="×1,1–2,3" sub="ẢNH · PHIM" d={300} /></Place>
      <Place x={760} y={1160} at={r8 - 2} s={0.62}><Coin text="×8–11" sub="BẦY CHIM" d={300} /></Place>
      <Ring at={r8} x={760} y={1160} r={280} />
      <Stars at={r8 + 4} x={760} y={1160} n={20} />
      <Place x={540} y={1330} at={vn}><Pill text="THEO SỐ ĐO CỦA TÁC GIẢ" icon="search" tone="light" size={20} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 560 }, { at: r1 + 4, x: 300, y: 1050 }, { at: r8 + 4, x: 760, y: 1050 }]} />
    </>
  );
};

// 7 · tối · công nghệ: Rust, Slang, Vulkan, Metal; Linux, Windows, macOS; không GPU → GPU đám mây (khoanh topics trên repo)
export const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(7);
  const ru = q("Rust"), sl = q("Slang,"), vu = q("Vulkan"), me = q("Metal,"), li = q("Linux,"), wi = q("Windows"), ma = q("macOS."), kg = q("Không có GPU");
  const OS = [{ n: "Linux", at: li, x: 200 }, { n: "Windows", at: wi, x: 540 }, { n: "macOS", at: ma, x: 880 }];
  return (
    <>
      <Place x={540} y={760} at={0} out={li - 4} s={0.85}>
        <BrowserShot {...REPO} h={520} focus={[{ at: 0, ...AREA.topics }]} marks={[
          { from: ru, x: 2295, y: 1208, w: 120, h: 60 }, { from: sl, x: 1945, y: 1274, w: 128, h: 60 },
          { from: vu, x: 1945, y: 1340, w: 145, h: 62 }, { from: me, x: 1945, y: 1070, w: 134, h: 62 },
        ]} />
      </Place>
      {[{ t: "Rust", at: ru, x: 220 }, { t: "Slang", at: sl, x: 420 }, { t: "Vulkan", at: vu, x: 650 }, { t: "Metal", at: me, x: 870 }].map((c) => (
        <Place key={c.t} x={c.x} y={1150} at={c.at} out={li - 4} s={0.9}><Pill text={c.t} tone="accent" size={24} /></Place>
      ))}
      {OS.map((o) => <Place key={o.n} x={o.x} y={760} at={o.at - 2} out={kg} s={0.85}><Platform name={o.n} icon="laptop" ok={o.at + 4} /></Place>)}
      <Place x={540} y={820} at={kg} s={1}>
        <div style={{ width: 300, height: 220, ...cream(40), display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={200} height={140} viewBox="0 0 24 17"><path d="M7 16h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 16z" fill={C.accent} /></svg></div>
      </Place>
      <Place x={540} y={1150} at={q("render trên")} s={0.85}><Gpu label="CLOUD" glow={between(f, q("đám mây"), q("đám mây") + 8, 0, 1)} /></Place>
      <FlyCubes at={q("đám mây")} x0={540} y0={850} x1={540} y1={1150} n={8} dur={12} lift={-40} />
      <Mascot keys={[{ at: 0, x: 880, y: 495 }, { at: li + 4, x: 540, y: 670 }, { at: kg + 6, x: 540, y: 705 }]} />
    </>
  );
};

// 8 · sáng · bắt đầu: vork init → vork skills add → vork render
export const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(8);
  const vi = q("vork init"), vs = q("vork skills add"), vr = q("vork render"), ra = q("ra ảnh.");
  return (
    <>
      <Place x={540} y={760} at={2} s={1.15} move={(t) => ({ x: track(t, [[ra - 4, 540], [ra + 8, 380]]), s: track(t, [[ra - 4, 1.15], [ra + 8, 0.8]]) })}>
        <Monitor title="terminal" badge="VORK" lines={[
          { at: vi, text: "$ vork init my-shot" },
          { at: vs, text: "$ vork skills add", color: C.accentSoft },
          { at: vr, text: "$ vork render scene.json" },
          { at: ra, text: "  ✓ preview.png", color: C.accentSoft },
        ]} />
      </Place>
      <Place x={760} y={1120} at={ra} s={0.62}><RenderStage lit={between(f, ra, ra + 14, 0, 1)} label="PREVIEW" /></Place>
      <Stars at={ra + 10} x={760} y={1120} n={18} />
      <Mascot keys={[{ at: 0, x: 380, y: 545 }, { at: vs + 4, x: 700, y: 545 }, { at: ra + 10, x: 900, y: 975 }]} />
    </>
  );
};

// 9 · tối · lưu ý: research preview, miễn phí giai đoạn này
export const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const rp = q("research preview"), mp = q("miễn phí");
  return (
    <>
      <Place x={540} y={760} at={rp - 4} s={1.1}><Pill text="RESEARCH PREVIEW" icon="search" tone="accent" size={32} /></Place>
      <Ring at={rp} x={540} y={760} r={320} />
      <Place x={540} y={1050} at={mp - 2} s={0.85}><Box label="0đ" open={mp + 4} /></Place>
      <Stars at={mp + 8} x={540} y={1000} n={16} />
      <Place x={540} y={1300} at={mp + 6}><Pill text="MIỄN PHÍ · GIAI ĐOẠN NÀY" icon="gift" tone="light" size={22} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 690 }, { at: mp + 10, x: 540, y: 945 }]} />
    </>
  );
};

// 10 · sáng · ai nên thử: video, game, đồ họa AI
export const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const P = [
    { n: "Video", i: "laptop" as const, at: q("video,"), x: 300, y: 760 },
    { n: "Game", i: "gamepad" as const, at: q("game"), x: 780, y: 760 },
    { n: "Đồ họa AI", i: "spark" as const, at: q("đồ họa"), x: 540, y: 1010 },
  ];
  const vp = q("vài phút");
  return (
    <>
      <Place x={540} y={1250} at={0} s={0.5}><VorkHeader /></Place>
      {P.map((p, k) => <Place key={p.n} x={p.x} y={p.y} at={k === 0 ? 2 : p.at - 3} s={1.1}><Platform name={p.n} icon={p.i} ok={p.at + 4} /></Place>)}
      <Place x={850} y={1250} at={vp - 2} s={0.7}><Keycap label="THỬ NGAY" w={280} press={vp + 6} accent /></Place>
      <Ring at={vp + 6} x={850} y={1250} r={240} />
      <Mascot keys={P.map((p, k) => ({ at: k === 0 ? 0 : p.at, x: p.x - 60, y: p.y - 84 }))} />
    </>
  );
};

// 11 · sáng · kêu gọi: follow, bình luận nếu muốn hướng dẫn cài đặt, chia sẻ
export const S12: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(11);
  const fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={810} y={880} at={fo - 4} s={1.2}><Keycap label="FOLLOW" w={240} press={fo + 4} accent /></Place>
      <Ring at={fo + 4} x={810} y={870} r={280} />
      <Place x={400} y={1020} at={2} s={1.08}>
        <Phone comments={[
          { at: bl + 2, text: "Cần hướng dẫn!", hot: true }, { at: bl + 10, text: "Cài thế nào ạ?" }, { at: bl + 18, text: "Làm game được không?" },
          { at: bl + 26, text: "Xin tutorial", hot: true }, { at: cs, text: "Hay quá" },
        ]} />
      </Place>
      <Place x={800} y={1120} at={cs - 2} s={1.15}><Pill text="CHIA SẺ" icon="share" tone="light" size={28} /></Place>
      <Place x={780} y={700} at={cs + 2} s={0.8} move={() => ({ x: 780 + fly * fly * 0.8, y: 700 - fly * 9, rot: -10 - fly * 0.5, o: fly > 26 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={780} y={700} n={18} />
      <Mascot keys={[{ at: 0, x: 810, y: 800 }, { at: cs + 8, x: 800, y: 1075 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
