import React from "react";
import { shade } from "../../theme";

/*
 * Khối 3D thật bằng SVG: mỗi chi tiết là một hình phẳng (có lỗ) được kéo dày, xoay được, đổ bóng theo mặt.
 * Nhìn từ trên xuống (pitch 20–90°). Xếp `parts` từ dưới lên trên là che khuất đúng.
 */
export type V3 = [number, number, number];
export type P2 = [number, number];
/** Mặt phẳng (u, v) tại `o`, kéo dày `d` theo u×v. `gap`: mảng bị hở, vẽ tối, viền đỏ. */
export type Ext = { o: V3; u?: V3; v?: V3; poly: P2[]; holes?: P2[][]; d: number; c: string; gap?: P2[]; o_?: number };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const R = Math.PI / 180;

export const circle = (x: number, y: number, r: number, n = 22): P2[] => Array.from({ length: n }, (_, k) => [x + Math.cos((k / n) * 6.2832) * r, y + Math.sin((k / n) * 6.2832) * r]);
export const rect = (w: number, h: number, r = 3, x = 0, y = 0): P2[] => {
  const q = Math.max(0.01, Math.min(r, w / 2, h / 2)), o: P2[] = [];
  ([[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]] as const).forEach(([sx, sy, a]) => { for (let k = 0; k <= 5; k++) o.push([x + sx * (w / 2 - q) + Math.cos((a + k * 18) * R) * q, y + sy * (h / 2 - q) + Math.sin((a + k * 18) * R) * q]); });
  return o;
};
export const gear = (r: number, teeth = 12): P2[] => Array.from({ length: teeth * 4 }, (_, k) => { const a = ((k + 0.5) / (teeth * 4)) * 6.2832, q = k % 4 < 2 ? r : r * 0.8; return [Math.cos(a) * q, Math.sin(a) * q]; });

/** Hàm chiếu điểm 3D ra toạ độ trong khung w×h (để gắn nhãn, mũi tên kích thước, vít…). */
export const projector = (yaw: number, pitch: number, k: number, cx: number, cy: number) => (p: V3): P2 => {
  const a = yaw * R, b = pitch * R, X = p[0] * Math.cos(a) - p[1] * Math.sin(a), Y = p[0] * Math.sin(a) + p[1] * Math.cos(a);
  return [cx + X * k, cy + (Y * Math.sin(b) - p[2] * Math.cos(b)) * k];
};
export const Solid: React.FC<{ parts: Ext[]; w: number; h: number; k: number; yaw?: number; pitch?: number; cx?: number; cy?: number; wire?: boolean; children?: React.ReactNode }> = ({ parts, w, h, k, yaw = 30, pitch = 48, cx = w / 2, cy = h / 2, wire, children }) => {
  const P = projector(yaw, pitch, k, cx, cy), a = yaw * R, b = pitch * R;
  const look = (n: V3) => { const nx = n[0] * Math.cos(a) - n[1] * Math.sin(a), ny = n[0] * Math.sin(a) + n[1] * Math.cos(a); return { vis: ny * Math.cos(b) + n[2] * Math.sin(b) > 1e-4, sh: n[2] * 0.14 - nx * 0.15 + ny * 0.02 - 0.16 * (1 - Math.abs(n[2])) }; };
  const path = (q: P2[]) => "M" + q.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") + "Z";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
      {parts.map((e, i) => {
        const u = e.u ?? [1, 0, 0], v = e.v ?? [0, 1, 0], n = cross(u, v), at = (p: P2, t: number): V3 => add(add(add(e.o, u, p[0]), v, p[1]), n, t);
        const walls = (q: P2[], inner: boolean) => q.map((p, j) => {
          const r = q[(j + 1) % q.length], dx = r[0] - p[0], dy = r[1] - p[1], l = Math.hypot(dx, dy) || 1, s = inner ? -1 : 1, N = add([0, 0, 0], add([u[0] * dy, u[1] * dy, u[2] * dy], v, -dx), s / l), L = look(N);
          if (!L.vis || e.d <= 0.01) return null;
          const c = shade(e.c, L.sh - (inner ? 0.24 : 0)); return <path key={`${inner}${j}`} d={path([P(at(p, 0)), P(at(r, 0)), P(at(r, e.d)), P(at(p, e.d))])} fill={wire ? "none" : c} stroke={c} strokeWidth={wire ? 2 : 1} strokeLinejoin="round" />;
        });
        const top = look(n).vis, cap = top ? e.d : 0, cs = shade(e.c, look(top ? n : [-n[0], -n[1], -n[2]]).sh), hs = (e.holes ?? []).filter((q) => q.length > 2);
        const W = walls(e.poly, false);
        return (
          <g key={i} opacity={e.o_}>
            {hs.map((q, j) => <g key={j}>{walls(q, true)}</g>)}
            <path d={[e.poly, ...hs].map((q) => path(q.map((p) => P(at(p, cap))))).join("")} fill={wire ? "none" : cs} fillRule="evenodd" stroke={shade(e.c, wire ? 0 : 0.3)} strokeWidth={wire ? 3 : 2.5} strokeLinejoin="round" />
            {W}
            {e.gap && <path d={path(e.gap.map((p) => P(at(p, cap))))} fill="#1B1513" stroke="#E5484D" strokeWidth={7} strokeLinejoin="round" />}
          </g>
        );
      })}
      {children}
    </svg>
  );
};

// ───────────── vài món đồ mẫu (đơn vị mm) ─────────────
export type Hole = [number, number, number];
export const HOLES: Hole[] = [[-15, -5.5, 2], [15, -5.5, 2], [15, 5.5, 2], [-15, 5.5, 2]];
export const plate = (w: number, h: number, d: number, c: string, holes: Hole[] = HOLES, z = 0): Ext[] => [{ o: [0, 0, z], poly: rect(w, h, 3), holes: holes.map(([x, y, r]) => (r > 0.05 ? circle(x, y, r) : [])), d, c }];
/** Giá đỡ chữ L, `fold` 0..1 gập tấm đứng lên. Chỉ xoay trong khoảng ±50°. */
export const bracket = (c: string, fold = 1): Ext[] => {
  const t = fold * 90 * R, v: V3 = [0, -Math.cos(t), Math.sin(t)];
  return [
    { o: [0, 2, 0], poly: rect(40, 26, 3), holes: [circle(-11, 2, 2.6), circle(11, 2, 2.6)], d: 4, c },
    { o: [0, -7, 4], u: [1, 0, 0], v, poly: rect(40, 26, 3, 0, 13), holes: [circle(0, 15, 5)], d: 4, c: shade(c, 0.06) },
    ...(fold > 0.98 ? [-17, 14].map((x): Ext => ({ o: [x, -7, 4], u: [0, 1, 0], v: [0, 0, 1], poly: [[0, 0], [12, 0], [0, 14]], d: 3, c: shade(c, 0.1) })) : []),
  ];
};
export const lid = (c: string, z = 0): Ext[] => [{ o: [0, 0, z - 3], poly: rect(32, 22, 4), d: 3, c: shade(c, -0.1) }, { o: [0, 0, z], poly: rect(38, 28, 5), d: 4, c }, { o: [0, 0, z + 4], poly: circle(0, 0, 4.5), d: 5, c: shade(c, 0.12) }];
export const box = (c: string, h = 16, w = 38, l = 28): Ext[] => [{ o: [0, 0, 0], poly: rect(w, l, 5), d: 2, c: shade(c, -0.3) }, { o: [0, 0, 2], poly: rect(w, l, 5), holes: [rect(w - 5, l - 5, 3)], d: h, c }];
export const cubeAt = (x: number, y: number, z: number, s: number, c: string): Ext => ({ o: [x, y, z], poly: rect(s, s, s * 0.14), d: s, c });
/** 6 món nhỏ cho bảng thử. */
export const ITEMS: ((c: string) => Ext[])[] = [
  (c) => plate(40, 24, 5, c, [[-13, -6, 2.4], [13, -6, 2.4], [13, 6, 2.4], [-13, 6, 2.4]]),
  (c) => [{ o: [0, 0, 0], poly: circle(0, 0, 17, 6), holes: [circle(0, 0, 9)], d: 11, c }],
  (c) => [{ o: [0, 0, 0], poly: gear(19), holes: [circle(0, 0, 5)], d: 8, c }],
  (c) => bracket(c), (c) => lid(c), (c) => box(c),
];
