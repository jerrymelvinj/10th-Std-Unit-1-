import React from "react";


/** Kuthuvilakku (traditional brass oil lamp) with five flickering flames. */
export const Lamp: React.FC<{ x: number; y: number; scale?: number; t: number; id: string; lit?: number }> = ({
  x,
  y,
  scale = 1,
  t,
  id,
  lit = 1,
}) => {
  const flames = [-70, -36, 0, 36, 70];
  const glow = 0.75 + 0.1 * Math.sin(t * 7.3) + 0.06 * Math.sin(t * 17.1);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`brass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#6b4308" />
          <stop offset="0.35" stopColor="#f6cf6a" />
          <stop offset="0.55" stopColor="#fff0b8" />
          <stop offset="0.75" stopColor="#d79a26" />
          <stop offset="1" stopColor="#5a3706" />
        </linearGradient>
        <radialGradient id={`flame-${id}`} cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#fff2a8" />
          <stop offset="0.7" stopColor="#ffab2e" />
          <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`lampglow-${id}`}>
          <stop offset="0" stopColor="#ffcf70" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#ff9a3c" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* glow */}
      <circle cx={0} cy={-330} r={260} fill={`url(#lampglow-${id})`} opacity={glow * lit} />
      {/* base tiers */}
      <ellipse cx={0} cy={0} rx={95} ry={18} fill={`url(#brass-${id})`} />
      <path d="M -88 -2 C -80 -30, -50 -42, -40 -50 L 40 -50 C 50 -42, 80 -30, 88 -2 Z" fill={`url(#brass-${id})`} />
      <ellipse cx={0} cy={-52} rx={44} ry={9} fill="#f7d77e" />
      <path d="M -30 -55 C -22 -80, -14 -90, -12 -100 L 12 -100 C 14 -90, 22 -80, 30 -55 Z" fill={`url(#brass-${id})`} />
      {/* stem with rings */}
      <rect x={-10} y={-300} width={20} height={205} fill={`url(#brass-${id})`} />
      {[-120, -170, -220, -265].map((ry) => (
        <ellipse key={ry} cx={0} cy={ry} rx={20} ry={7} fill={`url(#brass-${id})`} />
      ))}
      {/* oil bowl with five spouts */}
      <path
        d="M -95 -318 C -80 -290, -40 -282, 0 -282 C 40 -282, 80 -290, 95 -318 Z"
        fill={`url(#brass-${id})`}
      />
      <ellipse cx={0} cy={-318} rx={95} ry={12} fill="#7a4d0a" />
      <ellipse cx={0} cy={-320} rx={86} ry={8} fill="#c9952c" opacity={0.7} />
      {flames.map((fx) => (
        <path key={fx} d={`M ${fx - 9} -318 Q ${fx} -334 ${fx + 9} -318 Z`} fill={`url(#brass-${id})`} />
      ))}
      {/* top stem + bud finial (annam crest simplified) */}
      <rect x={-6} y={-400} width={12} height={82} fill={`url(#brass-${id})`} />
      <path d="M 0 -470 C 22 -440, 20 -412, 0 -400 C -20 -412, -22 -440, 0 -470 Z" fill={`url(#brass-${id})`} />
      <circle cx={0} cy={-476} r={7} fill="#fff0b8" />
      {/* flames */}
      {flames.map((fx, i) => {
        const s = (1 + 0.14 * Math.sin(t * 13 + i * 1.7) + 0.07 * Math.sin(t * 31 + i * 2.3)) * lit;
        const sway = 3 * Math.sin(t * 9 + i);
        return (
          <g key={`f${fx}`} transform={`translate(${fx} -332) scale(${0.9 * s} ${s})`}>
            <path
              d={`M 0 -52 C ${10 + sway} -30, 14 -10, 0 4 C -14 -10, ${-10 + sway} -30, 0 -52 Z`}
              fill={`url(#flame-${id})`}
            />
            <ellipse cx={0} cy={-4} rx={3} ry={6} fill="#5a2a00" opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

