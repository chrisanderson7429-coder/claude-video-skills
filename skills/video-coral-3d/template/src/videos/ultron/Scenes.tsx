import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Brick, CheckBadge, clay, Coin, cream, Flash, FlyCubes, Gauge, Keycap, metal, Monitor, Phone, Pill, Place, Plane, Platform, Ring, Server, Stars, Tower, WarnSign } from "../../components/clay/Clay";
import { Mouse } from "../../components/clay/Devices";
import { CheckRow } from "../../components/clay/Docs";
import { Icon, IconName } from "../../components/clay/Icon";
import { AnswerCard, AskDialog, FilmFrame, FrameClip, KeyCard, LocalBox, MailCard, SayBubble, ToggleRow, VoiceOrb } from "../../components/clay/Voice";
import { WebShot } from "../../components/clay/Web";
import { C, SANS } from "../../theme";

/*
 * Ảnh trong public/ultron lấy từ README của repo (Apache 2.0): orb/banner, hud (giao diện), pilot/ và android/ (tách từ bản quay thật).
 * Lời đọc không nhắc số sao nên không hiện ảnh trang GitHub. Vùng an toàn: y≈560–1360.
 */
const ORB = "ultron/orb.png";
// Thời lượng (ms) từng khung của assets/pilot-demo.gif trong README (bản quay thật chế độ Pilot)
const PILOT_MS = [440, 270, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 380, 330, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 880, 270];

// 0 · tối · cảnh trong phim: nói một câu, trợ lý tự mở máy, đọc thư, nhắc lịch
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const nc = q("nói một câu"), A: [string, IconName, number, number][] = [["MỞ MÁY", "laptop", q("mở máy,"), 220], ["ĐỌC THƯ", "mail", q("đọc thư,"), 540], ["NHẮC LỊCH", "bell", q("nhắc lịch"), 860]];
  return (
    <>
      <Place x={540} y={880} at={-20} s={1.04}>
        <FilmFrame>
          <div style={{ position: "absolute", left: 70, bottom: 40, opacity: 0.95 }}><Icon name="user" size={290} color="#E8A08C" fill="#4A1A14" stroke={0.5} /></div>
          <div style={{ position: "absolute", right: 60, top: 100 }}><VoiceOrb src={ORB} size={320} talk={between(f, nc, nc + 8, 0.2, 1)} /></div>
        </FilmFrame>
      </Place>
      <Place x={330} y={715} at={nc} s={0.85}><SayBubble text="Mở máy đi" at={nc} /></Place>
      {A.map(([t, i, at, x]) => <Place key={t} x={x} y={1265} at={at} s={1.1}><Pill text={t} icon={i} tone="accent" size={28} /></Place>)}
      <Mascot keys={[{ at: -20, x: 850, y: 590 }]} />
    </>
  );
};

// 1 · sáng · ngay trên máy của bạn: gọi tên, trả lời, mở ứng dụng; miễn phí + mã nguồn mở
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const gt = q("gọi tên"), tl = q("trả lời"), bm = q("bảo mở"), nm = q("là nó mở,"), pm = q("mà phần mềm"), mn = q("mã nguồn");
  return (
    <>
      <Place x={540} y={870} at={1} out={pm} s={1.3}><Monitor title="máy tính của bạn" badge="ULTRON" /></Place>
      <Place x={540} y={810} at={5} out={pm} s={1}><VoiceOrb src={ORB} size={270} /></Place>
      <Place x={300} y={1130} at={gt} out={bm - 2} s={0.95}><SayBubble text="Ultron ơi!" at={gt} /></Place>
      <Place x={760} y={1265} at={tl} out={bm - 2} s={0.95}><div style={{ ...cream(40), padding: "26px 40px", fontFamily: SANS, fontWeight: 800, fontSize: 42, whiteSpace: "nowrap", color: "#2A211D" }}>Tôi nghe đây</div></Place>
      <Place x={330} y={1130} at={bm} out={pm} s={0.95}><SayBubble text="Mở ứng dụng nhạc" at={bm} /></Place>
      <Place x={760} y={1275} at={nm - 2} out={pm} s={0.95}><Platform name="Đã mở" icon="laptop" ok={nm + 4} /></Place>
      <Place x={300} y={920} at={pm + 3} s={1.3}><Coin text="0đ" sub="MIỄN PHÍ" d={300} /></Place>
      <Place x={780} y={920} at={mn - 4} s={1.3}><Coin text="</>" sub="MÃ NGUỒN MỞ" d={300} /></Place>
      <Stars at={mn + 4} x={540} y={920} n={26} spread={460} />
      <Mascot keys={[{ at: 0, x: 840, y: 566 }, { at: pm + 14, x: 300, y: 728 }, { at: mn + 10, x: 780, y: 728 }]} />
    </>
  );
};

// 2 · tối · tên Open Ultron, phát triển tiếp từ OpenJarvis (Stanford)
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const ou = q("Open Ultron,"), pt = q("được phát triển"), oj = q("OpenJarvis,"), sf = q("phòng nghiên cứu");
  const card = (t: string, s: string, hot: boolean) => (
    <div style={{ width: 440, height: 230, ...(hot ? clay(C.accent, 40) : metal(40)), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 62, letterSpacing: "-0.03em", color: "#fff", whiteSpace: "nowrap" }}>{t}</div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 32, color: hot ? "#FFE9E1" : "#C9BCB3" }}>{s}</div>
    </div>
  );
  return (
    <>
      <Place x={540} y={900} at={1} s={1} move={(t) => ({ y: track(t, [[pt - 6, 900], [pt + 8, 745]]), s: track(t, [[pt - 6, 1], [pt + 8, 0.86]]) })}><Img src={staticFile("ultron/banner.jpg")} style={{ display: "block", width: 980, height: 306, borderRadius: 40, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }} /></Place>
      <Ring at={ou} x={540} y={900} r={480} color="#E5484D" />
      <Place x={270} y={1060} at={oj - 6} s={1}>{card("OpenJarvis", "nền tảng gốc", false)}</Place>
      <FlyCubes at={oj + 4} x0={270} y0={1060} x1={810} y1={1060} n={12} dur={20} lift={130} />
      <Place x={810} y={1060} at={oj + 14} s={1}>{card("Open Ultron", "phát triển tiếp", true)}</Place>
      <Place x={400} y={1275} at={sf} s={1.05}><Pill text="PHÒNG NGHIÊN CỨU Ở STANFORD" icon="layers" tone="light" size={28} /></Place>
      <Mascot keys={[{ at: 0, x: 820, y: 748 }, { at: pt + 8, x: 860, y: 614 }, { at: oj + 24, x: 810, y: 945 }]} />
    </>
  );
};

// 3 · sáng · cách dùng: nói Ultron rồi hỏi (4 ví dụ)
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(3);
  const u = q("nói Ultron"), C4: { say: string; at: number; i: IconName; t: string; v: string }[] = [
    { say: "Thời tiết sao?", at: q("thời tiết,"), i: "sun", t: "THỜI TIẾT", v: "Nắng, 28°" }, { say: "Họp mấy giờ?", at: q("hỏi cuộc họp"), i: "calendar", t: "HỌP ĐẦU TIÊN", v: "9 giờ sáng" },
    { say: "Nhắc gọi mẹ nhé", at: q("nhờ nhắc"), i: "bell", t: "NHẮC LÚC 7 GIỜ", v: "Gọi cho mẹ" }, { say: "Màn hình có gì?", at: q("hay hỏi"), i: "laptop", t: "TRÊN MÀN HÌNH", v: "Bảng tính" },
  ];
  return (
    <>
      <Place x={540} y={880} at={1} s={1} move={(t) => ({ x: track(t, [[C4[0].at - 8, 540], [C4[0].at + 4, 190]]), y: track(t, [[C4[0].at - 8, 880], [C4[0].at + 4, 705]]), s: track(t, [[C4[0].at - 8, 1], [C4[0].at + 4, 0.5]]) })}><VoiceOrb src={ORB} size={460} talk={f >= u ? 1 : 0.3} /></Place>
      <Place x={540} y={1240} at={u} out={C4[0].at - 6} s={1.15}><SayBubble text="Ultron…" at={u} /></Place>
      {C4.map((c, k) => <React.Fragment key={k}>
        <Place x={650} y={705} at={c.at} out={C4[k + 1]?.at} s={1}><SayBubble text={c.say} at={c.at} w={660} /></Place>
        <Place x={285 + (k % 2) * 510} y={945 + Math.floor(k / 2) * 240} at={c.at + 10} s={1.04}><AnswerCard icon={c.i} title={c.t} value={c.v} /></Place>
      </React.Fragment>)}
      <Mascot keys={[{ at: 0, x: 860, y: 1300 }, { at: C4[0].at + 14, x: 900, y: 648 }]} />
    </>
  );
};

// 4 · sáng · Gmail + lịch: đọc thư, soạn nháp, không tự gửi
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const gm = q("Gmail"), li = q("lịch Google,"), dt = q("đọc được"), sn = q("soạn nháp"), kg = q("nhưng không");
  return (
    <>
      <Place x={290} y={640} at={1} s={1.05}><Platform name="Gmail" icon="mail" ok={gm + 4} /></Place>
      <Place x={780} y={640} at={5} s={1.05}><Platform name="Lịch" icon="calendar" ok={li + 4} /></Place>
      <Place x={540} y={1040} at={10} s={1.03}><MailCard read={dt} draft={sn} lock={kg + 6} /></Place>
      <Ring at={kg + 6} x={230} y={1280} r={240} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 540, y: 732 }]} />
    </>
  );
};

// 5 · tối · chế độ Pilot: bật, nói việc, con trỏ đỏ tự bấm (bản quay thật)
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const cp = q("chế độ Pilot."), bl = q("bật lên,"), nv = q("nói việc"), ct = q("con trỏ"), tb = q("tự bấm,");
  return (
    <>
      <Place x={540} y={850} at={1} out={nv - 4} s={1.1}><ToggleRow icon="mouse" text="Chế độ Pilot" on={bl} /></Place>
      <Ring at={cp} x={540} y={850} r={420} />
      <Flash at={bl} color={C.accent} />
      <Place x={540} y={1100} at={bl + 8} out={nv - 4} s={1.1}><Pill text="ĐÃ BẬT" icon="check" tone="accent" size={36} /></Place>
      <Place x={540} y={935} at={nv - 2} s={1}>
        <div style={{ ...metal(38), padding: 16, border: "3px solid #E5484D" }}><FrameClip dir="ultron/pilot" n={79} ms={PILOT_MS} from={nv + 8} speed={1.3} w={730} h={640} /></div>
      </Place>
      <Place x={540} y={1322} at={nv + 4} out={ct - 4} s={0.85}><SayBubble text="Cộng 12 với 30" at={nv + 4} /></Place>
      <Place x={300} y={1322} at={ct} s={1.05}><Pill text="CON TRỎ ĐỎ RIÊNG" icon="mouse" tone="accent" size={28} /></Place>
      <Place x={770} y={1322} at={tb} s={1.05}><Pill text="TỰ BẤM" icon="check" tone="light" size={28} /></Place>
      <Mascot keys={[{ at: 0, x: 780, y: 766 }, { at: nv + 8, x: 840, y: 599 }]} />
    </>
  );
};

// 6 · sáng · hỏi lại trước việc quan trọng; dừng bằng Esc hai lần hoặc di chuột
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const ACT: [string, IconName, number][] = [["ĐĂNG", "share", q("đăng bài,")], ["GỬI", "mail", q("gửi,")], ["MUA", "cart", q("mua")], ["XÓA", "trash", q("xóa")]];
  const hl = q("nó sẽ hỏi"), md = q("Muốn dừng"), es = q("Esc"), hai = q("hai lần"), dc = q("di chuột.");
  return (
    <>
      {ACT.map(([t, i, at], k) => <Place key={t} x={0} y={0} at={k === 0 ? 2 : at} out={md} move={(f) => ({ x: track(f, [[hl - 8, 290 + (k % 2) * 500], [hl + 4, 160 + k * 253]]), y: track(f, [[hl - 8, 820 + Math.floor(k / 2) * 260], [hl + 4, 612]]), s: track(f, [[hl - 8, 2], [hl + 4, 1]]) })}><Pill text={t} icon={i} tone={k % 2 ? "light" : "accent"} size={30} /></Place>)}
      <Place x={540} y={1010} at={hl - 2} out={md} s={1.08}><AskDialog title="Bạn có chắc không?" yes={hl + 18} /></Place>
      <Ring at={hl} x={540} y={1010} r={460} />
      <Place x={270} y={850} at={md} s={1.6}><Keycap label="ESC" w={230} press={es + 2} /></Place>
      <Place x={760} y={850} at={md + 5} s={1.6}><Keycap label="ESC" w={230} press={hai} accent /></Place>
      <Ring at={hai + 2} x={760} y={850} r={300} />
      <Place x={300} y={1160} at={dc - 4} s={0.8} move={(t) => ({ x: 300 + (t > dc ? Math.sin((t - dc) * 0.55) * 90 : 0) })}><Mouse /></Place>
      <Place x={750} y={1170} at={dc + 6} s={1.2}><Pill text="DỪNG NGAY" icon="check" tone="accent" size={36} /></Place>
      <Mascot keys={[{ at: 0, x: 290, y: 764 }, { at: hl + 6, x: 880, y: 783 }, { at: md + 8, x: 270, y: 756 }, { at: hai + 4, x: 760, y: 756 }]} />
    </>
  );
};

// 7 · tối · riêng tư: nhận từ gọi và chuyển giọng → chữ ngay trên máy
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(7);
  const tg = q("từ gọi"), cg = q("chuyển giọng"), nm = q("ngay trên");
  return (
    <>
      <Place x={540} y={960} at={1} s={1}>
        <LocalBox lock={nm} h={660}>
          <div style={{ position: "absolute", left: 40, top: 110, width: 846, display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ ...cream(36), height: 210, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: between(f, tg - 6, tg + 2, 0.3, 1) }}>
              <Icon name="mic" size={100} color={C.accent} /><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 60, letterSpacing: "-0.03em", color: "#1A1614" }}>Nghe “Ultron”</div>
            </div>
            <div style={{ ...cream(36), height: 230, display: "flex", alignItems: "center", gap: 26, padding: "0 36px", opacity: between(f, cg - 6, cg + 2, 0.3, 1) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, height: 130 }}>{Array.from({ length: 11 }, (_, k) => <div key={k} style={{ width: 13, borderRadius: 7, background: C.accent, height: 24 + 100 * Math.abs(Math.sin(f / 4 + k * 0.9)) }} />)}</div>
              <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 80, color: "#9A8F87" }}>→</div>
              <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 56, letterSpacing: "-0.03em", color: "#1A1614" }}>{"“mở nhạc đi”".slice(0, Math.max(0, Math.floor((f - cg - 8) * 0.6)))}</div>
            </div>
          </div>
        </LocalBox>
      </Place>
      <Stars at={nm + 4} x={940} y={650} n={18} />
      <Mascot keys={[{ at: 0, x: 300, y: 632 }]} />
    </>
  );
};

// 8 · sáng · chạy không cần mạng qua Ollama, chậm hơn một chút
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(8);
  const km = q("không cần mạng"), mh = q("mô hình"), ol = q("Ollama,"), ch = q("chậm hơn");
  return (
    <>
      <Place x={290} y={940} at={1} s={1.08}><Tower gpu={between(f, mh + 18, mh + 26, 0, 1)} ram={between(f, mh + 20, mh + 28, 0, 1)} gpuLabel="AI" /></Place>
      <Place x={790} y={730} at={km} s={1.1}><div style={{ width: 340, height: 260, ...metal(54), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}><Icon name="wifioff" size={140} color={C.accentSoft} /><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 36, color: "#fff" }}>Không cần mạng</div></div></Place>
      <Place x={290} y={940} at={mh - 14} out={mh + 20} s={0.8} z={3} move={(t) => ({ x: track(t, [[mh + 4, 560], [mh + 18, 290]]), s: track(t, [[mh + 4, 0.8], [mh + 18, 0.15]]) })}><Brick cols={5} rows={5} cell={50} /></Place>
      <Place x={290} y={1300} at={ol} s={1.15}><Pill text="OLLAMA" icon="cube" tone="accent" size={32} /></Place>
      <Place x={790} y={1120} at={ch - 16} s={1.08}><Gauge value={track(f, [[ch - 14, 0.8], [ch + 10, 0.38]])} unit="TỐC ĐỘ" readout={f >= ch ? "CHẬM HƠN" : undefined} /></Place>
      <Mascot keys={[{ at: 0, x: 230, y: 648 }, { at: km + 8, x: 790, y: 588 }]} />
    </>
  );
};

// 9 · tối · muốn nhanh: key miễn phí NVIDIA, nội dung câu hỏi gửi lên máy chủ
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(9);
  const nh = q("muốn nhanh,"), ke = q("key miễn phí"), ld = q("lúc đó"), nd = q("nội dung"), gl = q("gửi lên");
  return (
    <>
      <Place x={540} y={760} at={1} out={ld} s={1.2}><Gauge dark value={track(f, [[0, 0.35], [nh, 0.35], [nh + 12, 0.95]])} unit="TỐC ĐỘ" readout={f >= nh + 4 ? "NHANH" : undefined} /></Place>
      <Place x={540} y={1120} at={ke - 6} out={ld} s={1.1}><KeyCard brand="NVIDIA" note="Key miễn phí" /></Place>
      <Place x={270} y={920} at={ld} s={0.95}><Tower gpuLabel="BẠN" /></Place>
      <Place x={810} y={920} at={ld + 6} s={1}><Server label="NVIDIA" fill={between(f, gl, gl + 24, 0, 1)} /></Place>
      {[0, 1, 2].map((k) => <FlyCubes key={k} at={nd + k * 18} x0={330} y0={860} x1={790} y1={860} n={9} dur={20} lift={190} />)}
      <Place x={540} y={1300} at={gl} s={1.1}><Pill text="CÂU HỎI ĐƯỢC GỬI ĐI" icon="cloud" tone="accent" size={32} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 606 }, { at: ld + 10, x: 220, y: 664 }]} />
    </>
  );
};

// 10 · sáng · cài đặt: Windows 10/11, micro, uv, Node.js, tải repo
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const R: [string, IconName, number][] = [["Windows 10 hoặc 11", "laptop", q("10 hoặc")], ["Micro", "mic", q("micro,")], ["Công cụ uv", "bolt", q("uv")], ["Node.js", "code", q("Node.js,")]];
  const tr = q("rồi tải");
  return (
    <>
      {R.map(([t, i, at], k) => <Place key={t} x={540} y={670 + k * 145} at={2 + k * 4} s={1.02}><CheckRow text={t} icon={i} ok={at + 4} /></Place>)}
      <Place x={540} y={1280} at={tr} s={1}><div style={{ ...metal(28), padding: "28px 36px", display: "flex", alignItems: "center", gap: 22 }}><Icon name="download" size={52} color={C.accent} /><div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 38, color: "#fff", whiteSpace: "nowrap" }}>git clone …/OpenUltron</div></div></Place>
      <Ring at={tr + 4} x={540} y={1280} r={360} />
      <Mascot keys={[{ at: 0, x: 850, y: 606 }]} />
    </>
  );
};

// 11 · sáng · nhờ Claude Code cài giúp; Claude Code là dịch vụ trả phí
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  const kr = q("không rành"), cc = q("Claude Code"), lu = q("lưu ý"), tp = q("trả phí.");
  return (
    <>
      <Place x={540} y={850} at={1} s={1.3}><Monitor title="Claude Code" badge="CÀI GIÚP" lines={[{ at: cc - 6, text: "> cài Open Ultron giúp mình" }, { at: cc + 14, text: "  ✓ uv" }, { at: cc + 22, text: "  ✓ Node.js" }, { at: cc + 30, text: "  ✓ Open Ultron" }]} /></Place>
      <Place x={300} y={1260} at={kr} s={1.05}><Pill text="KHÔNG RÀNH DÒNG LỆNH?" icon="terminal" tone="light" size={26} /></Place>
      <Place x={800} y={1230} at={lu} s={0.85}><Coin text="$" sub="TRẢ PHÍ" d={260} /></Place>
      <Ring at={tp} x={800} y={1230} r={260} />
      <Mascot keys={[{ at: 0, x: 850, y: 546 }]} />
    </>
  );
};

// 12 · tối · có bản thử nghiệm cho Android (bản quay thật)
const S13: React.FC<SceneProps> = () => {
  const q = cues(12);
  const tn = q("bản thử"), an = q("Android.");
  return (
    <>
      <Place x={300} y={850} at={1} s={1}><WebShot src="ultron/hud.jpg" w={540} ratio={0.588} tag="MÁY TÍNH" /></Place>
      <Place x={800} y={955} at={8} s={1}><div style={{ ...metal(58), padding: 14, border: `3px solid ${C.accent}` }}><FrameClip dir="ultron/android" n={59} start={12} from={14} speed={1.35} w={344} h={731} r={46} /></div></Place>
      <Place x={300} y={1130} at={tn} s={1.1}><Pill text="BẢN THỬ NGHIỆM" icon="search" tone="light" size={30} /></Place>
      <Place x={300} y={1265} at={an} s={1.15}><Pill text="ANDROID" icon="phone" tone="accent" size={36} /></Place>
      <Mascot keys={[{ at: 0, x: 300, y: 670 }]} />
    </>
  );
};

// 13 · tối · lưu ý: điều khiển máy + đọc thư → đọc kỹ phần bảo mật trước khi cấp quyền
const S14: React.FC<SceneProps> = () => {
  const q = cues(13);
  const dk = q("điều khiển"), dt = q("đọc thư"), dy = q("nên hãy"), bm = q("phần bảo mật"), cq = q("cấp quyền.");
  return (
    <>
      <Place x={540} y={710} at={1} out={dy} s={1}><WarnSign size={250} /></Place>
      <Place x={540} y={960} at={5} out={dy} s={1.05}><ToggleRow icon="mouse" text="Điều khiển máy" on={dk + 6} /></Place>
      <Place x={540} y={1140} at={10} out={dy} s={1.05}><ToggleRow icon="mail" text="Đọc thư của bạn" on={dt + 6} /></Place>
      <Place x={540} y={880} at={dy} s={1.3}><CheckBadge at={bm} size={330} /></Place>
      <Place x={540} y={1160} at={bm - 4} s={1.2}><Pill text="ĐỌC KỸ PHẦN BẢO MẬT" icon="shield" tone="light" size={34} /></Place>
      <Place x={540} y={1295} at={cq - 4} s={1.1}><Pill text="RỒI MỚI CẤP QUYỀN" icon="key" tone="accent" size={32} /></Place>
      <Ring at={bm} x={540} y={880} r={420} />
      <Mascot keys={[{ at: 0, x: 780, y: 690 }, { at: dk + 6, x: 700, y: 882 }, { at: bm + 6, x: 800, y: 1115 }]} />
    </>
  );
};

// 14 · sáng · kêu gọi: lưu, follow, bình luận việc muốn giao, chia sẻ
const S15: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(14);
  const lu = q("Lưu video"), fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={390} y={1000} at={1} s={1.08}>
        <Phone comments={[{ at: lu + 4, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: bl + 4, text: "Đọc thư sáng", hot: true }, { at: bl + 16, text: "Nhắc uống nước" }, { at: bl + 28, text: "Mở nhạc!", hot: true }, { at: cs, text: "Gửi bạn mình" }]} />
      </Place>
      <Place x={810} y={760} at={2} s={1.15}><Keycap label="LƯU" w={240} press={lu + 4} /></Place>
      <Place x={810} y={960} at={fo - 4} s={1.15}><Keycap label="FOLLOW" w={240} press={fo + 4} accent /></Place>
      <Ring at={fo + 4} x={810} y={950} r={260} />
      <Place x={810} y={1150} at={cs - 2} s={1.15}><Pill text="CHIA SẺ" icon="share" tone="light" size={28} /></Place>
      <Place x={800} y={1060} at={cs + 2} s={0.8} move={() => ({ x: 800 + fly * fly * 0.7, y: 1060 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={800} y={1060} n={18} />
      <Mascot keys={[{ at: 0, x: 810, y: 692 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];
