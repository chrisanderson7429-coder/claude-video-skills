import * as THREE from "three";
import { MONO, SANS } from "../theme";
import { rnd } from "../lib";

const cache = new Map<string, THREE.CanvasTexture>();
/** Vẽ texture bằng canvas 2D (không cần tải ảnh). Cùng key → dùng lại. */
export const canvasTex = (key: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const hit = cache.get(key);
  if (hit) return hit;
  const el = document.createElement("canvas");
  el.width = w; el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set(key, t);
  return t;
};

/** Chữ dán lên vật 3D. */
export const textTex = (text: string, color = "#fff", mono = false) => canvasTex(`t:${text}:${color}:${mono}`, 512, 128, (c) => {
  c.fillStyle = color; c.font = `700 84px ${mono ? MONO : SANS}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 256, 68, 500);
});

/** Trang tài liệu / trang web giả để bay trong không gian. */
export const pageTex = (i: number) => canvasTex(`p:${i}`, 512, 640, (c) => {
  const hue = ["#3B6BFF", "#8A5BFF", "#111214", "#F2A33A", "#19B38A", "#E8556B"][i % 6], dark = i % 6 === 2;
  c.fillStyle = dark ? "#121317" : "#FBFBF9"; c.fillRect(0, 0, 512, 640);
  c.fillStyle = dark ? "#24252b" : "#E9E9E6"; c.fillRect(0, 0, 512, 44);
  ["#FF5F57", "#FEBC2E", "#28C840"].forEach((k, n) => { c.fillStyle = k; c.beginPath(); c.arc(26 + n * 26, 22, 8, 0, 7); c.fill(); });
  c.fillStyle = hue;
  if (i % 2 === 0) c.fillRect(34, 76, 444, 170); else c.fillRect(34, 76, 200, 26);
  c.fillStyle = dark ? "#4a4c56" : "#C4C5C8";
  for (let y = i % 2 === 0 ? 280 : 132, n = 0; y < 610; y += 26, n++) c.fillRect(34, y, 444 * (n % 5 === 4 ? 0.45 : 0.75 + 0.25 * rnd(i * 17 + n)), 11);
});
