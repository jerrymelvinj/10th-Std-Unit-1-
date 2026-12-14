# அன்னை மொழியே — Annai Mozhiye (10th Std Tamil · இயல் 1) Lyric Video

A 1920×1080 · 30 fps Remotion (React + TypeScript) karaoke lyric video for the
Samacheer Kalvi 10th Standard Tamil memory poem **"அன்னை மொழியே"** by
**பாவலரேறு பெருஞ்சித்திரனார்**, synced to `public/annai-mozhiye.mp3`.

## Scenes

| Time (s) | Scene | What happens |
|---|---|---|
| 0 – 10 | Intro | Golden temple archway, three seas meeting at Kanyakumari at sunrise, Kuthuvilakku lamps, title card |
| 10 – 32 | Lines 1–4 | Palm-leaf manuscript → fragrant fruit → Kumari continent glows → crowned Pandya twin-fish emblem |
| 32 – 52.4 | Lines 5–8 | Medallions appear as each classic is named: திருக்குறள், பத்துப்பாட்டு, எட்டுத்தொகை, பதினெண்கீழ்க்கணக்கு, சிலப்பதிகாரம் (anklet), மணிமேகலை (Amudhasurabhi); devotees bow on line 8 |
| 52.4 – 69.5 | Fast recall drop + recap | All 8 lines flash onto a golden manuscript card with the "Loop & Memorize — இயல் 1" badge; the slow repeat of lines 7–8 is highlighted |

The karaoke card (lower centre) shows the sung line in `#FFD166` with a left-to-right fill, the next line dimmed below, and a one-line English meaning.

## Adjusting timing

All timestamps live in **`src/lyrics.ts`**:

- `CUES` – start/end (seconds) of each sung line, including the outro repeat of lines 7–8
- `KUMARI_BEATS`, `MEDALLION_CUES` – when each visual appears
- `SECTIONS`, `RECALL_DROP` – scene windows

The first timings were taken from a word-level speech-recognition pass over the audio. Tune them while you watch:

```bash
npm install
```

```bash
npm run dev
```

## Render

```bash
npm run render
```

Output: `out/annai-mozhiye.mp4`. If Remotion cannot download its headless browser, pass a local Chrome/Chromium with `--browser-executable=/path/to/chrome`.

Fonts: Noto Serif Tamil and Plus Jakarta Sans, loaded through `@remotion/google-fonts`.
