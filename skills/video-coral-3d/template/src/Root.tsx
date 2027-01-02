import React from "react";
import { Composition } from "remotion";
import { Video, DEF as EXAMPLE } from "./Video";
import { Video as StrataVideo, DEF as STRATA } from "./videos/strata/Video";
import { Video as BatteryVideo, DEF as BATTERY } from "./videos/batteryhub/Video";
import { Video as RsVideo, DEF as RS } from "./videos/remotionskills/Video";
import { Video as VorkVideo, DEF as VORK } from "./videos/vork/Video";
import { Video as LoiVideo, DEF as LOI } from "./videos/loiappai/Video";
import { Video as SkVideo, DEF as SKILLWEB } from "./videos/skillweb/Video";
import { Video as UlVideo, DEF as ULTRON } from "./videos/ultron/Video";
import { Video as GkVideo, DEF as GPUIKIT } from "./videos/gpuikit/Video";
import { Video as NkVideo, DEF as NVIDIAKEY } from "./videos/nvidiakey/Video";
import { VideoV2 as Nk2Video, DEF_V2 as NVIDIAKEY2 } from "./videos/nvidiakey/Opening";
import { Video as SbVideo, DEF as SELLBIRD } from "./videos/sellbird/Video";
import { Video as SmVideo, DEF as SMOOTH } from "./videos/smooth/Video";
import { Video as StVideo, DEF as STOCKTEST } from "./videos/stocktest/Video";
import { Video as WfVideo, DEF as WIFI } from "./videos/wifi/Video";
import { Video as ClVideo, DEF as CLIANY } from "./videos/clianything/Video";
import { Video as AmVideo, DEF as APPLEMUSIC } from "./videos/applemusic/Video";
import { Video as AaVideo, DEF as APIANY } from "./videos/apianything/Video";
import { Video as AsVideo, DEF as ASTRA } from "./videos/astra/Video";
import { Video as ScVideo, DEF as SCULTA } from "./videos/sculta/Video";
import { themeSchema, VideoDef } from "./components/VideoShell";
import { msToF } from "./lib";
import { FPS, W, H } from "./theme";
import { MouthCalib, calibSchema, calibDefaults } from "./MouthCalib";
import { IMG_W, IMG_H } from "./data/poses";

const lengthOf = (d: VideoDef) => msToF(d.words[d.words.length - 1].e) + d.tail;
const PROPS = { mauNhan: "#E07A5F", tenKenh: "hoangaipi" };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Coral3DExample" component={Video} durationInFrames={lengthOf(EXAMPLE)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Strata" component={StrataVideo} durationInFrames={lengthOf(STRATA)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="BatteryHub" component={BatteryVideo} durationInFrames={lengthOf(BATTERY)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="RemotionSkills" component={RsVideo} durationInFrames={lengthOf(RS)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Vork" component={VorkVideo} durationInFrames={lengthOf(VORK)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="LoiAppAI" component={LoiVideo} durationInFrames={lengthOf(LOI)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="SkillWeb" component={SkVideo} durationInFrames={lengthOf(SKILLWEB)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Ultron" component={UlVideo} durationInFrames={lengthOf(ULTRON)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="GpuiKit" component={GkVideo} durationInFrames={lengthOf(GPUIKIT)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="NvidiaKey" component={NkVideo} durationInFrames={lengthOf(NVIDIAKEY)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="NvidiaKeyV2" component={Nk2Video} durationInFrames={lengthOf(NVIDIAKEY2)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Sellbird" component={SbVideo} durationInFrames={lengthOf(SELLBIRD)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Smooth" component={SmVideo} durationInFrames={lengthOf(SMOOTH)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="StockTest" component={StVideo} durationInFrames={lengthOf(STOCKTEST)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="WifiCheck" component={WfVideo} durationInFrames={lengthOf(WIFI)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="CliAnything" component={ClVideo} durationInFrames={lengthOf(CLIANY)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="AppleMusicRust" component={AmVideo} durationInFrames={lengthOf(APPLEMUSIC)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="ApiAnything" component={AaVideo} durationInFrames={lengthOf(APIANY)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Sculta" component={ScVideo} durationInFrames={lengthOf(SCULTA)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    <Composition id="Astra" component={AsVideo} durationInFrames={lengthOf(ASTRA)} fps={FPS} width={W} height={H} schema={themeSchema} defaultProps={PROPS} />
    {/* Công cụ canh miệng/mắt cho ảnh pose mới (xem POSES.md) */}
    <Composition id="CanhMieng" component={MouthCalib} durationInFrames={30} fps={FPS} width={IMG_W} height={IMG_H} schema={calibSchema} defaultProps={calibDefaults} />
  </>
);
