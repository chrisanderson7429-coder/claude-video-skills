import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../../theme";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import {
  Box, Brick, CheckBadge, Coin, Counter, cream, Flash, FloorShadow, FlyCubes, Gauge, Gpu, Keycap, Meter, Monitor, NameCard,
  Phone, Pill, Place, Plane, Platform, PriceTag, RamStick, RepoCard, Ring, Server, Slash, Stars, Swarm, Token, Tower, WarnSign,
} from "../../components/clay/Clay";

// Vùng an toàn cho vật thể: y≈560–1360. q("cụm") = frame giọng đọc cụm đó (tương đối trong cảnh).

// 0 · tối · nỗi đau: trả tiền, đụng giới hạn, code gửi đi
export const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const dg = q("dùng một lúc"), gh = q("giới hạn,"), mc = q("mà code"), gl = q("gửi lên");
  return (
    <>
      <Place x={300} y={820} at={0} out={mc} s={1.05}><PriceTag big="$$$" small="MỖI THÁNG" /></Place>
      <Place x={790} y={860} at={dg - 4} out={mc} s={1.0}
        move={(t) => ({ rot: t >= gh && t < gh + 14 ? Math.sin((t - gh) * 2.4) * 4 : 0 })}>
        <Gauge dark value={between(f, dg, gh + 4, 0.1, 1.02)} unit="LƯỢT" label="GIỚI HẠN" readout={f >= gh ? "HẾT LƯỢT" : undefined} />
      </Place>
      <Ring at={gh} x={790} y={860} r={320} />
      <Flash at={gh} color={C.accent} />
      <Place x={300} y={860} at={mc - 2} s={0.82}>
        <Monitor title="code của bạn" badge="RIÊNG" lines={[{ at: mc + 2, text: "src/app.ts" }, { at: mc + 8, text: "src/api/key.ts" }, { at: mc + 14, text: ".env" }]} />
      </Place>
      <Place x={830} y={930} at={mc + 6} s={0.82}><Server label="NGƯỜI KHÁC" fill={between(f, gl + 6, gl + 24, 0, 1)} /></Place>
      <FlyCubes at={gl} x0={330} y0={820} x1={830} y1={820} n={12} dur={22} lift={200} />
      <Mascot keys={[{ at: 0, x: 790, y: 730 }, { at: mc + 4, x: 300, y: 712 }]} />
    </>
  );
};

// 1 · sáng · giải pháp: Claude Code + model khổng lồ trên máy bạn; 3 lợi ích
export const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(1);
  const cc = q("Claude Code"), kl = q("khổng lồ"), nt = q("ngay trên"), kp = q("Không phí"), kg = q("không giới hạn"), rk = q("rời khỏi");
  return (
    <>
      <Place x={300} y={1200} at={0}><FloorShadow w={420} dark={false} /></Place>
      <Place x={300} y={920} at={0} s={0.92}
        move={(t) => ({ x: track(t, [[kp - 6, 300], [kp + 6, 540]]), s: track(t, [[kp - 6, 0.92], [kp + 6, 1.0]]) })}>
        <Tower gpu={between(f, nt + 8, nt + 16, 0, 1)} ram={between(f, nt + 10, nt + 18, 0, 1)} />
      </Place>
      <Place x={790} y={760} at={2} out={kp - 6} s={0.78}>
        <Monitor title="Claude Code" badge="LOCAL" lines={[
          { at: cc, text: "$ claude" },
          { at: kl + 2, text: "  model: khổng lồ (local)", color: C.accentSoft },
          { at: nt + 10, text: "  ✓ chạy trên máy này" },
        ]} />
      </Place>
      <Place x={800} y={1110} at={4} out={kp - 6} s={0.85}><Keycap press={q("chạy", 0, -1)} /></Place>
      <Place x={540} y={880} at={kl} s={0.85} out={nt + 10}
        move={(t) => ({ x: track(t, [[nt, 540], [nt + 10, 300]]), s: track(t, [[nt, 0.85], [nt + 10, 0.12]]), y: track(t, [[kl, 740], [kl + 8, 880]]) })}>
        <Brick cols={6} rows={7} cell={50} />
      </Place>
      <Flash at={kl} />
      <Ring at={nt + 10} x={300} y={920} r={300} />
      <Place x={190} y={700} at={kp} s={0.62}><Coin text="0đ" sub="THUÊ BAO" /></Place>
      <Place x={890} y={700} at={kg} s={0.62}><Coin text="∞" sub="LƯỢT DÙNG" /></Place>
      <Place x={520} y={900} at={rk - 2}><CheckBadge at={rk} size={250} /></Place>
      <Ring at={rk + 4} x={520} y={900} r={460} />
      <Stars at={rk + 6} x={520} y={900} n={26} spread={460} />
      <Mascot keys={[{ at: 0, x: 240, y: 655 }, { at: q("chạy", 0, -1), x: 800, y: 1055 }, { at: kp + 4, x: 540, y: 625 }]} />
    </>
  );
};

// 2 · sáng · tên + bằng chứng: Strata, miễn phí, MIT, 65.000 sao
export const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const st = q("Strata,"), mp = q("miễn phí,"), mn = q("mã nguồn mở"), mit = q("MIT,"), vd = q("và đã có"), ss = q("65.000");
  return (
    <>
      <Place x={540} y={740} at={4} s={1.05}
        move={(t) => ({ y: track(t, [[vd, 740], [vd + 10, 650]]), s: track(t, [[vd, 1.05], [vd + 10, 0.8]]) })}>
        <NameCard name="STRATA" sub="AI KHỔNG LỒ · MÁY NHÀ" />
      </Place>
      <Ring at={st} x={540} y={740} r={420} />
      <Flash at={st} />
      <Stars at={st + 2} x={540} y={740} n={18} />
      <Place x={270} y={1110} at={mp - 2} out={vd} s={0.82}><Box label="0đ" open={mp + 4} /></Place>
      <Stars at={mp + 6} x={270} y={1060} n={14} spread={220} />
      <Place x={560} y={1150} at={mn} out={vd} s={1}><Pill text="MÃ NGUỒN MỞ" icon="code" tone="dark" size={26} /></Place>
      <Place x={830} y={1040} at={mit - 2} out={vd} s={0.85}><Coin text="MIT" sub="GIẤY PHÉP" /></Place>
      <Ring at={mit} x={830} y={1040} r={240} />
      <Place x={540} y={1060} at={vd + 2} s={1.05}><RepoCard name="Strata" desc="Chạy model AI khổng lồ trên máy cá nhân" stars={65000} starsAt={ss} /></Place>
      <Stars at={ss + 20} x={420} y={1130} n={24} spread={420} />
      <Mascot keys={[{ at: 6, x: 700, y: 630 }, { at: mp + 8, x: 270, y: 1010 }, { at: vd + 8, x: 780, y: 935 }]} />
    </>
  );
};

// 3 · tối · vấn đề: cần máy chủ hàng trăm GB, card bạn chỉ 12 GB
export const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(3);
  const sv = q("máy chủ"), hg = q("hàng trăm"), tk = q("trong khi"), mh = q("12 GB.");
  return (
    <>
      <Place x={300} y={860} at={0} s={0.8}
        move={(t) => ({
          y: track(t, [[sv, 860], [sv + 10, 650], [tk, 650], [tk + 12, 760], [mh, 760], [mh + 6, 880], [mh + 10, 840]]),
          x: track(t, [[tk, 300], [tk + 12, 540]]),
          s: track(t, [[sv, 0.8], [sv + 10, 0.36], [tk, 0.36], [tk + 12, 0.75]]),
          rot: mh <= t && t < mh + 16 ? Math.sin((t - mh) * 2.2) * 6 : 0,
        })}>
        <Brick cols={6} rows={7} cell={50} crack={between(f, mh + 4, mh + 12, 0, 1)} />
      </Place>
      <Place x={300} y={1000} at={sv} out={tk} s={1.0}><Server fill={between(f, hg, hg + 20, 0, 1)} /></Place>
      <Place x={790} y={820} at={hg - 4} out={tk} s={1.0}><Gauge dark value={between(f, hg, hg + 16, 0.05, 0.98)} unit="GB" label="HÀNG TRĂM GB" /></Place>
      <Place x={820} y={1150} at={0} out={tk} s={0.42}><Tower /></Place>
      <Place x={540} y={1170} at={tk + 2} s={1.3}><Gpu label="12 GB" glow={between(f, mh, mh + 8, 0, 1)} /></Place>
      <Ring at={mh} x={540} y={1170} r={360} />
      <Mascot keys={[{ at: 0, x: 820, y: 1030 }, { at: hg + 6, x: 790, y: 690 }, { at: tk + 12, x: 880, y: 1050 }]} />
    </>
  );
};

// 4 · sáng · bí quyết: 24.000 chuyên gia tí hon, mỗi từ chỉ cần 10
export const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(4);
  const ch = q("chia"), n24 = q("24.000"), mt = q("mỗi từ"), mn = q("10 người");
  const LIT = [33, 77, 112, 160, 205, 233, 301, 355, 398, 470];
  return (
    <>
      <Place x={540} y={900} at={0} out={ch + 14} s={0.85}>
        <Brick cols={6} rows={7} cell={50} crack={between(f, 2, q("model", 0, 4), 0, 1)} burst={between(f, ch, ch + 14, 0, 1)} />
      </Place>
      <Flash at={ch} />
      <Place x={540} y={930} at={n24 - 8}><Swarm at={n24 - 8} cols={30} rows={18} cell={26} lit={LIT} litAt={mn} /></Place>
      <Place x={790} y={630} at={n24}>
        <div style={{ ...cream(22), padding: "10px 22px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#fff", background: C.accent, borderRadius: 10, padding: "4px 10px" }}>TẤT CẢ</div>
          <Counter to={24000} at={n24} dur={20} size={56} suffix="+" />
        </div>
      </Place>
      <Place x={300} y={1260} at={mt} s={1.25}><Token text="một từ" /></Place>
      <Place x={680} y={1260} at={mn} s={1.15}><Pill text="10 CHUYÊN GIA" icon="cube" tone="light" size={26} /></Place>
      {LIT.map((k, i) => <Ring key={k} at={mn + i} x={540 - 390 + (k % 30) * 26 + 13} y={930 - 234 + Math.floor(k / 30) * 26 + 13} r={60} dur={14} />)}
      <Mascot keys={[{ at: 0, x: 220, y: 1180 }, { at: mt + 4, x: 120, y: 1290 }]} px={12} />
    </>
  );
};

// 5 · tối · cơ chế: GPU · RAM · CPU, càng dùng càng khôn
export const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(5);
  const hd = q("hay dùng"), cd = q("card đồ họa,"), ram = q("RAM,"), cpu = q("CPU"), ss = q("song song."), bc = q("Bạn càng"), cg = q("chuyên gia nào.");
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
      <FlyCubes at={q("phần còn lại")} x0={880} y0={760} x1={ramP.x} y1={ramP.y} n={12} dur={18} lift={220} />
      <Ring at={cd + 4} x={gpuP.x} y={gpuP.y} r={260} />
      <Ring at={cpu} x={at(140, 162).x} y={at(140, 162).y} r={220} />
      <Place x={870} y={880} at={ss - 4} out={bc} s={1}><Pill text="GPU" icon="gpu" tone="accent" size={30} /></Place>
      <Place x={870} y={990} at={ss} out={bc} s={1}><Pill text="CPU" icon="cpu" tone="accent" size={30} /></Place>
      <Place x={870} y={1100} at={ss + 4} out={bc} s={1}><Pill text="SONG SONG" icon="bolt" tone="light" size={22} /></Place>
      <Place x={850} y={860} at={bc} s={0.72}><Gauge dark value={between(f, bc + 4, cg + 10, 0.25, 0.92)} unit="ĐOÁN" label="ĐỘ KHỚP" readout={f >= cg ? "HỌC XONG" : "ĐANG HỌC"} /></Place>
      <FlyCubes at={bc + 6} x0={880} y0={600} x1={gpuP.x} y1={gpuP.y} n={14} dur={cg - bc} lift={120} size={24} />
      <Place x={850} y={1130} at={cg}><Pill text="ĐÚNG Ý BẠN" icon="check" tone="accent" size={24} /></Place>
      <Mascot keys={[{ at: 0, x: 880, y: 580 }, { at: ram + 20, x: 870, y: 845 }, { at: bc + 4, x: 960, y: 1230 }]} />
    </>
  );
};

// 6 · sáng · trợ thủ đoán trước, model lớn kiểm tra → gần gấp đôi
export const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(6);
  const dt = q("đoán trước"), kt = q("kiểm tra,"), nc = q("nên tốc"), nh = q("gấp đôi.");
  const words = ["Xin", "chào", "bạn", "nhé", "!"];
  const up = (t: number) => ({ y: track(t, [[nc, 0], [nc + 12, -420]]), s: track(t, [[nc, 1], [nc + 12, 0.72]]) });
  const lift = up(f);
  return (
    <>
      <Place x={540} y={720} at={0} out={nc} s={0.95}
        move={(t) => ({ y: 720 + track(t, [[kt, 0], [kt + 5, 170], [kt + 14, 170], [kt + 20, 0]]) })}>
        <div style={{ position: "relative" }}>
          <Brick cols={6} rows={3} cell={50} />
          <div style={{ position: "absolute", left: 0, right: 0, top: -50, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.accentDeep, letterSpacing: "0.12em" }}>MODEL LỚN</div>
        </div>
      </Place>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, translate: `0px ${lift.y}px`, scale: String(lift.s), transformOrigin: "540px 1080px" }}>
        <Place x={560} y={1120} at={0}><div style={{ width: 960, height: 26, borderRadius: 13, background: "linear-gradient(180deg,#3A2F2A,#1E1714)", boxShadow: "0 14px 30px rgba(0,0,0,0.25)" }} /></Place>
        {words.map((w, k) => {
          const appear = k === 0 ? 0 : dt + 4 + k * 5;
          const ok = k > 0 && f >= kt + 4 + k * 3;
          return <Place key={k} x={210 + k * 180} y={1050} at={appear} s={1.2}><Token text={w} state={k === 0 ? "solid" : ok ? "ok" : "guess"} /></Place>;
        })}
        {words.slice(1).map((_, k) => <Stars key={k} at={kt + 4 + (k + 1) * 3} x={210 + (k + 1) * 180} y={1050} n={6} spread={120} />)}
      </div>
      <Place x={540} y={960} at={nc + 4} s={1.3}><Gauge value={between(f, nh - 6, nh + 12, 0.3, 0.9)} unit="TỐC ĐỘ" readout={f >= nh ? "GẦN ×2" : "×1"} /></Place>
      <Place x={540} y={1270} at={nc + 8} s={1.15}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Meter label="KHÔNG" value={0.45} w={480} />
          <Meter label="CÓ TRỢ THỦ" value={between(f, nh, nh + 14, 0.45, 0.9)} w={480} hot />
        </div>
      </Place>
      <Stars at={nh + 6} x={540} y={940} n={24} spread={420} />
      <Mascot keys={[{ at: 0, x: 70, y: 1107 }, { at: nc + 6, x: 880, y: 830 }]} px={12} />
    </>
  );
};

// 7 · sáng · tương thích: Nvidia, AMD, Intel, Mac
export const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const P = [
    { n: "Nvidia", i: "gpu" as const, at: q("Nvidia,"), x: 300, y: 760 },
    { n: "AMD", i: "chip" as const, at: q("AMD,"), x: 780, y: 760 },
    { n: "Intel", i: "cpu" as const, at: q("Intel"), x: 300, y: 1050 },
    { n: "Mac", i: "laptop" as const, at: q("Mac."), x: 780, y: 1050 },
  ];
  return (
    <>
      {P.map((p) => <Place key={p.n} x={p.x} y={p.y} at={p.n === "Nvidia" ? 2 : p.at - 3} s={1.12}><Platform name={p.n} icon={p.i} ok={p.at + 4} /></Place>)}
      {P.map((p) => <Ring key={p.n} at={p.at} x={p.x} y={p.y} r={240} dur={16} />)}
      <Stars at={P[3].at + 6} x={780} y={1050} n={18} />
      <Mascot keys={P.map((p, k) => ({ at: k === 0 ? 0 : p.at, x: p.x - 60, y: p.y - 84 }))} />
    </>
  );
};

// 8 · tối · 3 bước: cài app, Strata Connect, chọn Claude Code
export const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(8);
  const ca = q("cài app,"), mo = q("mở"), ch = q("chọn"), la = q("là agent");
  return (
    <>
      <Place x={560} y={830} at={0} s={1.16} move={(t) => ({ x: track(t, [[la - 4, 560], [la + 8, 440]]), s: track(t, [[la - 4, 1.16], [la + 8, 0.95]]) })}>
        <Monitor title="strata connect" badge="LOCAL" lines={[
          { at: ca + 6, text: "$ cài app             ✓" },
          { at: mo, text: "$ strata connect" },
          { at: mo + 10, text: "  chọn agent:", color: "#A89A91" },
          { at: ch + 2, text: f >= ch + 10 ? "  ▶ Claude Code      ✓" : "  ▶ Claude Code", color: C.accentSoft },
          { at: la + 4, text: "  agent đang chạy (local)" },
        ]} />
      </Place>
      <Place x={200} y={1170} at={ca - 2} out={mo + 10} s={0.8}><Box label="APP" open={ca + 6} /></Place>
      <Stars at={ca + 8} x={200} y={1110} n={12} spread={220} />
      <Place x={760} y={1230} at={ch - 4} out={la} s={0.7}><Keycap label="ENTER ↵" press={ch + 6} accent /></Place>
      <Place x={870} y={1180} at={la} s={0.55}><Tower gpu={between(f, la + 4, la + 12, 0, 1)} ram={0.6} cpu={between(f, la + 4, la + 12, 0, 1)} /></Place>
      <Ring at={la + 4} x={870} y={1180} r={300} />
      <Place x={860} y={900} at={la + 8}><Pill text="CHẠY TẠI MÁY" icon="check" tone="accent" size={24} /></Place>
      <Mascot keys={[{ at: 0, x: 380, y: 562 }, { at: ca + 2, x: 200, y: 1078 }, { at: ch, x: 760, y: 1180 }, { at: la + 10, x: 300, y: 650 }]} />
    </>
  );
};

// 9 · tối · lưu ý: 12 GB chưa đủ, cần ≥ 64 GB RAM, máy yếu → model nhỏ
export const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(9);
  const cd = q("chưa đủ."), vm = q("Với model"), r64 = q("64 GB RAM"), cm = q("còn máy"), mn = q("model nhỏ.");
  return (
    <>
      <Place x={540} y={720} at={0} out={vm} s={0.9}><WarnSign size={230} /></Place>
      <Ring at={2} x={540} y={720} r={300} />
      <Place x={540} y={1060} at={q("card")} out={vm} s={1.15}>
        <div style={{ position: "relative" }}>
          <Gpu label="12 GB" />
          <Slash at={cd} w={620} h={200} />
        </div>
      </Place>
      {/* model khổng lồ + 4 thanh RAM */}
      <Place x={260} y={900} at={vm} out={cm} s={0.7}><Brick cols={6} rows={7} cell={50} /></Place>
      {[0, 1, 2, 3].map((k) => (
        <Place key={k} x={580 + k * 125} y={930} at={q("máy bạn") + k * 4} out={cm} s={0.9}><RamStick label="16 GB" glow={between(f, r64 + 10, r64 + 18, 0, 1)} /></Place>
      ))}
      <Place x={765} y={1180} at={r64 + 12} out={cm}><Pill text="= 64 GB RAM" icon="ram" tone="accent" size={28} /></Place>
      <Stars at={r64 + 14} x={765} y={930} n={16} />
      {/* máy yếu → model nhỏ */}
      <Place x={300} y={900} at={cm} s={0.6}><div style={{ opacity: 0.35 }}><Brick cols={6} rows={7} cell={50} /></div></Place>
      <Place x={300} y={900} at={cm + 4} s={0.6}><div style={{ position: "relative", width: 324, height: 374 }}><Slash at={cm + 8} w={324} h={374} /></div></Place>
      <Place x={760} y={960} at={q("nên chọn")} s={1}><Brick cols={3} rows={3} cell={50} /></Place>
      <Place x={760} y={1170} at={mn}><Pill text="MODEL NHỎ" icon="check" tone="accent" size={26} /></Place>
      <Ring at={mn} x={760} y={960} r={260} />
      <Place x={540} y={1260} at={cm + 6} s={0.85}><Pill text="MÁY YẾU" icon="laptop" tone="light" size={24} /></Place>
      <Mascot keys={[{ at: 0, x: 760, y: 900 }, { at: vm + 4, x: 260, y: 740 }, { at: mn + 4, x: 760, y: 850 }]} />
    </>
  );
};

// 10 · sáng · kêu gọi: bình luận số RAM, follow, chia sẻ
export const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(10);
  const bl = q("Bình luận"), fo = q("Follow"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={790} y={820} at={0} out={fo} s={1}><RamStick label="? GB" glow={0.5} /></Place>
      <Place x={400} y={1020} at={2} s={1.08}>
        <Phone comments={[
          { at: bl + 2, text: "16 GB" }, { at: bl + 10, text: "32 GB" }, { at: bl + 18, text: "64 GB", hot: true },
          { at: bl + 26, text: "8 GB thôi" }, { at: fo + 6, text: "128 GB", hot: true },
        ]} />
      </Place>
      <Place x={810} y={900} at={fo - 2} s={1.2}><Keycap label="FOLLOW" w={240} press={fo + 4} accent /></Place>
      <Ring at={fo + 4} x={810} y={890} r={280} />
      <Place x={800} y={1120} at={cs - 2} s={1.15}><Pill text="CHIA SẺ" icon="share" tone="light" size={28} /></Place>
      <Place x={780} y={700} at={cs + 2} s={0.8} move={() => ({ x: 780 + fly * fly * 0.8, y: 700 - fly * 9, rot: -10 - fly * 0.5, o: fly > 26 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={780} y={700} n={18} />
      <Mascot keys={[{ at: 0, x: 790, y: 600 }, { at: fo + 10, x: 810, y: 830 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
