# UAS Multimedia: Perbanas in Frames & Frequencies

Static site built with **Astro**. It ships zero framework JS, inlines its CSS,
and uses system fonts and lazy-loaded AV1 / Opus / WebP media.

## Run it
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview  # test the production build
```

## Deploy (Vercel)
Push to GitHub, then import the repo on vercel.com. Vercel detects Astro automatically.

## Check the score
Chrome DevTools → Lighthouse → Mobile → Analyze page load (use an Incognito window so extensions don't skew it).

## Structure
- `src/pages/index.astro`: the whole page (HTML + CSS + a small script)
- `src/data/storyboard.js`: 11 scenes × 6 panels
- `src/data/waves.json`: pre-computed waveform peaks for the voice clips
- `public/media/`: compressed video, audio and spectrograms
