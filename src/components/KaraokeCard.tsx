import React from "react";
import { AbsoluteFill } from "remotion";
import { getCueState, lineById, LINES } from "../lyrics";
import { C, SANS, TAMIL, ease } from "../theme";

const TOTAL = LINES.length;

/** Dark translucent glass card in the lower-centre safe zone. */
export const KaraokeCard: React.FC<{ t: number; opacity: number }> = ({ t, opacity }) => {
  if (opacity <= 0.001) return null;
  const { current, next } = getCueState(t);
  const since = current ? t - current.start : 0;
  const enter = current ? ease(since, 0, 0.5) : 1;
  const progress = current
    ? Math.max(0, Math.min(1, (t - current.start) / Math.max(0.5, current.end - current.start - 0.4)))
    : 0;

  const active = current ? lineById(current.line) : null;
  const upcoming = next ? lineById(next.line) : null;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46, opacity }}>
      <div
        style={{
          width: 1480,
          height: 262,
          borderRadius: 30,
          background: "linear-gradient(180deg, rgba(14,8,24,0.72), rgba(8,4,14,0.82))",
          backdropFilter: "blur(14px)",
          border: "1.5px solid rgba(255,209,102,0.38)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,240,200,0.18)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          overflow: "hidden",
        }}
      >
        {/* top chips */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 24,
            right: 24,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: SANS,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: 1.5,
            color: "rgba(255,209,102,0.85)",
          }}
        >
          <span>
            {current ? (
              <>
                <span style={{ fontFamily: TAMIL }}>வரி</span> {current.line} / {TOTAL}
                {current.repeat ? "  ·  REPEAT" : ""}
              </>
            ) : (
              <span>GET READY · <span style={{ fontFamily: TAMIL }}>தயாராகுங்கள்</span></span>
            )}
          </span>
          <span>
            <span style={{ fontFamily: TAMIL }}>இயல் 1 · மனப்பாடப் பகுதி</span>
          </span>
        </div>
        {/* gold hairline */}
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 140,
            right: 140,
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(255,209,102,0.5), transparent)",
          }}
        />

        {active ? (
          <div
            style={{
              marginTop: 30,
              position: "relative",
              fontFamily: TAMIL,
              fontWeight: 700,
              fontSize: 52,
              lineHeight: 1.25,
              whiteSpace: "nowrap",
              opacity: enter,
              transform: `translateY(${(1 - enter) * 22}px)`,
            }}
          >
            <span style={{ color: C.gold, opacity: 0.6 }}>{active.tamil}</span>
            <span
              style={{
                position: "absolute",
                inset: 0,
                color: C.gold,
                textShadow: "0 0 18px rgba(255,209,102,0.75), 0 0 2px rgba(255,240,200,0.9)",
                clipPath: `inset(-20px ${(1 - progress) * 100}% -20px 0)`,
              }}
            >
              {active.tamil}
            </span>
          </div>
        ) : null}

        {upcoming ? (
          <div
            style={{
              marginTop: active ? 0 : 30,
              fontFamily: TAMIL,
              fontWeight: 600,
              fontSize: active ? 30 : 44,
              color: active ? "rgba(255,244,214,0.38)" : "rgba(255,244,214,0.75)",
              whiteSpace: "nowrap",
            }}
          >
            {active ? "அடுத்து ▸ " : ""}
            {upcoming.tamil}
          </div>
        ) : (
          <div style={{ height: 38 }} />
        )}

        {active ? (
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 500,
              fontStyle: "italic",
              fontSize: 25,
              color: "rgba(255,244,214,0.9)",
              opacity: ease(since, 0.15, 0.7),
              whiteSpace: "nowrap",
            }}
          >
            {active.english}
          </div>
        ) : (
          <div style={{ fontFamily: SANS, fontSize: 24, color: "rgba(255,244,214,0.7)" }}>
            {lineById(1).english}
          </div>
        )}

        {/* progress bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "rgba(255,209,102,0.12)" }}>
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #E0A526, #FFD166, #FFF1C1)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
