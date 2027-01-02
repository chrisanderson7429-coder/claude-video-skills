import React from "react";
import { Composition } from "remotion";
import { FPS, W, H } from "./theme";
import { ExampleVideo, DURATION } from "./videos/example/Video";
import { TinAiT12, DURATION as TIN_AI_T12 } from "./videos/tin-ai-t12/Video";
import { NamRepo, DURATION as NAM_REPO } from "./videos/5-repo/Video";
import { SauTroLy, DURATION as SAU_TRO_LY } from "./videos/6-tro-ly/Video";
import { TinCuoi12, DURATION as TIN_CUOI_12 } from "./videos/6-tin-cuoi-12/Video";
import { BaSkill, DURATION as BA_SKILL } from "./videos/3-skill/Video";
import { BayNac, DURATION as BAY_NAC } from "./videos/7-nac/Video";
import { SauHoatHinh, DURATION as SAU_HOAT_HINH } from "./videos/6-hoat-hinh/Video";

// Phong cách đã chốt của kênh.
const STYLE = { palette: "bien" as const, skin: { bg: "dots" as const, mark: "fill" as const, wipe: "dot" as const, slot: "socket" as const } };

// Video mới: chép src/videos/example thành src/videos/<ten>, rồi thêm một <Composition> ở đây.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StageExample" component={ExampleVideo} durationInFrames={DURATION} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="TinAiT12" component={TinAiT12} durationInFrames={TIN_AI_T12} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="NamRepo" component={NamRepo} durationInFrames={NAM_REPO} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="SauTroLy" component={SauTroLy} durationInFrames={SAU_TRO_LY} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="TinCuoi12" component={TinCuoi12} durationInFrames={TIN_CUOI_12} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="BaSkill" component={BaSkill} durationInFrames={BA_SKILL} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="BayNac" component={BayNac} durationInFrames={BAY_NAC} fps={FPS} width={W} height={H} defaultProps={STYLE} />
    <Composition id="SauHoatHinh" component={SauHoatHinh} durationInFrames={SAU_HOAT_HINH} fps={FPS} width={W} height={H} defaultProps={STYLE} />
  </>
);
