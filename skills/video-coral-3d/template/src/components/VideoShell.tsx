import React from "react";
import { AbsoluteFill, Sequence, staticFile, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import { Stage, WipeEdge } from "./Stage";
import { Captions } from "./Captions";
import { Character, PoseCue } from "./Character";
import { Handle, Hud, HudItem } from "./Chrome";
import { HookCam, HookDef } from "./Hook";
import { IconName } from "./clay/Icon";
import { modeOf, sceneStart, setModes, SceneProps } from "../scenes/common";
import { paraEnd, setTimeline, Word } from "../lib";
import { applyTheme, Mode } from "../theme";

export const themeSchema = z.object({
  mauNhan: zColor().describe("Màu nhấn (san hô / đất nung mặc định)"),
  tenKenh: z.string().describe("Tên kênh hiện trên huy hiệu đầu video"),
});
export type ThemeProps = z.infer<typeof themeSchema>;

export type Sfx = { at: number; src: string; vol: number };
// Âm hiệu ứng nằm sẵn trong public/sfx (tổng hợp bằng ffmpeg, không cần mạng). Muốn đổi thì thay tệp cùng tên.
export const SFX = {
  whoosh: "sfx/whoosh.wav",
  click: "sfx/click.wav",
  ding: "sfx/ding.wav",
  whip: "sfx/whip.wav",
  switch: "sfx/switch.wav",
};

export type VideoDef = {
  words: Word[];
  loud: number[];
  scenes: React.FC<SceneProps>[];
  themes: Mode[];
  big: string[];
  icons: { before: string; icon: IconName }[];
  poses: () => PoseCue[];
  hud: () => HudItem[];
  sfx: (hud: HudItem[]) => Sfx[];
  /** tệp giọng trong public/ (vd "voice.mp3" hoặc "strata/voice.mp3"); null = chưa có giọng */
  voice: string | null;
  /** nhạc nền trong public/ (vd "strata/music.mp3"), volume 0..1; để trống = không nhạc */
  music?: { src: string; volume: number } | null;
  tail: number;
  /** máy quay cho cảnh mở đầu (cảnh 0): bắt buộc với video mới để đoạn đầu không bị tĩnh */
  hook?: () => HookDef;
};

/** Nạp mốc thời gian + lịch nền của video trước khi vẽ (gọi ở đầu component và trong calculateMetadata). */
export const prime = (d: VideoDef) => { setTimeline(d.words, d.loud); setModes(d.themes); };

/** Khung chung của mọi video phong cách này: nền, cảnh, HUD, nhân vật, phụ đề, huy hiệu, âm thanh. */
export const VideoShell: React.FC<ThemeProps & { def: VideoDef }> = ({ mauNhan, tenKenh, def }) => {
  applyTheme(mauNhan);
  prime(def);
  const POSES = React.useMemo(def.poses, [def]);
  const HUD = React.useMemo(def.hud, [def]);
  const sfx = React.useMemo(() => def.sfx(HUD), [def, HUD]);
  const hook = React.useMemo(() => def.hook?.(), [def]);
  const n = def.scenes.length;
  return (
    <AbsoluteFill>
      <Stage />
      {def.scenes.map((Scene, p) => {
        const from = sceneStart(p);
        const to = p + 1 < n ? sceneStart(p + 1) : paraEnd(p) + def.tail;
        return (
          <Sequence key={p} from={from} durationInFrames={to - from} name={`Cảnh ${p + 1}`}>
            <SceneFrame dur={to - from}>{p === 0 && hook ? <HookCam def={hook}><Scene mode={modeOf(p)} dur={to - from} /></HookCam> : <Scene mode={modeOf(p)} dur={to - from} />}</SceneFrame>
          </Sequence>
        );
      })}
      <WipeEdge />
      <Hud items={HUD} />
      <Character cues={POSES} />
      <Captions big={def.big} icons={def.icons} />
      <Handle name={tenKenh} />
      {def.voice && <Audio src={staticFile(def.voice)} />}
      {def.music && <Music src={def.music.src} volume={def.music.volume} />}
      {def.voice && sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={45} name="sfx">
          <Audio src={staticFile(s.src)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/** Cảnh rời đi ở 6 frame cuối: thu nhỏ nhẹ, nhoè, mờ (cảnh chuyển pixel phủ lên khi đổi nền). */
const SceneFrame: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [dur - 6, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: 1 - t, scale: String(1 - t * 0.06), filter: t > 0 ? `blur(${t * 10}px)` : undefined }}>
      {children}
    </AbsoluteFill>
  );
};

/** Nhạc nền nhỏ chạy suốt video: mờ vào 1 giây đầu, mờ ra 1,5 giây cuối, tự lặp nếu ngắn hơn video. */
const Music: React.FC<{ src: string; volume: number }> = ({ src, volume }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile(src)}
      loop
      volume={(f) => volume * interpolate(f, [0, fps, durationInFrames - fps * 1.5, durationInFrames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
    />
  );
};
