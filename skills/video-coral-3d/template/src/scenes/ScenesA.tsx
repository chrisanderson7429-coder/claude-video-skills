import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO, SANS } from "../theme";
import { between, track } from "../lib";
import { cues, SceneProps } from "./common";
import { Mascot } from "../components/Chrome";
import {
  Brick, CheckBadge, Counter, cream, Flash, FloorShadow, Gauge, Gpu, Keycap, Monitor, Pill, Place, PriceTag, Ring,
  Server, Slash, Stars, Swarm, Token, Tower,
} from "../components/clay/Clay";

/*
 * Quy ước dựng cảnh (giống video gốc):
 * - Vật chính ở lại suốt cảnh và biến đổi (sáng lên, đổi nhãn, vỡ ra), không cắt cứng.
 * - Mỗi 0,5–1,5 giây có một "nhịp hình" khớp đúng một từ: q("cụm từ") trả frame giọng bắt đầu nói cụm đó.
 * - Vùng an toàn cho vật thể: y≈560–1360 (trên là phụ đề, dưới là thẻ HUD + nhân vật).
 */

// P0 · nền tối · móc câu
export const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(0);
  const absorb = q("ngay trên");
  const cut = q("tháng.", 0, 4);
  return (
    <>
      <Place x={300} y={1180} at={0}><FloorShadow w={420} /></Place>
      <Place x={300} y={900} at={0} s={0.9}>
        <Tower gpu={between(f, absorb + 8, absorb + 16, 0, 1)} ram={between(f, absorb + 10, absorb + 18, 0, 1)} gpuLabel="12 GB" />
      </Place>
      <Place x={790} y={760} at={3} s={0.78}>
        <Monitor title="terminal" badge="LOCAL" lines={[
          { at: q("chạy", 0, 3), text: "$ ai chat --local" },
          { at: q("mô hình AI", 0, 4), text: "  Đang nạp mô hình…", color: C.accentSoft },
          { at: absorb + 10, text: "  ✓ Chạy ngay trên máy" },
        ]} />
      </Place>
      <Place x={800} y={1110} at={5} s={0.85}><Keycap press={q("chạy", 0, -1)} /></Place>
      {/* khối mô hình rơi xuống rồi chui vào máy */}
      <Place x={540} y={880} at={q("mô hình AI")} s={0.8} out={absorb + 10}
        move={(t) => ({ x: track(t, [[absorb, 540], [absorb + 10, 300]]), s: track(t, [[absorb, 0.8], [absorb + 10, 0.12]]), y: track(t, [[q("mô hình AI"), 760], [q("mô hình AI") + 8, 880]]) })}>
        <Brick cols={6} rows={7} cell={50} />
      </Place>
      <Ring at={absorb + 10} x={300} y={900} r={300} />
      {/* thẻ giá bị cắt */}
      <Place x={560} y={760} at={q("không tốn")} s={0.95}><PriceTag big="$$$" small="MỖI THÁNG" cut={cut} /></Place>
      <Place x={560} y={860} at={cut + 6} s={1.1}><Pill text="0đ / THÁNG" icon="gift" tone="accent" size={34} /></Place>
      <Stars at={cut + 4} x={560} y={860} n={22} />
      <Flash at={q("mô hình AI")} />
      <Mascot keys={[{ at: 0, x: 240, y: 652 }, { at: q("chạy", 0, -1), x: 800, y: 1055 }, { at: q("mô hình AI", 0, 14), x: 690, y: 578 }]} />
    </>
  );
};

// P1 · nền sáng · xoá rào cản
export const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(1);
  const g = q("giới hạn"), l = q("lượt hỏi,"), d = q("dữ liệu"), r = q("rời khỏi");
  return (
    <>
      {/* thẻ thuê bao bị gạch */}
      <Place x={300} y={880} at={0} out={d} s={1.2}>
        <div style={{ position: "relative", width: 360, height: 220, ...cream(30), padding: 28 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.accentDeep, letterSpacing: "0.1em" }}>GÓI THUÊ BAO</div>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 70, color: "#1A1614", letterSpacing: "-0.04em", marginTop: 10 }}>499K</div>
          <div style={{ fontFamily: MONO, fontSize: 22, color: "#7A6C63" }}>/ tháng · tự gia hạn</div>
          <Slash at={q("bao,")} w={360} h={220} />
        </div>
      </Place>
      {/* đồng hồ giới hạn bị phá */}
      <Place x={790} y={900} at={g - 4} out={d} s={1.05}>
        <Gauge value={track(f, [[g, 0.1], [g + 10, 1], [l + 4, 1], [l + 14, 0.5]])} unit={f > l + 6 ? "∞" : "LƯỢT"} label="GIỚI HẠN" readout={f > l + 6 ? "VÔ HẠN" : undefined} />
      </Place>
      <Stars at={l + 6} x={790} y={880} />
      {/* máy tính trong khiên bảo vệ */}
      <Place x={520} y={1290} at={d}><FloorShadow w={480} dark={false} /></Place>
      <Place x={520} y={930} at={d} s={1.0}><Tower gpu={0.6} ram={0.6} /></Place>
      <Place x={500} y={900} at={r - 2} s={1}><CheckBadge at={r} size={260} /></Place>
      <Ring at={r + 4} x={500} y={900} r={460} />
      <Stars at={r + 6} x={500} y={900} n={26} spread={460} />
      <Mascot keys={[{ at: 0, x: 300, y: 742 }, { at: g + 2, x: 790, y: 760 }, { at: d + 8, x: 740, y: 650 }]} />
    </>
  );
};

// P2 · nền tối · vấn đề
export const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(2);
  const sv = q("máy chủ"), hg = q("hàng trăm"), cd = q("Card đồ họa"), mh = q("mười hai.");
  return (
    <>
      <Place x={300} y={860} at={0} s={0.8}
        move={(t) => ({
          x: track(t, [[sv, 300], [sv + 10, 300], [cd, 300], [cd + 12, 540]]),
          y: track(t, [[sv, 860], [sv + 10, 650], [cd, 650], [cd + 12, 760], [mh, 760], [mh + 6, 880], [mh + 10, 840]]),
          s: track(t, [[sv, 0.8], [sv + 10, 0.36], [cd, 0.36], [cd + 12, 0.75]]),
          rot: mh <= t && t < mh + 16 ? Math.sin((t - mh) * 2.2) * 6 : 0,
        })}>
        <Brick cols={6} rows={7} cell={50} crack={between(f, mh + 4, mh + 12, 0, 1)} />
      </Place>
      <Place x={300} y={1000} at={sv} out={cd} s={1.0}><Server fill={between(f, hg, hg + 20, 0, 1)} /></Place>
      <Place x={790} y={820} at={hg - 4} out={cd} s={1.0}>
        <Gauge dark value={between(f, hg, hg + 16, 0.05, 0.98)} unit="GB" label="HÀNG TRĂM GB" />
      </Place>
      <Place x={820} y={1150} at={0} out={cd} s={0.42}><Tower /></Place>
      <Place x={540} y={1170} at={cd} s={1.3}><Gpu label="12 GB" glow={between(f, mh, mh + 8, 0, 1)} /></Place>
      <Ring at={mh} x={540} y={1170} r={360} />
      <Mascot keys={[{ at: 0, x: 820, y: 1030 }, { at: hg + 6, x: 790, y: 690 }, { at: cd + 10, x: 880, y: 1050 }]} />
    </>
  );
};

// P3 · nền sáng · mẹo
export const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const q = cues(3);
  const ch = q("chia"), hn = q("hàng nghìn"), mt = q("mỗi từ"), vai = q("vài chuyên gia.");
  const LIT = [47, 112, 160, 233, 301, 355, 398, 470];
  return (
    <>
      <Place x={540} y={900} at={0} out={ch + 14} s={0.85}>
        <Brick cols={6} rows={7} cell={50} crack={between(f, 4, q("đây.", 0, 6), 0, 1)} burst={between(f, ch, ch + 14, 0, 1)} />
      </Place>
      <Flash at={ch} />
      <Place x={540} y={930} at={hn - 6} s={1}><Swarm at={hn - 6} cols={30} rows={18} cell={26} lit={LIT} litAt={vai} /></Place>
      <Place x={790} y={630} at={hn} s={1}>
        <div style={{ ...cream(22), padding: "10px 22px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#fff", background: C.accent, borderRadius: 10, padding: "4px 10px" }}>TẤT CẢ</div>
          <Counter to={4096} at={hn} dur={22} size={56} />
        </div>
      </Place>
      <Place x={300} y={1260} at={mt} s={1.25}><Token text="xin chào" /></Place>
      <Place x={680} y={1260} at={vai} s={1.15}><Pill text={`${LIT.length} CHUYÊN GIA`} icon="cube" tone="light" size={26} /></Place>
      {LIT.map((k, i) => <Ring key={k} at={vai + i} x={540 - 390 + (k % 30) * 26 + 13} y={930 - 234 + Math.floor(k / 30) * 26 + 13} r={60} dur={14} />)}
      <Mascot keys={[{ at: 0, x: 220, y: 1180 }, { at: mt + 4, x: 120, y: 1290 }]} px={12} />
    </>
  );
};
