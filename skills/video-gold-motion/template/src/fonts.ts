// Nạp font từ public/fonts (Be Vietnam Pro + JetBrains Mono, bản tải sẵn từ Google Fonts).
// Không cần mạng khi render. Danh sách file và unicode-range nằm trong src/fonts.json.
import { continueRender, delayRender, staticFile } from "remotion";
import faces from "./fonts.json";

let loaded = false;
export const loadLocalFonts = () => {
  if (loaded || typeof document === "undefined") return;
  loaded = true;
  const handle = delayRender("Nạp font trong public/fonts");
  Promise.all(
    faces.map((f) => {
      const face = new FontFace(f.family, `url(${staticFile(`fonts/${f.file}`)}) format("woff2")`, { weight: f.weight, unicodeRange: f.unicodeRange, display: "block" });
      (document.fonts as unknown as { add: (f: FontFace) => void }).add(face);
      return face.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => { console.error(e); continueRender(handle); });
};

export const FONT_FAMILY = "Be Vietnam Pro";
export const MONO_FAMILY = "JetBrains Mono";
