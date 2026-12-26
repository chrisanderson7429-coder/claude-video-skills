import React from "react";
import { useCurrentFrame } from "remotion";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Coin, FlyCubes, Keycap, Phone, Pill, Place, Plane, Ring, Server, Slash, Stars, Tower, WarnSign, cream } from "../../components/clay/Clay";
import { Battery } from "../../components/clay/Devices";
import { CheckRow, Invoice } from "../../components/clay/Docs";
import { BrandTile, Cursor } from "../../components/clay/App";
import { AdapterBox, AiChat, ApiSettings, ClayKey, KeyMaker, ModelPicker, PlugTile, RateGate, ShiftList, SignupPage, ToolCost, VerdictCard } from "../../components/clay/Key";
import { Icon } from "../../components/clay/Icon";
import { C, SANS } from "../../theme";

/*
 * Logo NVIDIA, Z.ai (GLM), Kimi, Claude Code, GitHub từ @lobehub/icons-static-svg (MIT). Key trên hình là key giả, đã che ký tự.
 * Trang đăng ký, form cài đặt vẽ chung để minh hoạ, không mô phỏng giao diện thật. Vùng an toàn: y≈560–1360.
 */
const L = (n: string) => `nvidiakey/${n}.svg`;
const MODELS = [{ logo: L("zai"), name: "GLM" }, { logo: L("kimi"), name: "Kimi" }, { logo: L("nvidia-color"), name: "Nemotron" }];

// 0 · tối · đang code dở thì hết token; cuối tháng mở hoá đơn giật mình
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const ht = q("hết token"), hc = q("hoặc cuối"), hd = q("hóa đơn"), gm = q("giật mình");
  return (
    <>
      <Place x={540} y={870} at={-20} out={hc - 2} s={1.08} move={() => ({ x: 540 + (f > ht && f < ht + 12 ? Math.sin(f * 2.2) * 9 : 0) })}><AiChat stop={ht} /></Place>
      <Place x={540} y={1240} at={-14} out={hc - 2} s={1.15}><Battery pct={track(f, [[0, 46], [ht, 2]])} state={f >= ht ? "dead" : "ok"} label={false} /></Place>
      <Place x={540} y={945} at={hc} s={1.4} rot={-3} move={() => ({ rot: -3 + (f > gm && f < gm + 14 ? Math.sin(f * 2) * 4 : 0) })}><Invoice title="HÓA ĐƠN API" to={999} at={hd} dur={24} suffix="$" /></Place>
      <Ring at={gm} x={540} y={945} r={480} color="#E5484D" />
      <Mascot keys={[{ at: -20, x: 840, y: 590 }, { at: hc + 4, x: 940, y: 1300 }]} />
    </>
  );
};

// 1 · sáng · mỗi công cụ: một tài khoản, một key, một khoản tiền
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const a: [number, number, number] = [q("một tài"), q("một key"), q("một khoản")];
  return (
    <>
      {(["code", "chat", "terminal"] as const).map((i, k) => <Place key={i} x={200 + k * 340} y={950} at={1 + k * 4} s={1.06}><ToolCost name={`Công cụ ${k + 1}`} icon={i} at={[a[0] + k * 3, a[1] + k * 3, a[2] + k * 3]} /></Place>)}
      <Mascot keys={[{ at: 0, x: 880, y: 655 }]} />
    </>
  );
};

// 2 · tối · học hỏi và làm thử → đỡ tốn: key miễn phí của NVIDIA
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const hh = q("học hỏi"), lt = q("làm thử"), dt = q("đỡ tốn"), dk = q("đó là"), mp = q("miễn phí"), nv = q("NVIDIA");
  return (
    <>
      <Place x={540} y={760} at={1} out={dk - 2} s={1.15}><CheckRow text="Học hỏi" icon="search" ok={hh + 4} tone="dark" /></Place>
      <Place x={540} y={950} at={5} out={dk - 2} s={1.15}><CheckRow text="Làm thử" icon="code" ok={lt + 4} tone="dark" /></Place>
      <Place x={540} y={1190} at={dt} out={dk - 2} s={1.4}><Pill text="ĐỠ TỐN HƠN NHIỀU" icon="spark" tone="accent" size={38} /></Place>
      <Place x={540} y={870} at={dk} s={1.2} rot={-8}><ClayKey logo={L("nvidia-color")} /></Place>
      <Place x={780} y={1170} at={mp} s={1.2}><Coin text="0đ" sub="MIỄN PHÍ" d={230} /></Place>
      <Ring at={nv} x={300} y={910} r={360} /><Stars at={nv} x={540} y={880} n={26} spread={480} />
      <Mascot keys={[{ at: 0, x: 850, y: 692 }, { at: dk + 8, x: 250, y: 720 }]} />
    </>
  );
};

// 3 · sáng · một key gọi được GLM, Kimi, Nemotron
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const go = q("gọi được"), M: [string, string, number, number][] = [["zai", "GLM", q("GLM"), 190], ["kimi", "Kimi", q("Kimi"), 540], ["nvidia-color", "Nemotron", q("Nemotron"), 890]], cn = q("chính NVIDIA");
  return (
    <>
      <Place x={540} y={940} at={1} s={1.15} move={(t) => ({ y: track(t, [[go, 940], [go + 12, 1190]]), s: track(t, [[go, 1.15], [go + 12, 0.8]]) })}><ClayKey logo={L("nvidia-color")} /></Place>
      {M.map(([l, n, at, x]) => <React.Fragment key={n}><FlyCubes at={at - 10} x0={540} y0={1150} x1={x} y1={790} n={10} dur={14} lift={50} /><Place x={x} y={790} at={at - 1} s={1.08}><BrandTile src={L(l)} label={n} /></Place></React.Fragment>)}
      <Place x={890} y={1000} at={cn} s={1.02}><Pill text="NVIDIA LÀM" icon="chip" tone="accent" size={28} /></Place>
      <Mascot keys={[{ at: 0, x: 280, y: 746 }, { at: go + 2, x: 800, y: 1148 }]} />
    </>
  );
};

// 4 · tối · 3 bước; bước 1: vào build.nvidia.com tạo tài khoản
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const b3 = q("3 bước"), dt = q("Đầu tiên"), bn = q("build.nvidia.com"), tk = q("tạo tài"), mp = q("miễn phí");
  return (
    <>
      {["Tạo tài khoản", "Tìm mô hình", "Tạo key"].map((t, k) => <Place key={t} x={540} y={745 + k * 210} at={2 + k * 6} out={dt - 4} s={1.15}><CheckRow text={`${k + 1}. ${t}`} icon={(["user", "search", "key"] as const)[k]} ok={9e9} /></Place>)}
      <Ring at={b3} x={540} y={950} r={460} />
      <Place x={540} y={945} at={dt - 1} s={1.06}><SignupPage url="build.nvidia.com" type={bn - 8} form={tk - 12} press={mp - 3} /></Place>
      <Mascot keys={[{ at: 0, x: 850, y: 674 }, { at: dt + 6, x: 850, y: 628 }]} />
    </>
  );
};

// 5 · sáng · bước 2 tìm mô hình, bước 3 tạo key, không cần thẻ
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const mu = q("bạn muốn"), t3 = q("Thứ 3"), bm = q("bấm tạo"), sc = q("sao chép"), bd = q("bắt đầu"), nv = q("nvapi"), kc = q("không cần"), nt = q("nhập thẻ");
  return (
    <>
      <Place x={540} y={950} at={1} out={t3 - 2} s={1.08}><ModelPicker items={MODELS} pick={mu + 2} /></Place>
      <Place x={0} y={0} at={mu - 12} out={t3 - 2} z={3} move={(t) => ({ x: track(t, [[mu - 12, 960], [mu + 1, 700]]), y: track(t, [[mu - 12, 1290], [mu + 1, 1005]]) })}><Cursor size={96} /></Place>
      <Place x={540} y={810} at={t3} s={1.06}><KeyMaker press={bm + 4} copy={sc + 4} hot={bd} /></Place>
      <Ring at={nv} x={230} y={920} r={260} />
      <Place x={540} y={1210} at={kc - 3} s={1}>
        <div style={{ position: "relative", width: 420, height: 240, borderRadius: 34, background: "linear-gradient(135deg, #4A3E38, #2A211D)", boxShadow: "0 24px 40px rgba(0,0,0,0.3)" }}>
          <div style={{ position: "absolute", left: 0, top: 40, width: 420, height: 50, background: "#120D0B" }} /><div style={{ position: "absolute", left: 34, top: 130, fontFamily: SANS, fontWeight: 900, fontSize: 44, color: "#fff", whiteSpace: "nowrap" }}>Thẻ tín dụng</div><Slash at={nt} w={420} h={240} />
        </div>
      </Place>
      <Place x={870} y={1210} at={nt} s={1.1}><Pill text="KHÔNG CẦN" icon="check" tone="accent" size={32} /></Place>
      <Mascot keys={[{ at: 0, x: 860, y: 627 }, { at: t3 + 6, x: 930, y: 580 }]} />
    </>
  );
};

// 6 · tối · gắn vào công cụ code: khai báo địa chỉ và key
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const gn = q("gắn vào"), cn = q("Công cụ nào"), kb = q("khai báo"), ck = q("cùng key"), dd = q("là dùng");
  return (
    <>
      <Place x={300} y={900} at={1} out={cn - 4} s={0.66} move={(t) => ({ x: track(t, [[gn, 280], [gn + 12, 392]]) })}><ClayKey logo={L("nvidia-color")} /></Place>
      <Place x={810} y={900} at={4} out={cn - 4} s={1}><div style={{ width: 360, height: 360, ...cream(70), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}><Icon name="terminal" size={170} color={C.accentDeep} /><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 44, letterSpacing: "-0.03em", color: "#2A211D" }}>Công cụ code</div></div></Place>
      <Ring at={gn + 12} x={680} y={900} r={300} />
      <Place x={540} y={940} at={cn - 2} s={1.05}><ApiSettings url={kb - 6} keyAt={ck - 2} ok={dd} /></Place>
      <Stars at={dd} x={540} y={1150} n={18} />
      <Mascot keys={[{ at: 0, x: 810, y: 722 }, { at: cn + 6, x: 850, y: 626 }]} />
    </>
  );
};

// 7 · sáng · Claude Code dùng chuẩn khác → cần proxy ở giữa
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const kh = q("chuẩn khác"), lp = q("một lớp"), cd = q("chuyển đổi"), px = q("các proxy"), gh = q("GitHub");
  return (
    <>
      <Place x={220} y={850} at={1} s={1} move={(t) => ({ x: track(t, [[kh - 8, 220], [kh, 335], [kh + 6, 200]]) })}><PlugTile logo={L("claudecode-color")} label="Claude Code" side="right" shape="round" /></Place>
      <Place x={860} y={850} at={5} s={1} move={(t) => ({ x: track(t, [[kh - 8, 860], [kh, 745], [kh + 6, 880]]) })}><PlugTile logo={L("nvidia-color")} label="NVIDIA" side="left" shape="square" /></Place>
      <Place x={540} y={1130} at={kh} out={lp - 2} s={1.35}><Pill text="KHÔNG KHỚP" icon="warn" tone="accent" size={38} /></Place>
      <Place x={540} y={850} at={lp} s={0.98} z={2} move={(t) => ({ y: track(t, [[lp, 640], [lp + 10, 850]]) })}><AdapterBox on={cd} /></Place>
      {[0, 1, 2, 3].map((k) => <FlyCubes key={k} at={cd + k * 16} x0={220} y0={1050} x1={860} y1={1050} n={9} dur={18} lift={-50} />)}
      <Place x={540} y={1235} at={px} s={0.86}><BrandTile src={L("github")} label="Mã nguồn mở" w={380} /></Place>
      <Ring at={gh} x={540} y={1210} r={220} />
      <Mascot keys={[{ at: 0, x: 220, y: 680 }, { at: kh + 10, x: 200, y: 680 }]} />
    </>
  );
};

// 8 · tối · lớp này do cộng đồng làm: chọn dự án uy tín, xem code trước
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const cg = q("cộng đồng"), kp = q("không phải"), ch = q("chọn dự án"), xc = q("xem code"), gk = q("giao key");
  return (
    <>
      <Place x={540} y={880} at={1} out={ch - 6} s={1.25}><AdapterBox on={0} /></Place>
      <Place x={300} y={1210} at={cg} out={ch - 6} s={1}><Pill text="CỘNG ĐỒNG LÀM" icon="user" tone="light" size={32} /></Place>
      <Place x={780} y={1210} at={kp} out={ch - 6} s={1} rot={-3}><Pill text="KHÔNG CHÍNH THỨC" icon="warn" tone="accent" size={30} /></Place>
      <Place x={540} y={690} at={ch - 4} s={1.12}><CheckRow text="Dự án uy tín" icon="shield" ok={ch + 8} /></Place>
      <Place x={540} y={870} at={ch} s={1.12}><CheckRow text="Xem code trước" icon="code" ok={xc + 6} /></Place>
      <Place x={540} y={1150} at={gk - 6} s={0.85} rot={-5}><ClayKey logo={L("nvidia-color")} /></Place>
      <Ring at={gk} x={540} y={1150} r={360} />
      <Mascot keys={[{ at: 0, x: 540, y: 674 }, { at: ch + 4, x: 850, y: 621 }]} />
    </>
  );
};

// 9 · sáng · giới hạn tốc độ khoảng 40 yêu cầu/phút, chạy agent dễ bị chặn
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const gh = q("mấy giới"), gm = q("Gói miễn"), n = q("khoảng 40"), ag = q("chạy agent"), ch = q("bị chặn");
  return (
    <>
      <Place x={540} y={860} at={1} out={gm - 4} s={1.5}><WarnSign size={320} /></Place>
      <Place x={540} y={1190} at={gh} out={gm - 4} s={1.4}><Pill text="GIỚI HẠN" icon="lock" tone="accent" size={40} /></Place>
      <Place x={540} y={920} at={gm - 2} s={1.05}><RateGate at={n - 4} dur={28} block={ch} /></Place>
      <Place x={300} y={1300} at={n} s={1.05}><Pill text="THEO NGƯỜI DÙNG" icon="chat" tone="light" size={28} /></Place>
      <Place x={790} y={1300} at={ag} s={1.05}><Pill text="AGENT CHẠY LIÊN TỤC" icon="terminal" tone="accent" size={26} /></Place>
      <Ring at={ch} x={540} y={920} r={480} color="#E5484D" />
      <Mascot keys={[{ at: 0, x: 850, y: 1050 }, { at: gm + 6, x: 850, y: 606 }]} />
    </>
  );
};

// 10 · tối · để thử nghiệm, không dành cho sản phẩm thật
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  return (
    <>
      <Place x={285} y={950} at={1} s={1.04}><VerdictCard icon="code" text={"Thử nghiệm,\nphát triển"} good at={q("thử nghiệm")} /></Place>
      <Place x={795} y={950} at={6} s={1.04}><VerdictCard icon="cart" text={"Sản phẩm\nthật"} good={false} at={q("không dành")} /></Place>
      <Mascot keys={[{ at: 0, x: 230, y: 680 }]} />
    </>
  );
};

// 11 · sáng · câu hỏi và code gửi lên máy chủ NVIDIA; đừng đưa dữ liệu nhạy cảm
const S12: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(11);
  const gu = q("được gửi"), du = q("đừng đưa"), nc = q("nhạy cảm");
  return (
    <>
      <Place x={270} y={890} at={1} s={0.98}><Tower gpuLabel="BẠN" /></Place>
      <Place x={810} y={890} at={5} s={1}><Server label="NVIDIA" fill={between(f, gu, gu + 26, 0, 1)} /></Place>
      {[0, 1].map((k) => <FlyCubes key={k} at={gu - 6 + k * 16} x0={330} y0={840} x1={790} y1={840} n={10} dur={20} lift={190} />)}
      <Place x={540} y={1235} at={du} s={1.08}><CheckRow text="Mật khẩu, dữ liệu khách" icon="lock" ok={9e9} /></Place>
      <Place x={540} y={1235} at={nc - 4} s={1} z={3}><div style={{ position: "relative", width: 860, height: 130 }}><Slash at={nc - 2} w={860} h={130} /></div></Place>
      <Place x={540} y={890} at={nc - 2} s={1} z={3}><div style={{ width: 210, height: 210, borderRadius: 105, background: "#E5484D", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 40px rgba(0,0,0,0.35)" }}><Icon name="lock" size={120} color="#fff" stroke={2.8} /></div></Place>
      <Mascot keys={[{ at: 0, x: 225, y: 626 }]} />
    </>
  );
};

// 12 · tối · danh sách mô hình và điều kiện có thể đổi
const S13: React.FC<SceneProps> = () => {
  const q = cues(12);
  return (
    <>
      <Place x={540} y={945} at={1} s={1.08}><ShiftList at={q("mô hình")} at2={q("điều kiện") + 2} /></Place>
      <Ring at={q("thay đổi")} x={540} y={945} r={480} />
      <Mascot keys={[{ at: 0, x: 850, y: 622 }]} />
    </>
  );
};

// 13 · tối · phương án dự phòng khi hết token; thử xem mô hình nào hợp
const S14: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(13);
  const dp = q("dự phòng"), kh = q("khi hết"), hc = q("hoặc để"), nh = q("nào hợp"), vm = q("với mình");
  const cur = Math.floor(f / 9) % 3;
  return (
    <>
      <Place x={540} y={760} at={1} out={hc - 2} s={2}><Battery pct={track(f, [[0, 6], [kh + 6, 6], [kh + 18, 100]])} state={f >= kh + 6 ? "charge" : "dead"} label={false} /></Place>
      <Place x={540} y={1120} at={q("rất hợp") - 12} out={hc - 2} s={0.85} move={(t) => ({ y: track(t, [[kh - 4, 1130], [kh + 8, 1040]]) })}><ClayKey logo={L("nvidia-color")} /></Place>
      <Place x={540} y={1300} at={dp} out={hc - 2} s={1.2}><Pill text="PHƯƠNG ÁN DỰ PHÒNG" icon="shield" tone="accent" size={34} /></Place>
      {MODELS.map((m, k) => <Place key={m.name} x={190 + k * 350} y={870} at={hc + k * 4} s={1.08} move={() => ({ y: cur === k ? 845 : 880 })}><div style={{ borderRadius: 52, outline: cur === k ? `9px solid ${C.accent}` : undefined }}><BrandTile src={m.logo} label={m.name} /></div></Place>)}
      <Place x={540} y={1180} at={nh} s={1.35}><Pill text="THỬ RỒI TỰ CHỌN" icon="check" tone="accent" size={38} /></Place>
      <Stars at={vm} x={540} y={900} n={22} spread={440} />
      <Mascot keys={[{ at: 0, x: 540, y: 650 }, { at: hc + 6, x: 190, y: 690 }]} />
    </>
  );
};

// 14 · sáng · kêu gọi: lưu, follow, bình luận mô hình muốn thử, chia sẻ
const S15: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(14);
  const lu = q("Lưu video"), fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={390} y={1000} at={1} s={1.08}>
        <Phone comments={[{ at: lu + 4, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: bl + 4, text: "Thử Kimi", hot: true }, { at: bl + 16, text: "GLM trước" }, { at: bl + 28, text: "Nemotron!", hot: true }, { at: cs, text: "Gửi bạn mình" }]} />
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
