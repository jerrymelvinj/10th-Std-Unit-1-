import React from "react";
import { AbsoluteFill } from "remotion";
import { Lamp } from "../components/Lamp";
import { getCueState, lineById, LINES, RECALL_DROP } from "../lyrics";
import { C, SANS, TAMIL, ease } from "../theme";

/** Fast recall drop + revision recap card with all 8 lines. */
export const Recap: React.FC<{ t: number }> = ({ t }) => {
  const { current } = getCueState(t);
  const activeLine = current && t >= RECALL_DROP + 0.8 ? current.line : -1;
  const cardIn = ease(t, RECALL_DROP - 0.1, RECALL_DROP + 0.5);
  const flash = Math.max(0, 1 - Math.abs(t - RECALL_DROP - 0.1) / 0.35);
  const badgePulse = 1 + 0.035 * Math.sin(t * 4);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at 50% 40%, #5a1a10 0%, #2a0a0c 50%, #0a0306 100%)" }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        {/* soft sunburst */}
        <g transform={`translate(960 540) rotate(${t * 2})`} opacity={0.18}>
          {new Array(24).fill(0).map((_, i) => (
            <path key={i} transform={`rotate(${i * 15})`} d="M -14 0 L 14 0 L 60 1200 L -60 1200 Z" fill="#FFD166" />
          ))}
        </g>
        <Lamp x={130} y={1060} scale={0.75} t={t} id="rL" />
        <Lamp x={1790} y={1060} scale={0.75} t={t + 0.5} id="rR" />
      </svg>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 1440,
            height: 960,
            borderRadius: 34,
            position: "relative",
            background:
              "repeating-linear-gradient(180deg, rgba(255,209,102,0.035) 0px, rgba(255,209,102,0.035) 2px, transparent 2px, transparent 9px), linear-gradient(180deg, #3b1d0c 0%, #2a1208 55%, #1f0c05 100%)",
            border: "3px solid #E0A526",
            boxShadow:
              "0 0 0 10px rgba(224,165,38,0.18), 0 0 0 12px rgba(255,209,102,0.5), 0 30px 120px rgba(0,0,0,0.7), inset 0 0 80px rgba(255,190,80,0.12)",
            opacity: cardIn,
            transform: `scale(${0.92 + 0.08 * cardIn})`,
            padding: "38px 70px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: TAMIL, fontWeight: 800, fontSize: 50, color: C.gold, lineHeight: 1.2 }}>
                அன்னை மொழியே
              </div>
              <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 19, letterSpacing: 3, color: "rgba(255,244,214,0.8)" }}>
                REVISION RECAP · <span style={{ fontFamily: TAMIL, letterSpacing: 0 }}>பாவலரேறு பெருஞ்சித்திரனார்</span>
              </div>
            </div>
            <div
              style={{
                transform: `scale(${badgePulse})`,
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 24,
                color: "#2a0a10",
                background: "linear-gradient(90deg, #E0A526, #FFD166, #FFF1C1, #FFD166, #E0A526)",
                padding: "14px 28px",
                borderRadius: 999,
                boxShadow: "0 0 30px rgba(255,209,102,0.5)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ fontSize: 26 }}>⟳</span> Loop &amp; Memorize — <span style={{ fontFamily: TAMIL }}>இயல் 1</span>
            </div>
          </div>
          <div
            style={{
              height: 2,
              margin: "20px 0 14px",
              background: "linear-gradient(90deg, transparent, #FFD166, transparent)",
            }}
          />

          {/* the eight lines */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
            {LINES.map((l, i) => {
              const at = RECALL_DROP + i * 0.1;
              const v = ease(t, at, at + 0.35);
              const isActive = l.id === activeLine;
              return (
                <div
                  key={l.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    padding: "8px 22px",
                    borderRadius: 16,
                    background: isActive ? "linear-gradient(90deg, rgba(255,209,102,0.22), rgba(255,209,102,0.04))" : "transparent",
                    borderLeft: isActive ? "5px solid #FFD166" : "5px solid transparent",
                    opacity: v,
                    transform: `translateX(${(1 - v) * -60}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      flexShrink: 0,
                      borderRadius: 999,
                      border: "2px solid rgba(255,209,102,0.7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: SANS,
                      fontWeight: 700,
                      fontSize: 20,
                      color: isActive ? "#2a0a10" : C.gold,
                      background: isActive ? C.gold : "transparent",
                    }}
                  >
                    {l.id}
                  </div>
                  <div
                    style={{
                      fontFamily: TAMIL,
                      fontWeight: isActive ? 800 : 600,
                      fontSize: 40,
                      lineHeight: 1.45,
                      color: isActive ? C.gold : "rgba(255,244,214,0.88)",
                      textShadow: isActive ? "0 0 20px rgba(255,209,102,0.6)" : "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {l.tamil}
                  </div>
                </div>
              );
            })}
          </div>

          {/* meaning of the active line / footer */}
          <div
            style={{
              marginTop: 10,
              minHeight: 40,
              textAlign: "center",
              fontFamily: SANS,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: 24,
              color: "rgba(255,244,214,0.92)",
            }}
          >
            {activeLine > 0 ? lineById(activeLine).english : "Fast recall — read all eight lines aloud!"}
          </div>
          <div
            style={{
              marginTop: 6,
              textAlign: "center",
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 16,
              letterSpacing: 3,
              color: "rgba(255,209,102,0.75)",
            }}
          >
            10TH STD TAMIL · SAMACHEER KALVI · <span style={{ fontFamily: TAMIL, letterSpacing: 0 }}>மனப்பாடப் பகுதி</span>
          </div>
        </div>
      </AbsoluteFill>
      {/* drop flash */}
      <AbsoluteFill style={{ background: "#FFE9A8", opacity: flash * 0.55, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};
