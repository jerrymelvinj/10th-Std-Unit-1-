import React from "react";
import { AbsoluteFill } from "remotion";
import { ClassicIcon, GoldDefs, IconKind, MedallionFrame, PandyaEmblem } from "../components/Emblems";
import { MEDALLION_CUES as M } from "../lyrics";
import { SANS, TAMIL, ease, pop } from "../theme";

type Med = { kind: IconKind; at: number; ta: string; en: string };

const MEDS: Med[] = [
  { kind: "kural", at: M.thirukkural, ta: "திருக்குறள்", en: "Thirukkural · 1330 couplets" },
  { kind: "pattu", at: M.pattuppattu, ta: "பத்துப்பாட்டு", en: "Pattuppattu · 10 idylls" },
  { kind: "ettu", at: M.ettuthogai, ta: "எட்டுத்தொகை", en: "Ettuthogai · 8 anthologies" },
  { kind: "kilkanakku", at: M.kilkanakku, ta: "பதினெண்\nகீழ்க்கணக்கு", en: "18 didactic texts" },
  { kind: "silambu", at: M.silappathikaram, ta: "சிலப்பதிகாரம்", en: "Silappathikaram · the anklet" },
  { kind: "surabhi", at: M.manimekalai, ta: "மணிமேகலை", en: "Manimekalai · Amudhasurabhi" },
];

const XS = [235, 525, 815, 1105, 1395, 1685];
const yFor = (x: number) => 330 + 0.00032 * (x - 960) * (x - 960);

/** A devotee seen from behind; `bow` 0→1 lowers the head. */
const Devotee: React.FC<{ x: number; base: number; s: number; bow: number; hue: string }> = ({ x, base, s, bow, hue }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -70 0 C -70 -120, -50 -170, 0 -176 C 50 -170, 70 -120, 70 0 Z" fill={hue} />
    <g transform={`translate(0 ${bow * 34}) rotate(0)`}>
      <ellipse cx={0} cy={-204} rx={36} ry={40} fill={hue} />
      {/* hair bun */}
      <circle cx={0} cy={-244 + bow * 8} r={14} fill={hue} />
    </g>
    <path d="M -70 -120 C -70 -150, -50 -170, 0 -176 C 50 -170, 70 -150, 70 -120" stroke="#FFD166" strokeOpacity={0.5} strokeWidth={3} fill="none" />
  </g>
);

/** Lines 5–8: literary medallions emerge, then heads bow in reverence. */
export const Classics: React.FC<{ t: number }> = ({ t }) => {
  const rev = ease(t, M.reverence, M.reverence + 2.2);
  const pandyaIn = ease(t, M.pandya - 0.3, M.pandya + 1);
  const shrink = 1 - 0.12 * rev;
  const lift = -40 * rev;
  // the most recently-named medallion is highlighted
  let activeIdx = -1;
  MEDS.forEach((m, i) => {
    if (t >= m.at) activeIdx = i;
  });

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="hall" cx="0.5" cy="0.38" r="0.8">
            <stop offset="0" stopColor="#7a1a2a" />
            <stop offset="0.45" stopColor="#3a0814" />
            <stop offset="1" stopColor="#0c0410" />
          </radialGradient>
          <radialGradient id="hallGlow">
            <stop offset="0" stopColor="#FFD166" stopOpacity="0.35" />
            <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
          </radialGradient>
        </defs>
        <GoldDefs id="c" />
        <rect width={1920} height={1080} fill="url(#hall)" />
        <circle cx={960} cy={380} r={700} fill="url(#hallGlow)" opacity={0.6 + 0.4 * rev} />
        {/* rotating kolam mandala */}
        <g transform={`translate(960 380) rotate(${t * 4})`} opacity={0.22}>
          {[160, 260, 360, 460].map((r, k) => (
            <g key={r}>
              <circle r={r} fill="none" stroke="#FFD166" strokeWidth={1.5} strokeDasharray={k % 2 ? "4 10" : "none"} />
              {new Array(12 + k * 6).fill(0).map((_, i) => (
                <path
                  key={i}
                  transform={`rotate(${(i * 360) / (12 + k * 6)}) translate(0 ${-r})`}
                  d="M 0 -18 C 10 -8, 10 8, 0 18 C -10 8, -10 -8, 0 -18 Z"
                  fill="none"
                  stroke="#FFD166"
                  strokeWidth={1.5}
                />
              ))}
            </g>
          ))}
        </g>
        {/* temple pillars silhouettes */}
        {[60, 1860].map((x) => (
          <g key={x}>
            <rect x={x - 50} y={0} width={100} height={1080} fill="#1a0408" />
            {[120, 300, 480, 660, 840].map((y) => (
              <rect key={y} x={x - 56} y={y} width={112} height={18} fill="#5a3a10" />
            ))}
          </g>
        ))}

        {/* Pandya emblem: தென்னன் மகளே */}
        <g transform={`translate(960 ${118 + lift * 0.6}) scale(${0.42 * (0.6 + 0.4 * pandyaIn)})`} opacity={pandyaIn}>
          <PandyaEmblem id="c" />
        </g>

        {/* medallions */}
        {MEDS.map((m, i) => {
          const p = pop(t, m.at, 1.0);
          const vis = ease(t, m.at - 0.05, m.at + 0.35);
          if (vis <= 0) return null;
          const active = i === activeIdx && rev < 0.5;
          const pulse = active ? 1 + 0.06 * ease(t, m.at, m.at + 0.6) + 0.02 * Math.sin(t * 5) : 1;
          const x = 960 + (XS[i] - 960) * (1 - 0.06 * rev);
          const y = yFor(XS[i]) + lift;
          const burst = ease(t, m.at, m.at + 0.9);
          return (
            <g key={m.kind} transform={`translate(${x} ${y}) scale(${p * pulse * shrink})`} opacity={vis}>
              {/* emergence burst */}
              <circle r={110 + 160 * burst} fill="none" stroke="#FFE9A8" strokeWidth={6 * (1 - burst)} opacity={1 - burst} />
              <MedallionFrame r={105} id="c" aura={active ? 1 : 0.55 + 0.45 * rev}>
                <ClassicIcon kind={m.kind} id="c" t={t} />
              </MedallionFrame>
            </g>
          );
        })}

        {/* devotees bowing — a row of silhouettes facing the medallions */}
        <g opacity={ease(t, M.reverence - 0.6, M.reverence + 0.6)}>
          <ellipse cx={960} cy={790} rx={620} ry={40} fill="#FFD166" opacity={0.12} />
          {[470, 592, 715, 837, 960, 1082, 1205, 1327, 1450].map((x, i) => (
            <Devotee
              key={x}
              x={x}
              base={800 + (i % 2) * 6}
              s={0.5 + (i % 2) * 0.04}
              bow={ease(t, M.reverence + 0.2 + Math.abs(i - 4) * 0.1, M.reverence + 1.5 + Math.abs(i - 4) * 0.1)}
              hue="#12030a"
            />
          ))}
        </g>
      </svg>

      {/* medallion labels */}
      {MEDS.map((m, i) => {
        const vis = ease(t, m.at + 0.1, m.at + 0.7);
        if (vis <= 0) return null;
        const x = 960 + (XS[i] - 960) * (1 - 0.06 * rev);
        const y = yFor(XS[i]) + lift + 125 * shrink;
        const twoLine = m.ta.includes("\n");
        return (
          <div
            key={m.kind}
            style={{
              position: "absolute",
              left: x - 140,
              top: y,
              width: 280,
              textAlign: "center",
              opacity: vis,
              transform: `translateY(${(1 - vis) * 12}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TAMIL,
                fontWeight: 800,
                fontSize: twoLine ? 24 : 28,
                lineHeight: twoLine ? 1.15 : 1.4,
                color: i === activeIdx ? "#FFD166" : "#FFE9A8",
                textShadow: "0 3px 12px rgba(0,0,0,0.9)",
                whiteSpace: "pre-line",
              }}
            >
              {m.ta}
            </div>
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 16, letterSpacing: 1, color: "rgba(255,244,214,0.85)" }}>
              {m.en}
            </div>
          </div>
        );
      })}

      </AbsoluteFill>
  );
};
