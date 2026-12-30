import React from "react";

/** Icon nét đậm, vẽ trong khung 24×24. Dùng trong phụ đề (chèn giữa câu), HUD và vật thể. */
export type IconName =
  | "code" | "cube" | "lock" | "chip" | "spark" | "terminal" | "gift" | "star" | "check" | "download"
  | "plug" | "chat" | "bolt" | "ram" | "cpu" | "gpu" | "search" | "cloud" | "shield" | "infinity"
  | "laptop" | "warn" | "share" | "user" | "layers"
  | "mouse" | "headset" | "keyboard" | "gamepad" | "battery"
  | "mic" | "mail" | "calendar" | "phone" | "wifioff" | "key" | "sun" | "film" | "bell" | "trash" | "cart"
  | "music" | "clock" | "disk" | "moon" | "eye" | "link" | "pause"
  | "wifi" | "home" | "tv" | "printer" | "bulb" | "speaker" | "camera"
  | "heart" | "pin" | "scissors" | "image" | "folder" | "wrench" | "copy" | "file";

const P: Record<IconName, React.ReactNode> = {
  heart: <path d="M12 20.5C5 15.5 2.5 12 2.5 8.4A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.5 1.8c0 3.6-2.5 7.1-9.5 12.1z" />,
  pin: <path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8" />,
  scissors: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.5 7.800L21 17M8.500 16.200L21 7" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="8.500" cy="9.500" r="1.800" /><path d="M4 18l5.500-5 3.500 3 3-2.500 4.500 4" /></>,
  folder: <path d="M3 6.500A1.500 1.500 0 014.500 5H10l2 2.500h7.500A1.500 1.500 0 0121 9v9a1.500 1.500 0 01-1.500 1.500h-15A1.500 1.500 0 013 18z" />,
  wrench: <path d="M15 3.500a5.500 5.500 0 00-4.800 8L3.500 18.200a1.600 1.600 0 002.300 2.300l6.700-6.700a5.500 5.500 0 007.500-6.800l-3.300 3.200-2.900-2.900L17 4a5.500 5.500 0 00-2-.5z" />,
  copy: <><rect x="8" y="8" width="12.500" height="12.500" rx="2.500" /><path d="M16 8V5.500A2 2 0 0014 3.500H5.500a2 2 0 00-2 2V14a2 2 0 002 2H8" /></>,
  file: <><path d="M6 3h8l5 5v13H6z" /><path d="M14 3v5h5" /></>,
  wifi: <><path d="M2 9a15 15 0 0120 0M5.5 13a10 10 0 0113 0M9 16.8a5 5 0 016 0" /><circle cx="12" cy="20" r="0.8" /></>,
  home: <><path d="M3 11l9-8 9 8" /><path d="M5.5 9.5V20h13V9.5M10 20v-6h4v6" /></>,
  tv: <><rect x="2.5" y="4.5" width="19" height="12.5" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  printer: <><path d="M7 8V3h10v5M7 17H4V9h16v8h-3" /><path d="M7 14h10v7H7z" /></>,
  bulb: <><path d="M9 17h6M10 21h4" /><path d="M8.5 14.5a6 6 0 117 0c-.6.6-.8 1.4-.8 2.5H9.3c0-1.1-.2-1.9-.8-2.5z" /></>,
  speaker: <><rect x="5.5" y="2.5" width="13" height="19" rx="3" /><circle cx="12" cy="14.5" r="3.4" /><path d="M12 6.8v.1" /></>,
  camera: <><circle cx="12" cy="9.5" r="6.5" /><circle cx="12" cy="9.5" r="2.4" /><path d="M8 21h8M12 16v5" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  cube: <><path d="M12 2l9 5v10l-9 5-9-5V7z" /><path d="M3 7l9 5 9-5M12 12v10" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M8 10V7a4 4 0 018 0v3" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  spark: <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />,
  terminal: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="M6 9l3 3-3 3M12 15h6" /></>,
  gift: <><rect x="3" y="9" width="18" height="12" rx="2" /><path d="M2 9h20M12 9v12M12 9c-2-5-7-5-6-1M12 9c2-5 7-5 6-1" /></>,
  star: <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z" />,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  download: <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />,
  plug: <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 01-12 0zM12 18v4" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  ram: <><rect x="2" y="7" width="20" height="10" rx="2" /><path d="M6 17v3M10 17v3M14 17v3M18 17v3M6 10v4M10 10v4M14 10v4M18 10v4" /></>,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  gpu: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="8" cy="12" r="3" /><circle cx="16" cy="12" r="3" /></>,
  search: <><circle cx="10" cy="10" r="6" /><path d="M15 15l6 6" /></>,
  cloud: <path d="M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z" />,
  shield: <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" />,
  infinity: <path d="M7 8c-5 0-5 8 0 8s7-8 10-8 5 8 0 8-5-8-10-8z" />,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M2 19h20" /></>,
  warn: <><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" /></>,
  share: <><circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="M8.7 10.6l6.6-3.2M8.7 13.4l6.6 3.2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>,
  mouse: <><rect x="6" y="2" width="12" height="20" rx="6" /><path d="M12 6v4" /></>,
  headset: <><path d="M4 15v-3a8 8 0 0116 0v3" /><rect x="3" y="14" width="5" height="7" rx="2" /><rect x="16" y="14" width="5" height="7" rx="2" /></>,
  keyboard: <><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></>,
  gamepad: <><path d="M7 7h10a5 5 0 014.8 6.4l-1 3.4a2.5 2.5 0 01-4.3.8L14.5 16h-5l-2 1.6a2.5 2.5 0 01-4.3-.8l-1-3.4A5 5 0 017 7z" /><path d="M8 10v3M6.5 11.5h3M15.5 11h.01M17.5 12.5h.01" /></>,
  battery: <><rect x="2" y="7" width="17" height="10" rx="2" /><path d="M22 11v2M5 10v4M8 10v4" /></>,
  mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v4" /></>,
  mail: <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M3 7l9 6 9-6" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M3 10h18M8 2v4M16 2v4" /></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>,
  wifioff: <><path d="M2 9a15 15 0 0120 0M5.5 13a10 10 0 0113 0M9 17a5 5 0 016 0M3 3l18 18" /></>,
  key: <><circle cx="8" cy="15" r="5" /><path d="M11.5 11.5L21 2M17 6l3 3M14 9l2 2" /></>,
  sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" /></>,
  film: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5" /></>,
  bell: <path d="M6 17V11a6 6 0 0112 0v6l2 1H4zM10 21h4" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" />,
  music: <><circle cx="6.5" cy="17.5" r="3" /><circle cx="17.5" cy="15.5" r="3" /><path d="M9.5 17.500V6l11-2.500V15.500" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2.500" /></>,
  disk: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 14h18M7 17h.01M11 17h6" /></>,
  moon: <path d="M20 14.500A8.500 8.500 0 019.500 4a8.500 8.500 0 1010.500 10.500z" />,
  eye: <><path d="M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7z" /><circle cx="12" cy="12" r="3" /></>,
  link: <><path d="M10 14a4 4 0 005.700 0l3.500-3.500a4 4 0 00-5.700-5.700L12 6.300" /><path d="M14 10a4 4 0 00-5.700 0l-3.500 3.500a4 4 0 005.700 5.700l1.500-1.500" /></>,
  pause: <path d="M8 5v14M16 5v14" />,
  cart: <><path d="M2 3h3l3 12h10l3-8H6.5" /><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /></>,
};

export const Icon: React.FC<{ name: IconName; size?: number; color?: string; stroke?: number; fill?: string }> = ({ name, size = 40, color = "currentColor", stroke = 2.4, fill = "none" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {P[name]}
  </svg>
);
