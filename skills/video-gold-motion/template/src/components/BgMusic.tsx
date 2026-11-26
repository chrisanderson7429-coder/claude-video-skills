import React from "react";
import { staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";

// Nhạc nền chung: public/music/bgm.mp3 ("Inspiring Innovation", đã nối 2 lần bằng crossfade cho đủ dài).
// Âm lượng thấp (≈ 15 dB dưới giọng đọc), không nâng quá 0.25. Fade-in 30 frame, fade-out 60 frame.
export const BGM_VOLUME = 0.18;
const FADE_IN = 30;
const FADE_OUT = 60;

export const BgMusic: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <Audio
      src={staticFile("music/bgm.mp3")}
      loop
      volume={(f) => {
        const fin = Math.min(1, f / FADE_IN);
        const fout = Math.min(1, Math.max(0, (durationInFrames - f) / FADE_OUT));
        return BGM_VOLUME * fin * fout;
      }}
    />
  );
};
