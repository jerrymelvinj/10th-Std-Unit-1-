import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { GoldDust, Vignette } from "./components/Atmosphere";
import { KaraokeCard } from "./components/KaraokeCard";
import { RECALL_DROP, SCENE_FADE, SECTIONS, VIDEO } from "./lyrics";
import { Classics } from "./scenes/Classics";
import { Intro } from "./scenes/Intro";
import { Kumari } from "./scenes/Kumari";
import { Recap } from "./scenes/Recap";
import { ease, useT, windowOpacity } from "./theme";

const Scene: React.FC<{ t: number; win: { start: number; end: number }; first?: boolean; last?: boolean; children: React.ReactNode }> = ({
  t,
  win,
  first,
  last,
  children,
}) => {
  if (t < win.start || t > win.end) return null;
  const o = windowOpacity(t, first ? -1 : win.start, last ? 1e9 : win.end, SCENE_FADE);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const AnnaiMozhiye: React.FC = () => {
  const t = useT();
  const cardOpacity = Math.min(ease(t, 8.2, 9.4), 1 - ease(t, RECALL_DROP - 0.4, RECALL_DROP + 0.1));
  const fadeOut = 1 - ease(t, VIDEO.durationSec - 0.8, VIDEO.durationSec);
  return (
    <AbsoluteFill style={{ backgroundColor: "#07030a" }}>
      <Audio src={staticFile(VIDEO.audioFile)} />
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <Scene t={t} win={SECTIONS.intro} first>
          <Intro t={t} />
        </Scene>
        <Scene t={t} win={SECTIONS.kumari}>
          <Kumari t={t} />
        </Scene>
        <Scene t={t} win={SECTIONS.classics}>
          <Classics t={t} />
        </Scene>
        <Scene t={t} win={SECTIONS.recap} last>
          <Recap t={t} />
        </Scene>
        <GoldDust t={t} />
        <Vignette />
        <KaraokeCard t={t} opacity={cardOpacity} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
