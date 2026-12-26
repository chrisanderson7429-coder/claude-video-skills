import React from "react";
import { useCurrentFrame } from "remotion";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { CheckBadge, clay, Flash, FlyCubes, Gauge, Gpu, Keycap, Phone, Pill, Place, Plane, Ring, Slash, Stars, WarnSign } from "../../components/clay/Clay";
import { Gamepad } from "../../components/clay/Devices";
import { CheckRow } from "../../components/clay/Docs";
import { AppCutaway, BrandTile, CargoFile, CodeEditor, Cursor, DockDemo, FpsRing, NoteApp, PieceKind, Slab, TradeApp, UiPiece, VirtualTable, Win } from "../../components/clay/App";
import { LogoTile } from "../../components/clay/Media";
import { C, SANS } from "../../theme";

/*
 * Logo: GPUI Kit từ repo (website/public), Rust / Apple / Windows / Linux / WebAssembly từ simple-icons (CC0).
 * Lời đọc không nhắc số sao nên không hiện ảnh trang GitHub. Vùng an toàn: y≈560–1360.
 */

// 0 · tối · app ghi chú nhỏ ngốn RAM, bấm vào thì khựng
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const ng = q("nó ngốn"), mb = q("MB"), bv = q("bấm vào"), kh = q("khựng");
  return (
    <>
      <Place x={540} y={800} at={-20} s={1.12} move={() => ({ x: 540 + (f > kh && f < kh + 14 ? Math.sin(f * 2.2) * 10 : 0) })}><NoteApp freeze={bv + 6} /></Place>
      <Place x={290} y={1205} at={ng - 4} s={1.15}><Gauge dark value={track(f, [[ng, 0.12], [mb + 4, 0.93]])} unit="BỘ NHỚ" readout={f >= mb ? "MẤY TRĂM MB" : undefined} /></Place>
      <Place x={0} y={0} at={bv - 10} z={3} move={(t) => ({ x: track(t, [[bv - 10, 900], [bv + 4, 640]]), y: track(t, [[bv - 10, 1080], [bv + 4, 830]]) })}><Cursor size={100} /></Place>
      <Ring at={bv + 4} x={610} y={800} r={200} />
      <Place x={780} y={1205} at={kh} s={1.3}><Pill text="KHỰNG!" icon="warn" tone="accent" size={40} /></Place>
      <Mascot keys={[{ at: -20, x: 820, y: 566 }]} />
    </>
  );
};

// 1 · sáng · mở vỏ app ra: bên trong là nguyên một trình duyệt
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const bt = q("bên trong"), nm = q("nguyên một");
  return (
    <>
      <Place x={540} y={920} at={1} s={1.04}><AppCutaway open={bt + 4} /></Place>
      <Flash at={bt + 4} />
      <Ring at={nm} x={540} y={960} r={480} />
      <Mascot keys={[{ at: 0, x: 820, y: 612 }]} />
    </>
  );
};

// 2 · tối · viết bằng Rust thì nhẹ, nhưng phải tự làm từng mảnh
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const ru = q("Rust"), nh = q("nhẹ"), lk = q("lại kẹt"), P: [PieceKind, string, number, number][] = [["button", "Cái nút", q("cái nút"), 195], ["table", "Cái bảng", q("cái bảng"), 540], ["editor", "Khung soạn", q("khung soạn"), 885]];
  return (
    <>
      <Place x={540} y={860} at={1} s={1.5} move={(t) => ({ x: track(t, [[lk - 4, 540], [lk + 8, 330]]), y: track(t, [[lk - 4, 860], [lk + 8, 730]]), s: track(t, [[lk - 4, 1.5], [lk + 8, 1.05]]) })}><LogoTile src="gpuikit/rust.svg" size={270} /></Place>
      <Ring at={ru} x={540} y={860} r={380} />
      <Place x={540} y={1180} at={nh - 4} out={lk - 2} s={1.3}><Pill text="NHẸ" icon="check" tone="light" size={42} /></Place>
      <Place x={735} y={730} at={lk} s={1.25}><Pill text="TỰ LÀM HẾT" icon="warn" tone="accent" size={38} /></Place>
      {P.map(([k, l, at, x], i) => <Place key={k} x={x} y={1090} at={at - 3} s={0.78} rot={(i - 1) * 2}><UiPiece kind={k} label={l} wire /></Place>)}
      <Mascot keys={[{ at: 0, x: 540, y: 658 }, { at: lk + 8, x: 330, y: 588 }]} />
    </>
  );
};

// 3 · sáng · GPUI Kit giải đúng chỗ kẹt: logo thật, ba mảnh giờ làm sẵn
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const gq = q("giải quyết"), P: [PieceKind, string, number, number][] = [["button", "Cái nút", q("giải quyết"), 195], ["table", "Cái bảng", q("chỗ kẹt"), 540], ["editor", "Khung soạn", q("đó"), 885]];
  return (
    <>
      <Place x={540} y={770} at={1} s={1.3}><LogoTile src="gpuikit/logo.svg" size={270} /></Place>
      <Place x={540} y={1005} at={6} s={1}><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 84, letterSpacing: "-0.04em", color: "#2A211D" }}>GPUI Kit</div></Place>
      <Ring at={gq} x={540} y={770} r={420} />
      {P.map(([k, l, at, x]) => <Place key={k} x={x} y={1210} at={at - 3} s={0.76}><UiPiece kind={k} label={l} ok={at + 3} /></Place>)}
      <Mascot keys={[{ at: 0, x: 860, y: 1040 }]} />
    </>
  );
};

// 4 · tối · card đồ họa vẽ thẳng giao diện, hướng tới 120 khung hình/giây
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(4);
  const rb = q("bằng Rust"), ve = q("vẽ giao"), cd = q("card đồ"), ht = q("hướng tới"), n = q("120");
  const lit = Math.floor(between(f, ve, cd + 14, 0, 24));
  return (
    <>
      <Place x={540} y={775} at={1} out={ht - 2} s={1.05}>
        <Win title="Ứng dụng máy tính" w={760} h={430} dark>
          <div style={{ position: "absolute", left: 24, top: 22, display: "grid", gridTemplateColumns: "repeat(6, 108px)", gap: 12 }}>{Array.from({ length: 24 }, (_, k) => <div key={k} style={{ height: 70, borderRadius: 16, background: k < lit ? (k % 5 === 1 ? C.accent : k % 3 === 0 ? C.accentSoft : "#F4EEE8") : "#3A302B" }} />)}</div>
        </Win>
      </Place>
      <Place x={860} y={1000} at={rb} out={ht - 2} s={0.62}><LogoTile src="gpuikit/rust.svg" size={270} /></Place>
      <Place x={460} y={1215} at={5} out={ht - 2} s={1.05}><Gpu label="GPU" glow={between(f, ve, cd, 0, 1)} fanSpeed={8} /></Place>
      {[0, 1, 2].map((k) => <FlyCubes key={k} at={ve + k * 12} x0={430} y0={1150} x1={350 + k * 190} y1={800} n={10} dur={18} lift={60} />)}
      <Place x={540} y={960} at={ht} s={1.12}><FpsRing at={n - 6} /></Place>
      <Ring at={n + 20} x={540} y={960} r={480} />
      <Mascot keys={[{ at: 0, x: 800, y: 560 }, { at: ht + 8, x: 950, y: 1340 }]} />
    </>
  );
};

// 5 · sáng · hơn 75 thành phần có sẵn
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const n = q("hơn 75"), bm = q("biểu mẫu"), ld = q("lấy ra"), P: [PieceKind, string, number][] = [["form", "Biểu mẫu", bm], ["nav", "Điều hướng", q("thanh điều")], ["dialog", "Hộp thoại", q("hộp thoại")], ["chart", "Biểu đồ", q("biểu đồ")]];
  return (
    <>
      <Place x={540} y={930} at={1} s={1.35} move={(t) => ({ y: track(t, [[bm - 8, 930], [bm + 2, 650]]), s: track(t, [[bm - 8, 1.35], [bm + 2, 0.82]]) })}>
        <div style={{ ...clay(C.accent, 60), padding: "22px 54px", display: "flex", alignItems: "center", gap: 30, color: "#fff", fontFamily: SANS, fontWeight: 900, whiteSpace: "nowrap" }}><span style={{ fontSize: 150, lineHeight: "150px", letterSpacing: "-0.05em" }}>75+</span><span style={{ fontSize: 46, lineHeight: 1.15 }}>thành phần<br />có sẵn</span></div>
      </Place>
      <Stars at={n + 4} x={540} y={930} n={26} spread={460} />
      {P.map(([k, l, at], i) => <Place key={k} x={288 + (i % 2) * 504} y={905 + Math.floor(i / 2) * 305} at={at - 3} s={1.1}><UiPiece kind={k} label={l} ok={ld + i * 4} /></Place>)}
      <Mascot keys={[{ at: 0, x: 780, y: 800 }, { at: bm + 2, x: 880, y: 757 }]} />
    </>
  );
};

// 6 · tối · phần khó tự làm: bảng dữ liệu cuộn ảo
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const kh = q("rất khó"), bd = q("Bảng dữ"), cu = q("cuộn được"), ph = q("chỉ vẽ"), pd = q("phần đang");
  const T: [string, "layers" | "cube" | "code"][] = [["Bảng dữ liệu lớn", "layers"], ["Bố cục kéo thả", "cube"], ["Trình soạn code", "code"]];
  return (
    <>
      {T.map(([t, i], k) => <Place key={t} x={540} y={760 + k * 190} at={2 + k * 7} out={bd - 4} s={1.12}><CheckRow text={t} icon={i} ok={9e9} tone="dark" /></Place>)}
      <Place x={800} y={1290} at={kh} out={bd - 4} s={1.15} rot={-5}><Pill text="KHÓ TỰ LÀM" icon="lock" tone="accent" size={36} /></Place>
      <Place x={540} y={965} at={bd - 2} s={1.02}><VirtualTable from={cu - 4} dur={56} focus={ph} /></Place>
      <Place x={330} y={722} at={pd - 8} s={1} z={4}><Pill text="CHỈ VẼ PHẦN NÀY" icon="check" tone="accent" size={38} /></Place>
      <Mascot keys={[{ at: 0, x: 850, y: 690 }, { at: bd + 6, x: 850, y: 722 }]} />
    </>
  );
};

// 7 · sáng · bố cục panel: kéo tab, chia cửa sổ, đổi kích thước
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const ke = q("kéo thả"), ch = q("chia cửa"), dk = q("đổi kích");
  return (
    <>
      <Place x={540} y={920} at={1} s={1.05}><DockDemo drag={ke} split={ch} size={dk} /></Place>
      {([["KÉO THẢ", ke, 200], ["CHIA ĐÔI", ch, 540], ["ĐỔI CỠ", dk, 870]] as [string, number, number][]).map(([t, at, x]) => <Place key={t} x={x} y={1312} at={at} s={1.15}><Pill text={t} icon="check" tone="accent" size={30} /></Place>)}
      <Mascot keys={[{ at: 0, x: 850, y: 586 }]} />
    </>
  );
};

// 8 · tối · trình soạn code: tô màu, gợi ý, báo lỗi, 200 nghìn dòng
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const to = q("tô màu"), gy = q("gợi ý"), bl = q("báo lỗi"), ch = q("chạy ổn"), n = q("200");
  return (
    <>
      <Place x={540} y={925} at={1} s={1.05}><CodeEditor color={to} hint={gy} err={bl} big={ch + 4} /></Place>
      <Place x={540} y={1312} at={n} s={1.25}><Pill text="200.000 DÒNG VẪN ỔN" icon="check" tone="accent" size={36} /></Place>
      <Ring at={n} x={540} y={925} r={480} />
      <Mascot keys={[{ at: 0, x: 850, y: 580 }]} />
    </>
  );
};

// 9 · sáng · một mã nguồn chạy macOS, Windows, Linux, web
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const mc = q("macOS"), B: [string, string, number, number][] = [["apple", "macOS", mc, 190], ["windows11", "Windows", q("Windows"), 540], ["linux", "Linux", q("Linux"), 890]], wb = q("trên web"), wa = q("WebAssembly");
  return (
    <>
      <Place x={540} y={900} at={1} s={1.5} move={(t) => ({ y: track(t, [[mc - 12, 900], [mc - 2, 690]]), s: track(t, [[mc - 12, 1.5], [mc - 2, 0.85]]) })}><LogoTile src="gpuikit/rust.svg" size={270} label="1 mã nguồn" /></Place>
      {B.map(([s, l, at, x]) => <React.Fragment key={s}>
        <FlyCubes at={at - 8} x0={540} y0={700} x1={x} y1={960} n={8} dur={12} lift={40} />
        <Place x={x} y={980} at={at} s={1.02}><BrandTile src={`gpuikit/${s}.svg`} label={l} /></Place>
      </React.Fragment>)}
      <FlyCubes at={wb - 4} x0={540} y0={700} x1={540} y1={1230} n={10} dur={14} lift={40} />
      <Place x={540} y={1246} at={wb} s={0.8}><BrandTile src="gpuikit/webassembly.svg" label="Web qua WebAssembly" w={640} /></Place>
      <Ring at={wa} x={540} y={1246} r={360} />
      <Mascot keys={[{ at: 0, x: 540, y: 700 }, { at: mc + 4, x: 190, y: 843 }, { at: B[2][2] + 4, x: 890, y: 843 }]} />
    </>
  );
};

// 10 · tối · không phải làm cho vui: dùng để xây app thương mại thật
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const kp = q("không phải"), vi = q("vì nó"), lb = q("Longbridge"), tm = q("thương mại"), ph = q("phát hành");
  return (
    <>
      <Place x={540} y={920} at={1} out={vi - 2} s={1.7}><Gamepad /></Place>
      <Place x={540} y={920} at={kp} out={vi - 2} s={1}><div style={{ position: "relative", width: 620, height: 460 }}><Slash at={kp + 8} w={620} h={460} /></div></Place>
      <Place x={540} y={880} at={vi} s={1.05}><TradeApp title="Longbridge Pro (hình minh họa)" /></Place>
      <Ring at={lb} x={540} y={880} r={480} />
      <Place x={300} y={1260} at={tm} s={1.02}><Pill text="THƯƠNG MẠI" icon="cart" tone="light" size={34} /></Place>
      <Place x={775} y={1260} at={ph} s={1.02}><Pill text="ĐANG PHÁT HÀNH" icon="check" tone="accent" size={34} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 700 }, { at: vi + 6, x: 860, y: 590 }]} />
    </>
  );
};

// 11 · sáng · bỏ lớp giao diện, giữ lớp hành vi, tự thiết kế bên trên
const S12: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(11);
  const bo = q("bỏ phần"), gi = q("chỉ giữ"), tt = q("tự thiết"), bt = q("bên trên");
  return (
    <>
      <Place x={540} y={1130} at={1} s={1.08}><Slab name="Lớp xử lý hành vi" pkg="gpui-base" tone="dark" glow={between(f, gi, gi + 8, 0, 1)} /></Place>
      <Place x={540} y={880} at={6} s={1.08} move={(t) => { const g = Math.max(0, t - bo - 6); return { x: 540 + g * g * 1.6, y: 880 - g * 9, rot: g * 0.9, o: between(g, 14, 24, 1, 0) }; }}><Slab name="Giao diện có sẵn" pkg="gpui-component" tone="accent" /></Place>
      <Place x={300} y={1312} at={gi} s={1.15}><Pill text="GIỮ LẠI" icon="lock" tone="dark" size={34} /></Place>
      <Place x={540} y={880} at={tt} s={1.08} move={(t) => ({ y: track(t, [[tt, 640], [bt + 2, 880]]) })}><Slab name="Thiết kế của bạn" tone="own" /></Place>
      <Stars at={bt + 4} x={540} y={880} n={24} spread={460} />
      <Mascot keys={[{ at: 0, x: 780, y: 786 }, { at: bo + 10, x: 780, y: 1036 }, { at: tt, x: 940, y: 700 }, { at: bt + 6, x: 780, y: 786 }]} />
    </>
  );
};

// 12 · tối · cài đặt: thêm một dòng vào Cargo.toml
const S13: React.FC<SceneProps> = () => {
  const q = cues(12);
  const th = q("thêm"), xo = q("file Cargo");
  return (
    <>
      <Place x={540} y={880} at={1} s={1.08}><CargoFile at={th} line={'gpui-kit = "1"'} /></Place>
      <Place x={540} y={1230} at={xo} s={0.9}><CheckBadge at={xo} size={230} /></Place>
      <Stars at={xo + 2} x={540} y={1230} n={20} />
      <Mascot keys={[{ at: 0, x: 820, y: 644 }]} />
    </>
  );
};

// 13 · tối · lưu ý: cho lập trình viên, cần biết Rust
const S14: React.FC<SceneProps> = () => {
  const q = cues(13);
  const lt = q("lập trình"), br = q("biết Rust");
  return (
    <>
      <Place x={540} y={710} at={1} s={1}><WarnSign size={270} /></Place>
      <Place x={540} y={985} at={4} s={1.12}><CheckRow text="Cho lập trình viên" icon="code" ok={lt + 6} /></Place>
      <Place x={540} y={1175} at={9} s={1.12}><CheckRow text="Cần biết Rust" icon="terminal" ok={br + 4} /></Place>
      <Mascot keys={[{ at: 0, x: 850, y: 916 }]} />
    </>
  );
};

// 14 · sáng · kêu gọi: lưu, follow, bình luận loại app muốn làm, chia sẻ
const S15: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(14);
  const lu = q("Lưu video"), fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={390} y={1000} at={1} s={1.08}>
        <Phone comments={[{ at: lu + 4, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: bl + 4, text: "App ghi chú", hot: true }, { at: bl + 16, text: "App bán hàng" }, { at: bl + 28, text: "App nghe nhạc", hot: true }, { at: cs, text: "Gửi bạn học Rust" }]} />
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
