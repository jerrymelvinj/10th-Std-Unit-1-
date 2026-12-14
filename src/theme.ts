import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const { fontFamily: TAMIL } = loadTamil("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["tamil", "latin"],
});
export const { fontFamily: SANS } = loadJakarta("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const C = {
  gold: "#FFD166",
  goldBright: "#FFE9A8",
  goldDeep: "#E0A526",
  goldDark: "#8C5E0E",
  crimson: "#9B1B30",
  crimsonDeep: "#4A0A16",
  sapphire: "#0F3D7A",
  sapphireDeep: "#061A3A",
  ocean: "#0B5D8C",
  cream: "#FFF4D6",
  ink: "#140804",
};

const out = Easing.bezier(0.22, 1, 0.36, 1);

/** 0→1 between seconds a and b (clamped, eased). */
export const ease = (t: number, a: number, b: number, easing = out) =>
  interpolate(t, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Opacity window: fades in over [start, start+f], out over [end-f, end]. */
export const windowOpacity = (t: number, start: number, end: number, f: number) =>
  Math.min(ease(t, start, start + f, Easing.linear), 1 - ease(t, end - f, end, Easing.linear));

/** Current time in seconds. */
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Small damped overshoot ("pop") 0→1 starting at t0, ~0.9s long. */
export const pop = (t: number, t0: number, dur = 0.9) => {
  const x = Math.max(0, Math.min(1, (t - t0) / dur));
  if (x <= 0) return 0;
  return 1 - Math.exp(-6 * x) * Math.cos(9 * x);
};
