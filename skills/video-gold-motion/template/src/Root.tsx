import React from "react";
import { Composition } from "remotion";
import { FPS, W, H } from "./theme";
import { Motion5Video, M5_DURATION } from "./videos/example/Video";
import { GoldGithubVideo, GG_DURATION } from "./videos/gold-github/Video";
import { ClaudeToolsVideo, CT_DURATION } from "./videos/claude-tools/Video";
import { ClaudePluginsVideo, CP_DURATION } from "./videos/claude-plugins/Video";
import { MarketingVideo, MK_DURATION } from "./videos/marketing/Video";
import { DesignSkillsVideo, DS_DURATION } from "./videos/design-skills/Video";
import { ApinexVideo, AX_DURATION } from "./videos/apinex/Video";
import { YoutuberVideo, YT_DURATION } from "./videos/youtuber/Video";
import { AgentReposVideo, AR_DURATION } from "./videos/agentrepos/Video";
import { FreeToolsVideo, FT_DURATION } from "./videos/freetools/Video";
import { AiAgentsVideo, AA_DURATION } from "./videos/aiagents/Video";
import { ClipKitVideo, CK_DURATION } from "./videos/clipkit/Video";
import { SkillsFiveVideo, S5_DURATION } from "./videos/skills5/Video";
import { Style4Video, ST4_DURATION } from "./videos/style4/Video";
import { Rival3Video, RV_DURATION } from "./videos/rival3/Video";
import { MotionReposVideo, MR_DURATION } from "./videos/motion5/Video";
import { Seo4Video, SE_DURATION } from "./videos/seo4/Video";
import { Conn8Video, C8_DURATION } from "./videos/conn8/Video";
import { Flow0Video, F0_DURATION } from "./videos/flow0/Video";
import { AiVid4Video, AV_DURATION } from "./videos/aivid4/Video";

// Mỗi video mới: chép thư mục src/videos/example thành src/videos/<ten-video>, rồi thêm một <Composition> ở đây.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="GoldExample" component={Motion5Video} durationInFrames={M5_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Youtuber" component={YoutuberVideo} durationInFrames={YT_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="ClipKit" component={ClipKitVideo} durationInFrames={CK_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Skills5" component={SkillsFiveVideo} durationInFrames={S5_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Style4" component={Style4Video} durationInFrames={ST4_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Rival3" component={Rival3Video} durationInFrames={RV_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="MotionRepos" component={MotionReposVideo} durationInFrames={MR_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Seo4" component={Seo4Video} durationInFrames={SE_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Conn8" component={Conn8Video} durationInFrames={C8_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Flow0" component={Flow0Video} durationInFrames={F0_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="AiVid4" component={AiVid4Video} durationInFrames={AV_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="AiAgents" component={AiAgentsVideo} durationInFrames={AA_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="FreeTools" component={FreeToolsVideo} durationInFrames={FT_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="AgentRepos" component={AgentReposVideo} durationInFrames={AR_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Apinex" component={ApinexVideo} durationInFrames={AX_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="DesignSkills" component={DesignSkillsVideo} durationInFrames={DS_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Marketing" component={MarketingVideo} durationInFrames={MK_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="ClaudePlugins" component={ClaudePluginsVideo} durationInFrames={CP_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="ClaudeTools" component={ClaudeToolsVideo} durationInFrames={CT_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="GoldGithub" component={GoldGithubVideo} durationInFrames={GG_DURATION} fps={FPS} width={W} height={H} />
  </>
);
