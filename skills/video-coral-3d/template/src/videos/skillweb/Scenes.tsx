import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { between, track } from "../../lib";
import { cues, SceneProps } from "../../scenes/common";
import { Mascot } from "../../components/Chrome";
import { Bubble, CheckBadge, cream, Flash, Gauge, Keycap, Monitor, Phone, Pill, Place, Plane, Ring, Slash, Stars } from "../../components/clay/Clay";
import { NumberTitle } from "../../components/clay/Docs";
import { IconName } from "../../components/clay/Icon";
import { BrowserShot } from "../../components/clay/Media";
import { DesignTile, IconButton, PricingCards, RankList, SlopPage, StageRow, WebShot } from "../../components/clay/Web";

/*
 * Ảnh trong public/skillweb lấy từ chính các repo: ảnh chụp trang GitHub (repo-*.png, 2560×1300) và ảnh kết quả mẫu trong README
 * (taste-*, imp-*, unslop-1..8, hall-*). Vùng an toàn: y≈560–1360.
 */
const IMG = (n: string) => `skillweb/${n}`;
const TOP = { x: 30, y: 320, w: 1400 }, ABOUT = { x: 1550, y: 355, w: 1010 };

/** Mở đầu mỗi skill: thẻ số to giữa sân khấu, tới `up` thu nhỏ lên trên; ảnh chụp repo hiện bên dưới, trượt tới sao + mô tả. */
const SkillIntro: React.FC<{ n: string; name: string; icon: IconName; up: number; repo: string; url: string; lines: number; out?: number }> = ({ n, name, icon, up, repo, url, lines, out }) => (
  <>
    <Place x={540} y={880} at={1} s={1.15} move={(t) => ({ y: track(t, [[up - 6, 880], [up + 6, 605]]), s: track(t, [[up - 6, 1.15], [up + 6, 0.5]]) })}>
      <NumberTitle n={n} name={name} icon={icon} />
    </Place>
    <Place x={540} y={945} at={up - 2} out={out} s={1}>
      <BrowserShot src={IMG(repo)} url={url} imgW={2560} imgH={1300} h={530} focus={[{ at: up - 2, ...TOP }, { at: up + 20, ...ABOUT }]}
        marks={[{ from: up + 24, x: 2272, y: 364, w: 238, h: 82 }, { from: up + 30, x: 1936, y: 586, w: 580, h: 22 + lines * 48 }]} />
    </Place>
  </>
);

// 0 · tối · trang web AI: nền tím, chữ chuyển màu, thẻ đều tăm tắp, giống hàng nghìn trang khác
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const nt = q("nền tím,"), cm = q("chữ chuyển"), th = q("mấy cái thẻ"), yh = q("y hệt");
  const page = <SlopPage bg={between(f, nt - 2, nt + 10, 0, 1)} text={between(f, cm - 2, cm + 10, 0, 1)} cards={between(f, th, th + 22, 0, 1)} />;
  return (
    <>
      {[[250, 760], [830, 760], [250, 1130], [830, 1130], [540, 640], [540, 1250]].map(([x, y], k) => <Place key={k} x={x} y={y} at={yh + k * 4} s={0.5}><SlopPage /></Place>)}
      <Place x={540} y={910} at={-20} s={1.18} move={(t) => ({ s: track(t, [[yh - 4, 1.18], [yh + 10, 0.72]]), y: track(t, [[yh - 4, 910], [yh + 10, 945]]) })}>{page}</Place>
      <Place x={540} y={1290} at={q("chạy thì")} out={nt}><Pill text="CHẠY THÌ CHẠY ĐƯỢC" icon="check" tone="light" size={28} /></Place>
      <Place x={540} y={945} at={yh + 26} s={1.2}><Pill text="GIỐNG HÀNG NGHÌN TRANG" icon="layers" tone="accent" size={30} /></Place>
      <Mascot keys={[{ at: -20, x: 300, y: 603 }, { at: nt, x: 760, y: 603 }, { at: yh + 32, x: 540, y: 905 }]} />
    </>
  );
};

// 1 · tối · khách không tin tưởng, không biết bảo AI sửa chỗ nào
const S2: React.FC<SceneProps> = () => {
  const q = cues(1);
  const kt = q("không tin"), kb = q("mà bạn"), sc = q("sửa chỗ");
  return (
    <>
      <Place x={540} y={800} at={0} s={0.95}><SlopPage /></Place>
      <Place x={300} y={1130} at={kt} s={1.05}><Pill text="KHÁCH LƯỚT QUA" icon="user" tone="light" size={28} /></Place>
      <Ring at={kt} x={300} y={1130} r={240} />
      <Place x={770} y={1240} at={kb + 4} s={1.1}><Bubble text="Làm đẹp hơn đi?" side="right" /></Place>
      <Place x={300} y={1290} at={sc} s={1}><Pill text="SỬA CHỖ NÀO?" icon="search" tone="accent" size={30} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 555 }, { at: sc, x: 850, y: 1196 }]} />
    </>
  );
};

// 2 · sáng · cài "con mắt thiết kế" bằng skill; 5 skill
const NAMES = ["Taste Skill", "Impeccable", "Unslop", "Hallmark", "Web Design Guidelines"];
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(2);
  const cn = q("và bạn"), sk = q("bằng skill."), dl = q("Đây là", 1), n5 = q("5 skill");
  return (
    <>
      <Place x={540} y={900} at={0} out={dl} s={1.2}>
        <Monitor title="Claude" badge="SKILL" lines={[{ at: 4, text: "> thiếu: con mắt thiết kế" }, { at: cn, text: "$ cài skill thiết kế…" }, { at: sk, text: "  ✓ đã có con mắt thiết kế" }]} />
      </Place>
      <Place x={540} y={1280} at={sk} out={dl} s={0.72}><CheckBadge at={sk + 2} /></Place>
      {NAMES.map((n, k) => (
        <Place key={n} x={540} y={650 + k * 145} at={n5 - 12 + k * 6}>
          <div style={{ width: 860, height: 126, ...cream(34), display: "flex", alignItems: "center", gap: 28, padding: "0 26px" }}>
            <div style={{ width: 92, height: 92, borderRadius: 26, background: "linear-gradient(180deg,#E88D75,#C2553C)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}><span style={{ fontWeight: 900, fontSize: 60, color: "#fff", fontFamily: "Inter Tight" }}>{k + 1}</span></div>
            <span style={{ fontWeight: 900, fontSize: 54, letterSpacing: "-0.03em", color: "#1A1614", fontFamily: "Inter Tight", opacity: between(f, n5 - 6 + k * 6, n5 + 4 + k * 6, 0, 1) }}>{n}</span>
          </div>
        </Place>
      ))}
      <Stars at={n5 + 24} x={540} y={940} n={24} spread={460} />
      <Mascot keys={[{ at: 0, x: 320, y: 620 }, { at: n5 + 10, x: 900, y: 590 }]} />
    </>
  );
};

// 3 · tối · 1. Taste Skill: chỉ cần một mô tả ngắn
const S4: React.FC<SceneProps> = () => {
  const q = cues(3);
  const up = q("Bạn chỉ"), vd = q("làm web");
  return (
    <>
      <Place x={540} y={1180} at={6} out={up - 4} s={1}><div style={{ ...cream(30), padding: "26px 44px" }}><Img src={staticFile(IMG("taste-wordmark.png"))} style={{ display: "block", width: 480, height: 116 }} /></div></Place>
      <SkillIntro n="01" name="Taste Skill" icon="spark" up={up} repo="repo-taste.png" url="github.com/Leonxlnx/taste-skill" lines={4} />
      <Place x={560} y={1285} at={vd - 2} s={1.1}><Bubble text="Làm web tiệm cà phê rang xay" side="right" /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 850, y: 684 }]} />
    </>
  );
};

// 4 · sáng · tự chọn màu, phông, bố cục → trang hoàn chỉnh, ảnh thật, hiệu ứng (ảnh mẫu trong repo)
const S5: React.FC<SceneProps> = () => {
  const q = cues(4);
  const m = q("bảng màu,"), p = q("cặp phông"), b = q("bố cục"), d = q("dựng ra"), a = q("có ảnh"), h = q("hiệu ứng"), c = q("công ty");
  return (
    <>
      <Place x={210} y={900} at={Math.min(4, m - 4)} out={d} s={1.05}><DesignTile kind="color" label="Bảng màu" /></Place>
      <Place x={540} y={900} at={p - 3} out={d} s={1.05}><DesignTile kind="type" label="Phông chữ" /></Place>
      <Place x={870} y={900} at={b - 3} out={d} s={1.05}><DesignTile kind="layout" label="Bố cục" /></Place>
      <Place x={540} y={940} at={d + 2} out={a - 2} s={1.08}><WebShot src={IMG("taste-tracewell.jpg")} /></Place>
      <Place x={540} y={940} at={a - 2} out={h - 2} s={1.08}><WebShot src={IMG("taste-haus.jpg")} /></Place>
      <Place x={540} y={940} at={h - 2} s={1.08} move={(t) => ({ s: track(t, [[h, 1.08], [h + 60, 1.12]]) })}><WebShot src={IMG("taste-late-rally.jpg")} /></Place>
      <Place x={540} y={1325} at={d + 8}><Pill text="MẪU THẬT TRONG REPO" icon="code" tone="light" size={24} /></Place>
      <Stars at={c} x={540} y={940} n={24} spread={480} />
      <Mascot keys={[{ at: 0, x: 210, y: 726 }, { at: p + 4, x: 540, y: 726 }, { at: b + 4, x: 870, y: 726 }, { at: d + 12, x: 860, y: 612 }]} />
    </>
  );
};

// 5 · tối · 2. Impeccable: ngôn ngữ thiết kế, "nổi bật hơn" → biết phải đổi gì
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(5);
  const up = q("Nó cho"), bn = q("bạn chỉ"), nb = q("nổi bật"), bi = q("là nó biết");
  return (
    <>
      <SkillIntro n="02" name="Impeccable" icon="star" up={up} repo="repo-impeccable.png" url="github.com/pbakaus/impeccable" lines={4} out={bn} />
      <Place x={540} y={722} at={bn + 2} s={1.1}><Bubble text="Làm bảng giá nổi bật hơn" side="right" /></Place>
      <Place x={540} y={1050} at={bn + 8} s={1.1}><PricingCards bold={between(f, nb + 4, nb + 18, 0, 1)} /></Place>
      <Ring at={nb + 8} x={540} y={1040} r={360} />
      <Place x={540} y={1320} at={bi}><Pill text="/impeccable bolder" icon="terminal" tone="accent" size={28} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 850, y: 684 }, { at: bn + 14, x: 210, y: 872 }]} />
    </>
  );
};

// 6 · sáng · chấm điểm + chỉ ra nên sửa gì trước; ảnh không có / có Impeccable trong README
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(6);
  const cd = q("chấm điểm"), cr = q("chỉ ra");
  return (
    <>
      <Place x={285} y={760} at={1} s={1}><WebShot src={IMG("imp-without.jpg")} w={490} tag="KHÔNG CÓ" /></Place>
      <Place x={795} y={760} at={8} s={1}><WebShot src={IMG("imp-with.jpg")} w={490} tag="CÓ IMPECCABLE" good /></Place>
      <Place x={285} y={1160} at={cd - 6} s={1.18}><Gauge value={between(f, cd, cd + 26, 0.08, 0.62)} unit="ĐIỂM" label="THIẾT KẾ" /></Place>
      <Place x={795} y={1165} at={cr - 4}><RankList at={cr} items={["Thứ bậc chữ", "Màu nút chính", "Khoảng cách"]} /></Place>
      <Mascot keys={[{ at: 0, x: 285, y: 595 }, { at: cr + 4, x: 795, y: 595 }]} />
    </>
  );
};

// 7 · tối · 3. Unslop: gõ lệnh, bảo sửa trang quản trị
const S8: React.FC<SceneProps> = () => {
  const q = cues(7);
  const up = q("Gõ lệnh"), ba = q("rồi bảo");
  return (
    <>
      <SkillIntro n="03" name="Unslop" icon="bolt" up={up} repo="repo-unslop.png" url="github.com/heydamir/unslop" lines={3} />
      <Place x={540} y={1285} at={ba - 4} s={1.1}><Bubble text="/unslop sửa trang quản trị" side="right" /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 850, y: 684 }]} />
    </>
  );
};

// 8 · sáng · Unslop sửa dần (8 khung thật trong README) rồi so trước/sau
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(8);
  const ms = q("màu sắc,"), kc = q("khoảng cách,"), bt = q("biểu tượng"), cc = q("câu chữ,"), bi = q("biến một"), tt = q("thành giao diện");
  const steps: [number, number, string][] = [[0, 1, "TRƯỚC KHI SỬA"], [ms - 2, 5, "MÀU SẮC"], [q("phông chữ,") - 2, 5, "PHÔNG CHỮ"], [kc - 2, 6, "KHOẢNG CÁCH"], [bt - 2, 6, "BIỂU TƯỢNG"], [cc - 2, 7, "CÂU CHỮ"]];
  const cur = steps.filter((s) => f >= s[0]).pop()!;
  const pic = (n: number, size: number) => <Img src={staticFile(IMG(`unslop-${n}.jpg`))} style={{ display: "block", width: size, height: size, borderRadius: 26 }} />;
  return (
    <>
      <Place x={540} y={940} at={0} out={bi - 2} s={1}>
        <div style={{ position: "relative", width: 744, height: 744, ...cream(40), padding: 22 }}>
          {[1, 5, 6, 7].map((n) => <div key={n} style={{ position: "absolute", left: 22, top: 22, opacity: n === 1 ? 1 : between(f, steps.find((s) => s[1] === n)![0], steps.find((s) => s[1] === n)![0] + 7, 0, 1) }}>{pic(n, 700)}</div>)}
        </div>
      </Place>
      <Place x={540} y={1320} at={2} out={bi - 2} s={1.15}><Pill text={cur[2]} icon={cur[1] === 1 ? "warn" : "check"} tone="accent" size={32} /></Place>
      <Place x={285} y={900} at={bi} s={1}><div style={{ ...cream(30), padding: 14 }}>{pic(1, 462)}</div></Place>
      <Place x={285} y={1190} at={bi + 4}><Pill text="LÀM VỘI" icon="warn" tone="light" size={30} /></Place>
      <Place x={795} y={900} at={tt - 2} s={1}><div style={{ ...cream(30), padding: 14 }}>{pic(8, 462)}</div></Place>
      <Place x={795} y={1190} at={tt + 4}><Pill text="TỬ TẾ" icon="check" tone="accent" size={30} /></Place>
      <Flash at={ms} />
      <Stars at={tt + 6} x={795} y={900} n={22} />
      <Mascot keys={[{ at: 0, x: 780, y: 572 }, { at: bi + 8, x: 285, y: 657 }, { at: tt + 8, x: 795, y: 657 }]} />
    </>
  );
};

// 9 · tối · 4. Hallmark: chống trang nào cũng giống nhau
const S10: React.FC<SceneProps> = () => {
  const q = cues(9);
  const up = q("Hallmark.", 0, 10), tr = q("việc trang");
  return (
    <>
      <SkillIntro n="04" name="Hallmark" icon="layers" up={up} repo="repo-hallmark.png" url="github.com/Nutlope/hallmark" lines={2} out={tr + 4} />
      {[210, 540, 870].map((x, k) => <Place key={x} x={x} y={960} at={tr + 3 + k * 3} s={0.42}><div style={{ position: "relative" }}><SlopPage /><Slash at={tr + 16 + k * 4} w={760} h={520} /></div></Place>)}
      <Place x={540} y={1190} at={tr + 20}><Pill text="KHÔNG GIỐNG NHAU NỮA" icon="layers" tone="accent" size={28} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 850, y: 684 }, { at: tr + 14, x: 540, y: 850 }]} />
    </>
  );
};

// 10 · sáng · 50 chủ đề; 5 trang tiếp theo không trùng nhau (ảnh chủ đề thật)
const S11: React.FC<SceneProps> = () => {
  const q = cues(10);
  const ml = q("mỗi lần"), hr = q("hướng thiết"), n5 = q("nên 5"), kt = q("không trùng");
  const GRID = ["dusk", "cobalt", "studio", "atelier", "ribbon", "furrow"], FIVE = ["studio", "dusk", "dose", "ribbon", "atelier"];
  return (
    <>
      {GRID.map((n, k) => <Place key={n} x={285 + (k % 2) * 510} y={700 + Math.floor(k / 2) * 255} at={k < 2 ? 1 + k * 3 : k * 4} out={ml} s={1}><WebShot src={IMG(`hall-${n}.jpg`)} w={370} /></Place>)}
      <Place x={540} y={940} at={ml + 2} out={hr} s={1.08}><WebShot src={IMG("hall-furrow.jpg")} /></Place>
      <Place x={540} y={940} at={hr} out={n5} s={1.08}><WebShot src={IMG("hall-cobalt.jpg")} /></Place>
      {FIVE.map((n, k) => <Place key={n} x={[285, 795, 540, 285, 795][k]} y={[720, 720, 945, 1170, 1170][k]} at={n5 + 2 + k * 6} s={1} rot={[-3, 3, 0, 3, -3][k]} z={k === 2 ? 2 : 1}><WebShot src={IMG(`hall-${n}.jpg`)} w={k === 2 ? 520 : 460} /></Place>)}
      <Stars at={kt} x={540} y={945} n={26} spread={480} />
      <Mascot keys={[{ at: 0, x: 285, y: 577 }, { at: ml + 8, x: 860, y: 612 }, { at: n5 + 10, x: 795, y: 566 }]} />
    </>
  );
};

// 11 · tối · 5. Web Design Guidelines: rà code, nút thiếu nhãn, chỉ đúng file và dòng
const S12: React.FC<SceneProps> = () => {
  const q = cues(11);
  const up = q("Nó rà"), kn = q("khả năng"), tn = q("trải nghiệm"), nu = q("ví dụ nút"), th = q("thiếu nhãn,"), rc = q("rồi chỉ"), fd = q("đúng file");
  return (
    <>
      <SkillIntro n="05" name="Web Design Guidelines" icon="search" up={up} repo="repo-wdg.png" url="github.com/vercel-labs/agent-skills" lines={2} out={nu} />
      <Place x={290} y={1290} at={kn} out={nu}><Pill text="LỖI TIẾP CẬN" icon="keyboard" tone="accent" size={28} /></Place>
      <Place x={760} y={1290} at={tn} out={nu}><Pill text="LỖI TRẢI NGHIỆM" icon="user" tone="light" size={28} /></Place>
      <Place x={540} y={860} at={nu} s={1.35} move={(t) => ({ y: track(t, [[rc - 4, 860], [rc + 6, 760]]), s: track(t, [[rc - 4, 1.35], [rc + 6, 0.9]]) })}><IconButton icon="search" label="Tìm kiếm" ok={fd + 22} /></Place>
      <Place x={540} y={1130} at={nu + 10} out={rc - 4} s={1.1}><Pill text="NÚT NÀY LÀ GÌ?" icon="search" tone="light" size={32} /></Place>
      <Ring at={th} x={540} y={860} r={340} color="#E5484D" />
      <Place x={540} y={1130} at={rc} s={1.05}><Monitor title="kết quả rà soát" badge="FILE:DÒNG" lines={[{ at: rc + 2, text: "Header.tsx:42" }, { at: rc + 8, text: "  nút thiếu nhãn", color: "#F4C3B2" }, { at: fd + 10, text: "Card.tsx:18" }, { at: fd + 16, text: "  ảnh thiếu mô tả", color: "#F4C3B2" }]} /></Place>
      <Mascot keys={[{ at: 0, x: 540, y: 732 }, { at: up + 8, x: 850, y: 684 }, { at: nu + 8, x: 760, y: 728 }, { at: rc + 10, x: 305, y: 890 }]} />
    </>
  );
};

// 12 · sáng · nên dùng skill nào lúc nào
const S13: React.FC<SceneProps> = () => {
  const q = cues(12);
  const ta = q("Taste Skill"), ha = q("Hallmark"), bd = q("bắt đầu,"), im = q("Impeccable"), un = q("Unslop"), cs = q("chỉnh sửa,"), wd = q("Web Design"), lm = q("đưa lên");
  return (
    <>
      <Place x={540} y={720} at={1}><StageRow stage="Bắt đầu" icon="spark" on={bd - 4} skills={[{ name: "Taste Skill", at: ta }, { name: "Hallmark", at: ha }]} /></Place>
      <Place x={540} y={950} at={6}><StageRow stage="Chỉnh sửa" icon="bolt" on={cs - 4} skills={[{ name: "Impeccable", at: im }, { name: "Unslop", at: un }]} /></Place>
      <Place x={540} y={1180} at={11}><StageRow stage="Trước khi đăng" icon="shield" on={lm - 4} skills={[{ name: "Web Design Guidelines", at: wd }]} /></Place>
      <Stars at={lm + 6} x={540} y={1180} n={22} spread={420} />
      <Mascot keys={[{ at: 0, x: 860, y: 628 }]} />
    </>
  );
};

// 13 · sáng · kêu gọi: lưu, follow, bình luận skill muốn thử, chia sẻ
const S14: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(13);
  const lu = q("Lưu video"), fo = q("follow"), bl = q("bình luận"), cs = q("chia sẻ");
  const fly = Math.max(0, f - cs - 4);
  return (
    <>
      <Place x={390} y={1000} at={1} s={1.08}>
        <Phone comments={[{ at: lu + 4, text: "Lưu lại đã" }, { at: fo + 8, text: "Follow rồi nha" }, { at: bl + 4, text: "Thử Unslop", hot: true }, { at: bl + 14, text: "Taste Skill ạ" }, { at: bl + 24, text: "Hallmark!", hot: true }, { at: cs, text: "Gửi bạn mình" }]} />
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

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
