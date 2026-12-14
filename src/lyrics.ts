/**
 * அன்னை மொழியே — lyric timing.
 *
 * All times are in SECONDS from the start of `public/annai-mozhiye.mp3`.
 * Adjust them while previewing with `npm run dev` (Remotion Studio shows the
 * current time in the timeline), then the whole video re-syncs automatically:
 * karaoke card, scene beats and medallions all read from this file.
 */

export const VIDEO = {
  fps: 30,
  width: 1920,
  height: 1080,
  /** Length of the song in seconds (ffprobe: 69.504s). */
  durationSec: 69.504,
  audioFile: "annai-mozhiye.mp3",
} as const;

export type LyricLine = {
  /** 1-based line number in the poem. */
  id: number;
  tamil: string;
  english: string;
};

/** The 8 lines of the memory poem (exact text). */
export const LINES: LyricLine[] = [
  {
    id: 1,
    tamil: "அன்னை மொழியே! அழகார்ந்த செந்தமிழே!",
    english: "O Mother Tongue! O graceful, refined Classical Tamil!",
  },
  {
    id: 2,
    tamil: "முன்னைக்கும் முன்னை முகிழ்த்த நறுங்கனியே!",
    english: "O fragrant, ripened fruit that blossomed even before antiquity!",
  },
  {
    id: 3,
    tamil: "கன்னிக் குமரிக் கடல் கொண்ட நாட்டிடையில்",
    english: "In the ancient Kumari land now embraced by the southern seas,",
  },
  {
    id: 4,
    tamil: "மன்னி அரசிருந்த மண்ணுலகப் பேரரசே!",
    english: "you reigned supreme as an undisputed sovereign empire on earth!",
  },
  {
    id: 5,
    tamil: "தென்னன் மகளே! திருக்குறளின் மாண்புகழே!",
    english: "O beloved daughter of the Pandya king! O grand glory of the Thirukkural!",
  },
  {
    id: 6,
    tamil: "இன்னறும் பாப்பத்தே! எண்தொகையே! நற்கணக்கே!",
    english: "O sweet Pattuppattu! O Ettuthogai! O noble Pathinenkilkanakku!",
  },
  {
    id: 7,
    tamil: "மன்னுஞ் சிலம்பே! மணிமே கலைவடிவே!",
    english: "O enduring Silappathikaram! O embodiment of Manimekalai!",
  },
  {
    id: 8,
    tamil: "முன்னும் நினைவால் முடிதாழ வாழ்த்துவமே!",
    english: "With swelling memories of your greatness, we bow our heads and hail you!",
  },
];

export type Cue = {
  /** Which line (1–8) is sung. */
  line: number;
  start: number;
  end: number;
  /** True for the slow outro repeat. */
  repeat?: boolean;
};

/**
 * When each line is sung. The song sings lines 1–8 once, then repeats
 * lines 7 & 8 slowly in the outro. A line stays highlighted until the next
 * cue starts, so small gaps never leave the card empty.
 */
export const CUES: Cue[] = [
  { line: 1, start: 10.0, end: 15.7 },
  { line: 2, start: 15.8, end: 21.2 },
  { line: 3, start: 21.3, end: 25.0 },
  { line: 4, start: 25.0, end: 31.9 },
  { line: 5, start: 32.0, end: 36.65 },
  { line: 6, start: 36.7, end: 42.6 },
  { line: 7, start: 42.7, end: 47.4 },
  { line: 8, start: 47.45, end: 52.4 },
  // Outro — slow repeat for memory
  { line: 7, start: 53.3, end: 63.4, repeat: true },
  { line: 8, start: 63.5, end: 69.0, repeat: true },
];

/** Scene windows (seconds). Neighbouring scenes overlap to cross-fade. */
export const SECTIONS = {
  intro: { start: 0, end: 10.3 },
  kumari: { start: 9.6, end: 32.4 },
  classics: { start: 31.7, end: 53.0 },
  recap: { start: 52.3, end: 69.504 },
} as const;

/** Cross-fade length between scenes (seconds). */
export const SCENE_FADE = 0.7;

/** Lines 1–4: visual beats in the Kumari scene. */
export const KUMARI_BEATS = {
  manuscript: 10.0, // அன்னை மொழியே — palm-leaf manuscript rises
  fruit: 15.8, // நறுங்கனியே — ripened fruit rises
  continent: 21.3, // கன்னிக் குமரி — Kumari continent glows
  emblem: 25.0, // பேரரசே — Pandya royal emblem crowns the scene
} as const;

/** Lines 5–8: each literary medallion emerges as the classic is named. */
export const MEDALLION_CUES = {
  pandya: 32.0, // தென்னன் மகளே
  thirukkural: 33.9, // திருக்குறளின்
  pattuppattu: 37.8, // பாப்பத்தே
  ettuthogai: 39.1, // எண்தொகையே
  kilkanakku: 40.0, // நற்கணக்கே
  silappathikaram: 43.3, // சிலம்பே
  manimekalai: 44.8, // மணிமேகலை
  reverence: 47.45, // முடிதாழ வாழ்த்துவமே — heads bow
} as const;

/** Outro: fast recall drop (all 8 lines flash in) begins here. */
export const RECALL_DROP = 52.4;

export type CueState = {
  current: Cue | null;
  currentIndex: number;
  next: Cue | null;
};

export const getCueState = (t: number): CueState => {
  let idx = -1;
  for (let i = 0; i < CUES.length; i++) {
    if (CUES[i].start <= t) idx = i;
  }
  return {
    current: idx >= 0 ? CUES[idx] : null,
    currentIndex: idx,
    next: CUES[idx + 1] ?? null,
  };
};

export const lineById = (id: number): LyricLine => LINES[id - 1];
