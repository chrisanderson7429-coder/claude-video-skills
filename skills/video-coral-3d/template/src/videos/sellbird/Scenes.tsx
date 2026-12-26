import React from "react";
import { useCurrentFrame } from "remotion";
import { track, popIn, rnd } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Flash, FlyCubes, Keycap, Phone, Pill, Place, Plane, Ring, Stars, Tower, WarnSign, clay, metal } from "../../components/clay/Clay";
import { BrandTile } from "../../components/clay/App";
import { BrowserShot } from "../../components/clay/Media";
import { Shot } from "../../components/clay/Demo";
import { ApprovalGate, BigTerm, Bird, BirdLand, BriefForm, ConsentFlow, DayEaten, EmailGuess, Face, HappyChat, HiringSign, LawBoard, LawGlobe, LetterType, LetterWeave, NeedList, NoBooking, OwnerHunt, PinMap, ProductPop, ReplyDesk, SendVoid, SignalPick, SiteFlip, SiteScan, TaskChain } from "../../components/clay/Sales";
import { Icon } from "../../components/clay/Icon";
import { C, SANS, shade } from "../../theme";

/*
 * Logo và ảnh giao diện Sellbird lấy từ repo ethanplusai/sellbird (AGPL-3.0; dữ liệu trong ảnh là dữ liệu giả của tác giả).
 * Tên người, doanh nghiệp, email đều là giả (đuôi .example). Bản đồ vẽ riêng để minh hoạ. Vùng an toàn: y≈560–1360.
 */
const A = (n: string) => `sellbird/${n}`;

// 0 · tối · 7 demo: sản phẩm tốt → khách khen → lật website → tìm chủ → đoán email → gõ thư → gửi, hộp thư trống
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const dv = q("dịch vụ"), nn = q("ngày nào"), tx = q("tìm xem"), mo = q("mò địa"), go = q("rồi gõ"), gd = q("gửi đi"), tl = q("chẳng mấy");
  return (
    <>
      <Shot y={930} s={1.15} at={-20} out={dv - 5} to="left"><ProductPop at={-5} star={6} /></Shot>
      <Shot y={920} s={1.1} at={dv - 3} out={nn - 12} to="down"><HappyChat at={dv - 1} items={["Dùng thích lắm!", "Cảm ơn shop", "Mua tiếp nha"]} /></Shot>
      <Shot y={960} at={nn - 10} out={tx - 5} to="left"><SiteFlip at={nn} every={8} /></Shot>
      <Shot y={950} at={tx - 3} out={mo - 5} to="down"><OwnerHunt at={tx} roles={["Lễ tân", "Kế toán", "Bảo vệ", "Trợ lý", "?", "Bán hàng"]} target={4} every={3} found="Chủ đây!" /></Shot>
      <Shot y={940} at={mo - 3} out={go - 3} to="left"><EmailGuess at={mo - 1} every={8} rows={[["info@may.example", false], ["chu@may.example", false], ["minh@may.example", true]]} /></Shot>
      <Shot y={950} at={go - 1} out={gd - 5} to="right" from="down"><LetterType at={go + 2} every={9} /></Shot>
      <Shot y={950} at={gd - 3} from="left"><SendVoid at={gd} empty={tl + 4} /></Shot>
      <Mascot keys={[{ at: -20, x: 900, y: 1310 }, { at: nn - 6, x: 200, y: 645 }, { at: tx, x: 940, y: 1330 }, { at: gd, x: 860, y: 624 }]} />
    </>
  );
};

// 1 · sáng · việc tìm khách nuốt hết ngày
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  return (
    <>
      <Shot y={960} at={1} from="up"><DayEaten at={10} full={q("việc chính")} labels={["Tìm khách", "Việc chính"]} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 664 }]} />
    </>
  );
};

// 2 · tối · Sellbird bay tới → nhận chuỗi việc → chạy trên máy bạn qua Claude Code
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const mn = q("mã nguồn"), sb = q("Sellbird"), nl = q("nhận làm"), nt = q("ngay trên"), tq = q("thông qua");
  return (
    <>
      <Shot y={830} s={1.1} at={1} out={nl - 1} to="up"><BirdLand mark={A("mark.svg")} word={A("wordmark.svg")} at={-14} land={sb} /></Shot>
      <Shot y={1200} at={mn - 4} out={nl - 1} from="down" to="right"><Pill text="MÃ NGUỒN MỞ" icon="code" tone="accent" size={48} /></Shot>
      <Ring at={sb} x={540} y={900} r={430} />
      <Shot y={950} at={nl + 1} out={nt - 4} from="right" to="left"><TaskChain at={nl + 7} every={9} items={[{ icon: "search", text: "Tìm doanh nghiệp" }, { icon: "user", text: "Tìm người quyết định" }, { icon: "mail", text: "Kiểm tra email" }, { icon: "keyboard", text: "Viết thư riêng" }, { icon: "chat", text: "Xử lý trả lời" }]} /></Shot>
      <Shot x={320} y={970} s={1.05} at={nt - 2} from="left"><Tower gpuLabel="MÁY BẠN" cpu={0.8} ram={0.9} fanSpeed={9} brand="sellbird" /></Shot>
      <Shot x={790} y={960} s={1.1} at={tq - 3} from="right"><BrandTile src={A("claudecode-color.svg")} label="Claude Code" w={340} /></Shot>
      <FlyCubes at={tq + 6} x0={760} y0={900} x1={420} y1={900} n={14} dur={22} />
      <Mascot keys={[{ at: 0, x: 900, y: 1320 }, { at: nt + 9, x: 280, y: 690 }]} />
    </>
  );
};

/** Bốn bước rơi xuống lần lượt: khớp với thẻ BƯỚC 1–4 ở các cảnh sau. */
const StepDrop: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 900, height: 620 }}>
      {([["cube", "Khai báo"], ["search", "Chốt dấu hiệu"], ["user", "Tìm khách"], ["mail", "Viết thư riêng"]] as const).map(([i, t], k) => { const a = at + k * 5, p = popIn(f, a, 10); return f >= a ? <div key={t} style={{ position: "absolute", left: (k % 2) * 460 + (1 - p) * (k % 2 ? 760 : -760), top: Math.floor(k / 2) * 320, width: 440, height: 300, ...clay(k ? shade(C.accent, 0.12 * k) : C.accent, 48), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, rotate: `${(1 - p) * (k % 2 ? 30 : -30)}deg` }}><Icon name={i} size={120} color="#fff" /><div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 48, letterSpacing: "-0.03em", color: "#fff" }}>{k + 1}. {t}</div></div> : null; })}
    </div>
  );
};

// 3 · sáng · khai báo bán gì, khách nào → nó đọc website
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const bc = q("Bạn cho"), bg = q("bán gì"), kh = q("khách lý"), nd = q("nó đọc");
  return (
    <>
      <Shot y={940} at={1} out={bc - 5} from="down" to="left"><StepDrop at={3} /></Shot>
      <Shot y={930} at={bc - 3} out={nd - 5} from="right"><BriefForm rows={[{ q: "Bạn bán gì?", a: "Phần mềm đặt lịch", at: bg - 12, icon: "cube" }, { q: "Khách lý tưởng?", a: "Phòng khám nha khoa", at: kh - 3, icon: "user" }]} /></Shot>
      <Shot y={940} at={nd - 3}><SiteScan at={nd + 3} dur={42} url="website-cua-ban.example" facts={["Đặt lịch", "Nhắc hẹn", "Báo cáo"]} /></Shot>
      <Mascot keys={[{ at: 0, x: 940, y: 1340 }, { at: bc + 6, x: 860, y: 704 }, { at: nd + 6, x: 860, y: 624 }]} />
    </>
  );
};

// 4 · tối · chốt dấu hiệu → chưa có đặt lịch online / đang tuyển người
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(4);
  const ch = q("chốt những"), vd = q("ví dụ"), tn = q("đang tuyển");
  return (
    <>
      <Shot y={900} at={1} out={vd - 4} to="up"><SignalPick items={[{ icon: "calendar", text: "Chưa có đặt lịch", at: ch + 4 }, { icon: "user", text: "Đang tuyển người", at: ch + 20 }, { icon: "bell", text: "Đang chạy quảng cáo", at: ch + 36 }]} /></Shot>
      <Shot y={1180} at={q("đang cần")} out={vd - 4} from="down" to="down"><Pill text="ĐANG CẦN MÌNH" icon="check" tone="accent" size={46} /></Shot>
      <Place x={540} y={960} at={vd - 2} s={1.15} move={() => ({ x: track(f, [[tn - 8, 540], [tn + 2, 285]]) })}><NoBooking at={q("chưa cho")} /></Place>
      <Shot x={795} y={950} s={1.12} at={tn - 3} from="up"><HiringSign at={tn - 3} /></Shot>
      <Mascot keys={[{ at: 0, x: 180, y: 694 }, { at: vd, x: 940, y: 1330 }]} />
    </>
  );
};

// 5 · sáng · ghim trên OpenStreetMap → đọc website từng nơi → ai thật sự cần
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const td = q("tìm doanh"), dw = q("đọc website"), tc = q("thật sự");
  return (
    <>
      <Shot y={930} at={1} from="up"><PinMap drop={td - 6} judge={dw + 2} label="OpenStreetMap" /></Shot>
      <Shot x={755} y={1262} at={tc - 4} from="right"><Pill text="4 NƠI THẬT SỰ CẦN" icon="check" tone="accent" size={40} /></Shot>
      <Stars at={tc} x={540} y={930} n={22} spread={460} />
      <Mascot keys={[{ at: 0, x: 860, y: 612 }]} />
    </>
  );
};

// 6 · sáng · người quyết định → kiểm tra email → thư riêng ghép từ điều đọc được
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const kt = q("kiểm tra"), rv = q("rồi viết"), dt = q("dựa trên");
  return (
    <>
      <Shot y={950} at={1} out={kt - 4}><OwnerHunt at={2} roles={["Lễ tân", "Kế toán", "Bảo vệ", "Trợ lý", "Bán hàng", "Kỹ thuật"]} target={1} every={3} found="Quyết định" /></Shot>
      <Shot y={940} at={kt - 2} out={rv - 4} to="up" from="down"><EmailGuess at={kt} every={9} okText="Gửi được" rows={[["info@may.example", false], ["minh@may.example", true]]} /></Shot>
      <Shot y={950} at={rv - 2}><LetterWeave write={rv + 2} link={dt + 2} name="anh Minh" fact="Chưa có đặt lịch online" lines={["Mình vừa xem trang của", "phòng khám và để ý thấy:"]} /></Shot>
      <Stars at={dt + 14} x={700} y={1130} n={16} spread={300} />
      <Mascot keys={[{ at: 0, x: 940, y: 1340 }, { at: rv + 8, x: 165, y: 776 }]} />
    </>
  );
};

// 7 · tối · giao diện thật: thư chờ duyệt → thanh chắn chỉ mở khi bạn bấm
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const kc = q("không có thư"), cd = q("chưa duyệt");
  return (
    <>
      <Shot y={930} at={1} out={kc - 4}><BrowserShot src={A("outbound.jpg")} url="127.0.0.1:5555 (Sellbird)" imgW={2400} imgH={1566} focus={[{ at: 0, x: 230, y: 230, w: 1700 }, { at: 18, x: 250, y: 440, w: 900 }]} marks={[{ from: 18, x: 280, y: 512, w: 800, h: 92 }]} /></Shot>
      <Shot y={960} at={kc - 2} from="down"><ApprovalGate at={kc} approve={cd + 5} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 622 }, { at: kc + 8, x: 880, y: 744 }]} />
    </>
  );
};

// 8 · sáng · ba thư trả lời: soạn sẵn / lọc / dừng
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  return (
    <>
      <Shot y={960} at={1} from="up"><ReplyDesk arrive={2} draft={q("soạn sẵn") - 2} filter={q("lọc thư")} stop={q("từ chối")} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 640 }]} />
    </>
  );
};

/** Bảng giá quay số rồi khoá ở 0đ. */
const PriceRoll: React.FC<{ lock: number; twist: number }> = ({ lock, twist }) => {
  const f = useCurrentFrame(), on = f >= lock, tw = f >= twist;
  const D = ["9", "9", "9", "0"].map((_, k) => (f < lock - 9 + k * 3 ? String(Math.floor(rnd(k * 5 + Math.floor(f / 1.5)) * 10)) : k === 3 ? "0" : "0"));
  return (
    <div style={{ width: 860, height: 400, ...metal(56), display: "flex", alignItems: "center", justifyContent: "center", gap: 20, rotate: `${tw ? Math.sin((f - twist) * 1.9) * 5 * Math.exp(-(f - twist) / 8) : 0}deg` }}>
      {on ? <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 300, letterSpacing: "-0.04em", color: tw ? "#F2C14E" : "#4CC38A", lineHeight: 1, scale: String(popIn(f, lock, 8)) }}>0đ{tw ? "*" : ""}</div>
        : D.map((d, k) => <div key={k} style={{ width: 170, height: 260, borderRadius: 36, background: "#0F0B0A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 200, color: C.accentSoft }}>{d}</div>)}
    </div>
  );
};

// 9 · tối · 0đ nhưng cần: Claude Pro/Max hoặc ChatGPT·Codex, hộp thư, công cụ kiểm tra email
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const mp = q("miễn phí"), kp = q("không phải"), bc = q("Bạn cần");
  return (
    <>
      <Shot y={860} at={1} out={bc - 4} to="left"><PriceRoll lock={mp} twist={kp} /></Shot>
      <Stars at={mp + 2} x={540} y={860} n={22} spread={460} />
      <Shot y={1180} at={kp + 2} out={bc - 4} from="down" to="right"><Pill text="VẪN CÓ PHẦN PHẢI TRẢ" icon="warn" tone="accent" size={44} /></Shot>
      <Shot y={940} at={bc - 2} from="right"><NeedList items={[{ at: bc + 4, logo: A("claudecode-color.svg"), text: "Claude", sub: "gói Pro hoặc Max" }, { at: q("hoặc gói"), logo: A("openai.svg"), text: "ChatGPT", sub: "gói có Codex" }, { at: q("một hộp"), icon: "mail", text: "Hộp thư", sub: "để gửi đi" }, { at: q("một công"), icon: "shield", text: "Kiểm tra", sub: "địa chỉ email" }]} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 664 }, { at: bc + 8, x: 950, y: 1370 }]} />
    </>
  );
};

// 10 · sáng · python 3.11 hoặc bảo Claude cài
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const py = q("Python"), hoac = q("hoặc tải"), bao = q("bảo Claude");
  return (
    <>
      <Shot y={930} at={1} out={hoac - 4}><BigTerm title="Terminal" lines={[{ at: 6, text: "$ python3 --version" }, { at: py + 8, text: "Python 3.11.9", color: "#4CC38A" }, { at: py + 26, text: "Đủ điều kiện, cài được", color: C.accentSoft }]} /></Shot>
      <Shot y={1105} at={py + 14} out={hoac - 4} from="down"><Pill text="PYTHON 3.11 TRỞ LÊN" icon="check" tone="accent" size={48} /></Shot>
      <Shot y={930} at={hoac - 2}><BigTerm title="Terminal · Claude Code" bar={[bao + 16, bao + 44]} lines={[{ at: hoac, text: "$ git clone …/ethanplusai/sellbird", speed: 2.6 }, { at: hoac + 16, text: "$ cd sellbird && claude" }, { at: bao - 6, text: "> Cài Sellbird giúp mình", color: C.accent }, { at: bao + 14, text: "Đang cài từng bước…", color: C.accentSoft }]} /></Shot>
      <Shot x={850} y={1240} s={0.7} at={bao - 4} from="right"><BrandTile src={A("claudecode-color.svg")} label="Claude cài" w={330} /></Shot>
      <Mascot keys={[{ at: 0, x: 860, y: 662 }]} />
    </>
  );
};

// 11 · tối · Nghị định 91: chữ rõ, đủ lâu để đọc
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  const rq = q("rất quan"), vn = q("Ở Việt"), tr = q("thư rác");
  return (
    <>
      <Shot y={850} s={1.9} at={1} out={vn - 4} from="up" to="left"><WarnSign /></Shot>
      <Ring at={rq} x={540} y={860} r={460} color="#E5484D" /><Flash at={rq} />
      <Shot y={1190} at={rq - 2} out={vn - 4} from="down" to="right"><Pill text="RẤT QUAN TRỌNG" icon="bell" tone="accent" size={52} /></Shot>
      <Shot y={960} at={vn - 2} from="right"><LawBoard head="Nghị định 91" at={vn} lines={[{ at: q("email quảng"), text: "Email quảng cáo" }, { at: q("gửi khi"), text: "gửi khi người nhận" }, { at: q("chưa đồng") - 6, text: "CHƯA ĐỒNG Ý", hot: true }]} stamp={tr - 4} stampText="LÀ THƯ RÁC" /></Shot>
      <Mascot keys={[{ at: 0, x: 900, y: 1320 }, { at: vn, x: 860, y: 612 }]} />
    </>
  );
};

// 12 · sáng · trong nước: tìm hiểu → xin phép → gửi; nước ngoài: xem luật nơi đó
const S13: React.FC<SceneProps> = () => {
  const q = cues(12);
  const nn = q("Gửi ra");
  return (
    <>
      <Shot y={640} at={1} out={nn - 4} from="up" to="left"><Pill text="KHÁCH TRONG NƯỚC: XIN PHÉP TRƯỚC" icon="shield" tone="dark" size={34} /></Shot>
      <Shot y={1000} at={3} out={nn - 4} from="right" to="left"><ConsentFlow steps={[{ icon: "search", text: "Tìm hiểu", at: q("tìm và") - 8 }, { icon: "check", text: "Xin phép", at: q("xin phép") }, { icon: "mail", text: "Rồi mới gửi", at: q("trước khi") }]} /></Shot>
      <Shot y={920} s={1.08} at={nn - 2}><LawGlobe at={nn} tagAt={q("xem luật") - 3} tags={["Luật Mỹ", "Luật Úc", "Luật châu Âu"]} /></Shot>
      <Mascot keys={[{ at: 0, x: 940, y: 1340 }]} />
    </>
  );
};

/** Đánh dấu từng người một thật chậm, rồi chim bay qua là xong cả loạt. */
const OneByOne: React.FC<{ slow: number[]; sweep: number }> = ({ slow, sweep }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 920, height: 600 }}>
      {Array.from({ length: 8 }, (_, k) => { const a = k < slow.length ? slow[k] : sweep + (k % 4) * 3, on = f >= a, p = on ? popIn(f, a, 8) : 0; return <div key={k} style={{ position: "absolute", left: (k % 4) * 232, top: Math.floor(k / 4) * 300, width: 216, height: 270, ...(on ? clay("#4CC38A", 44) : metal(44)), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, scale: String(on ? 0.9 + 0.1 * p : 0.94) }}><Face k={k} size={140} /><Icon name={on ? "check" : "search"} size={64} color="#fff" stroke={3} /></div>; })}
      {f >= sweep - 5 && f < sweep + 16 && <div style={{ position: "absolute", left: -560 + (f - sweep + 5) * 95, top: 170 - Math.sin((f - sweep) / 5) * 70, zIndex: 5 }}><Bird src={A("mark.svg")} w={440} /></div>}
    </div>
  );
};

// 13 · tối · tự tìm từng người → lưu, follow, bình luận ngành, chia sẻ
const S14: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(13);
  const tn = q("từng người"), lu = q("lưu video"), fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Shot y={950} at={1} out={lu - 8} to="left"><OneByOne slow={[10, 22, 34]} sweep={tn + 4} /></Shot>
      <Shot x={390} y={1000} s={1.08} at={lu - 6} from="down">
        <Phone comments={[{ at: lu + 4, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: fo + 40, text: "Hay quá!" }, { at: bl + 4, text: "Bán nội thất", hot: true }, { at: bl + 18, text: "Phần mềm spa", hot: true }, { at: bl + 32, text: "Dịch vụ kế toán" }, { at: cs, text: "Gửi bạn mình" }]} />
      </Shot>
      <Shot x={810} y={760} s={1.15} at={lu - 4}><Keycap label="LƯU" w={240} press={lu + 4} /></Shot>
      <Shot x={810} y={960} s={1.15} at={fo - 4}><Keycap label="FOLLOW" w={240} press={fo + 4} accent /></Shot>
      <Ring at={fo + 4} x={810} y={950} r={260} />
      <Shot x={810} y={1150} s={1.15} at={cs - 2}><Pill text="CHIA SẺ" icon="share" tone="light" size={28} /></Shot>
      <Place x={800} y={1060} at={cs + 2} s={0.8} move={() => ({ x: 800 + fly * fly * 0.7, y: 1060 - fly * 14, rot: -10 - fly * 0.5, o: fly > 24 ? 0 : 1 })}><Plane /></Place>
      <Stars at={cs + 6} x={800} y={1060} n={18} />
      <Mascot keys={[{ at: 0, x: 900, y: 640 }, { at: lu, x: 810, y: 692 }]} />
    </>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
