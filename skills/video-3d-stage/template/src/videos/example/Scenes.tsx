import React from "react";
import { useCurrentFrame } from "remotion";
import { C, L, MONO, P, SANS, T } from "../../theme";
import { at, EASE_IO, go, mix, pop, track } from "../../lib";
import { Cursor, Detect, Toast, Window } from "../../components/Window";
import { CamKeys, Dust, Hologram, Podium, project, Sparks, Stage3D } from "../../three/Stage3D";
import { BrainEngine, BUG, Crane, Glove, MarbleRun, Mascot, OrbitTiles, PageStorm, runCount, TileDef } from "../../three/Props";

// ───────── Icon của 3 món ─────────
const S = { width: "100%", height: "100%", fill: "none", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const IconBrain = <svg viewBox="0 0 24 24" {...S} stroke="#20C9B8"><path d="M12 4v16M12 6a3 3 0 0 0-5.500 1A3 3 0 0 0 5 12a3 3 0 0 0 2 5 3 3 0 0 0 5 1M12 6a3 3 0 0 1 5.500 1A3 3 0 0 1 19 12a3 3 0 0 1-2 5 3 3 0 0 1-5 1" /></svg>;
export const IconHand = <svg viewBox="0 0 24 24" {...S} stroke="#F26A21"><path d="M8 13V5a1.500 1.500 0 0 1 3 0v6M11 11V9.500a1.500 1.500 0 0 1 3 0V11M14 11v-.5a1.500 1.500 0 0 1 3 0V12M17 12a1.500 1.500 0 0 1 3 0v2c0 4-2.500 7-6.500 7-3 0-4.500-1-6-3.500L5 14.500c-1-1.700 1-3 2.200-1.700L8 13.700" /></svg>;
export const IconEye = <svg viewBox="0 0 24 24" {...S} stroke="#3E8BFF"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" /><circle cx="12" cy="12" r="3" /></svg>;
const Dot: React.FC = () => <div style={{ width: 22, height: 22, borderRadius: 7, background: P.hero }} />;

const TILES: TileDef[] = [["#fff", "#E24B3B", "M"], ["#1877F2", "#fff", "f"], ["#fff", "#111", "N"], ["#0B8F5A", "#fff", "S"], ["#111", "#fff", "T"], ["#fff", "#2F49E8", "31"], ["#F26A21", "#fff", "@"], ["#6B4BFF", "#fff", "#"], ["#fff", "#0B8F5A", "$"], ["#E5344A", "#fff", "▶"], ["#fff", "#6B4BFF", "✦"], ["#16A6E0", "#fff", "Z"]].map(([bg, ink, label]) => ({ bg, ink, label }));

// ───────── 1. HOOK: cho xem thành quả trước ─────────
export const hookLand = 8;
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const hands = at(0, "tự viết bài,"), apps = at(0, "và tự sửa"), broke = at(1, "Bạn chỉ");
  const land = go(f, 0, hookLand, (t) => t * t);
  const g = Math.max(0, f - broke);
  const wreck = { position: [-g * 0.13, Math.max(-0.95, g * 0.1 - g * g * 0.012), g * 0.03] as [number, number, number], rotation: [0, 0, Math.min(1.5, g * 0.12)] as [number, number, number] };
  const glove = (s: 1 | -1) => <group position={[s * 1.5, 1.05 + Math.sin(f / 8 + s) * 0.05, 0.35]} rotation={[0, 0, -s * 0.16]} scale={1.02}><Glove side={s} /></group>;
  return (
    <Window mode="dark" title="Cửa hàng AI" icon={<Dot />}>
      <Stage3D shakes={[hookLand, broke]} cam={[
        [0, [2.3, 2.3, 5.2, 0, 2.35, 0]], [9, [2.0, 2.5, 5.6, 0, 2.2, 0]], [26, [1.2, 2.7, 8.8, 0, 1.55, 0]],
        [hands, [-0.6, 2.4, 9.0, 0, 1.55, 0]], [apps + 10, [0, 2.4, 9.8, 0, 1.6, 0]], [broke, [0, 2.4, 9.8, 0, 1.6, 0]], [broke + 14, [0, 2.2, 8.9, 0, 1.5, 0]],
      ]}>
        <Podium pulseAt={hookLand} />
        <Dust at={hookLand} /><Sparks at={hookLand} from={[0, 1.7, 0.4]} n={36} />
        <Mascot hits={[hookLand, broke + 2]} blinks={[40, 78, broke + 10]} turn={track(f, [[0, [-0.25]], [40, [0.15]], [90, [0]]])[0]} armLift={f >= hands ? pop(f, hands) * 0.5 : 0}>
          <group position={[0, (1 - land) * 1.15, 0]}>
            {g === 0 ? <BrainEngine power={0.9} /> : <Hologram amount={1}><BrainEngine /></Hologram>}
          </group>
        </Mascot>
        {g > 0 && <group position={[0, 1.62, 0]}><group {...wreck}><BrainEngine /></group></group>}
        {f >= hands && [1, -1].map((s) => (
          <group key={s} scale={pop(f, hands + (s === 1 ? 2 : 0))}>
            {g === 0 ? glove(s as 1) : <><Hologram amount={1}>{glove(s as 1)}</Hologram><group position={[s * g * 0.05, Math.max(-1.0, -0.014 * g * g), g * 0.03]} rotation={[-Math.min(1.2, g * 0.1), 0, 0]}>{glove(s as 1)}</group></>}
          </group>
        ))}
        {f >= hands && <><Sparks at={hands + 2} from={[-1.3, 1, 0.4]} n={14} color="#fff" speed={0.7} /><Sparks at={hands + 4} from={[1.3, 1, 0.4]} n={14} color="#fff" speed={0.7} /></>}
        <PageStorm from={-4} until={apps - 8} to={[0, 2.9, 0.1]} every={4} />
        <OrbitTiles tiles={TILES} from={apps - 3} fallAt={broke} ghost center={[0, 1.95, 0]} />
      </Stage3D>
      {f >= at(1, "cần lắp") && <div style={{ position: "absolute", inset: 0, background: "#08080A", opacity: 0.55 * go(f, at(1, "cần lắp"), 8) }} />}
    </Window>
  );
};

// ───────── 2. LẮP MÓN 1: cần cẩu hạ xuống ─────────
export const craneLand = () => at(2, "Bộ Não.") + 2;
export const Install1: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Để trả lời") - 5, L0 = craneLand();
  const [y, sway] = track(f, [[a, [2.6, 0.35]], [a + 20, [0.62, -0.16]], [L0 - 7, [0.55, 0.05]], [L0, [0, 0]]]);
  const up = f > L0 + 6 ? Math.pow(f - L0 - 6, 1.7) * 0.03 : 0;
  return (
    <Window mode="dark" title="Cửa hàng AI" icon={<Dot />}>
      <Stage3D shakes={[L0]} cam={[[a, [0, 2.7, 10.2, 0, 2.15, 0]], [L0 + 30, [0, 2.6, 9.7, 0, 2.05, 0]]]}>
        <Podium pulseAt={L0} /><Dust at={L0} n={20} /><Sparks at={L0} from={[0, 1.7, 0.4]} />
        <Mascot hits={[L0]} blinks={[a + 14, L0 + 12]}>
          {f >= L0 && <BrainEngine power={0} />}
        </Mascot>
        <group position={[0, 5.2, 0]} rotation={[0, 0, f < L0 ? sway * 0.22 * Math.cos(f / 5) : 0]}>
          <group position={[0, -5.2 + 1.62 + y + up, 0]}>
            {f < L0 && <BrainEngine power={0} />}
            <group position={[0, 1.95, 0]}><Crane /></group>
          </group>
        </group>
      </Stage3D>
    </Window>
  );
};

// ───────── 3. MÓN 1 HOẠT ĐỘNG: cận cảnh góc thấp → toàn cảnh ─────────
export const Demo1: React.FC = () => {
  const f = useCurrentFrame(), a = at(2, "Nó đọc") - 5, w = at(2, "rồi đáp") - 3;
  const power = f < a + 8 ? 0.1 : 0.75 + 0.7 * Math.exp(-(f - a - 8) / 9);
  return (
    <Window mode="dark" title="Cửa hàng AI" icon={<Dot />}>
      <Stage3D shakes={[a + 8]} cam={[
        [a, [-2.8, 1.75, 5.2, 0.1, 2.15, 0]], [w, [2.4, 2.0, 5.5, -0.05, 2.15, 0]],
        [w, [0.5, 2.6, 9.2, 0, 1.9, 0]], [w + 60, [-0.5, 2.5, 8.7, 0, 1.9, 0]],
      ]}>
        <Podium /><Mascot blinks={[a + 30, w + 26]} happy={f > w + 34}><BrainEngine power={power} /></Mascot>
        <PageStorm from={w - 10} until={w + 70} to={[0, 2.9, 0.1]} every={3} />
      </Stage3D>
      {f >= w && <LiveBar from={w} />}
    </Window>
  );
};
const LiveBar: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(), rows = ["Còn size M không shop?", "Phí ship về Huế?", "Đổi hàng trong mấy ngày?", "Có xuất hoá đơn không?"];
  return (
    <div style={{ position: "absolute", left: 82, right: 82, bottom: 34, height: 68, borderRadius: 14, background: "rgba(12,12,14,.93)", border: "2px solid #2B2B30", display: "flex", alignItems: "center", padding: "0 26px", fontFamily: MONO, fontWeight: 500, fontSize: 25, color: "#E8E8EA", opacity: go(f, from, 6), boxSizing: "border-box" }}>
      <div style={{ width: 13, height: 13, borderRadius: 7, background: C.bad, opacity: f % 20 < 12 ? 1 : 0.3, marginRight: 14 }} /><b style={{ marginRight: 16 }}>LIVE</b>
      <span style={{ flex: 1, whiteSpace: "nowrap" }}>{rows[Math.floor(Math.max(0, f - from) / 13) % rows.length]}</span>
      <span style={{ color: "#8A8A90" }}>{`0:0${Math.floor((f - from) / 30) % 10}.${String(Math.floor(((f - from) % 30) * 3.3)).padStart(2, "0")}`}</span>
    </div>
  );
};

// ───────── 4. LẮP MÓN 2: găng tay bật vào hai bên ─────────
export const Install2: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Để viết") - 5, h = at(3, "Đôi Tay.");
  const zoom = go(f, h + 24, 14, (t) => t * t);
  return (
    <Window mode="dark" title="Cửa hàng AI" icon={<Dot />}>
      <Stage3D shakes={[h + 2, h + 7]} cam={[[a, [0, 2.4, 9.2, 0, 1.75, 0]], [h, [0, 2.3, 8.6, 0, 1.65, 0]], [h + 40, [0, 2.2, 8.3, 0, 1.6, 0]]]}>
        <Podium pulseAt={h + 2} />
        <Mascot hits={[h + 2]} blinks={[a + 16, h + 16]} turn={track(f, [[a, [1.1]], [h - 2, [0]]])[0]} armLift={0.15}><BrainEngine power={0} /></Mascot>
        {([[-1, h], [1, h + 5]] as const).map(([s, t]) => f >= t && (
          <group key={s} position={[s * mix(3.6, 1.5, go(f, t, 5)), 1.0 + (s === 1 ? zoom * 0.5 : 0), 0.35 + (s === 1 ? zoom * 3.6 : 0)]} rotation={[0, 0, -s * mix(1.45, 0.12, go(f, h + 14, 8))]} scale={1.02}><Glove side={s} /></group>
        ))}
        <Sparks at={h + 3} from={[-1.2, 1, 0.4]} color="#fff" /><Sparks at={h + 8} from={[1.2, 1, 0.4]} color="#fff" />
      </Stage3D>
    </Window>
  );
};

// ───────── 5. MÓN 2 HOẠT ĐỘNG (nền sáng, giao diện 2D) ─────────
const POST = "Bộ sưu tập thu vừa về!\nChất len mềm, mặc đi làm\nhay đi chơi đều xinh.";
export const Demo2: React.FC = () => {
  const f = useCurrentFrame(), a = at(3, "Nó tự gõ,") - 5, fan = at(3, "tự chọn màu"), cal = at(3, "rồi lên lịch");
  const n = Math.floor(Math.max(0, f - a - 3) * 2.6), blur = go(f, fan - 2, 6) * (1 - go(f, cal - 2, 5));
  const cards: [string, string, React.ReactNode][] = [[P.hero, P.hero, null], ["#17181B", "#17181B", null], ["#FFFFFF", "logo.svg", <div key="l" style={{ width: 84, height: 84, borderRadius: 26, background: P.hero }} />], ["#F4F4F0", "Inter", <span key="a" style={{ fontSize: 76, fontWeight: 700 }}>Aa</span>], [P.gear, P.gear, null]];
  const cur = track(f, [[a, [700, 560]], [a + 12, [560, 250]], [fan, [470, 500]], [cal, [600, 420]], [cal + 14, [640, 500]]]);
  const day = go(f, cal, 7);
  return (
    <>
      <Window mode="light" url="cuahangcuaban.vn/bai-moi">
        <div style={{ position: "absolute", inset: 0, filter: `blur(${blur * 7}px)`, scale: String(1 - blur * 0.06), padding: 48, boxSizing: "border-box", fontFamily: SANS, color: "#141416" }}>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-1.2px" }}>Tạo bài viết</div>
          <div style={{ marginTop: 28, height: 236, borderRadius: 16, border: `3px solid ${f < fan ? T.light.selLine : "#DDDDD8"}`, padding: "22px 26px", fontSize: 36, lineHeight: 1.45, whiteSpace: "pre-wrap", fontWeight: 500, boxSizing: "border-box" }}>{POST.slice(0, n)}{n < POST.length && f % 10 < 6 ? "|" : ""}</div>
          <div style={{ display: "flex", gap: 20, marginTop: 28 }}>{["#F7D9C4", "#D9E3D0", "#D5DAEE"].map((k, i) => <div key={k} style={{ flex: 1, height: 250, borderRadius: 16, background: `linear-gradient(160deg, ${k}, #fff)`, border: "2px solid #E8E8E3", scale: String(0.9 + 0.1 * pop(f, a + 10 + i * 5)), opacity: go(f, a + 10 + i * 5, 5), display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 96, height: 120, borderRadius: "30px 30px 12px 12px", background: ["#E39A6F", "#8FAE7B", "#7E8CCB"][i] }} /></div>)}</div>
        </div>
        {day > 0 && (
          <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: day, padding: 48, boxSizing: "border-box", fontFamily: SANS }}>
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-1.2px", color: "#141416", marginBottom: 26 }}>Lịch đăng tuần này</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>{["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d, i) => { const k = pop(f, cal + 5 + i * 3); return (
              <div key={d} style={{ height: 250, borderRadius: 16, border: "2px solid #E6E6E0", padding: 16, boxSizing: "border-box", fontSize: 26, fontWeight: 600, color: "#8B8C86" }}>{d}<div style={{ marginTop: 14, height: 160, borderRadius: 12, background: [P.hero, P.accentLight, "#17181B"][i % 3], scale: String(Math.max(0, k)) }} /></div>); })}</div>
          </div>
        )}
        <Toast at={cal + 26} tone="ok" y={700}>Đã lên lịch 7 bài</Toast>
        <Cursor x={cur[0]} y={cur[1]} press={f >= a + 12 && f < a + 15} hand={f >= fan} />
      </Window>
      {/* quạt thẻ màu: vượt ra NGOÀI cửa sổ để tạo chiều sâu */}
      {f >= fan - 2 && f < cal + 8 && cards.map(([bg, label, body], i) => {
        const up = pop(f, fan - 2, 15), open = pop(f, fan + 5, 12), away = go(f, cal - 3, 9, (t) => t * t);
        const order = [0, 4, 1, 3, 2].indexOf(i);
        return <div key={i} style={{ position: "absolute", left: 540 - 95, top: 730 + (1 - up) * 900 + away * 900, width: 190, height: 590, borderRadius: 22, background: "#fff", transformOrigin: "50% 94%", rotate: `${(i - 2) * 21 * open}deg`, zIndex: order, boxShadow: "0 18px 50px rgba(0,0,0,.28)", overflow: "hidden", fontFamily: MONO, fontWeight: 700, fontSize: 23, color: "#17181B" }}>
          <div style={{ height: 420, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS }}>{body}</div>
          <div style={{ padding: "20px 0", textAlign: "center" }}>{label}</div>
          <div style={{ position: "absolute", left: 85, bottom: 24, width: 20, height: 20, borderRadius: 10, border: "2px solid #C9C9C4" }} />
        </div>;
      })}
    </>
  );
};

// ───────── 6. NHỊP NGHỈ: khung cửa sổ tự vẽ quanh chữ lớn ─────────
export const DrawFrame: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame(), { x, y, w, h, r } = L.win, len = 2 * (w + h);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }} fill="none" stroke={P.accent} strokeWidth={3}>
      <rect x={x} y={y} width={w} height={h} rx={r} strokeDasharray={len} strokeDashoffset={len * (1 - go(f, from, 24, EASE_IO))} />
      <path d={`M${x} ${y + L.bar}h${w}`} strokeDasharray={w} strokeDashoffset={w * (1 - go(f, from + 10, 16, EASE_IO))} />
      {["#FF5F57", "#FEBC2E", "#28C840"].map((k, i) => <circle key={k} cx={x + 32 + i * 27} cy={y + 29} r={8 * pop(f, from + 6 + i * 3)} fill={k} stroke="none" />)}
    </svg>
  );
};

// ───────── 7. LẮP MÓN 3 + HOẠT ĐỘNG: phễu bán hàng thành đường bi ─────────
export const runStart = () => at(4, "lắp Mắt") - 4;
export const runFix = () => at(4, "và tự vá") + 2;
export const Funnel: React.FC = () => {
  const f = useCurrentFrame(), a = runStart(), bug = at(4, "Nó tìm"), lost = at(4, "chỉ đúng"), fix = runFix();
  const { lost: nl, paid } = runCount(f, a, fix);
  const cam: CamKeys = [
    [a, [0, 2.1, 9.6, 0, 2.15, 0]], [bug - 6, [0, 2.1, 9.4, 0, 2.15, 0]], [bug + 6, [0.1, 1.2, 4.2, -0.1, 1.05, 0]], [lost - 5, [0.1, 1.2, 4.0, -0.05, 1.05, 0]],
    [lost + 7, [0, 1.3, 6.4, -0.3, 1.25, 0]], [fix - 12, [0, 1.3, 6.2, -0.2, 1.2, 0]], [fix, [0.1, 1.1, 5.0, 0, 1.0, 0]], [fix + 12, [0, 1.2, 5.4, -0.2, 1.0, 0]], [fix + 36, [0, 2.0, 9.4, 0, 2.1, 0]],
  ];
  const q = project(cam, f, BUG, 34);
  return (
    <Window mode="dark" url="website-cua-ban.vn" bounceAt={a}>
      <Stage3D floor={false} env={0.3} fov={34} tint={0.25} cam={cam} shakes={[fix]}>
        <MarbleRun from={a} fixAt={fix} steps={["Trang chủ", "Sản phẩm", "Giỏ hàng", "Thanh toán"]} goal="Đã mua" patch="ĐÃ VÁ" />
      </Stage3D>
      <Detect at={bug + 9} until={lost - 4} x={q.x - 0.46 * q.k} y={q.y - 0.34 * q.k} w={0.96 * q.k} h={0.66 * q.k} label="tìm thấy lỗi" />
      <Toast at={lost + 6} until={fix + 2} tone="bad" x={30} y={30}>{`${nl + 7} khách bỏ đi`}</Toast>
      <Toast at={fix + 33} tone="ok" x={30} y={30}>{`${paid} đơn đã trả`}</Toast>
    </Window>
  );
};

// ───────── 8. KÊU GỌI: dạy bằng hình đúng thao tác cần làm ─────────
export const CTA: React.FC<{ name: string; tagline: string; word: string }> = ({ name, tagline, word }) => {
  const f = useCurrentFrame(), a = at(5, "Bình luận") - 4, t0 = at(5, "“LẮP”"), send = t0 + 22;
  const card: React.CSSProperties = { position: "absolute", left: 88, width: 904, background: "#fff", borderRadius: 24, boxShadow: "0 20px 60px rgba(60,60,40,.12)", border: "2px solid #E6E6E0", boxSizing: "border-box", fontFamily: SANS, color: "#0B0B0C" };
  const followed = f >= a + 20, sheet = pop(f, t0 - 4, 15), typed = word.slice(0, Math.floor(Math.max(0, f - t0 - 4) / 4)), dm = pop(f, send + 22, 14);
  const cur = track(f, [[a, [900, 1000]], [a + 18, [560, 720]], [t0 + 2, [600, 1500]], [send - 3, [900, 1500]]]);
  const avatar = (s: number) => <div style={{ width: s, height: s, borderRadius: s, background: "#111", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><div style={{ width: s * 0.5, height: s * 0.42, borderRadius: s * 0.1, background: P.hero }} /></div>;
  return (
    <>
      {f >= send + 22 && (
        <div style={{ ...card, top: mix(330, 440, dm), padding: "24px 30px", display: "flex", gap: 22, opacity: Math.min(1, dm), zIndex: 2 }}>
          {avatar(76)}<div style={{ flex: 1 }}><div style={{ fontSize: 28, fontWeight: 700 }}>{name}</div><div style={{ fontSize: 26, fontWeight: 500, marginTop: 4 }}>Hướng dẫn cài cả ba món đây nhé</div>
            <div style={{ display: "flex", gap: 12, marginTop: 14, alignItems: "center" }}>{[IconBrain, IconHand, IconEye].map((k, i) => <div key={i} style={{ width: 50, height: 50, borderRadius: 13, background: "#111", padding: 10, boxSizing: "border-box" }}>{k}</div>)}<div style={{ padding: "8px 18px", borderRadius: 10, background: T.light.selBg, color: T.light.selLine, fontWeight: 600, fontSize: 23 }}>huong-dan.pdf</div></div></div>
          <span style={{ fontSize: 22, color: "#8B8C86" }}>vừa xong</span>
        </div>
      )}
      <div style={{ ...card, top: 660, padding: 36 }}>
        <div style={{ display: "flex", gap: 26, alignItems: "center" }}>{avatar(118)}<div><div style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-0.8px" }}>{name}</div><div style={{ fontSize: 27, color: "#77787A", marginTop: 6 }}>{tagline}</div></div></div>
        <div style={{ marginTop: 30, height: 78, borderRadius: 14, background: followed ? T.light.bg : T.light.selLine, color: followed ? "#0B0B0C" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 600, scale: f >= a + 18 && f < a + 22 ? "0.97" : "1" }}>{followed ? "Đang theo dõi ✓" : "Theo dõi"}</div>
      </div>
      {f >= t0 - 4 && (
        <div style={{ ...card, top: 990 + (1 - sheet) * 200, height: 600, opacity: Math.min(1, sheet), padding: "26px 36px" }}>
          <div style={{ width: 60, height: 6, borderRadius: 3, background: "#DADAD4", margin: "0 auto 16px" }} /><div style={{ textAlign: "center", fontSize: 28, fontWeight: 700 }}>Bình luận</div>
          {[0, 1].map((i) => <div key={i} style={{ display: "flex", gap: 20, marginTop: 28 }}><div style={{ width: 56, height: 56, borderRadius: 28, background: "#E9E9E3" }} /><div>{[150, 380 - i * 90].map((w) => <div key={w} style={{ width: w, height: 14, borderRadius: 7, background: "#E9E9E3", marginTop: 12 }} />)}</div></div>)}
          {f >= send && <div style={{ display: "flex", gap: 20, marginTop: 28, opacity: go(f, send, 5) }}><div style={{ width: 56, height: 56, borderRadius: 28, background: "#DADAD4" }} /><div><div style={{ fontSize: 22, color: "#8B8C86", marginBottom: 6 }}>bạn · vừa xong</div><span style={{ background: "#0B0B0C", color: "#fff", padding: "6px 18px", borderRadius: 9, fontWeight: 700, fontSize: 27 }}>{word}</span></div></div>}
          {f >= send + 12 && <div style={{ display: "flex", gap: 14, marginTop: 16, marginLeft: 76, alignItems: "center", opacity: go(f, send + 12, 5) }}>{avatar(44)}<div style={{ fontSize: 25, fontWeight: 500 }}><b>{name}</b> Đã gửi, bạn xem tin nhắn nhé</div></div>}
          <div style={{ position: "absolute", left: 36, right: 36, bottom: 28, height: 70, borderRadius: 35, background: T.light.bg, display: "flex", alignItems: "center", padding: "0 28px", fontSize: 27, fontWeight: typed && f < send ? 700 : 500, color: typed && f < send ? "#0B0B0C" : "#8B8C86" }}>{f < send && typed ? typed : "Thêm bình luận…"}<div style={{ position: "absolute", right: 10, width: 50, height: 50, borderRadius: 25, background: T.light.selLine, opacity: typed && f < send ? 1 : 0.45, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>↑</div></div>
        </div>
      )}
      {f < send + 10 && <Cursor x={cur[0]} y={cur[1]} hand press={(f >= a + 18 && f < a + 21) || (f >= send - 2 && f < send + 2)} />}
    </>
  );
};
