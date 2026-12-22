import React from "react";
import { useCurrentFrame } from "remotion";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Bubble, CheckBadge, Coin, Flash, FlyCubes, Keycap, Monitor, Phone, Pill, Place, Plane, Ring, Slash, Stars } from "../../components/clay/Clay";
import { AppWindow, KeyboardBoard, LOW } from "../../components/clay/Devices";
import { AltImage, CheckRow, FocusRow, Invoice, LawPaper, Multiply, NumberCard, NumberTitle, Recursion, SignupForm } from "../../components/clay/Docs";
import { IconName } from "../../components/clay/Icon";

// Vùng an toàn cho vật thể: y≈560–1360. q("cụm") = frame giọng đọc cụm đó (tương đối trong cảnh).

/** Thẻ mở mục "01 …": vào giữa sân khấu, tới `up` thì thu nhỏ lên trên nhường chỗ cho minh hoạ. */
const Title: React.FC<{ n: string; name: string; icon: IconName; up: number }> = ({ n, name, icon, up }) => (
  <Place x={540} y={880} at={1} s={1.15} move={(t) => ({ y: track(t, [[up - 4, 880], [up + 8, 600]]), s: track(t, [[up - 4, 1.15], [up + 8, 0.5]]) })}>
    <NumberTitle n={n} name={name} icon={icon} />
  </Place>
);

// 0 · sáng · AI viết xong app, tưởng là xong việc
const S1: React.FC<SceneProps> = () => {
  const q = cues(0);
  const cn = q("chạy ngon,"), dl = q("đẩy lên"), xv = q("xong việc.");
  return (
    <>
      <Place x={540} y={880} at={0} s={1.25}>
        <Monitor title="app của bạn" badge="AI VIẾT" lines={[
          { at: 0, text: "> viết cho tôi một cái app" }, { at: q("viết xong"), text: "  ✓ xong" }, { at: cn, text: "  ✓ chạy ngon" }, { at: dl, text: "$ đẩy lên mạng…" }, { at: dl + 18, text: "  ✓ đã lên mạng" },
        ]} />
      </Place>
      <Place x={540} y={1270} at={xv} s={1.1}><Pill text="XONG VIỆC!" icon="check" tone="accent" size={34} /></Place>
      <Stars at={xv + 2} x={540} y={1240} n={22} />
      <Mascot keys={[{ at: 0, x: 330, y: 592 }, { at: cn, x: 740, y: 592 }]} />
    </>
  );
};

// 1 · tối · một đêm sau: hóa đơn trăm nghìn đô hoặc đơn kiện
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const hd = q("hóa đơn"), tr = q("hàng trăm"), dk = q("hoặc");
  return (
    <>
      <Place x={330} y={610} at={1}><Pill text="SAU MỘT ĐÊM" icon="bolt" tone="dark" size={30} /></Place>
      <Place x={540} y={970} at={4} s={1.1} move={(t) => ({ x: track(t, [[dk - 8, 540], [dk + 4, 300]]) })}><Invoice to={100000} at={hd} dur={Math.max(20, tr - hd + 16)} suffix="$+" /></Place>
      <Ring at={tr} x={540} y={970} r={420} color={LOW} />
      <Place x={790} y={970} at={dk} s={1.1} rot={4}><LawPaper /></Place>
      <Flash at={dk} color={LOW} />
      <Mascot keys={[{ at: 0, x: 660, y: 698 }, { at: dk + 10, x: 790, y: 710 }]} />
    </>
  );
};

// 2 · sáng · chuyện thật, từ thứ rất nhỏ; 4 cái bẫy
const TRAPS: { n: string; name: string; icon: IconName }[] = [
  { n: "1", name: "Băng thông", icon: "cloud" }, { n: "2", name: "Tiếp cận", icon: "keyboard" }, { n: "3", name: "Nhắn tin", icon: "chat" }, { n: "4", name: "Tự gọi lại", icon: "infinity" },
];
const S3: React.FC<SceneProps> = () => {
  const q = cues(2);
  const th = q("xảy ra thật"), rn = q("rất nhỏ"), kn = q("không tự nhắc"), dl = q("Đây là"), b4 = q("4 cái bẫy");
  return (
    <>
      <Place x={540} y={880} at={0} out={dl} s={1.2}>
        <Monitor title="app.ts" badge="AI VIẾT" lines={[
          { at: 0, text: "taiFile()     // không giới hạn" }, { at: rn, text: "<img />       // thiếu mô tả" }, { at: rn + 16, text: "guiTin(ds)    // chưa hỏi ý" }, { at: kn, text: "chay()        // không dừng" },
        ]} />
      </Place>
      <Place x={300} y={1250} at={th} out={dl}><Pill text="CHUYỆN CÓ THẬT" icon="warn" tone="accent" size={26} /></Place>
      <Place x={780} y={1250} at={kn} out={dl}><Pill text="AI KHÔNG NHẮC" icon="chat" tone="light" size={26} /></Place>
      {TRAPS.map((t, k) => <Place key={t.n} x={285 + (k % 2) * 510} y={770 + Math.floor(k / 2) * 280} at={b4 - 14 + k * 6} s={1.08}><NumberCard {...t} /></Place>)}
      <Mascot keys={[{ at: 0, x: 340, y: 604 }, { at: b4 + 6, x: 285, y: 655 }, { at: q("kiểm tra"), x: 795, y: 655 }]} />
    </>
  );
};

// 3 · tối · bẫy 1: băng thông
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const up = q("Nhiều người"), kt = q("chẳng tốn"), tc = q("tấn công,"), kd = q("kéo dữ liệu"), nh = q("nhận hóa đơn"), so = q("100.000");
  return (
    <>
      <Title n="01" name="Băng thông" icon="cloud" up={up} />
      <Place x={300} y={930} at={up + 2} s={1.05} move={(t) => ({ rot: t >= tc && t < nh ? Math.sin(t * 1.9) * 2.4 : 0 })}><AppWindow title="Trang tĩnh" note="index.html" heavy={false} /></Place>
      <Place x={300} y={1170} at={kt} out={tc}><Pill text="TỐN 0 ĐỒNG?" icon="check" tone="light" size={28} /></Place>
      {[0, 1, 2, 3].map((k) => <FlyCubes key={k} at={tc + k * 16} x0={k % 2 ? 1060 : 20} y0={700 + k * 120} x1={300} y1={930} n={14} dur={18} lift={90} />)}
      <Place x={300} y={1170} at={kd}><Pill text="BỊ TẤN CÔNG" icon="warn" tone="accent" size={28} /></Place>
      <Place x={800} y={970} at={nh - 4} s={1.05}><Invoice to={100000} at={so - 6} suffix="$+" /></Place>
      <Ring at={so + 4} x={800} y={970} r={380} color={LOW} />
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 300, y: 764 }, { at: nh + 6, x: 800, y: 710 }]} />
    </>
  );
};

// 4 · sáng · được xóa nợ; 3 cách phòng
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const xn = q("xóa nợ,"), kp = q("nhưng không"), cp = q("Cách phòng"), a = q("giới hạn"), b = q("chặn"), c = q("chống tấn công.");
  return (
    <>
      <Place x={540} y={890} at={0} out={cp} s={1.15}><Invoice to={100000} at={-60} suffix="$+" paid={xn} /></Place>
      <Stars at={xn + 2} x={540} y={860} n={22} />
      <Place x={540} y={1260} at={kp} out={cp}><Pill text="KHÔNG PHẢI AI CŨNG MAY" icon="warn" tone="accent" size={26} /></Place>
      <Place x={540} y={720} at={cp}><CheckRow text="Giới hạn chi tiêu" icon="lock" ok={a + 6} /></Place>
      <Place x={540} y={890} at={b - 4}><CheckRow text="Chặn truy cập lạ" icon="search" ok={b + 8} /></Place>
      <Place x={540} y={1060} at={q("đặt trước")}><CheckRow text="Lớp chống tấn công" icon="shield" ok={c} /></Place>
      <Place x={540} y={1250} at={c + 2} s={0.7}><CheckBadge at={c + 4} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 605 }, { at: cp + 8, x: 300, y: 658 }]} />
    </>
  );
};

// 5 · tối · bẫy 2: khả năng tiếp cận
const S6: React.FC<SceneProps> = () => {
  const q = cues(5);
  const up = q("Nếu người"), bp = q("bàn phím,"), an = q("hay ảnh"), kt = q("khiếm thị"), my = q("Ở Mỹ,"), ng = q("hàng nghìn");
  return (
    <>
      <Title n="02" name="Tiếp cận" icon="keyboard" up={up} />
      <Place x={300} y={900} at={up + 2} out={my} s={0.8}><div style={{ position: "relative" }}><KeyboardBoard /><Slash at={bp} w={560} h={220} /></div></Place>
      <Place x={800} y={920} at={an} out={my} s={1}><AltImage /></Place>
      <Place x={540} y={1230} at={kt - 6} out={my}><Pill text="NGƯỜI KHIẾM THỊ BỊ BỎ LẠI" icon="user" tone="accent" size={28} /></Place>
      {[0, 1, 2, 3, 4].map((k) => <Place key={k} x={270 + k * 135} y={960 + Math.abs(k - 2) * 26} at={my + 2 + k * 7} s={0.95} rot={(k - 2) * 7}><LawPaper /></Place>)}
      <Place x={540} y={1280} at={ng} s={1.1}><Pill text="HÀNG NGHÌN VỤ / NĂM" icon="warn" tone="accent" size={32} /></Place>
      <Ring at={ng} x={540} y={960} r={460} color={LOW} />
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 300, y: 814 }, { at: an + 8, x: 800, y: 722 }, { at: my + 34, x: 850, y: 790 }]} />
    </>
  );
};

// 6 · sáng · cách sửa: dùng bằng phím Tab, thêm mô tả ảnh
const S7: React.FC<SceneProps> = () => {
  const q = cues(6);
  const tb = q("phím Tab"), mt = q("thêm mô tả");
  return (
    <>
      <Place x={290} y={830} at={1} s={1.5}><Keycap label="TAB" w={240} press={tb} accent /></Place>
      <Ring at={tb + 2} x={290} y={830} r={280} />
      <Place x={790} y={820} at={6} s={1.05}><AltImage alt="Núi lúc bình minh" ok={mt} /></Place>
      <Place x={540} y={1190} at={3} s={1}><FocusRow items={["Trang chủ", "Giá", "Đăng ký"]} at={tb + 4} every={11} /></Place>
      <Stars at={mt + 12} x={790} y={960} n={14} />
      <Mascot keys={[{ at: 0, x: 540, y: 1140 }, { at: tb, x: 290, y: 742 }, { at: mt + 4, x: 790, y: 612 }]} />
    </>
  );
};

// 7 · tối · bẫy 3: nhắn tin chưa xin phép
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const up = q("Bạn có"), gt = q("gửi tin"), cd = q("chưa đồng ý"), my = q("thì theo"), n5 = q("500"), mn = q("Mười nghìn"), tr = q("năm triệu");
  return (
    <>
      <Title n="03" name="Nhắn tin" icon="chat" up={up} />
      <Place x={300} y={1010} at={up + 2} out={mn} s={0.98}>
        <Phone title="Tin nhắn" comments={[{ at: gt, text: "Giảm 50%!" }, { at: gt + 12, text: "Mua ngay!", hot: true }, { at: gt + 24, text: "Ưu đãi sốc" }, { at: gt + 36, text: "Chỉ hôm nay", hot: true }]} />
      </Place>
      <Place x={790} y={820} at={cd} out={mn}><Pill text="CHƯA ĐỒNG Ý" icon="warn" tone="accent" size={30} /></Place>
      <Place x={790} y={1080} at={my} out={mn} s={1.1}><Coin text="500$" sub="MỖI TIN" d={290} /></Place>
      <Ring at={n5} x={790} y={1080} r={300} />
      <Place x={540} y={940} at={mn - 2} s={1.1}><Multiply a="10.000 tin" b="500$" to={5000000} at={tr} /></Place>
      <Ring at={tr + 8} x={540} y={960} r={480} color={LOW} />
      <Flash at={tr} color={LOW} />
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 10, x: 300, y: 688 }, { at: cd + 6, x: 790, y: 782 }, { at: mn + 8, x: 540, y: 775 }]} />
    </>
  );
};

// 8 · sáng · form có ô đồng ý, lưu bằng chứng
const S9: React.FC<SceneProps> = () => {
  const q = cues(8);
  const od = q("ô đồng ý"), bc = q("lưu lại");
  return (
    <>
      <Place x={540} y={890} at={1} s={1.08}><SignupForm ok={od + 4} /></Place>
      <Ring at={od + 4} x={290} y={930} r={220} color="#4CC38A" />
      <Place x={540} y={1275} at={bc} s={1.1}><Pill text="ĐÃ LƯU BẰNG CHỨNG" icon="lock" tone="accent" size={30} /></Place>
      <Stars at={bc + 6} x={540} y={1260} n={18} />
      <Mascot keys={[{ at: 0, x: 780, y: 592 }]} />
    </>
  );
};

// 9 · tối · bẫy 4: hàm tự gọi lại chính nó
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const up = q("Một công ty"), hd = q("nhận hóa đơn"), so = q("72.000"), dg = q("vì vòng lặp"), cb = q("Cảnh báo"), kk = q("không kịp.");
  return (
    <>
      <Title n="04" name="Tự gọi lại" icon="infinity" up={up} />
      <Place x={290} y={940} at={up + 2} s={0.98}><Recursion at={up + 2} /></Place>
      <Place x={800} y={940} at={hd - 2} s={1.0}><Invoice title="ĐÁM MÂY" to={72000} at={so - 4} dur={30} /></Place>
      <Ring at={so + 10} x={800} y={940} r={380} color={LOW} />
      <Place x={290} y={1245} at={dg} out={cb}><Pill text="KHÔNG ĐIỂM DỪNG" icon="infinity" tone="accent" size={26} /></Place>
      <Place x={540} y={1275} at={cb} s={1}><div style={{ position: "relative" }}><Pill text="CẢNH BÁO NGÂN SÁCH: ĐẾN TRỄ" icon="warn" tone="light" size={28} /></div></Place>
      <Flash at={kk} color={LOW} />
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 10, x: 290, y: 706 }, { at: so + 6, x: 800, y: 692 }]} />
    </>
  );
};

// 10 · sáng · giới hạn phiên bản + điều kiện dừng
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const sp = q("số phiên bản"), dk = q("điều kiện dừng.");
  return (
    <>
      <Place x={290} y={810} at={1} s={0.95}><Recursion at={-40} stop={dk} /></Place>
      <Place x={790} y={810} at={4} s={0.9}><Monitor title="cấu hình" badge="SỬA" lines={[{ at: sp, text: "toi_da_phien_ban: 3" }, { at: dk - 8, text: "if (lan > 5) return" }]} /></Place>
      <Place x={540} y={1130} at={sp - 6} s={0.95}><CheckRow text="Giới hạn số phiên bản" icon="layers" ok={sp + 6} /></Place>
      <Place x={540} y={1280} at={q("và luôn")} s={0.95}><CheckRow text="Có điều kiện dừng" icon="check" ok={dk + 4} /></Place>
      <Ring at={dk} x={290} y={810} r={320} color="#4CC38A" />
      <Mascot keys={[{ at: 0, x: 290, y: 584 }, { at: sp, x: 790, y: 600 }]} />
    </>
  );
};

// 11 · tối · câu lệnh nhờ AI rà cả 4 lỗi
const S12: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(11);
  const ra = q("hãy rà"), c1 = q("băng thông"), c2 = q("lỗi tiếp"), c3 = q("gửi tin"), c4 = q("vòng lặp"), cs = q("rồi chỉ");
  const R: { t: string; i: IconName; at: number }[] = [
    { t: "Băng thông không giới hạn", i: "cloud", at: c1 }, { t: "Lỗi tiếp cận", i: "keyboard", at: c2 }, { t: "Gửi tin chưa xin phép", i: "chat", at: c3 }, { t: "Vòng lặp vô hạn", i: "infinity", at: c4 },
  ];
  return (
    <>
      <Place x={540} y={880} at={1} out={ra} s={1.25}><Monitor title="Trợ lý AI" badge="HỎI AI" lines={[{ at: 6, text: "> nhờ AI tự kiểm tra app" }]} /></Place>
      <Place x={650} y={625} at={ra} s={1.15}><Bubble text="Rà toàn bộ app này" side="right" /></Place>
      {R.map((r, k) => <Place key={r.t} x={540} y={780 + k * 142} at={ra + 6 + k * 5} s={1}><div style={{ opacity: between(f, r.at - 2, r.at + 4, 0.5, 1) }}><CheckRow tone="dark" text={r.t} icon={r.i} ok={r.at + 6} /></div></Place>)}
      <Place x={540} y={1335} at={cs} s={1}><Pill text="CHỈ CÁCH SỬA" icon="spark" tone="accent" size={30} /></Place>
      <Stars at={cs + 6} x={540} y={1320} n={18} />
      <Mascot keys={[{ at: 0, x: 540, y: 592 }, { at: ra + 8, x: 220, y: 716 }]} />
    </>
  );
};

// 12 · sáng · kêu gọi: lưu, follow, bình luận, chia sẻ
const S13: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(12);
  const lu = q("Lưu video"), fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={390} y={1000} at={1} s={1.08}>
        <Phone comments={[{ at: lu + 4, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: bl + 2, text: "Dính lỗi số 1", hot: true }, { at: bl + 12, text: "Mình số 4" }, { at: bl + 22, text: "Cả 4 luôn", hot: true }, { at: cs, text: "Gửi bạn mình" }]} />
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

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13];
