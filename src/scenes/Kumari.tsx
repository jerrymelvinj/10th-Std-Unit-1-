import React from "react";
import { AbsoluteFill } from "remotion";
import { GoldDefs, PandyaEmblem } from "../components/Emblems";
import { Fruit, Manuscript } from "../components/Manuscript";
import { Waves } from "../components/Atmosphere";
import { KUMARI_BEATS as B } from "../lyrics";
import { SANS, TAMIL, ease, pop } from "../theme";

const HORIZON = 560;

/** Lines 1–4: manuscript, fruit, Kumari continent, Pandya emblem. */
export const Kumari: React.FC<{ t: number }> = ({ t }) => {
  const msRise = ease(t, B.manuscript - 0.4, B.manuscript + 1.6);
  const fruitP = pop(t, B.fruit, 1.2);
  const fruitRise = ease(t, B.fruit - 0.2, B.fruit + 1.4);
  const land = ease(t, B.continent - 0.3, B.continent + 1.5);
  const emblemP = pop(t, B.emblem, 1.3);
  const emblemIn = ease(t, B.emblem - 0.2, B.emblem + 1.2);
  const rays = ease(t, B.emblem, B.emblem + 2);
  const bob = Math.sin(t * 1.3) * 8;
  const msY = 430 + (1 - msRise) * 360 + bob;
  const dawn = ease(t, 9.6, 30);

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#061a3a" />
            <stop offset="0.55" stopColor="#14427e" />
            <stop offset="0.85" stopColor="#c9783a" />
            <stop offset="1" stopColor="#ffcf73" />
          </linearGradient>
          <linearGradient id="kSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0e2c63" />
            <stop offset="0.55" stopColor="#2a62a8" />
            <stop offset="0.85" stopColor="#f0a04a" />
            <stop offset="1" stopColor="#fff0b0" />
          </linearGradient>
          <linearGradient id="landG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6e4a1c" />
            <stop offset="1" stopColor="#2a1606" />
          </linearGradient>
          <radialGradient id="rayGlow">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.8" />
            <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
          </linearGradient>
        </defs>
        <GoldDefs id="k" />
        <rect width={1920} height={HORIZON + 10} fill="url(#kSky)" />
        <rect width={1920} height={HORIZON + 10} fill="url(#kSky2)" opacity={dawn} />

        {/* royal god-rays */}
        <g opacity={rays * 0.6} transform={`translate(960 170) rotate(${t * 3})`}>
          {new Array(18).fill(0).map((_, i) => (
            <path key={i} transform={`rotate(${i * 20})`} d="M -26 0 L 26 0 L 90 1100 L -90 1100 Z" fill="url(#beam)" />
          ))}
        </g>
        <circle cx={960} cy={170} r={420} fill="url(#rayGlow)" opacity={rays * 0.7} />

        {/* ancient Kumari continent on the horizon */}
        <g>
          <path
            d={`M 80 ${HORIZON + 6} C 180 ${HORIZON - 30}, 260 ${HORIZON - 80}, 330 ${HORIZON - 70}
               L 380 ${HORIZON - 120} L 430 ${HORIZON - 75} C 520 ${HORIZON - 70}, 600 ${HORIZON - 40}, 700 ${HORIZON - 45}
               L 760 ${HORIZON - 95} L 820 ${HORIZON - 50} C 1000 ${HORIZON - 40}, 1150 ${HORIZON - 70}, 1240 ${HORIZON - 60}
               L 1300 ${HORIZON - 110} L 1350 ${HORIZON - 62} C 1480 ${HORIZON - 50}, 1600 ${HORIZON - 30}, 1840 ${HORIZON + 6} Z`}
            fill="url(#landG)"
            stroke="#FFD166"
            strokeOpacity={0.25 + 0.6 * land}
            strokeWidth={2 + 2 * land}
          />
          {/* golden rivers (Pahruli & Kumari) */}
          <path
            d={`M 380 ${HORIZON - 110} C 420 ${HORIZON - 70}, 520 ${HORIZON - 30}, 600 ${HORIZON + 4}`}
            stroke="#FFD166"
            strokeWidth={3}
            fill="none"
            strokeDasharray="400"
            strokeDashoffset={400 * (1 - land)}
          />
          <path
            d={`M 1300 ${HORIZON - 100} C 1260 ${HORIZON - 60}, 1180 ${HORIZON - 30}, 1100 ${HORIZON + 4}`}
            stroke="#FFD166"
            strokeWidth={3}
            fill="none"
            strokeDasharray="400"
            strokeDashoffset={400 * (1 - land)}
          />
          <rect x={0} y={HORIZON - 130} width={1920} height={140} fill="#FFD166" opacity={land * 0.08} />
        </g>
        <Waves t={t} top={HORIZON} />

        {/* manuscript rising */}
        <g transform={`translate(960 ${msY})`} opacity={msRise}>
          <Manuscript id="kms" width={620} glow={0.7 + 0.3 * Math.sin(t * 2)} text="அன்னை மொழி · செந்தமிழ்" />
        </g>

        {/* ripened fruit */}
        <g
          transform={`translate(1460 ${330 + (1 - fruitRise) * 380 + Math.sin(t * 1.7) * 10}) scale(${0.6 + 0.4 * fruitP})`}
          opacity={fruitRise}
        >
          <Fruit id="kf" t={t} />
        </g>

        {/* Pandya emblem crowning the scene */}
        <g
          transform={`translate(960 ${200 - (1 - emblemIn) * 160}) scale(${0.62 * (0.4 + 0.6 * emblemP)})`}
          opacity={emblemIn}
        >
          <PandyaEmblem id="k" />
        </g>
      </svg>

      {/* labels */}
      <div
        style={{
          position: "absolute",
          left: 220,
          top: 300,
          opacity: land,
          transform: `translateY(${(1 - land) * 20}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: TAMIL, fontWeight: 800, fontSize: 40, color: "#FFD166", textShadow: "0 3px 14px rgba(0,0,0,0.8)" }}>
          குமரிக்கண்டம்
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 20, letterSpacing: 3, color: "#FFF4D6" }}>
          ANCIENT KUMARI LAND
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1340,
          top: 510,
          width: 240,
          textAlign: "center",
          opacity: fruitRise,
          fontFamily: TAMIL,
          fontWeight: 700,
          fontSize: 30,
          color: "#FFE9A8",
          textShadow: "0 3px 12px rgba(0,0,0,0.85)",
        }}
      >
        நறுங்கனி
      </div>
      <div
        style={{
          position: "absolute",
          left: 1150,
          top: 110,
          width: 420,
          opacity: emblemIn,
          fontFamily: TAMIL,
          fontWeight: 700,
          fontSize: 26,
          color: "#FFE9A8",
          textShadow: "0 3px 12px rgba(0,0,0,0.85)",
        }}
      >
        மண்ணுலகப் பேரரசு
        <div style={{ fontFamily: SANS, fontSize: 17, letterSpacing: 2, color: "#FFF4D6", fontWeight: 600 }}>
          PANDYA ROYAL EMBLEM
        </div>
      </div>
    </AbsoluteFill>
  );
};
