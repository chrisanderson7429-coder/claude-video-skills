import { Config } from "@remotion/cli/config";

Config.setRspack(false);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// 3D cần WebGL. "angle" dùng card đồ hoạ; máy không có card đồ hoạ thì chạy với biến môi trường REMOTION_GL=swangle
Config.setChromiumOpenGlRenderer((process.env.REMOTION_GL as "angle" | "swangle") || "angle");
// Đường dẫn Chrome có sẵn (tuỳ chọn), dùng khi máy không tải được Chrome của Remotion
if (process.env.REMOTION_CHROME) Config.setBrowserExecutable(process.env.REMOTION_CHROME);
