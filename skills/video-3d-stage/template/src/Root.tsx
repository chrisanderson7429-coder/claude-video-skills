import React from "react";
import { Composition } from "remotion";
import { FPS, W, H } from "./theme";
import { ExampleVideo, DURATION } from "./videos/example/Video";

// Video mới: chép src/videos/example thành src/videos/<ten>, rồi thêm một <Composition> ở đây.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StageExample" component={ExampleVideo} durationInFrames={DURATION} fps={FPS} width={W} height={H} defaultProps={{ palette: "bien" as const, skin: { bg: "dots" as const, mark: "fill" as const, wipe: "dot" as const, slot: "socket" as const } }} />
  </>
);
