import React from "react";
import { TAMIL } from "../theme";

/** Glowing palm-leaf manuscript (ஓலைச்சுவடி), centred at (0,0). */
export const Manuscript: React.FC<{ width?: number; glow?: number; text?: string; id: string }> = ({
  width = 600,
  glow = 1,
  text = "செந்தமிழ்",
  id,
}) => {
  const w = width;
  const leafH = 30;
  const leaves = [0, 1, 2, 3];
  return (
    <g>
      <defs>
        <linearGradient id={`leaf-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe3a4" />
          <stop offset="0.5" stopColor="#e6bf6c" />
          <stop offset="1" stopColor="#b98a3c" />
        </linearGradient>
        <linearGradient id={`wood-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a3a16" />
          <stop offset="1" stopColor="#4b1a08" />
        </linearGradient>
        <radialGradient id={`mglow-${id}`}>
          <stop offset="0" stopColor="#FFD166" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={0} rx={w * 0.75} ry={170} fill={`url(#mglow-${id})`} opacity={glow} />
      {/* bottom wooden cover */}
      <rect x={-w / 2 - 6} y={2 * leafH - 4} width={w + 12} height={22} rx={11} fill={`url(#wood-${id})`} />
      {leaves.map((i) => (
        <rect
          key={i}
          x={-w / 2 + (i % 2) * 6}
          y={-2 * leafH + i * leafH - 8}
          width={w - 6}
          height={leafH + 4}
          rx={leafH / 2}
          fill={`url(#leaf-${id})`}
          stroke="#9a6b22"
          strokeWidth={1.5}
        />
      ))}
      {/* top wooden cover */}
      <rect x={-w / 2 - 6} y={-2 * leafH - 30} width={w + 12} height={22} rx={11} fill={`url(#wood-${id})`} />
      {/* engraved lines */}
      {leaves.slice(1).map((i) => (
        <line
          key={`l${i}`}
          x1={-w / 2 + 60}
          x2={w / 2 - 60}
          y1={-2 * leafH + i * leafH + 8}
          y2={-2 * leafH + i * leafH + 8}
          stroke="#7a5216"
          strokeOpacity={0.45}
          strokeDasharray="14 6 22 8 9 5"
          strokeWidth={2}
        />
      ))}
      <text
        x={0}
        y={-2 * leafH + 16}
        textAnchor="middle"
        fontFamily={TAMIL}
        fontWeight={700}
        fontSize={26}
        fill="#5a2c08"
      >
        {text}
      </text>
      {/* binding holes and string */}
      {[-w * 0.43, w * 0.43].map((hx) => (
        <g key={hx}>
          <circle cx={hx} cy={0} r={6} fill="#3a1a06" />
          <line x1={hx} y1={-2 * leafH - 30} x2={hx} y2={2 * leafH + 18} stroke="#b5462a" strokeWidth={3} />
        </g>
      ))}
      <path
        d={`M ${w * 0.43} ${2 * leafH + 18} C ${w * 0.45} ${2 * leafH + 60}, ${w * 0.47} ${2 * leafH + 50}, ${w * 0.48} ${2 * leafH + 85}`}
        stroke="#b5462a"
        strokeWidth={3}
        fill="none"
      />
      <circle cx={w * 0.48} cy={2 * leafH + 88} r={6} fill="#FFD166" />
      {/* gold rim light */}
      <rect
        x={-w / 2 - 10}
        y={-2 * leafH - 34}
        width={w + 20}
        height={4 * leafH + 72}
        rx={20}
        fill="none"
        stroke="#FFD166"
        strokeOpacity={0.5 * glow}
        strokeWidth={2}
      />
    </g>
  );
};

/** Ripened fragrant fruit (நறுங்கனி) — a golden mango with leaf, centred at (0,0). */
export const Fruit: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <defs>
      <radialGradient id={`fruit-${id}`} cx="0.38" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#fff4b0" />
        <stop offset="0.35" stopColor="#ffc93c" />
        <stop offset="0.75" stopColor="#f07a1a" />
        <stop offset="1" stopColor="#b8360d" />
      </radialGradient>
      <radialGradient id={`halo-${id}`}>
        <stop offset="0" stopColor="#FFD166" stopOpacity="0.6" />
        <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`fleaf-${id}`} x1="0" x2="1">
        <stop offset="0" stopColor="#2f7a2a" />
        <stop offset="1" stopColor="#8cc63f" />
      </linearGradient>
    </defs>
    <circle cx={0} cy={0} r={200} fill={`url(#halo-${id})`} />
    {/* rays */}
    {new Array(12).fill(0).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 + t * 0.2;
      return (
        <line
          key={i}
          x1={Math.cos(a) * 110}
          y1={Math.sin(a) * 110}
          x2={Math.cos(a) * 165}
          y2={Math.sin(a) * 165}
          stroke="#FFD166"
          strokeOpacity={0.5}
          strokeWidth={3}
          strokeLinecap="round"
        />
      );
    })}
    <path
      d="M 6 -82 C 70 -78, 92 -10, 70 40 C 50 86, -10 96, -50 70 C -86 46, -80 -6, -54 -36 C -32 -60, -24 -84, 6 -82 Z"
      fill={`url(#fruit-${id})`}
    />
    <path d="M 4 -82 C 6 -96, 10 -104, 16 -110" stroke="#5a3a10" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 16 -106 C 50 -140, 100 -126, 118 -104 C 84 -88, 40 -86, 16 -106 Z" fill={`url(#fleaf-${id})`} />
    <path d="M 18 -106 C 60 -112, 90 -110, 116 -104" stroke="#1f4f1a" strokeWidth={2} fill="none" />
    <ellipse cx={-22} cy={-30} rx={16} ry={26} fill="#fff" opacity={0.35} transform="rotate(-25 -22 -30)" />
  </g>
);
