import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../../theme";
import { between, popIn, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import {
  Box, Bubble, CheckBadge, Coin, Counter, cream, clay, Flash, FlyCubes, Keycap, Monitor, Phone, Pill, Place, Plane, Platform, Ring, Slash, Stars,
} from "../../components/clay/Clay";
import { BrowserShot, LogoTile, Timeline } from "../../components/clay/Media";

// Ảnh chụp trang GitHub remotion-dev/skills (chế độ tối, 2560×2000) và logo chính thức của Remotion.
const REPO = { src: "remotionskills/repo.png", url: "github.com/remotion-dev/skills", imgW: 2560, imgH: 2000 };
const LOGO = "remotionskills/remotion-logo.png";
// Các vùng trên ảnh chụp (toạ độ pixel ảnh gốc)
const AREA = {
  top: { x: 30, y: 300, w: 1400 },
  title: { x: 60, y: 1230, w: 1400 },
  stars: { x: 1480, y: 300, w: 1080 },
  langs: { x: 1600, y: 1300, w: 960 },
  cmd: { x: 60, y: 1560, w: 1820 },
};

// 0 · tối · nỗi đau: AI viết code nhanh nhưng video lệch nhịp, lệch tiếng, sửa mãi
export const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const vc = q("viết code"), dl = q("đến lúc"), ln = q("lệch nhịp,"), lt = q("lệch tiếng,"), sh = q("sửa hoài");
  return (
    <>
      <Place x={230} y={760} at={0} out={dl} s={0.85}><LogoTile src={LOGO} tone="dark" label="Remotion" /></Place>
      <Place x={690} y={720} at={2} out={dl} s={1.15}><Bubble text="Dựng video giúp mình!" side="right" /></Place>
      <Place x={600} y={1110} at={vc - 4} out={dl} s={1.0}>
        <Monitor title="Video.tsx" badge="AI" lines={[
          { at: vc, text: "export const Video = () => {" },
          { at: vc + 6, text: "  const f = useCurrentFrame();" },
          { at: vc + 12, text: "  return <Title />;  // ?" },
        ]} />
      </Place>
      <Place x={760} y={860} at={q("rất nhanh,")} out={dl} s={1.1}><Pill text="RẤT NHANH" icon="bolt" tone="accent" size={24} /></Place>
      <Place x={540} y={900} at={dl + 2} s={1.05}>
        <Timeline animOff={track(f, [[ln - 2, 0], [ln + 6, 46]])} subOff={track(f, [[lt - 2, 0], [lt + 6, -52]])} />
      </Place>
      <Ring at={ln} x={540} y={940} r={300} color="#E5484D" />
      <Ring at={lt} x={540} y={1030} r={300} color="#E5484D" />
      <Place x={540} y={1210} at={sh - 2} s={1}>
        <div style={{ ...cream(20), display: "flex", alignItems: "center", gap: 14, padding: "10px 22px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#fff", background: C.accent, borderRadius: 10, padding: "4px 10px" }}>LẦN SỬA</div>
          <Counter from={1} to={12} at={sh} dur={22} size={56} />
        </div>
      </Place>
      <Mascot keys={[{ at: 0, x: 230, y: 615 }, { at: vc + 2, x: 690, y: 670 }, { at: dl + 8, x: 860, y: 735 }]} />
    </>
  );
};

// 1 · tối · vấn đề gốc: AI chưa được dạy cách làm việc với Remotion
export const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const cd = q("chưa được dạy"), rm = q("Remotion.");
  return (
    <>
      <Place x={260} y={880} at={2} s={0.9}>
        <div style={{ width: 240, height: 240, ...clay(C.accent, 60), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 90, color: "#fff" }}>AI</div>
        </div>
      </Place>
      <Place x={820} y={880} at={rm - 4} s={0.75}><LogoTile src={LOGO} tone="dark" label="Remotion" /></Place>
      <Place x={540} y={880} at={cd} s={1}>
        <div style={{ position: "relative", width: 260, height: 30 }}>
          <div style={{ position: "absolute", left: 0, top: 12, width: 260, height: 6, background: "repeating-linear-gradient(90deg, #C9BCB3 0 16px, transparent 16px 28px)" }} />
          <div style={{ position: "absolute", left: 80, top: -50, width: 100, height: 130 }}><Slash at={cd + 4} w={100} h={130} /></div>
        </div>
      </Place>
      <Place x={540} y={1180} at={cd + 4}><Pill text="CHƯA ĐƯỢC DẠY" icon="warn" tone="accent" size={28} /></Place>
      <Mascot keys={[{ at: 0, x: 260, y: 755 }, { at: cd + 10, x: 540, y: 1135 }]} />
    </>
  );
};

// 2 · sáng · giải pháp: đội ngũ Remotion làm bộ skill → Remotion Agent Skills (logo + ảnh chụp repo)
export const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const dn = q("đội ngũ Remotion"), bs = q("bộ skill"), dl = q("đó là"), ra = q("Remotion Agent Skills.");
  return (
    <>
      <Place x={540} y={820} at={dn - 6} out={dl} s={1.1}><LogoTile src={LOGO} size={260} label="đội ngũ Remotion" /></Place>
      <Ring at={dn} x={540} y={800} r={380} />
      <Flash at={dn} />
      <Place x={540} y={1170} at={bs - 2} out={dl} s={0.75}><Box label="SKILLS" open={bs + 4} /></Place>
      <Stars at={bs + 6} x={540} y={1110} n={16} />
      <Place x={540} y={930} at={dl} s={1}>
        <BrowserShot {...REPO} focus={[{ at: dl, ...AREA.top }, { at: ra + 6, ...AREA.title }]} marks={[{ from: ra + 10, x: 110, y: 1320, w: 740, h: 110 }]} />
      </Place>
      <Mascot keys={[{ at: 0, x: 540, y: 660 }, { at: dl + 8, x: 860, y: 625 }]} />
    </>
  );
};

// 3 · sáng · bộ kỹ năng chuẩn cho AI coding agent, gần 10.000 sao
export const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const gh = q("GitHub"), ss = q("10.000");
  return (
    <>
      <Place x={540} y={930} at={0} s={1}>
        <BrowserShot {...REPO} focus={[{ at: 0, ...AREA.top }, { at: gh, ...AREA.stars }]}
          marks={[{ from: gh + 6, x: 2270, y: 365, w: 240, h: 80 }, { from: ss, x: 1940, y: 828, w: 260, h: 64 }]} />
      </Place>
      <Place x={540} y={1300} at={q("coding agent,") - 4} s={1}><Pill text="CHUẨN CHO AI CODING AGENT" icon="check" tone="accent" size={22} /></Place>
      <Stars at={ss + 4} x={800} y={760} n={22} />
      <Mascot keys={[{ at: 0, x: 860, y: 625 }, { at: ss + 8, x: 300, y: 625 }]} />
    </>
  );
};

// 4 · tối · TypeScript + JavaScript, hợp React và Node.js
export const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const ts = q("TypeScript"), js = q("JavaScript,"), re = q("React"), no = q("Node.js.");
  return (
    <>
      <Place x={540} y={830} at={0} s={0.92}>
        <BrowserShot {...REPO} h={520} focus={[{ at: 0, ...AREA.langs }]} marks={[{ from: ts, x: 1940, y: 1500, w: 580, h: 170 }]} />
      </Place>
      <Place x={180} y={1190} at={ts} s={0.7}><Coin text="TS" sub="75,5%" /></Place>
      <Place x={400} y={1190} at={js} s={0.7}><Coin text="JS" sub="24,5%" /></Place>
      <Place x={700} y={1200} at={re} s={0.85}><Pill text="React" icon="code" tone="light" size={26} /></Place>
      <Place x={900} y={1200} at={no} s={0.85}><Pill text="Node.js" icon="terminal" tone="light" size={26} /></Place>
      <Mascot keys={[{ at: 0, x: 860, y: 570 }, { at: no + 6, x: 900, y: 1150 }]} />
    </>
  );
};

// 5 · sáng · một lệnh cài → Claude Code, Cursor, Codex nắm quy chuẩn
export const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const ml = q("một lệnh"), cc = q("Claude Code,"), cu = q("Cursor"), cx = q("Codex"), qc = q("quy chuẩn");
  const A = [
    { n: "Claude Code", i: "terminal" as const, at: cc, x: 540, y: 960 },
    { n: "Cursor", i: "code" as const, at: cu, x: 300, y: 1200 },
    { n: "Codex", i: "spark" as const, at: cx, x: 780, y: 1200 },
  ];
  return (
    <>
      <Place x={540} y={700} at={2} s={0.95}>
        <Monitor title="terminal" badge="1 LỆNH" lines={[{ at: ml, text: "$ npx skills add remotion-dev/skills" }, { at: ml + 30, text: "  ✓ đã cài bộ skill", color: C.accentSoft }]} />
      </Place>
      {A.map((a) => <Place key={a.n} x={a.x} y={a.y} at={a.at - 3} s={0.9}><Platform name={a.n} icon={a.i} ok={qc + (a.n === "Cursor" ? 3 : a.n === "Codex" ? 6 : 0)} /></Place>)}
      {A.map((a) => <FlyCubes key={a.n} at={a.at} x0={540} y0={720} x1={a.x} y1={a.y} n={6} dur={10} />)}
      <Place x={160} y={940} at={qc - 4} s={0.42}><LogoTile src={LOGO} tone="dark" /></Place>
      <Stars at={qc + 6} x={540} y={1080} n={20} spread={420} />
      <Mascot keys={[{ at: 0, x: 300, y: 485 }, { at: cc + 6, x: 640, y: 875 }, { at: qc + 8, x: 160, y: 860 }]} />
    </>
  );
};

// 6 · tối · dự án đã có Remotion → npx remotion skills add (khoanh vùng trên ảnh chụp README)
export const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const ch = q("chạy"), np = q("npx");
  return (
    <>
      <Place x={540} y={830} at={0} s={1}>
        <BrowserShot {...REPO} h={480} focus={[{ at: 0, ...AREA.cmd }]} marks={[{ from: np, x: 120, y: 1745, w: 1700, h: 115 }]} />
      </Place>
      <Place x={420} y={1230} at={ch - 2} s={1}>
        <div style={{ ...clay("#2A211D", 18), padding: "18px 26px", fontFamily: MONO, fontWeight: 700, fontSize: 30, color: "#fff" }}>$ npx remotion skills add</div>
      </Place>
      <Place x={890} y={1230} at={np + 6} s={0.6}><Keycap press={np + 22} /></Place>
      <Ring at={np + 22} x={890} y={1230} r={220} />
      <Mascot keys={[{ at: 0, x: 860, y: 580 }, { at: np + 10, x: 890, y: 1180 }]} />
    </>
  );
};

// 7 · sáng · 14 skill chuyên biệt (tên thật trong README)
const SKILLS = ["best-practices", "create", "markup", "studio", "render", "maps", "elements", "captions", "saas", "interactivity", "docs", "license", "upgrade", "multimedia"];
export const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(7);
  const n14 = q("14"), kt = q("khởi tạo"), mk = q("markup"), pd = q("phụ đề,"), bd = q("bản đồ,"), xv = q("xuất video.");
  const HOT: Record<string, number> = { create: kt, markup: mk, captions: pd, maps: bd, render: xv };
  return (
    <>
      {SKILLS.map((s, k) => {
        const x = 280 + (k % 2) * 520, y = 600 + Math.floor(k / 2) * 104;
        const hot = HOT[s] !== undefined && f >= HOT[s];
        const p = hot ? popIn(f, HOT[s], 10) : 0;
        return (
          <Place key={s} x={x} y={y} at={n14 - 6 + k * 2} s={1 + p * 0.08}>
            <div style={{ width: 480, padding: "14px 20px", ...(hot ? clay(C.accent, 18) : cream(18)), fontFamily: MONO, fontWeight: 700, fontSize: 28, color: hot ? "#fff" : "#2A211D", whiteSpace: "nowrap" }}>/remotion-{s}</div>
          </Place>
        );
      })}
      {Object.entries(HOT).map(([s, at]) => {
        const k = SKILLS.indexOf(s);
        return <Ring key={s} at={at} x={280 + (k % 2) * 520} y={600 + Math.floor(k / 2) * 104} r={200} dur={14} />;
      })}
      <Mascot keys={[{ at: 0, x: 280, y: 520 }, { at: kt + 4, x: 800, y: 545 }, { at: pd + 4, x: 800, y: 857 }, { at: xv + 4, x: 280, y: 857 }]} px={11} />
    </>
  );
};

// 8 · tối · kết quả: code sạch, mượt từng khung hình, âm thanh đồng bộ ngay lần đầu
export const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(8);
  const cs = q("code sạch"), mu = q("mượt"), db = q("đồng bộ"), ld = q("lần chạy");
  return (
    <>
      <Place x={540} y={880} at={0} s={1.05}><Timeline animOff={track(f, [[mu - 4, 40], [mu + 8, 0]])} subOff={track(f, [[db - 4, -46], [db + 8, 0]])} synced={f >= db + 8} /></Place>
      <Place x={220} y={1210} at={cs}><Pill text="CODE SẠCH" icon="code" tone="accent" size={24} /></Place>
      <Place x={540} y={1210} at={mu}><Pill text="MƯỢT" icon="bolt" tone="accent" size={24} /></Place>
      <Place x={850} y={1210} at={db}><Pill text="ĐỒNG BỘ" icon="check" tone="accent" size={24} /></Place>
      <Place x={880} y={640} at={ld - 2} s={0.45}><CheckBadge at={ld} /></Place>
      <Ring at={ld + 2} x={880} y={640} r={260} color="#4CC38A" />
      <Stars at={ld + 6} x={540} y={880} n={22} spread={440} />
      <Mascot keys={[{ at: 0, x: 220, y: 705 }, { at: db + 4, x: 850, y: 1165 }]} />
    </>
  );
};

// 9 · sáng · thử ngay: biến AI thành công cụ dựng video thực thụ
export const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(9);
  const tn = q("thử ngay"), bi = q("biến"), tt = q("thực thụ.");
  const join = between(f, bi, bi + 14, 0, 1);
  return (
    <>
      <Place x={290 + 130 * join} y={880} at={2} s={1.1}>
        <div style={{ width: 240, height: 240, ...clay(C.accent, 60), display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 90, color: "#fff" }}>AI</div>
        </div>
      </Place>
      <Place x={790 - 130 * join} y={880} at={4} s={0.95}><LogoTile src={LOGO} tone="dark" /></Place>
      <Flash at={bi + 14} />
      <Ring at={bi + 14} x={540} y={860} r={440} />
      <Place x={540} y={1150} at={tt - 2} s={1}><Pill text="CÔNG CỤ DỰNG VIDEO" icon="spark" tone="accent" size={28} /></Place>
      <Place x={540} y={620} at={tn} out={bi + 10} s={0.8}><Keycap label="THỬ NGAY" w={280} press={tn + 6} accent /></Place>
      <Stars at={tt + 4} x={540} y={1100} n={22} spread={420} />
      <Mascot keys={[{ at: 0, x: 540, y: 1250 }, { at: tt + 6, x: 540, y: 1105 }]} />
    </>
  );
};

// 10 · sáng · kêu gọi: công cụ nào, follow, chia sẻ
export const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(10);
  const bl = q("Bình luận"), fo = q("Follow"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={810} y={820} at={0} out={fo} s={0.62}><LogoTile src={LOGO} tone="dark" /></Place>
      <Place x={400} y={1020} at={2} s={1.08}>
        <Phone comments={[
          { at: bl + 2, text: "Remotion" }, { at: bl + 10, text: "CapCut" }, { at: bl + 18, text: "After Effects", hot: true },
          { at: bl + 26, text: "Premiere" }, { at: fo + 6, text: "Remotion + AI", hot: true },
        ]} />
      </Place>
      <Place x={810} y={900} at={fo - 2} s={1.2}><Keycap label="FOLLOW" w={240} press={fo + 4} accent /></Place>
      <Ring at={fo + 4} x={810} y={890} r={280} />
      <Place x={800} y={1120} at={cs - 2} s={1.15}><Pill text="CHIA SẺ" icon="share" tone="light" size={28} /></Place>
      <Place x={780} y={700} at={cs + 2} s={0.8} move={() => ({ x: 780 + fly * fly * 0.8, y: 700 - fly * 9, rot: -10 - fly * 0.5, o: fly > 26 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={780} y={700} n={18} />
      <Mascot keys={[{ at: 0, x: 810, y: 680 }, { at: fo + 10, x: 810, y: 830 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
