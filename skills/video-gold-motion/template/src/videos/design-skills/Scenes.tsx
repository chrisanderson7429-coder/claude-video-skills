// Video "3 skill thiết kế cho Claude Code" — motion graphics vàng gold.
// Nguồn: heydamir/unslop (CC-BY-4.0), kaankiziltug/logo-design-skill (MIT), patch-gg/pixelfx (MIT).
// Ảnh/video thật lấy từ repo; logo trong ảnh Logo Design là thương hiệu hư cấu (fictional brief) của repo.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import {
  K, FONT, Beats, Big, Chip, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Kicker, KWords, Mono, TitleCard, Typed, XMark, enter, lerp, spr,
} from "../../components/motion/kit";
import { BrandTile, Pill, ShotSwap, StepRow, col, row } from "../../components/motion/blocks";

type SceneProps = { end: number };
const M = (f: string) => `design-skills/media/${f}`;
const CLAUDE = "#D97757";
const ClaudeLogo = ({ size = 110 }: { size?: number }) => <BrandTile path={LOGO_PATHS.claude} size={size} bg="#F4EFE6" color={CLAUDE} />;

/** Viên nhãn sáng lên khi giọng đọc tới mốc `at`. */
const LitPills: React.FC<{ y: number; items: [string, string, number][]; size?: number }> = ({ y, items, size = 32 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 40, top: y, width: 1000, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
      {items.map(([ic, t, at]) => {
        const lit = f >= at;
        return <div key={t} style={{ ...row, gap: 12, padding: `${size * 0.5}px ${size * 0.8}px`, borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.26, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", ...enter(f, at - 6, { y: 20, s: 0.6 }) }}><Ico name={ic} size={size * 1.05} color={lit ? "#1A1306" : K.muted} />{t}</div>;
      })}
    </div>
  );
};

/** Dòng có dấu X đỏ: điều không nên làm. */
const NotRow: React.FC<{ at: number; y: number; icon: string; text: string }> = ({ at, y, icon, text }) => (
  <>
    <Glass at={at} x={90} y={y} w={900} h={180} pad={26} style={{ ...row, gap: 24 }}>
      <IcoTile name={icon} size={128} />
      <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.26, flex: 1 }}>{text}</span>
    </Glass>
    <XMark at={at + 6} x={122} y={y + 30} size={124} />
  </>
);

/** Ảnh vuông bo góc có nhãn (ảnh thật từ repo). */
const Photo: React.FC<{ at: number; src: string; x: number; y: number; w: number; h: number; label?: string; tone?: "warn" | "ok" }> = ({ at, src, x, y, w, h, label, tone }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const c = tone === "warn" ? K.warn : tone === "ok" ? K.ok : K.accent;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, ...enter(f, at, { y: 50, s: 0.85, blur: 14 }) }}>
      <div style={{ width: w, height: h, borderRadius: 26, overflow: "hidden", border: `2.5px solid ${c}`, boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 40px ${tone === "warn" ? "rgba(255,77,77,0.35)" : K.accentGlow}` }}>
        <Img src={staticFile(src)} style={{ width: w, height: h, objectFit: "cover" }} />
      </div>
      {label && <div style={{ marginTop: 14, textAlign: "center" }}><Pill tone={tone ?? "accent"} size={28}>{label}</Pill></div>}
    </div>
  );
};

/* ═════════════ 0 · Mở đầu ═════════════ */
export const D0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const three: [string, string, string][] = [["monitor", "Giao diện", "giao diện,"], ["star", "Logo", "logo"], ["layers", "Hiệu ứng pixel", "hiệu ứng pixel"]];
  return (
    <Beats noIntro end={end} list={[
      {
        a: q("Ba skill"), t: "zoom", el: (
          <>
            <In at={0} x={90} y={280} w={900} style={{ ...col }}><ClaudeLogo size={170} /></In>
            <In at={4} x={90} y={480} w={900} style={{ textAlign: "center" }}><Big size={56} style={{ textTransform: "none" }}>Claude Code</Big></In>
            {three.map(([ic, t, ph], k) => (
              <Glass key={t} at={q(ph, 0, -6)} x={60 + k * 330} y={640} w={300} h={300} pad={20} on={q(ph)} style={{ ...col }}>
                <IcoTile name={ic} size={120} on={f >= q(ph)} />
                <div style={{ marginTop: 22, fontSize: 36, fontWeight: 700, lineHeight: 1.26 }}>{t}</div>
              </Glass>
            ))}
            <Chip at={q("có định hướng hơn,", 0, -2)} x={310} y={1000} size={38}>Có định hướng hơn</Chip>
          </>
        ),
      },
      {
        a: q("thay vì chỉ tạo", 0, -3), t: "whipL", el: (
          <>
            <Photo at={q("thay vì chỉ tạo", 0, -3)} src={M("us_before.jpg")} x={190} y={280} w={700} h={700} label="Chạy được, nhưng như bản mẫu" tone="warn" />
          </>
        ),
      },
      {
        a: q("Mỗi skill", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("Mỗi skill", 0, -3)} y={290} size={78} text="Mỗi skill một phần" hot={["một", "phần"]} step={2} />
            {([["unslop", "Giao diện", "monitor"], ["Logo Design", "Logo", "star"], ["Pixel FX", "Hiệu ứng pixel", "layers"]] as const).map(([s, t, ic], k) => (
              <Glass key={s} at={q("Mỗi skill", 0, 4 + k * 5)} x={90} y={470 + k * 200} w={900} h={170} pad={24} on={q("thiết kế", 0, k * 3)} style={{ ...row, gap: 22 }}>
                <IcoTile name={ic} size={120} on />
                <span style={{ fontSize: 44, fontWeight: 800, flex: 1 }}>{s}</span>
                <Mono size={30} color={K.accentHi}>{t}</Mono>
              </Glass>
            ))}
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · unslop ═════════════ */
export const D1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const ra = q("Nó rà", 0, -3);
  const sd = q("Sau đó,", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Đầu tiên"), t: "zoom", el: <TitleCard at={q("Đầu tiên")} n={1} name="unslop" repo="github.com/heydamir/unslop" /> },
      {
        a: ra, t: "whipL", el: (
          <>
            <DarkShot at={ra} src={M("us_before.jpg")} url="Trước: giao diện “AI-looking”" ar={1} x={140} y={280} w={800} h={760} looks={[{ at: 0, fx: 0.5, fy: 0.3, z: 1 }]}
              marks={[{ at: q("màu chuyển sắc", 0, 0), x: 0.4, y: 0.3, w: 0.55, h: 0.4 }]} />
            <LitPills y={1090} items={[["palette", "Màu chuyển sắc lạm dụng", q("màu chuyển sắc")]]} size={34} />
          </>
        ),
      },
      {
        a: q("ánh sáng thừa,", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("ánh sáng thừa,", 0, -3)} y={290} size={78} text="Dấu hiệu rập khuôn" hot={["rập", "khuôn"]} step={2} />
            {([["star", "Ánh sáng thừa", "ánh sáng thừa,"], ["edit", "Chữ thiếu phân cấp", "chữ thiếu phân cấp"], ["layers", "Khoảng cách lệch", "khoảng cách lệch."]] as const).map(([ic, t, ph], k) => (
              <StepRow key={t} at={q(ph, 0, -6)} on={q(ph)} y={470 + k * 210} h={170} icon={ic} label={t} warn done={q(ph, 0, 6)} />
            ))}
          </>
        ),
      },
      {
        a: sd, t: "tilt", el: (
          <>
            <ShotSwap at={sd} x={140} y={280} w={800} h={760} url="unslop" list={[
              { at: 0, src: M("us_mid.jpg"), ar: 1, fx: 0.5, fy: 0.3, url: "unslop · đề xuất hướng" },
              { at: q("trước khi sửa", 0, 0), src: M("us_dash_after.jpg"), ar: 1, fx: 0.5, fy: 0.25, z: 1.25, url: "unslop · sau khi sửa" },
            ]} />
            <LitPills y={1090} items={[["eye", "Đề xuất hướng", q("đề xuất hướng thiết kế")], ["edit", "Sửa từng phần", q("sửa từng phần.")]]} size={34} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 2 · Cách dùng unslop ═════════════ */
export const D2: React.FC<SceneProps> = ({ end }) => {
  const q = cues(2);
  const f = useCurrentFrame();
  const ok = q("duyệt hướng đi", 0, 4);
  return (
    <Beats end={end} list={[
      {
        a: q("Bạn có thể bắt đầu"), t: "zoom", el: (
          <>
            <In at={q("Bạn có thể bắt đầu")} x={90} y={300} w={900} style={{ ...col }}><IcoTile name="monitor" size={220} on /></In>
            <KWords at={q("một màn hình cụ thể,", 0, -4)} y={600} size={70} text={"Sửa một màn hình\ncụ thể"} hot={["một", "màn", "hình"]} step={2} />
          </>
        ),
      },
      {
        a: q("chẳng hạn", 0, -3), t: "whipL", el: <Photo at={q("chẳng hạn", 0, -3)} src={M("us_before.jpg")} x={190} y={280} w={700} h={700} label="Trang tổng quan quá rối" tone="warn" />,
      },
      {
        a: q("Hãy mô tả", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("Hãy mô tả", 0, -3)} y={290} size={80} text="Mô tả cho Claude" hot={["Claude"]} step={2} />
            <StepRow at={q("người dùng", 0, -6)} on={q("người dùng")} y={470} h={190} icon="user" label="Người dùng" sub="ví dụ: kế toán, xem số liệu mỗi sáng" />
            <StepRow at={q("mục tiêu sản phẩm,", 0, -6)} on={q("mục tiêu sản phẩm,")} y={700} h={190} icon="target" label="Mục tiêu sản phẩm" sub="ví dụ: thấy khoản quá hạn trong 5 giây" />
          </>
        ),
      },
      {
        a: q("rồi duyệt", 0, -3), t: "zoom", el: (
          <>
            <Photo at={q("rồi duyệt", 0, -3)} src={M("us_mid.jpg")} x={240} y={280} w={600} h={600} />
            <div style={{ position: "absolute", left: 0, top: 940, width: 1080, ...col }}>
              <div style={{ padding: "26px 60px", borderRadius: 999, fontFamily: FONT, fontWeight: 800, fontSize: 44, background: f >= ok ? K.accent : "rgba(255,255,255,0.08)", color: f >= ok ? "#1A1306" : K.text, border: `2px solid ${K.accent}`, scale: String(f >= ok ? 0.94 + 0.06 * spr(f, ok, 10, 170) : 1), ...enter(f, q("rồi duyệt"), { y: 20 }) }}>✓ Duyệt hướng này</div>
            </div>
            <Cursor at={ok - 16} click={ok} from={[900, 1300]} to={[620, 990]} />
          </>
        ),
      },
      {
        a: q("Đừng đổi", 0, -3), t: "spin", el: (
          <>
            <NotRow at={q("Đừng đổi", 0, -3)} y={360} icon="layers" text="Đổi toàn bộ giao diện một lần" />
            <Glass at={q("chưa xem kết quả.", 0, -4)} x={90} y={600} w={900} h={180} tone="accent" pad={26} style={{ ...row, gap: 24 }}>
              <Ico name="eye" size={100} color="#1A1306" /><span style={{ fontSize: 42, fontWeight: 800, color: "#1A1306" }}>Xem kết quả trước</span>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Logo Design ═════════════ */
export const D3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const br = q("Skill này đi từ", 0, -3);
  const svg = q("dựng bản SVG", 0, -3);
  const pick = q("Bạn chọn hướng", 0, -3);
  return (
    <Beats end={end} list={[
      { a: q("Tiếp theo"), t: "zoom", el: <TitleCard at={q("Tiếp theo")} n={2} name="Logo Design" repo="github.com/kaankiziltug/logo-design-skill" /> },
      {
        a: br, t: "whipL", el: (
          <>
            <DarkShot at={br} src={M("logo_alderpeak-concepts.jpg")} url="Alderpeak (fictional brief) · logo concepts" ar={1074 / 1600} x={40} y={290} w={1000} h={680} looks={[{ at: 0, fx: 0.5, fy: 0.1, z: 1.05 }]} />
            <LitPills y={1020} items={[["file", "Thông tin thương hiệu", q("thông tin thương hiệu")], ["star", "Các phương án logo", q("phương án logo,")]]} size={32} />
          </>
        ),
      },
      {
        a: svg, t: "zoom", el: (
          <>
            <DarkShot at={svg} src={M("logo_alderpeak-concepts.jpg")} url="Kiểm tra: kích thước nhỏ & một màu" ar={1074 / 1600} x={40} y={290} w={1000} h={600}
              looks={[{ at: 0, fx: 0.14, fy: 0.5, z: 2.6 }, { at: q("kích thước nhỏ", 0, -4), fx: 0.1, fy: 0.84, z: 3.6 }]} />
            <LitPills y={940} items={[["file", "SVG", q("dựng bản SVG")], ["search", "Kích thước nhỏ", q("kích thước nhỏ")], ["palette", "Dạng một màu", q("một màu.")]]} size={32} />
          </>
        ),
      },
      {
        a: pick, t: "tilt", el: (
          <>
            <ShotSwap at={pick} x={40} y={290} w={1000} h={680} url="Logo Design" list={[
              { at: 0, src: M("logo_calmera-concepts.jpg"), ar: 984 / 1600, fx: 0.5, fy: 0.2, z: 1.15, url: "Calmera (fictional) · chọn hướng" },
              { at: q("bộ nhận diện.", 0, -6), src: M("logo_alderpeak-board.jpg"), ar: 800 / 1280, fx: 0.5, fy: 0.3, z: 1.05, url: "Alderpeak (fictional) · bộ nhận diện" },
            ]} />
            <LitPills y={1020} items={[["target", "Chọn hướng trước", q("chọn hướng trước,")], ["layers", "Rồi mới bộ nhận diện", q("bộ nhận diện.")]]} size={32} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 4 · Thư viện logo & pháp lý ═════════════ */
export const D4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  return (
    <Beats end={end} list={[
      {
        a: q("Thư viện logo thật"), t: "zoom", el: (
          <>
            <In at={q("Thư viện logo thật")} x={90} y={290} w={900} style={{ ...col }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 150, lineHeight: 1.1, background: "linear-gradient(180deg, #FFF1CC 0%, #E6BE63 40%, #D4A843 65%, #7E5C17 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>1.400+</div>
              <Kicker size={30} color={K.muted}>logo SVG thật trong thư viện</Kicker>
            </In>
            <StepRow at={q("học cách xây dựng", 0, -6)} on={q("học cách xây dựng")} y={620} h={170} icon="book" label="Học cách xây dựng" done={q("học cách xây dựng", 0, 6)} />
            <StepRow at={q("tránh giống nhau,", 0, -6)} on={q("tránh giống nhau,")} y={820} h={170} icon="eye" label="Tránh giống nhau" done={q("tránh giống nhau,", 0, 6)} />
          </>
        ),
      },
      {
        a: q("không phải kho", 0, -3), t: "spin", el: <NotRow at={q("không phải kho", 0, -3)} y={480} icon="download" text="Kho lấy logo của thương hiệu khác" />,
      },
      {
        a: q("Kết quả vẫn cần", 0, -3), t: "rise", el: (
          <>
            <KWords at={q("Kết quả vẫn cần", 0, -3)} y={290} size={66} text="Vẫn cần người kiểm" hot={["người"]} step={2} />
            <StepRow at={q("người kiểm tra,", 0, -6)} on={q("người kiểm tra,")} y={470} h={190} icon="user" label="Người kiểm tra" done={q("người kiểm tra,", 0, 6)} />
            <StepRow at={q("quyền nhãn hiệu.", 0, -6)} on={q("quyền nhãn hiệu.")} y={700} h={190} icon="shield" label="Quyền nhãn hiệu" done={q("quyền nhãn hiệu.", 0, 6)} />
          </>
        ),
      },
      {
        a: q("Kiểm tra bằng skill", 0, -3), t: "zoom", el: (
          <>
            <Glass at={q("Kiểm tra bằng skill", 0, -3)} x={190} y={320} w={700} h={210} tone="accent" r={44} style={{ ...col }}>
              <Big size={60} color="#1A1306">Skill kiểm tra</Big>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 560, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 130, lineHeight: 1.26, color: K.warn, ...enter(f, q("không thay thế", 0, -4), { y: 0, s: 0.2 }) }}>≠</div>
            <Glass at={q("tra cứu pháp lý.", 0, -4)} x={190} y={760} w={700} h={210} pad={30} style={{ ...row, gap: 24, justifyContent: "center" }}>
              <IcoTile name="shield" size={130} on /><span style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.26 }}>Tra cứu<br />pháp lý</span>
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Pixel FX ═════════════ */
export const D5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const pal = q("đổi bảng màu,", 0, -3);
  const hue = lerp(f, q("đổi bảng màu,"), q("đổi bảng màu,", 0, 24), 0, 160);
  return (
    <Beats end={end} list={[
      { a: q("Cuối cùng"), t: "zoom", el: <TitleCard at={q("Cuối cùng")} n={3} name="Pixel FX" repo="github.com/patch-gg/pixelfx" /> },
      {
        a: q("phù hợp khi", 0, -3), t: "whipL", el: (
          <>
            <DarkShot at={q("phù hợp khi", 0, -3)} src={M("px_acts.mp4")} video={{ from: 0, rate: 1.2 }} url="pixelfx · hiệu ứng trong game" ar={960 / 1182} x={90} y={280} w={900} h={760} />
            <LitPills y={1080} items={[["play", "Game", q("game")], ["monitor", "Giao diện pixel", q("phong cách pixel.")]]} size={34} />
          </>
        ),
      },
      {
        a: q("Bạn có thể chọn", 0, -3), t: "zoom", el: (
          <>
            <DarkShot at={q("Bạn có thể chọn", 0, -3)} src={M("px_montage.mp4")} video={{ from: 0, rate: 1 }} url="pixelfx · 244 hiệu ứng" ar={624 / 1188} x={40} y={300} w={1000} h={620} looks={[{ at: 0, fx: 0.5, fy: 0.3, z: 1.15 }]} />
            <LitPills y={970} items={[["star", "Lửa", q("lửa,")], ["warn", "Sét", q("sét")], ["target", "Vụ nổ", q("vụ nổ,")]]} size={36} />
          </>
        ),
      },
      {
        a: pal, t: "rise", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, filter: `hue-rotate(${hue}deg)` }}>
              <DarkShot at={pal} src={M("px_montage.mp4")} video={{ from: 2, rate: 1 }} url="pixelfx · đổi bảng màu" ar={624 / 1188} x={90} y={280} w={900} h={470} looks={[{ at: 0, fx: 0.1, fy: 0.15, z: 2.4 }]} />
            </div>
            <In at={q("các khung hình", 0, -4)} x={40} y={800} w={1000}>
              <div style={{ borderRadius: 18, overflow: "hidden", border: `2px solid ${K.accent}`, boxShadow: `0 0 40px ${K.accentGlow}` }}><Img src={staticFile(M("px_sheet.png"))} style={{ width: 1000, display: "block", imageRendering: "pixelated" }} /></div>
              <div style={{ marginTop: 12, textAlign: "center" }}><Mono size={26} color={K.accentHi}>sprite sheet · 6 khung hình</Mono></div>
            </In>
            <LitPills y={1050} items={[["palette", "Đổi bảng màu", q("đổi bảng màu,")], ["layers", "Xuất khung hình", q("các khung hình")], ["edit", "Claude viết thêm", q("Claude viết thêm.")]]} size={28} />
          </>
        ),
      },
      {
        a: q("Hiệu ứng mới", 0, -3), t: "spin", el: (
          <>
            <KWords at={q("Hiệu ứng mới", 0, -3)} y={290} size={80} text="Hiệu ứng mới" hot={["mới"]} step={2} />
            <StepRow at={q("xem chuyển động", 0, -6)} on={q("xem chuyển động")} y={470} h={190} icon="play" label="Xem chuyển động" done={q("xem chuyển động", 0, 6)} />
            <StepRow at={q("chỉnh lại.", 0, -6)} on={q("chỉnh lại.")} y={700} h={190} icon="edit" label="Chỉnh lại" done={q("chỉnh lại.", 0, 6)} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 6 · Cách thử ═════════════ */
export const D6: React.FC<SceneProps> = ({ end }) => {
  const q = cues(6);
  const f = useCurrentFrame();
  return (
    <Beats end={end} list={[
      {
        a: q("Để thử,"), t: "zoom", el: (
          <>
            <KWords at={q("Để thử,")} y={290} size={80} text="Chọn một skill" hot={["một"]} step={2} />
            <div style={{ position: "absolute", left: 60, top: 450, width: 960, ...row, gap: 24 }}>
              {["unslop", "Logo Design", "Pixel FX"].map((s, k) => {
                const on = k === 0 && f >= q("đúng nhu cầu");
                return <div key={s} style={{ flex: 1, height: 150, borderRadius: 26, ...col, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: on ? "#1A1306" : K.text, background: on ? K.accent : "rgba(255,255,255,0.06)", border: `2px solid ${on ? K.accent : K.line}`, ...enter(f, q("một skill", 0, k * 3), { y: 30, s: 0.6 }) }}>{s}</div>;
              })}
            </div>
            <Glass at={q("cài plugin", 0, -6)} x={40} y={660} w={1000} pad={30} on={q("kho chính thức.")}>
              <div style={{ ...row, gap: 14 }}><GithubMark size={40} color={K.text} /><span style={{ fontSize: 34, fontWeight: 700 }}>Cài từ kho chính thức</span></div>
              <div style={{ marginTop: 20, padding: "18px 22px", borderRadius: 16, background: "rgba(0,0,0,0.4)" }}>
                <Mono size={24} color={K.accentHi}>$ <Typed at={q("cài plugin", 0, 0)} text="claude plugin install unslop --marketplace heydamir/unslop" cps={2.4} /></Mono>
              </div>
            </Glass>
          </>
        ),
      },
      {
        a: q("Mã nguồn mở", 0, -3), t: "spin", el: (
          <>
            <Glass at={q("Mã nguồn mở", 0, -3)} x={90} y={340} w={900} h={190} pad={30} style={{ ...row, gap: 24 }}>
              <div style={{ width: 130, height: 130, borderRadius: 34, ...col, background: "rgba(255,255,255,0.08)" }}><GithubMark size={86} color="#FFF" /></div>
              <span style={{ fontSize: 46, fontWeight: 800, flex: 1 }}>Mã nguồn mở</span>
            </Glass>
            <div style={{ position: "absolute", left: 0, top: 560, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 120, lineHeight: 1.26, color: K.warn, ...enter(f, q("không có nghĩa", 0, -4), { y: 0, s: 0.2 }) }}>≠</div>
            <In at={q("mọi thứ miễn phí,", 0, -4)} x={90} y={760} w={900} style={{ textAlign: "center" }}><Big size={64}>Mọi thứ miễn phí</Big></In>
          </>
        ),
      },
      {
        a: q("Claude và dịch vụ", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("Claude và dịch vụ", 0, -3)} y={290} size={80} text="Có thể tính phí" hot={["tính", "phí"]} step={2} />
            <Glass at={q("Claude và dịch vụ", 0, 0)} x={90} y={470} w={900} h={190} pad={28} on={q("Claude và dịch vụ", 0, 2)} style={{ ...row, gap: 24 }}>
              <ClaudeLogo size={134} /><span style={{ fontSize: 46, fontWeight: 700, flex: 1 }}>Claude</span><Ico name="coin" size={70} color={K.accentHi} />
            </Glass>
            <Glass at={q("dịch vụ tạo ảnh", 0, -4)} x={90} y={700} w={900} h={190} pad={28} on={q("dịch vụ tạo ảnh")} style={{ ...row, gap: 24 }}>
              <IcoTile name="image" size={134} on /><span style={{ fontSize: 46, fontWeight: 700, flex: 1 }}>Dịch vụ tạo ảnh</span><Ico name="coin" size={70} color={K.accentHi} />
            </Glass>
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 7 · Kêu gọi ═════════════ */
export const D7: React.FC<SceneProps> = ({ end }) => {
  const q = cues(7);
  const f = useCurrentFrame();
  const fol = q("theo dõi", 0, -3);
  const click = q("theo dõi", 0, 10);
  const followed = f >= click;
  return (
    <Beats end={end} list={[
      {
        a: q("Bình luận"), t: "zoom", el: (
          <>
            <Glass at={q("Bình luận")} x={90} y={330} w={900} h={260} pad={34} on={q("Bình luận", 0, 4)} style={{ ...row }}>
              <IcoTile name="chat" size={160} on />
              <div style={{ flex: 1 }}><Kicker size={24} color={K.muted}>Bình luận</Kicker><div style={{ fontSize: 44, fontWeight: 800, marginTop: 8 }}>Bạn muốn làm phần nào trước?</div></div>
            </Glass>
            <LitPills y={660} items={[["monitor", "Giao diện", q("phần bạn", 0, 4)], ["star", "Logo", q("muốn làm", 0, 4)], ["layers", "Pixel FX", q("trước,", 0, 0)]]} size={36} />
          </>
        ),
      },
      {
        a: q("chia sẻ", 0, -3), t: "whipL", el: (
          <Glass at={q("chia sẻ", 0, -3)} x={90} y={420} w={900} h={280} pad={36} on={q("chia sẻ")} style={{ ...row }}>
            <IcoTile name="share" size={170} on />
            <div style={{ flex: 1, fontSize: 44, fontWeight: 700, lineHeight: 1.26 }}>Chia sẻ cho người đang xây sản phẩm</div>
          </Glass>
        ),
      },
      {
        a: fol, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 380, width: 1080, ...col, ...enter(f, fol, { y: 0, s: 0.4, damping: 10 }) }}>
              <div style={{ padding: "44px 90px", borderRadius: 999, ...row, gap: 24, fontFamily: FONT, fontWeight: 800, fontSize: 68, background: followed ? "rgba(255,255,255,0.08)" : `linear-gradient(160deg, ${K.accentHi}, ${K.accent})`, color: followed ? K.text : "#1A1306", border: `3px solid ${K.accent}`, boxShadow: `0 0 ${60 + 20 * Math.sin(f / 5)}px ${K.accentGlow}`, scale: String(followed ? 0.92 + 0.08 * spr(f, click, 10, 170) : 1) }}>
                <Ico name={followed ? "bell" : "user"} size={74} color={followed ? K.accentHi : "#1A1306"} />{followed ? "Đã theo dõi" : "Theo dõi"}
              </div>
            </div>
            <Cursor at={click - 16} click={click} from={[860, 1250]} to={[600, 500]} />
            <KWords at={q("xem thêm", 0, -2)} y={740} size={76} text={"Công cụ AI\nthực dụng"} hot={["thực", "dụng"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const DESIGN_SKILLS_SCENES = [D0, D1, D2, D3, D4, D5, D6, D7];
