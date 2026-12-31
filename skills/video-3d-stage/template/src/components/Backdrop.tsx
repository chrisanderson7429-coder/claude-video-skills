import React from "react";
import { AbsoluteFill } from "remotion";
import { L, Mode, T } from "../theme";

/** Nền phẳng + lưới ô vuông rất mờ. Đứng yên hoàn toàn: mọi chuyển động nằm trong cửa sổ. */
export const Backdrop: React.FC<{ mode: Mode }> = ({ mode }) => {
  const c = T[mode];
  return (
    <AbsoluteFill style={{
      backgroundColor: c.bg,
      backgroundImage: `linear-gradient(${c.grid} 2px, transparent 2px), linear-gradient(90deg, ${c.grid} 2px, transparent 2px)`,
      backgroundSize: `${L.cell}px ${L.cell}px`,
    }}>
      <AbsoluteFill style={{ background: mode === "dark" ? "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(0,0,0,.45) 100%)" : "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,.25), transparent 70%)" }} />
    </AbsoluteFill>
  );
};
