import React from "react";
import { Composition } from "remotion";
import { FPS, W, H } from "./theme";
import { ExampleVideo, DURATION } from "./videos/example/Video";
import { TinAiT12, DURATION as TIN_AI_T12 } from "./videos/tin-ai-t12/Video";
import { RobotPreview } from "./videos/robot/Preview";

// Phong cách đã chốt của kênh.
const STYLE = { palette: "bien" as const, skin: { bg: "dots" as const, mark: "fill" as const, wipe: "dot" as const, slot: "socket" as const } };

// Video mới: chép src/videos/example thành src/videos/<ten>, rồi thêm một <Composition> ở đây.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StageExample" component={ExampleVideo} durationInFrames={DURATION} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="TinAiT12" component={TinAiT12} durationInFrames={TIN_AI_T12} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="RobotPreview" component={RobotPreview} durationInFrames={230} fps={FPS} width={W} height={H} defaultProps={STYLE} />
  </>
);
