import React, { useEffect, useState } from "react";
import { AbsoluteFill, useCurrentFrame, useDelayRender } from "remotion";
import { fontsReady, PaletteId, setPalette, setSkin, Skin } from "../../theme";
import { Backdrop } from "../../components/Backdrop";
import { Window } from "../../components/Window";
import { Podium, Stage3D } from "../../three/Stage3D";
import { ease, Robot, RobotIcon } from "../../three/Robot";
import { track } from "../../lib";

/** Bàn xoay xem linh vật: đứng → xoay một vòng → giơ ngón cái → chạy. */
export const RobotPreview: React.FC<{ palette: PaletteId; skin?: Partial<Skin> }> = ({ palette, skin }) => {
  setPalette(palette); setSkin(skin);
  const f = useCurrentFrame(), [ready, setReady] = useState(false), { delayRender, continueRender } = useDelayRender(), [h] = useState(() => delayRender("font"));
  useEffect(() => { fontsReady().then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(h); }, [ready, h, continueRender]);
  const turn = track(f, [[0, [0]], [30, [0]], [100, [Math.PI * 2]]])[0], run = f > 170 ? 1 : 0;
  return <AbsoluteFill>{ready && <><Backdrop mode="dark" /><Window mode="dark" title="Linh vật" icon={<RobotIcon size={30} />}><Stage3D cam={[[0, [0, 1.6, 5.6, 0, 1.0, 0]], [120, [0.3, 1.5, 4.9, 0, 1.02, 0]], [170, [0.3, 1.5, 5.2, 0, 1.0, 0]], [230, [2.2, 1.7, 5.2, 0, 1.0, 0]]]}><Podium /><Robot turn={turn} blinks={[16, 130]} thumb={ease(f, 108) - ease(f, 162)} happy={f > 134 && f < 168} run={run} /></Stage3D></Window></>}</AbsoluteFill>;
};
