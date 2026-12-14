import React from "react";
import { TAMIL } from "../theme";

/** Shared gold gradient defs for medallions/emblems. Render once per SVG. */
export const GoldDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff1b8" />
      <stop offset="0.3" stopColor="#f4c64e" />
      <stop offset="0.6" stopColor="#c98a17" />
      <stop offset="0.85" stopColor="#ffe08a" />
      <stop offset="1" stopColor="#8a5a0c" />
    </linearGradient>
    <radialGradient id={`inner-${id}`} cx="0.5" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#c0283f" />
      <stop offset="0.7" stopColor="#6e0f20" />
      <stop offset="1" stopColor="#3a0610" />
    </radialGradient>
    <radialGradient id={`aura-${id}`}>
      <stop offset="0" stopColor="#FFD166" stopOpacity="0.55" />
      <stop offset="0.5" stopColor="#FFB347" stopOpacity="0.18" />
      <stop offset="1" stopColor="#FFB347" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** Ornate medallion ring with beading, centred at (0,0). Children = icon. */
export const MedallionFrame: React.FC<{ r: number; id: string; aura?: number; children?: React.ReactNode }> = ({
  r,
  id,
  aura = 1,
  children,
}) => (
  <g>
    <circle r={r * 2.1} fill={`url(#aura-${id})`} opacity={aura} />
    <circle r={r} fill={`url(#gold-${id})`} />
    <circle r={r * 0.9} fill={`url(#inner-${id})`} stroke="#3a1a04" strokeWidth={2} />
    <circle r={r * 0.84} fill="none" stroke="#FFD166" strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="3 6" />
    {new Array(24).fill(0).map((_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * r * 0.95} cy={Math.sin(a) * r * 0.95} r={r * 0.028} fill="#fff4c9" />;
    })}
    {/* lotus petal crown on the ring */}
    {new Array(16).fill(0).map((_, i) => {
      const a = (i / 16) * 360;
      return (
        <path
          key={`p${i}`}
          transform={`rotate(${a}) translate(0 ${-r})`}
          d={`M 0 ${-r * 0.16} C ${r * 0.07} ${-r * 0.08}, ${r * 0.06} 0, 0 ${r * 0.02} C ${-r * 0.06} 0, ${-r * 0.07} ${-r * 0.08}, 0 ${-r * 0.16} Z`}
          fill={`url(#gold-${id})`}
        />
      );
    })}
    {children}
  </g>
);

/** Pandya royal emblem: twin fish (கயல்) with sceptre, crowned. Centred at (0,0), ~ ±110. */
export const PandyaEmblem: React.FC<{ id: string; r?: number }> = ({ id, r = 110 }) => {
  const s = r / 110;
  const fish = "M 0 -70 C -30 -42, -32 8, -8 44 L -26 74 L 0 60 L 20 74 L 8 44 C 30 8, 30 -42, 0 -70 Z";
  return (
    <g transform={`scale(${s})`}>
      <MedallionFrame r={110} id={id}>
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${side * 34} 6) rotate(${side * 10})`}>
            <path d={fish} fill={`url(#gold-${id})`} stroke="#5a3404" strokeWidth={2} />
            <circle cx={side * -6} cy={-46} r={4.5} fill="#3a1a04" />
            {[-20, -4, 12].map((yy) => (
              <path key={yy} d={`M -14 ${yy} Q 0 ${yy + 10} 14 ${yy}`} stroke="#7a4a08" strokeWidth={2} fill="none" />
            ))}
          </g>
        ))}
        {/* sceptre (செங்கோல்) */}
        <line x1={0} y1={-62} x2={0} y2={78} stroke="#fff1b8" strokeWidth={5} strokeLinecap="round" />
        <circle cx={0} cy={-68} r={8} fill="#fff1b8" />
      </MedallionFrame>
      {/* crown */}
      <g transform="translate(0 -150)">
        <path
          d="M -70 30 L -78 -24 L -40 6 L -20 -38 L 0 -6 L 20 -38 L 40 6 L 78 -24 L 70 30 Z"
          fill={`url(#gold-${id})`}
          stroke="#5a3404"
          strokeWidth={2}
        />
        <rect x={-74} y={26} width={148} height={16} rx={6} fill={`url(#gold-${id})`} stroke="#5a3404" strokeWidth={2} />
        {[-78, -20, 20, 78].map((cx) => (
          <circle key={cx} cx={cx} cy={cx === -78 || cx === 78 ? -28 : -42} r={7} fill="#ff4d6d" stroke="#fff1b8" strokeWidth={2} />
        ))}
        <circle cx={0} cy={-12} r={9} fill="#2ec4b6" stroke="#fff1b8" strokeWidth={2} />
        {[-50, -25, 0, 25, 50].map((cx) => (
          <circle key={`g${cx}`} cx={cx} cy={34} r={4} fill="#ff4d6d" />
        ))}
      </g>
    </g>
  );
};

export type IconKind = "kural" | "pattu" | "ettu" | "kilkanakku" | "silambu" | "surabhi";

const Leaf: React.FC<{ id: string; w?: number; h?: number }> = ({ id, w = 16, h = 104 }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} fill="#f2d48a" stroke="#8a5a14" strokeWidth={1.5} />
    <line x1={0} y1={-h + 12} x2={0} y2={-14} stroke="#8a5a14" strokeOpacity={0.5} strokeDasharray="6 4" strokeWidth={2} />
  </g>
);

/** Icons drawn in a ±60 box. */
export const ClassicIcon: React.FC<{ kind: IconKind; id: string; t: number }> = ({ kind, id, t }) => {
  const num = (n: string, y = 8, size = 40) => (
    <text
      x={0}
      y={y}
      textAnchor="middle"
      fontFamily={TAMIL}
      fontWeight={800}
      fontSize={size}
      fill="#fff4d6"
      stroke="#5a1a08"
      strokeWidth={1}
    >
      {n}
    </text>
  );
  switch (kind) {
    case "kural":
      return (
        <g>
          <g transform="translate(0 52)">
            {[-36, -18, 0, 18, 36].map((a) => (
              <g key={a} transform={`rotate(${a})`}>
                <Leaf id={id} />
              </g>
            ))}
            <circle cx={0} cy={0} r={9} fill={`url(#gold-${id})`} />
          </g>
        </g>
      );
    case "pattu":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-58} y={-34 + i * 14} width={116} height={14} rx={7} fill="#f2d48a" stroke="#8a5a14" />
          ))}
          <rect x={-62} y={-44} width={124} height={10} rx={5} fill="#7a2e10" />
          <rect x={-62} y={36} width={124} height={10} rx={5} fill="#7a2e10" />
          <line x1={-34} x2={-34} y1={-44} y2={46} stroke="#b5462a" strokeWidth={3} />
          <line x1={34} x2={34} y1={-44} y2={46} stroke="#b5462a" strokeWidth={3} />
          <circle r={26} fill="#9B1B30" stroke="#FFD166" strokeWidth={2} />
          {num("10", 10, 28)}
        </g>
      );
    case "ettu":
      return (
        <g>
          {new Array(8).fill(0).map((_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 45 + t * 6})`}
              d="M 0 -62 C 18 -44, 16 -20, 0 -10 C -16 -20, -18 -44, 0 -62 Z"
              fill="#f7b2c4"
              stroke="#ffe08a"
              strokeWidth={1.5}
            />
          ))}
          <circle r={26} fill={`url(#gold-${id})`} />
          {num("8", 13, 34)}
        </g>
      );
    case "kilkanakku":
      return (
        <g>
          {new Array(18).fill(0).map((_, i) => (
            <g key={i} transform={`rotate(${i * 20})`}>
              <rect x={-4} y={-62} width={8} height={26} rx={4} fill="#f2d48a" stroke="#8a5a14" strokeWidth={1} />
            </g>
          ))}
          <circle r={30} fill="#9B1B30" stroke="#FFD166" strokeWidth={2} />
          {num("18", 11, 30)}
        </g>
      );
    case "silambu":
      return (
        <g transform="rotate(-8)">
          <ellipse cx={0} cy={-6} rx={56} ry={40} fill="none" stroke={`url(#gold-${id})`} strokeWidth={16} />
          <ellipse cx={0} cy={-6} rx={56} ry={40} fill="none" stroke="#fff4c9" strokeOpacity={0.6} strokeWidth={2} />
          {[-0.9, -0.5, -0.1, 0.3, 0.7].map((a, i) => (
            <circle key={i} cx={Math.cos(a + Math.PI / 2) * 56} cy={-6 + Math.sin(a + Math.PI / 2) * 40} r={7} fill={i === 2 ? "#ff3355" : "#ffe08a"} stroke="#7a4a08" />
          ))}
          {[-40, -20, 0, 20, 40].map((x, i) => (
            <g key={`b${x}`} transform={`rotate(${Math.sin(t * 8 + i) * 6} ${x} 30)`}>
              <line x1={x} y1={30} x2={x} y2={44} stroke="#ffe08a" strokeWidth={2} />
              <circle cx={x} cy={48} r={6} fill={`url(#gold-${id})`} />
            </g>
          ))}
          {/* the gem pouring out — the famous broken anklet */}
          <circle cx={-56} cy={-48} r={6} fill="#ff3355" opacity={0.9} />
        </g>
      );
    case "surabhi":
      return (
        <g>
          {new Array(9).fill(0).map((_, i) => {
            const a = -Math.PI / 2 + (i - 4) * 0.22;
            const len = 54 + 8 * Math.sin(t * 4 + i);
            return (
              <line
                key={i}
                x1={Math.cos(a) * 26}
                y1={-6 + Math.sin(a) * 26}
                x2={Math.cos(a) * len}
                y2={-6 + Math.sin(a) * len}
                stroke="#fff1b8"
                strokeOpacity={0.75}
                strokeWidth={3}
                strokeLinecap="round"
              />
            );
          })}
          <ellipse cx={0} cy={-2} rx={34} ry={14} fill="#fffbe6" />
          <path d="M -56 -2 C -52 40, 52 40, 56 -2 Z" fill={`url(#gold-${id})`} stroke="#5a3404" strokeWidth={2} />
          <ellipse cx={0} cy={-2} rx={56} ry={10} fill="none" stroke="#fff1b8" strokeWidth={3} />
          <path d="M -20 30 L 20 30 L 26 44 L -26 44 Z" fill={`url(#gold-${id})`} stroke="#5a3404" strokeWidth={2} />
        </g>
      );
  }
};
