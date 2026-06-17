import AudioPlayer from './AudioPlayer.jsx'
import { WindowsBadge, AppleBadge } from './Badges.jsx'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32">
      {/* Background hero loop video. TODO(assets): replace /assets/hero-loop.mp4 + hero-still.png */}
      <div className="absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover opacity-50"
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/hero-still.png"
        >
          <source src="/assets/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/60 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/30 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        {/* Copy */}
        <div className="reveal">
          <span className="eyebrow">Digital Dub Station · Win &amp; Mac</span>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Turn any track into <span className="text-gold-gradient">authentic dub.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
            Tape echo, spring reverb, delay throws and live dub mixing. The real
            Jamaican sound-system vibe, baked into one fast plugin. Load a track,
            ride the faders, export the riddim.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#pricing" className="btn-primary text-base">
              Get AmpFreQQ · $89
            </a>
            <a href="#demos" className="btn-ghost group text-base">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-amber">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch it in action
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <WindowsBadge />
            <AppleBadge />
            <span className="font-mono text-xs text-white/40">One-time download</span>
          </div>
        </div>

        {/* Interactive demo player */}
        <div className="reveal">
          <div className="mx-auto max-w-md lg:ml-auto">
            <AudioPlayer />
          </div>
        </div>
      </div>
    </section>
  )
}
