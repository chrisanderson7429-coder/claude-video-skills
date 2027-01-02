// Linh vật đứng góc và nhãn bật ra, dùng chung cho mọi video.
import React from "react";
import { useCurrentFrame } from "remotion";
import { pop } from "../lib";
import { Mascot } from "./Props";
import { Block, V3 } from "./Kit";

export const lerp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
/** Linh vật đứng ở góc, đã chừa mép. */
export const Guy: React.FC<{ x?: number; y?: number; z?: number; s?: number; ry?: number; rz?: number } & React.ComponentProps<typeof Mascot>> = ({ x = -1.3, y = -0.3, z = 0.9, s = 0.54, ry = 0.5, rz = 0, ...m }) => <group position={[x, y, z]} rotation={[0, ry, rz]} scale={s}><Mascot {...m} /></group>;
/** Nhãn khối bật ra ở frame `at`. */
export const Tag: React.FC<{ at: number; text: string; bg: string; p: V3; h?: number; w?: number; r?: number }> = ({ at: a, text, bg, p, h = 0.36, w, r = 0 }) => { const f = useCurrentFrame(); return f > a ? <group position={p} rotation={[0, 0, r]} scale={pop(f, a)}><Block text={text} bg={bg} size={[w ?? text.length * h * 0.47 + 0.35, h * 1.55, 0.16]} h={h} /></group> : null; };
