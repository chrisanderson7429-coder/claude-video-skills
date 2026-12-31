// Cảnh kêu gọi: nhân vật nhảy trên bốn phím Lưu / Follow / Bình luận / Chia sẻ (nền sáng).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fall, Key3D } from "../three/Kit";
import { Mascot } from "../three/Props";
import { Sparks, Stage3D } from "../three/Stage3D";
import { mix } from "../lib";
import { Toast, Window } from "./Window";

const KEYS = [
  { label: "Lưu", d: "M6.500 3.500h11v17L12 16.200 6.500 20.500z", c: "#FFC542" }, { label: "Follow", d: "M10 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20.500c0-3.600 3-6 7-6 1.500 0 2.900.300 4 .900M18.500 14.500v6M15.500 17.500h6", c: "#0FB9D1" },
  { label: "Bình luận", d: "M4 5h16v11.500h-8.500L7 20.500v-4H4z", c: "#FF8A4C" }, { label: "Chia sẻ", d: "M13 5l7 6.500-7 6.500v-4c-5 0-8 1.500-9.500 4.500C4 13 7 9 13 9z", c: "#B48CFF" }];
/** hits = 4 frame chạm phím; toasts = 4 nhãn tương ứng. */
export const KeysCTA: React.FC<{ hits: number[]; toasts: string[]; title: string; icon?: React.ReactNode }> = ({ hits: H, toasts, title, icon }) => {
  const f = useCurrentFrame(), a = H[0] - 14, X = [-2.13, -0.71, 0.71, 2.13], end = H[3] + 60, top = 0.24;
  let x = X[0], y = top + fall(f, H[0], 3.4, 8);
  for (let i = 0; i < 4; i++) if (f >= H[i]) {
    x = X[i]; y = top - 0.24 * Math.exp(-(f - H[i]) / 9);
    const n = H[i + 1]; if (n && f > n - 13) { const t = (f - n + 13) / 13; x = mix(X[i], X[i + 1], t); y = top + Math.sin(Math.PI * t) * 1.25; }
  }
  if (f > end - 26) y += Math.abs(Math.sin((f - end + 26) / 7)) * 0.35;
  return (
    <Window mode="light" title={title} icon={icon}>
      <Stage3D env={0.75} tint={0.35} bg="#DDEBEA" ground="#CFE0DF" shakes={H} cam={[[a, [-1.2, 4.0, 9.7, -0.2, 0.75, 0]], [H[1], [-0.5, 4.0, 9.9, 0, 0.75, 0]], [H[3], [0.6, 4.0, 9.9, 0.05, 0.75, 0]], [H[3] + 30, [0, 3.9, 9.8, 0, 0.75, 0]]]}>
        {KEYS.map((k, i) => <Key3D key={k.label} path={k.d} label={k.label} color={k.c} position={[X[i], -0.32, 0.4]} press={f < H[i] ? 0 : Math.exp(-(f - H[i]) / 9)} lit={f >= H[i] ? 1 : 0} />)}
        {H.map((h, i) => <Sparks key={h} at={h} from={[X[i], 0.4, 0.9]} n={18} color={KEYS[i].c} />)}
        <group position={[x, y, -0.05]} scale={0.62}><Mascot hits={H} happy={f > H[3]} armLift={f > H[0] ? 0.55 : 0.9} blinks={[H[0] + 16, H[1] + 40, H[2] + 24]} /></group>
      </Stage3D>
      {H.map((h, i) => <Toast key={h} at={h + 3} until={(H[i + 1] ?? 1e6) - 6} tone={i === 2 ? "plain" : "ok"} y={40}>{toasts[i]}</Toast>)}
    </Window>
  );
};
