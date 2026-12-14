import React from "react";
import { Composition } from "remotion";
import { AnnaiMozhiye } from "./AnnaiMozhiye";
import { VIDEO } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AnnaiMozhiye"
    component={AnnaiMozhiye}
    durationInFrames={Math.ceil(VIDEO.durationSec * VIDEO.fps)}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
