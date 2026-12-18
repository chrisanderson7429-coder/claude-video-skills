import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { between, track } from "../lib";
import { cues, SceneProps } from "./common";
import { Mascot } from "../components/Chrome";
import {
  Brick, Bubble, Box, CheckBadge, FlyCubes, FloorShadow, Gauge, Keycap, Meter, Monitor, Phone, Pill, Place, Plane, Ring, Stars,
  Token, Tower,
} from "../components/clay/Clay";

// P4 · nền tối · cơ chế: GPU · RAM · CPU
export const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(4);
  const hd = q("hay dùng"), cd = q("card đồ họa,"), ram = q("RAM,"), cpu = q("bộ xử lý"), cl = q("cùng làm việc");
  // toạ độ các bộ phận của case (case đặt tại 400,900, phóng 1.1)
  const T = { x: 400, y: 900, s: 1.1 };
  const at = (px: number, py: number) => ({ x: T.x + (px - 210) * T.s, y: T.y + (py - 290) * T.s });
  const gpuP = at(185, 348), ramP = at(286, 167);
  return (
    <>
      <Place x={T.x} y={1240} at={0}><FloorShadow w={480} /></Place>
      <Place x={T.x} y={T.y} at={0} s={T.s}>
        <Tower gpuLabel={f >= cd + 6 ? "BẬN" : "12 GB"} gpu={between(f, cd + 4, cd + 12, 0, 1)} ram={between(f, ram + 6, ram + 14, 0, 1)} cpu={between(f, cpu, cpu + 10, 0, 1)} />
      </Place>
      <Place x={880} y={760} at={0} s={0.7} out={ram + 18}><Brick cols={3} rows={5} cell={50} /></Place>
      <FlyCubes at={hd} x0={880} y0={760} x1={gpuP.x} y1={gpuP.y} n={8} dur={16} />
      <FlyCubes at={q("còn lại")} x0={880} y0={760} x1={ramP.x} y1={ramP.y} n={12} dur={18} lift={220} />
      <Ring at={cd + 4} x={gpuP.x} y={gpuP.y} r={260} />
      <Ring at={cpu} x={at(140, 162).x} y={at(140, 162).y} r={220} />
      <Place x={870} y={1010} at={cl} s={1}><Pill text="GPU" icon="gpu" tone="accent" size={30} /></Place>
      <Place x={870} y={1120} at={cl + 4} s={1}><Pill text="CPU" icon="cpu" tone="accent" size={30} /></Place>
      <Place x={870} y={880} at={q("một lúc.")} s={0.5}><CheckBadge at={q("một lúc.")} /></Place>
      <Mascot keys={[{ at: 0, x: 880, y: 580 }, { at: ram + 20, x: 880, y: 940 }]} />
    </>
  );
};

// P5 · nền sáng · điểm cộng: đoán trước + kiểm tra
export const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(5);
  const dt = q("đoán trước"), kt = q("kiểm tra,"), nc = q("nên câu"), nh = q("nhanh hơn hẳn.");
  const words = ["Trời", "hôm", "nay", "đẹp", "quá"];
  const up = (t: number) => ({ y: track(t, [[nc, 0], [nc + 12, -420]]), s: track(t, [[nc, 1], [nc + 12, 0.72]]) });
  const lift = up(f);
  return (
    <>
      {/* mô hình lớn treo trên, dập xuống để "duyệt" */}
      <Place x={540} y={720} at={0} out={nc}
        move={(t) => ({ y: 720 + track(t, [[kt, 0], [kt + 5, 170], [kt + 14, 170], [kt + 20, 0]]) })} s={0.95}>
        <div style={{ position: "relative" }}>
          <Brick cols={6} rows={3} cell={50} />
          <div style={{ position: "absolute", left: 0, right: 0, top: -50, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.accentDeep, letterSpacing: "0.12em" }}>MÔ HÌNH LỚN</div>
        </div>
      </Place>
      {/* dây chuyền từ */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, translate: `0px ${lift.y}px`, scale: String(lift.s), transformOrigin: "540px 1080px" }}>
        <Place x={560} y={1120} at={0}><div style={{ width: 960, height: 26, borderRadius: 13, background: "linear-gradient(180deg,#3A2F2A,#1E1714)", boxShadow: "0 14px 30px rgba(0,0,0,0.25)" }} /></Place>
        {words.map((w, k) => {
          const appear = k === 0 ? 0 : dt + 4 + k * 5;
          const ok = k > 0 && f >= kt + 4 + k * 3;
          return (
            <Place key={k} x={210 + k * 180} y={1050} at={appear} s={1.2}>
              <Token text={w} state={k === 0 ? "solid" : ok ? "ok" : "guess"} />
            </Place>
          );
        })}
        {words.slice(1).map((_, k) => <Stars key={k} at={kt + 4 + (k + 1) * 3} x={210 + (k + 1) * 180} y={1050} n={6} spread={120} />)}
      </div>
      <Place x={540} y={960} at={nc + 4} s={1.3}>
        <Gauge value={between(f, nh - 4, nh + 14, 0.3, 0.86)} unit="TỐC ĐỘ" readout={f >= nh ? "NHANH HƠN" : "BÌNH THƯỜNG"} />
      </Place>
      <Place x={540} y={1270} at={nc + 8} s={1.15}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Meter label="KHÔNG" value={0.45} w={480} />
          <Meter label="CÓ ĐOÁN" value={between(f, nh, nh + 14, 0.45, 0.95)} w={480} hot />
        </div>
      </Place>
      <Stars at={nh + 6} x={540} y={940} n={24} spread={420} />
      <Mascot keys={[{ at: 0, x: 70, y: 1107 }, { at: nc + 6, x: 880, y: 830 }]} px={12} />
    </>
  );
};

// P6 · nền tối · 3 bước cài
export const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(6);
  const ca = q("cài"), ta = q("tải mô hình,"), tc = q("trò chuyện");
  const bar = between(f, ta, ta + 22, 0, 1);
  const blocks = Math.round(bar * 12);
  return (
    <>
      <Place x={560} y={840} at={0} s={1.18}
        move={(t) => ({ y: track(t, [[tc, 840], [tc + 10, 790]]) })}>
        <Monitor title="trợ lý AI · máy của bạn" badge="OFFLINE" lines={[
          { at: ca + 4, text: "$ cài app        ✓" },
          { at: ta, text: `$ tải mô hình    ${"█".repeat(blocks)}${"░".repeat(12 - blocks)}` },
          { at: ta + 24, text: "  ✓ sẵn sàng", color: C.accentSoft },
        ]} />
      </Place>
      <Place x={200} y={1160} at={ca - 2} out={ta + 6} s={0.8}><Box label="APP" open={ca + 6} /></Place>
      <Stars at={ca + 8} x={200} y={1110} n={12} spread={220} />
      <Place x={900} y={1170} at={ta} out={tc} s={0.75}><Brick cols={3} rows={4} cell={50} /></Place>
      <FlyCubes at={ta + 2} x0={900} y0={1170} x1={560} y1={840} n={10} dur={18} />
      <Place x={700} y={1180} at={tc} s={1.15}><Bubble text="Chào bạn!" side="right" /></Place>
      <Place x={400} y={1290} at={tc + 10} s={1.15}><Bubble text="Mình chạy offline nè." /></Place>
      <Place x={190} y={1260} at={tc - 2} s={0.55} out={tc + 8}><Keycap label="↵" w={160} press={tc + 2} accent /></Place>
      <Mascot keys={[{ at: 0, x: 380, y: 572 }, { at: ca + 2, x: 200, y: 1068 }, { at: ta + 8, x: 820, y: 572 }]} />
    </>
  );
};

// P7 · nền sáng · kêu gọi bình luận
export const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(7);
  const kw = q("\"LOCAL\",", 0, -2), gb = q("gửi bạn"), hd = q("hướng dẫn");
  const fly = Math.max(0, f - gb);
  return (
    <>
      <Place x={400} y={1030} at={0} s={1.08}>
        <Phone comments={[
          { at: 4, text: "LOCAL" }, { at: 12, text: "LOCAL ạ" }, { at: kw + 6, text: "LOCAL", hot: true },
          { at: kw + 14, text: "LOCAL nha" }, { at: gb, text: "LOCAL", hot: true },
        ]} />
      </Place>
      {"LOCAL".split("").map((ch, k) => (
        <Place key={k} x={220 + k * 160} y={590} at={kw + k * 3} s={0.85} rot={(k - 2) * 4} out={gb}>
          <Keycap label={ch} w={190} press={kw + k * 3 + 6} />
        </Place>
      ))}
      <Place x={720} y={880} at={gb - 4} s={0.9}
        move={() => ({ x: 720 + fly * fly * 0.9, y: 880 - fly * 10, rot: -10 - fly * 0.5, o: fly > 26 ? 0 : 1 })}>
        <Plane />
      </Place>
      <Stars at={gb + 2} x={720} y={880} n={20} />
      <Place x={810} y={1120} at={hd} s={1.25}><Pill text="LINK" icon="download" tone="accent" size={32} /></Place>
      <Ring at={hd} x={810} y={1120} r={300} />
      <Mascot keys={[{ at: 0, x: 470, y: 676 }, { at: kw + 18, x: 860, y: 540 }, { at: gb + 4, x: 520, y: 676 }, { at: hd + 6, x: 810, y: 1068 }]} />
    </>
  );
};
