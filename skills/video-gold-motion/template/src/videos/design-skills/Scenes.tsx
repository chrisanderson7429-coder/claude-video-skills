// Video "3 skill thiết kế cho Claude Code" — motion graphics vàng gold, dựng theo kiểu "hành động" thay vì slide:
// mỗi ý là một chuyển động (gạt trước/sau, chú thích chỉ vào lỗi, logo tự vẽ, tia lửa theo nhịp, rung khi phủ định).
// Nguồn: heydamir/unslop (CC-BY-4.0), kaankiziltug/logo-design-skill (MIT), patch-gg/pixelfx (MIT).
// Logo trong ảnh Logo Design là thương hiệu hư cấu của repo; logo núi trong cảnh "tự vẽ" do video tự vẽ.
import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { cues } from "../../scenes/common";
import { LOGO_PATHS } from "./logos";
import {
  K, FONT, Beats, Big, Chip, Counter, Cursor, DarkShot, Glass, GithubMark, Ico, IcoTile, In, Kicker, KWords, Mono, TitleCard, Typed, Wire, XMark, enter, lerp, spr,
} from "../../components/motion/kit";
import { BrandTile, ShotSwap, col, row } from "../../components/motion/blocks";
import { Burst, Callout, Carousel3D, Glitch, LogoDraw, PunchText, ScanLine, Shake, Stamp, WipeCompare } from "../../components/motion/fx";

type SceneProps = { end: number };
const M = (f: string) => `design-skills/media/${f}`;
const CLAUDE = "#D97757";
const ClaudeLogo = ({ size = 110 }: { size?: number }) => <BrandTile path={LOGO_PATHS.claude} size={size} bg="#F4EFE6" color={CLAUDE} />;

/** Ảnh bo góc đặt tuyệt đối (ảnh thật từ repo), có viền và bóng. */
const Pic: React.FC<{ at: number; src: string; x: number; y: number; w: number; h: number; tone?: "warn" | "accent"; fit?: "cover" | "contain"; style?: React.CSSProperties }> = ({ at, src, x, y, w, h, tone = "accent", fit = "cover", style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const c = tone === "warn" ? K.warn : K.accent;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, overflow: "hidden", border: `2.5px solid ${c}`, boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 40px ${tone === "warn" ? "rgba(255,77,77,0.35)" : K.accentGlow}`, ...enter(f, at, { y: 50, s: 0.85, blur: 14 }), ...style }}>
      <Img src={staticFile(src)} style={{ width: w, height: h, objectFit: fit, background: "#111" }} />
    </div>
  );
};

/** Viên nhãn sáng lên khi giọng đọc tới mốc. */
const LitPills: React.FC<{ y: number; items: [string, string, number][]; size?: number }> = ({ y, items, size = 32 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 40, top: y, width: 1000, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
      {items.map(([ic, t, at]) => {
        const lit = f >= at;
        return <div key={t} style={{ ...row, gap: 12, padding: `${size * 0.5}px ${size * 0.8}px`, borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.26, color: lit ? "#1A1306" : K.muted, background: lit ? K.accent : "rgba(255,255,255,0.05)", border: `2px solid ${lit ? K.accent : K.line}`, boxShadow: lit ? `0 0 30px ${K.accentGlow}` : "none", scale: String(lit ? 1 + 0.08 * Math.max(0, 1 - (f - at) / 8) : 1), ...enter(f, at - 6, { y: 20, s: 0.6 }) }}><Ico name={ic} size={size * 1.05} color={lit ? "#1A1306" : K.muted} />{t}</div>;
      })}
    </div>
  );
};

/* ═════════════ 0 · Mở đầu (hook) ═════════════ */
export const D0: React.FC<SceneProps> = ({ end }) => {
  const q = cues(0);
  const f = useCurrentFrame();
  const lg = q("logo", 0, -3), px = q("hiệu ứng pixel");
  const bm = q("bản mẫu.");
  const ms = q("Mỗi skill", 0, -3);
  const t1 = q("một phần"), t2 = q("khác nhau.");
  const turn = -120 * spr(f, t1, 14, 90) - 120 * spr(f, t2, 14, 90);
  const lit = f >= t2 ? 2 : f >= t1 ? 1 : 0;
  const card = (src: string, name: string, sub: string) => (
    <>
      <Img src={staticFile(src)} style={{ width: 460, height: 460, objectFit: "cover" }} />
      <div style={{ padding: "26px 30px", fontFamily: FONT }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: K.text }}>{name}</div>
        <div style={{ fontSize: 28, fontWeight: 600, color: K.accentHi, marginTop: 4 }}>{sub}</div>
      </div>
    </>
  );
  return (
    <Beats noIntro end={end} list={[
      {
        a: q("Ba skill"), t: "zoom", el: (
          <Shake at={4} amp={18}>
            <WipeCompare at={0} before={M("us_before.jpg")} after={M("us_dash_after.jpg")} x={110} y={420} w={860} h={860} from={10} to={q("giao diện,", 0, 14)} />
            <ScanLine at={0} x={110} y={420} w={860} h={860} dur={q("giao diện,", 0, 14)} />
            <PunchText at={2} y={230} text="3 skill" size={150} gold />
            <Burst at={4} x={540} y={320} r={300} />
          </Shake>
        ),
      },
      {
        a: lg, t: "whipL", el: (
          <>
            <LogoDraw at={lg} x={70} y={420} size={450} fillAt={lg + 24} />
            <Burst at={lg + 26} x={295} y={645} />
            <div style={{ position: "absolute", left: 560, top: 420, width: 450, height: 450, borderRadius: 26, overflow: "hidden", border: `2.5px solid ${K.accent}`, boxShadow: `0 0 40px ${K.accentGlow}`, ...enter(f, px - 4, { y: 60, s: 0.6, blur: 14 }), opacity: f < px - 4 ? 0 : 1 }}>
              <DarkShot at={px - 4} src={M("px_montage.mp4")} video={{ from: 0.3, rate: 1 }} url="pixelfx" ar={624 / 1188} x={-2} y={-56} w={454} h={510} looks={[{ at: 0, fx: 0.31, fy: 0.5, z: 4.6 }]} />
            </div>
            <Burst at={px + 2} x={785} y={645} r={260} color="#FF9A3C" />
            <LitPills y={920} items={[["star", "Logo", q("logo")], ["layers", "Hiệu ứng pixel", px]]} size={36} />
            <PunchText at={q("có định hướng hơn,", 0, -2)} y={1080} text="có định hướng" size={78} gold />
          </>
        ),
      },
      {
        a: q("thay vì chỉ tạo", 0, -3), t: "zoom", el: (
          <Shake at={bm} amp={22} dur={14}>
            <Glitch from={q("thay vì chỉ tạo")} to={bm + 30}>
              <Pic at={q("thay vì chỉ tạo", 0, -3)} src={M("us_before.jpg")} x={140} y={330} w={800} h={800} tone="warn" />
            </Glitch>
            <Chip at={q("chạy được")} x={170} y={280} tone="ok" size={40}>✓ Chạy được</Chip>
            <Stamp at={bm} x={540} y={730} text="BẢN MẪU" size={120} rot={-10} />
            <Burst at={bm + 2} x={540} y={730} r={420} color={K.warn} n={22} />
          </Shake>
        ),
      },
      {
        a: ms, t: "zoom", el: (
          <>
            <Carousel3D at={ms} y={300} turn={turn} lit={lit} items={[
              card(M("us_dash_after.jpg"), "unslop", "Giao diện"),
              card(M("logo_calmera-concepts.jpg"), "Logo Design", "Logo"),
              card(M("px_still.jpg"), "Pixel FX", "Hiệu ứng pixel"),
            ]} />
            <KWords at={q("xử lý", 0, -2)} y={1040} size={70} text="Mỗi skill một phần" hot={["một", "phần"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

/* ═════════════ 1 · unslop ═════════════ */
export const D1: React.FC<SceneProps> = ({ end }) => {
  const q = cues(1);
  const f = useCurrentFrame();
  const ra = q("Nó rà", 0, -3);
  const sd = q("Sau đó,", 0, -3);
  const fix = q("sửa từng phần.", 0, -10);
  const sw = ["#0E1013", "#1E2430", "#D4A843", "#F5F1EA"];
  return (
    <Beats end={end} list={[
      {
        a: q("Đầu tiên"), t: "zoom", el: (
          <>
            <TitleCard at={q("Đầu tiên")} n={1} name="unslop" repo="github.com/heydamir/unslop" />
            <Burst at={q("Đầu tiên", 0, 8)} x={540} y={700} r={380} />
          </>
        ),
      },
      {
        a: ra, t: "whipL", el: (
          <>
            <Pic at={ra} src={M("us_before.jpg")} x={140} y={300} w={800} h={800} tone="warn" />
            <ScanLine at={ra + 6} x={140} y={300} w={800} h={800} dur={45} loops={2} />
            <In at={ra + 2} x={140} y={232} w={800} style={{ ...row, gap: 12 }}><Ico name="search" size={40} color={K.accentHi} /><Mono size={30} color={K.accentHi}>đang rà giao diện…</Mono></In>
            <Callout at={q("màu chuyển sắc")} tx={760} ty={860} lx={540} ly={1190} text="Màu chuyển sắc lạm dụng" />
          </>
        ),
      },
      {
        a: q("ánh sáng thừa,", 0, -3), t: "zoom", el: (
          <>
            <Pic at={q("ánh sáng thừa,", 0, -3)} src={M("us_before.jpg")} x={140} y={340} w={800} h={800} tone="warn" style={{ filter: "saturate(0.8) brightness(0.8)" }} />
            <Callout at={q("ánh sáng thừa,")} tx={770} ty={520} lx={790} ly={265} text="Ánh sáng thừa" />
            <Callout at={q("chữ thiếu phân cấp")} tx={470} ty={430} lx={300} ly={265} text="Chữ thiếu phân cấp" />
            <Callout at={q("khoảng cách lệch.")} tx={250} ty={760} lx={540} ly={1210} text="Khoảng cách lệch" />
          </>
        ),
      },
      {
        a: sd, t: "tilt", el: (
          <>
            <WipeCompare at={sd} before={M("us_before.jpg")} after={M("us_dash_after.jpg")} x={140} y={290} w={800} h={800} from={fix} to={fix + 42} mode="bands" bands={5} />
            <Glass at={q("đề xuất hướng", 0, -4)} x={140} y={1120} w={800} h={160} pad={24} on={q("đề xuất hướng")} style={{ ...row, gap: 18 }}>
              <Kicker size={22}>Hướng thiết kế</Kicker>
              <div style={{ ...row, gap: 10, flex: 1, justifyContent: "flex-end" }}>
                {sw.map((c, k) => <div key={c} style={{ width: 70, height: 70, borderRadius: 16, background: c, border: "1.5px solid rgba(255,255,255,0.25)", ...enter(f, q("đề xuất hướng", 0, 2 + k * 3), { y: 30, s: 0.4 }) }} />)}
                <div style={{ marginLeft: 10, fontFamily: FONT, fontWeight: 800, fontSize: 56, color: K.text, ...enter(f, q("đề xuất hướng", 0, 14), { y: 30, s: 0.4 }) }}>Aa</div>
              </div>
            </Glass>
            <Burst at={fix + 42} x={540} y={690} r={420} />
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
  const st = q("Bạn có thể bắt đầu");
  const zoomIn = spr(f, q("một màn hình cụ thể,", 0, -4), 18, 60);
  const ok = q("duyệt hướng đi", 0, 4);
  const no = q("toàn bộ giao diện", 0, 0);
  const tiles = Array.from({ length: 6 });
  return (
    <Beats end={end} list={[
      {
        a: st, t: "zoom", el: (
          <>
            <AbsoluteFill style={{ transformOrigin: "540px 815px", scale: String(1 + 1.7 * zoomIn), translate: `0px ${-120 * zoomIn}px` }}>
              {tiles.map((_, k) => {
                const cx = 90 + (k % 3) * 310, cy = 340 + Math.floor(k / 3) * 330;
                const target = k === 4;
                return (
                  <div key={k} style={{ position: "absolute", left: cx, top: cy, width: 280, height: 290, borderRadius: 22, overflow: "hidden", border: `2px solid ${target && zoomIn > 0.05 ? K.accent : K.line}`, background: "#17130F", boxShadow: target && zoomIn > 0.05 ? `0 0 40px ${K.accentGlow}` : "none", ...enter(f, st + k * 2, { y: 40, s: 0.6 }) }}>
                    {target ? <Img src={staticFile(M("us_before.jpg"))} style={{ width: 280, height: 290, objectFit: "cover" }} /> : (
                      <div style={{ padding: 18 }}>{[0, 1, 2, 3].map((r) => <div key={r} style={{ height: 16, borderRadius: 8, marginTop: 18, width: `${50 + random(`t${k}${r}`) * 45}%`, background: "rgba(255,255,255,0.12)" }} />)}</div>
                    )}
                  </div>
                );
              })}
            </AbsoluteFill>
            <PunchText at={q("một màn hình cụ thể,", 0, 6)} y={230} text="một màn hình" size={84} gold />
          </>
        ),
      },
      {
        a: q("chẳng hạn", 0, -3), t: "whipL", el: (
          <Shake at={q("quá rối.")} amp={18}>
            <Glitch from={q("chẳng hạn")} to={q("quá rối.", 0, 20)}>
              <Pic at={q("chẳng hạn", 0, -3)} src={M("us_before.jpg")} x={140} y={300} w={800} h={800} tone="warn" />
            </Glitch>
            <In at={q("trang tổng quan", 0, -2)} x={140} y={230} w={800}><Mono size={30} color="#FFB3B3">trang tổng quan</Mono></In>
            <Stamp at={q("quá rối.")} x={540} y={700} text="QUÁ RỐI" size={110} rot={8} />
          </Shake>
        ),
      },
      {
        a: q("Hãy mô tả", 0, -3), t: "rise", el: (
          <>
            <Glass at={q("Hãy mô tả", 0, -3)} x={90} y={300} w={900} pad={30} on={q("Hãy mô tả")}>
              <div style={{ ...row, gap: 14 }}><Ico name="user" size={44} color={K.accentHi} /><span style={{ fontSize: 34, fontWeight: 700, color: K.muted }}>Bạn</span></div>
              <div style={{ marginTop: 18, fontSize: 40, fontWeight: 600, lineHeight: 1.35 }}>
                <div><span style={{ color: K.accentHi }}>Người dùng: </span>{f >= q("người dùng") && <Typed at={q("người dùng")} text="kế toán, xem số liệu mỗi sáng" cps={1.6} caret={false} />}</div>
                <div style={{ marginTop: 12 }}><span style={{ color: K.accentHi }}>Mục tiêu: </span>{f >= q("mục tiêu sản phẩm,") && <Typed at={q("mục tiêu sản phẩm,")} text="thấy khoản quá hạn trong 5 giây" cps={1.6} caret={false} />}</div>
              </div>
            </Glass>
            <In at={q("mục tiêu sản phẩm,", 0, 14)} x={90} y={720} w={900} style={{ ...row, gap: 18 }}>
              <ClaudeLogo size={100} />
              <div style={{ padding: "22px 28px", borderRadius: 26, background: "rgba(255,255,255,0.07)", border: `1.5px solid ${K.line}`, ...row, gap: 10 }}>
                {[0, 1, 2].map((k) => <div key={k} style={{ width: 16, height: 16, borderRadius: 8, background: K.accentHi, opacity: 0.35 + 0.65 * Math.abs(Math.sin((f + k * 6) / 8)) }} />)}
                <span style={{ marginLeft: 8, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: K.text }}>Đang đề xuất hướng…</span>
              </div>
            </In>
          </>
        ),
      },
      {
        a: q("rồi duyệt", 0, -3), t: "zoom", el: (
          <>
            <Pic at={q("rồi duyệt", 0, -3)} src={M("us_mid.jpg")} x={240} y={280} w={600} h={600} />
            <div style={{ position: "absolute", left: 0, top: 940, width: 1080, ...col }}>
              <div style={{ padding: "26px 60px", borderRadius: 999, fontFamily: FONT, fontWeight: 800, fontSize: 44, background: f >= ok ? K.accent : "rgba(255,255,255,0.08)", color: f >= ok ? "#1A1306" : K.text, border: `2px solid ${K.accent}`, scale: String(f >= ok ? 0.94 + 0.06 * spr(f, ok, 10, 170) : 1), ...enter(f, q("rồi duyệt"), { y: 20 }) }}>✓ Duyệt hướng này</div>
            </div>
            <Cursor at={ok - 16} click={ok} from={[900, 1300]} to={[620, 990]} />
            <Burst at={ok} x={540} y={990} r={260} />
          </>
        ),
      },
      {
        a: q("Đừng đổi", 0, -3), t: "spin", el: (
          <Shake at={no} amp={20}>
            <div style={{ position: "absolute", left: 0, top: 420, width: 1080, ...col, ...enter(f, q("Đừng đổi", 0, -3), { y: 30, s: 0.7 }) }}>
              <div style={{ padding: "34px 60px", borderRadius: 28, fontFamily: FONT, fontWeight: 800, fontSize: 48, color: "#FFE1E1", background: "rgba(255,77,77,0.14)", border: `3px solid ${K.warn}` }}>⟳ Đổi toàn bộ giao diện</div>
            </div>
            <Cursor at={no - 18} click={no - 2} from={[880, 1250]} to={[560, 470]} />
            <XMark at={no} x={400} y={360} size={280} />
            <Glass at={q("chưa xem kết quả.", 0, -4)} x={140} y={760} w={800} h={180} tone="accent" pad={26} style={{ ...row, gap: 24 }}>
              <Ico name="eye" size={100} color="#1A1306" /><span style={{ fontSize: 44, fontWeight: 800, color: "#1A1306" }}>Xem kết quả trước</span>
            </Glass>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 3 · Logo Design ═════════════ */
export const D3: React.FC<SceneProps> = ({ end }) => {
  const q = cues(3);
  const f = useCurrentFrame();
  const br = q("Skill này đi từ", 0, -3);
  const svg = q("dựng bản SVG", 0, -3);
  const small = q("kích thước nhỏ", 0, -2);
  const mono = q("một màu.", 0, -2);
  const isMono = f >= mono;
  const big = 1 - 0.0 * spr(f, small, 16, 80);
  const pick = q("Bạn chọn hướng", 0, -3);
  const clk = q("chọn hướng trước,", 0, 6);
  return (
    <Beats end={end} list={[
      {
        a: q("Tiếp theo"), t: "zoom", el: (
          <>
            <TitleCard at={q("Tiếp theo")} n={2} name="Logo Design" repo="github.com/kaankiziltug/logo-design-skill" />
            <Burst at={q("Tiếp theo", 0, 8)} x={540} y={700} r={380} />
          </>
        ),
      },
      {
        a: br, t: "whipL", el: (
          <>
            <Glass at={br} x={90} y={290} w={900} h={200} pad={28} on={q("thông tin thương hiệu")}>
              <Kicker size={22} color={K.muted}>Thông tin thương hiệu</Kicker>
              <div style={{ marginTop: 14, fontSize: 40, fontWeight: 700 }}><Typed at={q("thông tin thương hiệu")} text="Alderpeak · đồ leo núi · bền bỉ" cps={1.6} /></div>
            </Glass>
            <Wire at={q("phương án logo,", 0, -10)} d="M540 510 L540 600" dur={8} dots={2} />
            <DarkShot at={q("phương án logo,", 0, -6)} src={M("logo_alderpeak-concepts.jpg")} url="Alderpeak (fictional brief) · 3 phương án" ar={1074 / 1600} x={40} y={620} w={1000} h={620} looks={[{ at: 0, fx: 0.5, fy: 0.12, z: 1.05 }]} />
          </>
        ),
      },
      {
        a: svg, t: "zoom", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, scale: String(big) }}>
              <LogoDraw at={svg} x={290} y={280} size={500} fillAt={svg + 26} color={isMono ? "#FFFFFF" : "#1A1306"} bg={isMono ? "#111111" : "#F7F3EC"} />
            </div>
            {isMono && <Burst at={mono} x={540} y={530} r={360} color="#FFFFFF" />}
            <In at={svg + 6} x={90} y={810} w={900} style={{ textAlign: "center" }}>
              <div style={{ display: "inline-block", padding: "16px 24px", borderRadius: 16, background: "rgba(0,0,0,0.45)", border: `1.5px solid ${K.line}` }}>
                <Mono size={28} color={K.accentHi}><Typed at={svg + 6} text={'<path d="M20 170 L110 40 L150 98…"/>'} cps={2.2} /></Mono>
              </div>
            </In>
            <div style={{ position: "absolute", left: 90, top: 920, width: 900, ...row, justifyContent: "center", alignItems: "flex-end", gap: 40 }}>
              {[128, 64, 32, 16].map((s, k) => (
                <div key={s} style={{ ...col, gap: 10, ...enter(f, small + k * 4, { y: 40, s: 0.4, damping: 11 }), opacity: f < small + k * 4 ? 0 : 1 }}>
                  <div style={{ position: "relative", width: s, height: s }}><LogoDraw at={0} x={0} y={0} size={s} fillAt={0} color={isMono ? "#FFFFFF" : "#1A1306"} bg={isMono ? "#111111" : "#F7F3EC"} /></div>
                  <Mono size={24} color={K.accentHi}>{s}px</Mono>
                </div>
              ))}
            </div>
            <LitPills y={1150} items={[["file", "SVG", q("dựng bản SVG")], ["search", "Cỡ nhỏ vẫn đọc được", q("kích thước nhỏ")], ["palette", "Một màu", q("một màu.")]]} size={28} />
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
            <Cursor at={clk - 16} click={clk} from={[900, 1250]} to={[560, 640]} />
            <Burst at={clk} x={560} y={640} r={240} />
            <Stamp at={clk + 2} x={760} y={430} text="CHỌN" tone="accent" size={56} rot={-12} />
            <LitPills y={1020} items={[["target", "Chọn hướng trước", q("chọn hướng trước,")], ["layers", "Rồi mới bộ nhận diện", q("bộ nhận diện.")]]} size={32} />
          </>
        ),
      },
    ]} />
  );
};

/** Tường "logo" trừu tượng (hình khối tự vẽ, không phải logo thật) trôi chéo. */
const TileWall: React.FC<{ at: number; hiA?: number; hiB?: number; sim?: number }> = ({ at, hiA, sim }) => {
  const f = useCurrentFrame();
  const shapes = ["circle", "tri", "square", "ring", "diamond", "bars"];
  const off = (f - at) * 1.6;
  return (
    <div style={{ position: "absolute", left: 40, top: 520, width: 1000, height: 720, overflow: "hidden", borderRadius: 30, maskImage: "linear-gradient(transparent, black 12%, black 88%, transparent)" }}>
      <div style={{ position: "absolute", left: 0, top: -(off % 140), width: 1000 }}>
        {Array.from({ length: 7 * 7 }).map((_, k) => {
          const c = k % 7, r = Math.floor(k / 7);
          const shp = shapes[Math.floor(random(`sh${k}`) * shapes.length)];
          const isSim = sim !== undefined && f >= sim && (k === 17 || k === 18);
          const isHi = hiA !== undefined && f >= hiA && k === 24;
          const col = isSim ? K.warn : isHi ? K.accent : "rgba(245,241,234,0.75)";
          return (
            <div key={k} style={{ position: "absolute", left: c * 142 + 6, top: r * 140 + 6, width: 128, height: 128, borderRadius: 22, background: isHi ? "rgba(212,168,67,0.18)" : isSim ? "rgba(255,77,77,0.14)" : "rgba(255,255,255,0.05)", border: `2px solid ${isSim ? K.warn : isHi ? K.accent : K.line}`, display: "flex", alignItems: "center", justifyContent: "center", ...enter(f, at + (k % 9) * 1.5, { y: 20, s: 0.6 }) }}>
              <svg width={70} height={70} viewBox="0 0 70 70">
                {shp === "circle" && <circle cx={35} cy={35} r={26} fill={col} />}
                {(shp === "tri" || isSim) && <path d="M35 8 L64 62 L6 62 Z" fill={col} />}
                {shp === "square" && !isSim && <rect x={10} y={10} width={50} height={50} rx={10} fill={col} />}
                {shp === "ring" && !isSim && <circle cx={35} cy={35} r={24} fill="none" stroke={col} strokeWidth={9} />}
                {shp === "diamond" && !isSim && <path d="M35 4 L66 35 L35 66 L4 35 Z" fill={col} />}
                {shp === "bars" && !isSim && <g fill={col}><rect x={8} y={14} width={54} height={10} rx={5} /><rect x={8} y={30} width={40} height={10} rx={5} /><rect x={8} y={46} width={54} height={10} rx={5} /></g>}
                {isHi && <g stroke={K.accentHi} strokeWidth={1.5} opacity={0.9}><line x1={0} y1={35} x2={70} y2={35} /><line x1={35} y1={0} x2={35} y2={70} /><circle cx={35} cy={35} r={30} fill="none" /></g>}
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ═════════════ 4 · Thư viện logo & pháp lý ═════════════ */
export const D4: React.FC<SceneProps> = ({ end }) => {
  const q = cues(4);
  const f = useCurrentFrame();
  const lib = q("Thư viện logo thật");
  const nk = q("không phải kho", 0, -3);
  const blk = q("thương hiệu khác.", 0, -4);
  const drag = lerp(f, nk + 6, blk, 0, 1);
  return (
    <Beats end={end} list={[
      {
        a: lib, t: "zoom", el: (
          <>
            <In at={lib} x={90} y={270} w={900} style={{ ...col }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 130, lineHeight: 1.1, background: "linear-gradient(180deg, #FFF1CC 0%, #E6BE63 40%, #D4A843 65%, #7E5C17 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}><Counter at={lib} dur={30} from={0} to={1400} />+</div>
              <Kicker size={28} color={K.muted}>logo SVG thật để tham khảo</Kicker>
            </In>
            <TileWall at={lib + 4} hiA={q("học cách xây dựng")} sim={q("tránh giống nhau,")} />
            <LitPills y={1260} items={[["book", "Học cách dựng", q("học cách xây dựng")], ["eye", "Tránh giống nhau", q("tránh giống nhau,")]]} size={30} />
          </>
        ),
      },
      {
        a: nk, t: "spin", el: (
          <Shake at={blk} amp={20}>
            <div style={{ position: "absolute", left: 140 + drag * 520, top: 420 + drag * 120, width: 200, height: 200, borderRadius: 30, background: "rgba(255,255,255,0.08)", border: `2px solid ${K.line}`, ...col, rotate: `${drag * 10}deg`, ...enter(f, nk, { y: 30, s: 0.6 }) }}>
              <Ico name="star" size={110} color={K.text} />
              <Mono size={22}>logo-hãng-khác.svg</Mono>
            </div>
            <div style={{ position: "absolute", left: 620, top: 520, width: 320, height: 260, borderRadius: 30, background: "rgba(212,168,67,0.10)", border: `2px dashed ${K.accent}`, ...col, gap: 10, ...enter(f, nk + 4, { y: 30, s: 0.6 }) }}>
              <Ico name="folder" size={100} color={K.accentHi} /><span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: K.text }}>Logo của tôi</span>
            </div>
            <Cursor at={nk + 2} click={nk + 6} from={[300, 560]} to={[260, 540]} />
            <XMark at={blk} x={600} y={480} size={340} />
            <PunchText at={blk + 4} y={900} text="Không lấy logo hãng khác" size={56} color="#FFB3B3" />
          </Shake>
        ),
      },
      {
        a: q("Kết quả vẫn cần", 0, -3), t: "rise", el: (
          <>
            <LogoDraw at={q("Kết quả vẫn cần", 0, -3)} x={290} y={300} size={500} fillAt={q("Kết quả vẫn cần", 0, -3)} />
            <div style={{ position: "absolute", left: 300 + Math.sin(f / 9) * 140, top: 360 + Math.cos(f / 12) * 90, width: 260, height: 260, borderRadius: 999, border: `8px solid ${K.accentHi}`, boxShadow: `0 0 40px ${K.accent}, inset 0 0 40px rgba(212,168,67,0.3)`, background: "rgba(212,168,67,0.08)", ...enter(f, q("người kiểm tra,", 0, -6), { y: 0, s: 0.3 }), opacity: f < q("người kiểm tra,", 0, -6) ? 0 : 1 }} />
            <Chip at={q("người kiểm tra,")} x={300} y={860} size={40}>👤 Người kiểm tra</Chip>
            <Stamp at={q("quyền nhãn hiệu.")} x={540} y={1060} text="® NHÃN HIỆU?" tone="accent" size={70} rot={-6} />
          </>
        ),
      },
      {
        a: q("Kiểm tra bằng skill", 0, -3), t: "zoom", el: (
          <Shake at={q("không thay thế")} amp={16}>
            <Glass at={q("Kiểm tra bằng skill", 0, -3)} x={190} y={320} w={700} h={210} tone="accent" r={44} style={{ ...col }}>
              <Big size={60} color="#1A1306">Skill kiểm tra</Big>
            </Glass>
            <PunchText at={q("không thay thế")} y={560} text="≠" size={170} color={K.warn} />
            <Glass at={q("tra cứu pháp lý.", 0, -4)} x={190} y={780} w={700} h={210} pad={30} on={q("tra cứu pháp lý.")} style={{ ...row, gap: 24, justifyContent: "center" }}>
              <IcoTile name="shield" size={130} on /><span style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.26 }}>Tra cứu<br />pháp lý</span>
            </Glass>
          </Shake>
        ),
      },
    ]} />
  );
};

/* ═════════════ 5 · Pixel FX ═════════════ */
export const D5: React.FC<SceneProps> = ({ end }) => {
  const q = cues(5);
  const f = useCurrentFrame();
  const pick = q("Bạn có thể chọn", 0, -3);
  const pal = q("đổi bảng màu,", 0, -3);
  const hue = lerp(f, q("đổi bảng màu,"), q("đổi bảng màu,", 0, 24), 0, 170);
  const idx = Math.floor(Math.max(0, f - q("các khung hình", 0, -4)) / 4) % 6;
  const nw = q("Hiệu ứng mới", 0, -3);
  const speed = lerp(f, q("chỉnh lại.", 0, -6), q("chỉnh lại.", 0, 18), 0.3, 0.75);
  const cues3: [string, number, number, string][] = [["lửa,", 0.3, 0.5, "#FF9A3C"], ["sét", 0.7, 0.16, "#9AD7FF"], ["vụ nổ,", 0.7, 0.5, "#C58BFF"]];
  return (
    <Beats end={end} list={[
      {
        a: q("Cuối cùng"), t: "zoom", el: (
          <>
            <TitleCard at={q("Cuối cùng")} n={3} name="Pixel FX" repo="github.com/patch-gg/pixelfx" />
            <Burst at={q("Cuối cùng", 0, 8)} x={540} y={700} r={380} color="#FF9A3C" />
          </>
        ),
      },
      {
        a: q("phù hợp khi", 0, -3), t: "whipL", el: (
          <>
            <DarkShot at={q("phù hợp khi", 0, -3)} src={M("px_acts.mp4")} video={{ from: 0, rate: 1.2 }} url="pixelfx · hiệu ứng trong game" ar={960 / 1182} x={90} y={280} w={900} h={760} looks={[{ at: 0, fx: 0.3, fy: 0.2, z: 1.6 }, { at: q("phong cách pixel.", 0, -6), fx: 0.5, fy: 0.5, z: 1 }]} />
            <Burst at={q("game")} x={380} y={500} color="#FF9A3C" />
            <LitPills y={1080} items={[["play", "Game", q("game")], ["monitor", "Giao diện pixel", q("phong cách pixel.")]]} size={34} />
          </>
        ),
      },
      {
        a: pick, t: "zoom", el: (
          <>
            <DarkShot at={pick} src={M("px_montage.mp4")} video={{ from: 0, rate: 1 }} url="pixelfx · 244 hiệu ứng" ar={624 / 1188} x={40} y={290} w={1000} h={640}
              looks={[{ at: 0, fx: 0.5, fy: 0.3, z: 1.15 }, ...cues3.map(([ph, fx, fy]) => ({ at: q(ph, 0, -8), fx, fy, z: 2.6 }))]} />
            {cues3.map(([ph, , , c]) => (
              <React.Fragment key={ph}>
                <Burst at={q(ph, 0, 4)} x={540} y={610} r={360} color={c} n={24} />
                {f >= q(ph) && f < q(ph, 0, 5) && <AbsoluteFill style={{ background: c, opacity: 0.18 }} />}
              </React.Fragment>
            ))}
            <LitPills y={980} items={[["star", "Lửa", q("lửa,")], ["warn", "Sét", q("sét")], ["target", "Vụ nổ", q("vụ nổ,")]]} size={40} />
          </>
        ),
      },
      {
        a: pal, t: "rise", el: (
          <>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, filter: `hue-rotate(${hue}deg)` }}>
              <DarkShot at={pal} src={M("px_montage.mp4")} video={{ from: 2, rate: 1 }} url="pixelfx · đổi bảng màu" ar={624 / 1188} x={90} y={280} w={900} h={440} looks={[{ at: 0, fx: 0.1, fy: 0.15, z: 2.4 }]} />
            </div>
            <div style={{ position: "absolute", left: 90, top: 740, width: 900, ...row, justifyContent: "center", gap: 14 }}>
              {[0, 40, 90, 150, 220, 300].map((h, k) => <div key={h} style={{ width: 120, height: 34, borderRadius: 17, background: `hsl(${(30 + h + hue) % 360}, 85%, 55%)`, ...enter(f, q("đổi bảng màu,", 0, k * 2), { y: 20, s: 0.5 }) }} />)}
            </div>
            <In at={q("các khung hình", 0, -6)} x={40} y={810} w={1000}>
              <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", border: `2px solid ${K.accent}`, boxShadow: `0 0 40px ${K.accentGlow}` }}>
                <Img src={staticFile(M("px_sheet.png"))} style={{ width: 1000, display: "block", imageRendering: "pixelated" }} />
                <div style={{ position: "absolute", top: 0, bottom: 0, left: `${(idx / 6) * 100}%`, width: `${100 / 6}%`, border: `4px solid ${K.accentHi}`, boxShadow: `0 0 30px ${K.accent}`, boxSizing: "border-box" }} />
              </div>
              <div style={{ marginTop: 10, textAlign: "center" }}><Mono size={26} color={K.accentHi}>sprite sheet · khung {idx + 1}/6</Mono></div>
            </In>
            <In at={q("Claude viết thêm.", 0, -4)} x={90} y={1050} w={900} style={{ ...row, justifyContent: "center", gap: 16 }}>
              <ClaudeLogo size={80} /><Mono size={30} color={K.text}><Typed at={q("Claude viết thêm.")} text="+ hiệu ứng mới: “mưa sao băng”" cps={2} /></Mono>
            </In>
          </>
        ),
      },
      {
        a: nw, t: "spin", el: (
          <>
            <DarkShot at={nw} src={M("px_montage.mp4")} video={{ from: 1, rate: speed * 2.2 }} url="pixelfx · xem chuyển động" ar={624 / 1188} x={190} y={290} w={700} h={560} looks={[{ at: 0, fx: 0.7, fy: 0.5, z: 3 }]} />
            <Glass at={nw + 6} x={190} y={890} w={700} pad={30} on={q("chỉnh lại.")}>
              <div style={{ ...row, justifyContent: "space-between" }}><span style={{ fontSize: 34, fontWeight: 700 }}>Tốc độ</span><Mono size={30} color={K.accentHi}>{(speed * 2).toFixed(1)}×</Mono></div>
              <div style={{ position: "relative", marginTop: 26, height: 12, borderRadius: 6, background: "rgba(255,255,255,0.12)" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${speed * 100}%`, borderRadius: 6, background: K.accent }} />
                <div style={{ position: "absolute", left: `${speed * 100}%`, top: -14, width: 40, height: 40, borderRadius: 20, translate: "-50% 0", background: K.accentHi, boxShadow: `0 0 20px ${K.accent}` }} />
              </div>
            </Glass>
            <LitPills y={1130} items={[["play", "Xem chuyển động", q("xem chuyển động")], ["edit", "Chỉnh lại", q("chỉnh lại.")]]} size={32} />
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
  const land = q("đúng nhu cầu");
  const names = ["unslop", "Logo Design", "Pixel FX"];
  const reelPos = f < land ? ((f - q("Để thử,")) * 0.5) % 3 : 0;
  const inst = q("cài plugin");
  const done = q("kho chính thức.");
  const prog = lerp(f, inst + 10, done, 0, 100);
  return (
    <Beats end={end} list={[
      {
        a: q("Để thử,"), t: "zoom", el: (
          <>
            <In at={q("Để thử,")} x={90} y={270} w={900} style={{ textAlign: "center" }}><Kicker size={28}>Chọn một skill</Kicker></In>
            <div style={{ position: "absolute", left: 240, top: 330, width: 600, height: 150, borderRadius: 30, overflow: "hidden", border: `3px solid ${K.accent}`, background: f >= land ? K.accent : "rgba(255,255,255,0.06)", boxShadow: f >= land ? `0 0 50px ${K.accentGlow}` : "none", scale: String(f >= land ? 1 + 0.08 * Math.max(0, 1 - (f - land) / 8) : 1) }}>
              <div style={{ position: "absolute", left: 0, top: -reelPos * 150, width: 600 }}>
                {[...names, ...names].map((n, k) => <div key={k} style={{ height: 150, ...col, fontFamily: FONT, fontWeight: 800, fontSize: 62, color: f >= land ? "#1A1306" : K.text }}>{n}</div>)}
              </div>
            </div>
            <Burst at={land} x={540} y={405} r={300} />
            <Glass at={inst - 6} x={40} y={560} w={1000} pad={30} on={done}>
              <div style={{ ...row, gap: 14 }}><GithubMark size={40} color={K.text} /><span style={{ fontSize: 34, fontWeight: 700 }}>Cài từ kho chính thức</span></div>
              <div style={{ marginTop: 20, padding: "18px 22px", borderRadius: 16, background: "rgba(0,0,0,0.4)" }}>
                <Mono size={24} color={K.accentHi}>$ <Typed at={inst} text="claude plugin install unslop --marketplace heydamir/unslop" cps={2.6} /></Mono>
              </div>
              <div style={{ marginTop: 20, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}><div style={{ height: "100%", width: `${prog}%`, background: f >= done ? K.ok : K.accent }} /></div>
              {f >= done && <div style={{ marginTop: 16, ...row, gap: 12, ...enter(f, done, { y: 10, s: 0.8 }) }}><Ico name="shield" size={36} color={K.ok} /><Mono size={28} color={K.ok}>Đã cài plugin</Mono></div>}
            </Glass>
          </>
        ),
      },
      {
        a: q("Mã nguồn mở", 0, -3), t: "spin", el: (
          <Shake at={q("không có nghĩa")} amp={16}>
            <In at={q("Mã nguồn mở", 0, -3)} x={90} y={300} w={900} style={{ ...col, gap: 18 }}>
              <div style={{ width: 200, height: 200, borderRadius: 999, ...col, background: "rgba(255,255,255,0.08)", border: `2px solid ${K.accent}` }}><GithubMark size={130} color="#FFF" /></div>
              <Big size={60}>Mã nguồn mở</Big>
            </In>
            <PunchText at={q("không có nghĩa")} y={640} text="≠" size={150} color={K.warn} />
            <Stamp at={q("mọi thứ miễn phí,")} x={540} y={960} text="MỌI THỨ MIỄN PHÍ" size={64} rot={-6} />
          </Shake>
        ),
      },
      {
        a: q("Claude và dịch vụ", 0, -3), t: "zoom", el: (
          <>
            <KWords at={q("Claude và dịch vụ", 0, -3)} y={290} size={80} text="Có thể tính phí" hot={["tính", "phí"]} step={2} />
            {([[<ClaudeLogo size={134} />, "Claude", q("Claude và dịch vụ")], [<IcoTile name="image" size={134} on />, "Dịch vụ tạo ảnh", q("dịch vụ tạo ảnh")]] as const).map(([logo, t, at], k) => (
              <React.Fragment key={t}>
                <Glass at={at - 4} x={90} y={470 + k * 240} w={900} h={190} pad={28} on={at} style={{ ...row, gap: 24 }}>
                  {logo}<span style={{ fontSize: 46, fontWeight: 700, flex: 1 }}>{t}</span>
                </Glass>
                {[0, 1, 2].map((c) => {
                  const t0 = at + 4 + c * 5;
                  const yy = lerp(f, t0, t0 + 12, 380 + k * 240, 520 + k * 240);
                  return f >= t0 && f < t0 + 14 ? <div key={c} style={{ position: "absolute", left: 860 - c * 40, top: yy, opacity: 1 - lerp(f, t0 + 8, t0 + 14, 0, 1) }}><Ico name="coin" size={60} color={K.accentHi} /></div> : null;
                })}
              </React.Fragment>
            ))}
            <Chip at={q("tính phí riêng.")} x={300} y={980} tone="warn" size={40}>Tính phí riêng</Chip>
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
  const opts: [string, string][] = [["monitor", "Giao diện"], ["star", "Logo"], ["layers", "Pixel FX"]];
  return (
    <Beats end={end} list={[
      {
        a: q("Bình luận"), t: "zoom", el: (
          <>
            <PunchText at={q("Bình luận")} y={300} text="Bạn làm gì trước?" size={78} gold />
            {opts.map(([ic, t], k) => {
              const at = q("Bình luận", 0, 6 + k * 6);
              const fy = Math.sin((f - at) / 10 + k) * 10;
              return (
                <div key={t} style={{ position: "absolute", left: 90 + k * 310, top: 520 + fy, width: 280, height: 280, borderRadius: 40, ...col, gap: 16, background: "rgba(255,255,255,0.06)", border: `2px solid ${K.accent}`, boxShadow: `0 0 40px ${K.accentGlow}`, fontFamily: FONT, ...enter(f, at, { y: 80, s: 0.4, damping: 10 }), opacity: f < at ? 0 : 1 }}>
                  <IcoTile name={ic} size={120} on /><span style={{ fontSize: 38, fontWeight: 800, color: K.text }}>{t}</span>
                </div>
              );
            })}
            {Array.from({ length: 6 }).map((_, k) => {
              const t0 = q("Bình luận", 0, 10 + k * 5);
              const p = lerp(f, t0, t0 + 40, 0, 1);
              return f >= t0 ? <div key={k} style={{ position: "absolute", left: 150 + random(`r${k}`) * 780, top: 1100 - p * 400, opacity: 1 - p, fontSize: 60 }}>💬</div> : null;
            })}
          </>
        ),
      },
      {
        a: q("chia sẻ", 0, -3), t: "whipL", el: (
          <>
            <Glass at={q("chia sẻ", 0, -3)} x={90} y={420} w={900} h={280} pad={36} on={q("chia sẻ")} style={{ ...row }}>
              <IcoTile name="share" size={170} on />
              <div style={{ flex: 1, fontSize: 44, fontWeight: 700, lineHeight: 1.26 }}>Chia sẻ cho người đang xây sản phẩm</div>
            </Glass>
            <Burst at={q("chia sẻ", 0, 4)} x={200} y={560} r={300} />
          </>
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
            <Burst at={click} x={540} y={470} r={360} />
            <KWords at={q("xem thêm", 0, -2)} y={740} size={76} text={"Công cụ AI\nthực dụng"} hot={["thực", "dụng"]} step={2} />
          </>
        ),
      },
    ]} />
  );
};

export const DESIGN_SKILLS_SCENES = [D0, D1, D2, D3, D4, D5, D6, D7];
