# AmpFreQQ v3 · Landing Page

High-converting landing page prototype for **AmpFreQQ v3**, a digital dub station for Windows & Mac. Built with React + Vite + Tailwind, mobile-first, with a real interactive before/after dub audio demo as the hero centerpiece.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

## What's inside

Component-per-section, in `src/components/`:

| Section | File |
|---|---|
| Sticky header + nav | `Header.jsx` |
| Hero + interactive audio demo | `Hero.jsx`, `AudioPlayer.jsx` |
| Demo video + thumbnails | `DemoVideo.jsx` |
| Core FX grid | `Features.jsx` |
| How it works (3 steps) | `HowItWorks.jsx` |
| Social proof / testimonials | `SocialProof.jsx` |
| Pricing card | `Pricing.jsx` |
| Final CTA | `FinalCTA.jsx` |
| Footer | `Footer.jsx` |

- **`src/lib/dubEngine.js`**: a small Web Audio synth that plays a looping
  reggae groove and routes it through a real dub FX chain (tape echo + EQ sweep
  filter + feedback delay). This powers the hero **Dry / Dubbed** toggle so the
  difference is genuinely audible, with no audio files needed.
- **`src/hooks/useReveal.js`**: lightweight IntersectionObserver scroll-in
  animations (kept dependency-free for page speed; respects `prefers-reduced-motion`).

## Generated media (in `public/assets/`)

| File | Source |
|---|---|
| `hero-loop.mp4` | Hero background video (Kling, image-to-video, 5s, 720p) |
| `hero-still.png` | Hero poster / fallback (Nano Banana) |
| `producer.png` | Demo + customer-video imagery (Nano Banana) |

## Where to drop real content (search for `TODO`)

- **Hero audio**: replace the synth in `src/lib/dubEngine.js` with real
  `dry.wav` / `dubbed.wav` samples and crossfade them.
- **Logo**: `src/components/Logo.jsx` + `public/favicon.svg`.
- **Demo / customer videos**: `DemoVideo.jsx`, `SocialProof.jsx`.
- **Testimonials & avatars**: `SocialProof.jsx`.
- **Final price, included items, system requirements**: `Pricing.jsx`.

## Design notes

Dark base with warm amber/gold and deep dub-green accents, analog-gear soul
(VU-style visualizer, film grain, console imagery). Palette and tokens live in
`tailwind.config.js`.
