import React from "react";
import { AbsoluteFill } from "remotion";
import { Lamp } from "../components/Lamp";
import { C, SANS, TAMIL, ease } from "../theme";

const HORIZON = 640;

/** Sample a quadratic bezier. */
const qb = (p0: number[], p1: number[], p2: number[], s: number) => [
  (1 - s) * (1 - s) * p0[0] + 2 * (1 - s) * s * p1[0] + s * s * p2[0],
  (1 - s) * (1 - s) * p0[1] + 2 * (1 - s) * s * p1[1] + s * s * p2[1],
];

/** Points along the inner arch edge (left pillar → apex → right pillar). */
const archPoints = (n: number) => {
  const pts: number[][] = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    if (s <= 0.5) pts.push(qb([270, 330], [270, 70], [960, 60], s * 2));
    else pts.push(qb([960, 60], [1650, 70], [1650, 330], (s - 0.5) * 2));
  }
  return pts;
};

const TempleArch: React.FC<{ t: number }> = ({ t }) => {
  const opening = "M270 1080 L270 330 Q270 70 960 60 Q1650 70 1650 330 L1650 1080 Z";
  const cusps = archPoints(22);
  const leaves = archPoints(30).slice(3, 28);
  return (
    <g>
      <defs>
        <linearGradient id="stone" x1="0" x2="1">
          <stop offset="0" stopColor="#2a0a10" />
          <stop offset="0.5" stopColor="#5a1420" />
          <stop offset="1" stopColor="#2a0a10" />
        </linearGradient>
        <linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.3" stopColor="#f4c64e" />
          <stop offset="0.6" stopColor="#b07812" />
          <stop offset="0.85" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#7a4e0a" />
        </linearGradient>
      </defs>
      {/* masonry frame = everything outside the opening */}
      <path d={`M0 0 H1920 V1080 H0 Z ${opening}`} fillRule="evenodd" fill="url(#stone)" />
      {/* pillar carvings */}
      {[0, 1650].map((px) => (
        <g key={px}>
          <rect x={px + 30} y={330} width={210} height={750} fill="none" stroke="url(#archGold)" strokeWidth={6} />
          {[420, 560, 700, 840, 980].map((y) => (
            <g key={y}>
              <rect x={px + 30} y={y} width={210} height={14} fill="url(#archGold)" />
              <path
                d={`M ${px + 135} ${y + 30} l 40 40 l -40 40 l -40 -40 Z`}
                fill="none"
                stroke="url(#archGold)"
                strokeWidth={4}
              />
              <circle cx={px + 135} cy={y + 70} r={9} fill="#ff4d6d" stroke="#ffe08a" strokeWidth={2} />
            </g>
          ))}
          {/* capital */}
          <path d={`M ${px + 10} 330 h 250 l -24 -36 h -202 Z`} fill="url(#archGold)" />
          <rect x={px + 18} y={330} width={234} height={22} fill="#7a4e0a" />
        </g>
      ))}
      {/* arch mouldings */}
      <path d={opening} fill="none" stroke="url(#archGold)" strokeWidth={26} />
      <path d={opening} fill="none" stroke="#3a0a10" strokeWidth={6} transform="translate(0 0)" />
      <path
        d="M230 1080 L230 320 Q230 30 960 20 Q1690 30 1690 320 L1690 1080"
        fill="none"
        stroke="url(#archGold)"
        strokeWidth={8}
      />
      {/* cusps (scalloped inner edge) */}
      {cusps.slice(1, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={15} fill="url(#archGold)" stroke="#5a2a04" strokeWidth={2} />
      ))}
      {/* thoranam: hanging mango leaves + bells */}
      {leaves.map(([x, y], i) => {
        const sway = Math.sin(t * 1.6 + i * 0.7) * 4;
        const isBell = i % 4 === 0;
        return (
          <g key={`l${i}`} transform={`translate(${x} ${y + 12}) rotate(${sway})`}>
            {isBell ? (
              <g>
                <line x1={0} y1={0} x2={0} y2={40} stroke="#ffe08a" strokeWidth={2} />
                <path d="M -12 62 C -12 44, -8 40, 0 40 C 8 40, 12 44, 12 62 Z" fill="url(#archGold)" />
                <circle cx={0} cy={65} r={4} fill="#ffe08a" />
              </g>
            ) : (
              <path d="M 0 0 C 12 14, 10 40, 0 52 C -10 40, -12 14, 0 0 Z" fill={i % 2 ? "#3f8a2e" : "#5aa83a"} stroke="#1f4f1a" />
            )}
          </g>
        );
      })}
      {/* apex ornament (kalasam) */}
      <g transform="translate(960 46)">
        <circle r={34} fill="url(#archGold)" stroke="#5a2a04" strokeWidth={2} />
        <circle r={20} fill="#9B1B30" stroke="#ffe08a" strokeWidth={2} />
        <path d="M 0 -14 C 8 -4, 8 6, 0 12 C -8 6, -8 -4, 0 -14 Z" fill="#ffe08a" />
      </g>
    </g>
  );
};

const SeaConfluence: React.FC<{ t: number }> = ({ t }) => {
  const sunY = 720 - 150 * ease(t, 0, 9);
  const sunX = 780;
  const warm = ease(t, 0, 8);
  const labels = ease(t, 2.5, 4);
  const waveLines = [];
  for (let i = 0; i < 26; i++) {
    const y = HORIZON + 14 + Math.pow(i / 26, 1.6) * 360;
    const w = 40 + (i / 26) * 140;
    for (let k = 0; k < 7; k++) {
      const x = ((k * 300 + i * 97 + t * (20 + i * 3)) % 2100) - 90;
      waveLines.push(
        <path
          key={`${i}-${k}`}
          d={`M ${x} ${y} q ${w / 4} ${-4 - i * 0.2} ${w / 2} 0 t ${w / 2} 0`}
          stroke="#ffe3a0"
          strokeOpacity={0.12 + (i / 26) * 0.25}
          strokeWidth={1.5 + i * 0.06}
          fill="none"
        />,
      );
    }
  }
  return (
    <g>
      <defs>
        <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0a2e" />
          <stop offset="0.45" stopColor="#3a1242" />
          <stop offset="0.8" stopColor="#c2432b" />
          <stop offset="1" stopColor="#ffb347" />
        </linearGradient>
        <linearGradient id="dawnSkyWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1a5e" />
          <stop offset="0.45" stopColor="#a8344a" />
          <stop offset="0.8" stopColor="#ff8a3d" />
          <stop offset="1" stopColor="#ffe08a" />
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop offset="0" stopColor="#fff6d0" stopOpacity="0.95" />
          <stop offset="0.2" stopColor="#ffc35a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ff6a2a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="seaL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d6c8f" />
          <stop offset="1" stopColor="#06304a" />
        </linearGradient>
        <linearGradient id="seaC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#174a8f" />
          <stop offset="1" stopColor="#061a3a" />
        </linearGradient>
        <linearGradient id="seaR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a7f80" />
          <stop offset="1" stopColor="#063a3c" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={HORIZON} fill="url(#dawnSky)" />
      <rect x={0} y={0} width={1920} height={HORIZON} fill="url(#dawnSkyWarm)" opacity={warm} />
      <circle cx={sunX} cy={sunY} r={520} fill="url(#sunGlow)" />
      <circle cx={sunX} cy={sunY} r={88} fill="#fff1c4" />
      {/* three seas meeting at the southern tip */}
      <polygon points={`0,${HORIZON} 640,${HORIZON} 960,1000 0,1080`} fill="url(#seaL)" />
      <polygon points={`640,${HORIZON} 1280,${HORIZON} 960,1000`} fill="url(#seaC)" />
      <polygon points={`1280,${HORIZON} 1920,${HORIZON} 1920,1080 960,1000`} fill="url(#seaR)" />
      {/* sun path on water */}
      {new Array(14).fill(0).map((_, i) => {
        const y = HORIZON + 10 + i * 24;
        const w = 30 + i * 9 + 10 * Math.sin(t * 3 + i);
        return (
          <ellipse key={i} cx={sunX + Math.sin(t * 2 + i) * 6} cy={y} rx={w} ry={3 + i * 0.3} fill="#ffe3a0" opacity={0.55 - i * 0.03} />
        );
      })}
      {waveLines}
      {/* rocky tip of the land */}
      <path d="M0 1080 L0 1046 Q 640 1040 960 992 Q 1280 1040 1920 1046 L1920 1080 Z" fill="#160608" />
      {/* sea labels */}
      <g opacity={labels * 0.85} fontFamily={TAMIL} fontWeight={600} fontSize={24} fill="#fff4d6" textAnchor="middle">
        <text x={560} y={712}>வங்கக் கடல்</text>
        <text x={960} y={690}>இந்தியப் பெருங்கடல்</text>
        <text x={1360} y={712}>அரபிக் கடல்</text>
      </g>
    </g>
  );
};

export const Intro: React.FC<{ t: number }> = ({ t }) => {
  const titleIn = ease(t, 0.8, 2.2);
  const subIn = ease(t, 1.8, 3.2);
  const lampsIn = ease(t, 0.2, 1.6);
  const zoom = 1 + 0.04 * ease(t, 0, 10);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ transform: `scale(${zoom})` }}>
        <SeaConfluence t={t} />
        <TempleArch t={t} />
        <g opacity={lampsIn}>
          <Lamp x={400} y={1000} scale={0.8} t={t} id="introL" lit={lampsIn} />
          <Lamp x={1520} y={1000} scale={0.8} t={t + 0.7} id="introR" lit={lampsIn} />
        </g>
      </svg>
      {/* title card */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 165 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "26px 70px 30px",
            borderRadius: 32,
            background: "radial-gradient(ellipse at center, rgba(20,6,12,0.62), rgba(20,6,12,0.0) 75%)",
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 30}px)`,
          }}
        >
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: 4,
              color: C.gold,
              padding: "8px 22px",
              border: "1.5px solid rgba(255,209,102,0.6)",
              borderRadius: 999,
              background: "rgba(40,10,16,0.55)",
              marginBottom: 18,
            }}
          >
            SAMACHEER KALVI · 10TH STD TAMIL · <span style={{ fontFamily: TAMIL, letterSpacing: 0 }}>இயல் 1</span>
          </div>
          <div
            style={{
              fontFamily: TAMIL,
              fontWeight: 800,
              fontSize: 104,
              lineHeight: 1.15,
              backgroundImage: "linear-gradient(180deg, #FFF4C9 0%, #FFD166 45%, #E0A526 75%, #FFE9A8 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.6)) drop-shadow(0 0 22px rgba(255,190,80,0.45))",
            }}
          >
            அன்னை மொழியே
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, letterSpacing: 6, color: C.cream, marginTop: 4 }}>
            (ANNAI MOZHIYE)
          </div>
          <div style={{ opacity: subIn, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                width: 520,
                height: 2,
                margin: "18px 0 14px",
                background: "linear-gradient(90deg, transparent, #FFD166, transparent)",
              }}
            />
            <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 40, color: C.cream, textShadow: "0 3px 12px rgba(0,0,0,0.7)" }}>
              பாவலரேறு பெருஞ்சித்திரனார்
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 24,
                letterSpacing: 2,
                color: "#2a0a10",
                background: "linear-gradient(90deg, #E0A526, #FFD166, #E0A526)",
                padding: "8px 26px",
                borderRadius: 999,
              }}
            >
              10th Std Tamil Memory Poem
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
