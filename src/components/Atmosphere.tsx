import React from "react";
import { AbsoluteFill, random } from "remotion";

/** Floating golden motes drifting upward (deterministic). */
export const GoldDust: React.FC<{ t: number; count?: number; opacity?: number }> = ({ t, count = 70, opacity = 1 }) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="mote">
            <stop offset="0" stopColor="#FFF3C4" stopOpacity="1" />
            <stop offset="0.4" stopColor="#FFD166" stopOpacity="0.6" />
            <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
          </radialGradient>
        </defs>
        {new Array(count).fill(0).map((_, i) => {
          const sx = random(`x${i}`) * 1920;
          const speed = 18 + random(`s${i}`) * 40;
          const size = 3 + random(`r${i}`) * 9;
          const phase = random(`p${i}`) * 1200;
          const y = 1120 - ((phase + t * speed) % 1240);
          const x = sx + Math.sin(t * 0.6 + i) * 30;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1 + random(`w${i}`) * 2) + i));
          return <circle key={i} cx={x} cy={y} r={size} fill="url(#mote)" opacity={tw} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
    }}
  />
);

/** Rolling ocean wave layers (SVG <g>), drawn from `top` to the bottom of the frame. */
export const Waves: React.FC<{
  t: number;
  top: number;
  layers?: { color: string; amp: number; len: number; speed: number; crest?: string }[];
}> = ({ t, top, layers }) => {
  const L =
    layers ??
    [
      { color: "#0f3d7a", amp: 8, len: 220, speed: 20 },
      { color: "#0c3368", amp: 12, len: 300, speed: -28 },
      { color: "#0a2a58", amp: 16, len: 380, speed: 36 },
      { color: "#072046", amp: 22, len: 460, speed: -44 },
      { color: "#051733", amp: 28, len: 560, speed: 54 },
    ];
  const span = 1080 - top;
  return (
    <g>
      {L.map((l, i) => {
        const y0 = top + (span * i) / L.length;
        const pts: string[] = [];
        for (let x = -40; x <= 1960; x += 20) {
          const ph = ((x + t * l.speed) / l.len) * Math.PI * 2;
          const y = y0 + Math.sin(ph) * l.amp + Math.sin(ph * 0.5 + i) * l.amp * 0.4;
          pts.push(`${x},${y.toFixed(1)}`);
        }
        const crest = `M ${pts.join(" L ")}`;
        return (
          <g key={i}>
            <path d={`${crest} L 1960,1090 L -40,1090 Z`} fill={l.color} />
            <path d={crest} fill="none" stroke={l.crest ?? "#FFD166"} strokeOpacity={0.22 + i * 0.04} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};
